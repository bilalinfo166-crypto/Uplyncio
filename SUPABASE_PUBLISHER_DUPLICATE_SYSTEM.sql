-- ═══════════════════════════════════════════════════════════════════
-- Uplyncio Publisher Duplicate-Site System — run in Supabase SQL Editor
-- Rule: one domain = one publisher. A second publisher can only take
-- the domain by offering a LOWER price (compete). Equal/higher = reject.
-- Frontend already enforces this live; this SQL makes it DB-enforced.
-- Existing data check 2026-12-12: 24,258 rows, 15,170 unique domains,
-- 8,863 duplicate domains (9,088 extra rows) — unique index (Step 3)
-- will FAIL until Step 2 dedupe is run. Nothing here deletes data
-- except Step 2, which is commented out — run it only when ready.
-- ═══════════════════════════════════════════════════════════════════

-- STEP 1 (safe, run now): normalize + atomic claim RPC
CREATE OR REPLACE FUNCTION public.normalize_domain(v text)
RETURNS text LANGUAGE sql IMMUTABLE AS $$
  SELECT regexp_replace(
           regexp_replace(lower(trim(coalesce(v,''))), '^https?://', ''),
           '^www\.', '')
         -- strip path/query
         ;
$$;
-- path strip in a second function to keep it simple/safe:
CREATE OR REPLACE FUNCTION public.normalize_domain(v text)
RETURNS text LANGUAGE sql IMMUTABLE AS $$
  SELECT split_part(split_part(
           regexp_replace(regexp_replace(lower(trim(coalesce(v,''))),
             '^https?://',''),'^www\.',''),
           '/',1),'?',1);
$$;

CREATE OR REPLACE FUNCTION public.claim_publisher_site(p_site jsonb)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_domain text := public.normalize_domain(coalesce(p_site->>'domain', p_site->>'url'));
  v_price  numeric := coalesce((p_site->>'price')::numeric, 0);
  v_pub    text := p_site->>'publisher_id';
  v_lowest numeric;
  v_row    publisher_sites;
BEGIN
  IF v_domain = '' OR v_pub IS NULL OR v_pub = '' THEN
    RAISE EXCEPTION 'domain and publisher_id required';
  END IF;
  PERFORM pg_advisory_xact_lock(hashtext('claim:' || v_domain));
  SELECT min(price) INTO v_lowest FROM publisher_sites
   WHERE public.normalize_domain(domain) = v_domain
     AND publisher_id IS DISTINCT FROM v_pub;
  IF v_lowest IS NOT NULL AND v_price >= v_lowest THEN
    RAISE EXCEPTION 'DUPLICATE_DOMAIN: % already listed at %; offer a lower price to compete',
      v_domain, v_lowest;
  END IF;
  -- compete won (or new domain): remove other publishers' rows + own old row
  DELETE FROM publisher_sites
   WHERE public.normalize_domain(domain) = v_domain;
  v_row := jsonb_populate_record(NULL::publisher_sites,
             (p_site - 'id') || jsonb_build_object('domain', v_domain));
  INSERT INTO publisher_sites SELECT (v_row).* RETURNING * INTO v_row;
  RETURN to_jsonb(v_row);
END $$;
GRANT EXECUTE ON FUNCTION public.claim_publisher_site(jsonb) TO anon, authenticated;

-- STEP 2 (DESTRUCTIVE — uncomment only when ready to clean existing
-- duplicates; keeps the LOWEST-price row per domain, deletes the rest,
-- ~9,088 rows as of 2026-12-12. Take a backup first.)
-- DELETE FROM publisher_sites ps USING (
--   SELECT id, row_number() OVER (
--     PARTITION BY public.normalize_domain(domain)
--     ORDER BY price ASC NULLS LAST, created_at ASC) AS rn
--   FROM publisher_sites) d
-- WHERE ps.id = d.id AND d.rn > 1;

-- STEP 3 (after Step 2): hard DB guarantee, one row per domain
-- CREATE UNIQUE INDEX IF NOT EXISTS publisher_sites_domain_unique
--   ON publisher_sites (public.normalize_domain(domain));

-- NOTE (security): anon key currently can INSERT/UPDATE/DELETE
-- publisher_sites rows (verified 2026-12-12 with a test row, cleaned up).
-- After Step 1, tighten RLS so writes go through claim_publisher_site
-- and owners can only modify their own rows.

-- ── EMAIL SUMMARY QUEUE (publisher summary emails) ──
-- Email sending is NOT live on static hosting (/api/email = 404,
-- Resend key was in Vercel env). Frontend queues every summary here
-- (once this table exists) + localStorage. To actually send:
-- 1) Run this table SQL. 2) Create Resend account, verify uplyncio.com
--    domain (SPF/DKIM DNS in Cloudflare — do NOT touch MX records).
-- 3) Phase-2 backend (PHP on Hostinger or Supabase Edge Function) with
--    RESEND_API_KEY server-side reads status='pending', sends, marks sent.
CREATE TABLE IF NOT EXISTS public.email_queue (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  to_email TEXT NOT NULL,
  publisher_id TEXT,
  subject TEXT NOT NULL,
  html TEXT NOT NULL,
  summary JSONB,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  sent_at TIMESTAMPTZ
);
ALTER TABLE public.email_queue ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS email_queue_insert ON public.email_queue;
CREATE POLICY email_queue_insert ON public.email_queue
  FOR INSERT TO anon, authenticated WITH CHECK (true);
