-- ═══════════════════════════════════════════════════════════════════
-- Uplyncio Link Removal System — run whole file in Supabase SQL Editor
-- Rule (Bilal, 15 Dec 2026): if a published link is removed, the
-- publisher is notified (bell + email) and gets 3 days to restore it.
-- If it is not live again within 3 days, the link amount is deducted
-- from the publisher balance. Balance may go negative; future
-- earnings first cover the negative amount.
-- Safe: creates one table + functions + hourly pg_cron job (if the
-- pg_cron extension is available). Deletes nothing.
-- ═══════════════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS public.link_removal_cases (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_ref TEXT NOT NULL,              -- tracking_id / order_id
  order_uuid TEXT,                      -- orders.id if known
  publisher_id TEXT,
  publisher_email TEXT,
  publisher_name TEXT,
  site_url TEXT,
  live_url TEXT,                        -- published article URL
  target_url TEXT,
  anchor_text TEXT,
  amount NUMERIC NOT NULL DEFAULT 0,    -- publisher earnings for this link
  status TEXT NOT NULL DEFAULT 'notified',
    -- notified | restore_claimed | restored | deducted
  notified_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deadline_at TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '3 days'),
  restored_at TIMESTAMPTZ,
  deducted_at TIMESTAMPTZ,
  balance_after NUMERIC,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE public.link_removal_cases ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "link_removal_cases_all" ON public.link_removal_cases;
CREATE POLICY "link_removal_cases_all" ON public.link_removal_cases FOR ALL USING (true) WITH CHECK (true);
CREATE INDEX IF NOT EXISTS idx_lrc_publisher ON public.link_removal_cases(publisher_email);
CREATE INDEX IF NOT EXISTS idx_lrc_status_deadline ON public.link_removal_cases(status, deadline_at);
-- One open case per order at a time
CREATE UNIQUE INDEX IF NOT EXISTS idx_lrc_open_order
  ON public.link_removal_cases(order_ref)
  WHERE status IN ('notified','restore_claimed');

-- Deduct every overdue case. Idempotent: only 'notified' rows past
-- deadline are touched, each exactly once (status flips to deducted).
CREATE OR REPLACE FUNCTION public.process_link_removals()
RETURNS INTEGER
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  r RECORD;
  n INTEGER := 0;
  new_bal NUMERIC;
  pub_uuid UUID;
BEGIN
  FOR r IN
    SELECT * FROM public.link_removal_cases
     WHERE status = 'notified' AND deadline_at < NOW()
     ORDER BY deadline_at ASC
     FOR UPDATE SKIP LOCKED
  LOOP
    -- Deduct from publisher balance (may go negative on purpose)
    UPDATE public.users
       SET balance = COALESCE(balance,0) - COALESCE(r.amount,0)
     WHERE (r.publisher_email IS NOT NULL AND lower(email) = lower(r.publisher_email))
        OR (r.publisher_id IS NOT NULL AND id::text = r.publisher_id)
     RETURNING balance, id INTO new_bal, pub_uuid;

    UPDATE public.link_removal_cases
       SET status = 'deducted', deducted_at = NOW(),
           balance_after = new_bal, updated_at = NOW()
     WHERE id = r.id;

    -- Bell notification
    IF pub_uuid IS NOT NULL THEN
      INSERT INTO public.notifications (user_id, title, message, icon)
      VALUES (pub_uuid,
        'Link removed — $' || trim(to_char(COALESCE(r.amount,0),'FM999999990.00')) || ' deducted',
        'Order ' || r.order_ref || ' (' || COALESCE(r.site_url,'') || '): the link was not restored within 3 days, so $'
          || trim(to_char(COALESCE(r.amount,0),'FM999999990.00'))
          || ' has been deducted from your balance. If your balance is negative, your future earnings will first cover this amount.',
        '⚠️');
    END IF;

    -- Email (email_queue is drained by the send-email-queue function)
    IF r.publisher_email IS NOT NULL AND r.publisher_email <> '' THEN
      INSERT INTO public.email_queue (to_email, subject, html, summary, status)
      VALUES (r.publisher_email,
        'Link removed on order ' || r.order_ref || ' — $' || trim(to_char(COALESCE(r.amount,0),'FM999999990.00')) || ' deducted from your balance',
        '<p>Hi ' || COALESCE(NULLIF(r.publisher_name,''),'Publisher') || ',</p>'
        || '<p>The published link for order <strong>' || r.order_ref || '</strong> on <strong>' || COALESCE(r.site_url,'') || '</strong> was removed and was not restored within the 3-day deadline.</p>'
        || '<p><strong>$' || trim(to_char(COALESCE(r.amount,0),'FM999999990.00')) || ' has been deducted from your Uplyncio balance.</strong> '
        || 'If your balance is now negative, your future earnings will first be used to cover this amount before you can withdraw.</p>'
        || '<p>Published URL: ' || COALESCE(r.live_url,'—') || '<br>Target URL: ' || COALESCE(r.target_url,'—') || '</p>'
        || '<p>If you believe this is a mistake, contact info@uplyncio.com with your order ID.</p>'
        || '<p>Uplyncio · https://uplyncio.com</p>',
        jsonb_build_object('template','link_removed_deducted','order_id',r.order_ref),
        'pending');
    END IF;

    n := n + 1;
    new_bal := NULL; pub_uuid := NULL;
  END LOOP;
  RETURN n;
END $$;
GRANT EXECUTE ON FUNCTION public.process_link_removals() TO anon, authenticated;

-- Hourly auto-run via pg_cron (skipped silently if not enabled;
-- admin panel also has a manual "Process overdue" button).
DO $$
BEGIN
  BEGIN
    CREATE EXTENSION IF NOT EXISTS pg_cron;
  EXCEPTION WHEN OTHERS THEN
    RAISE NOTICE 'pg_cron not available: %', SQLERRM;
  END;
  IF EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'pg_cron') THEN
    PERFORM cron.unschedule(jobid) FROM cron.job WHERE jobname = 'uplyncio-link-removals';
    PERFORM cron.schedule('uplyncio-link-removals', '7 * * * *',
      'SELECT public.process_link_removals();');
  END IF;
END $$;
