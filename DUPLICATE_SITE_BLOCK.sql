-- ═══════════════════════════════════════════════════════════════════
-- Uplyncio — Duplicate Site Hard Block (Bilal, 18 Dec 2026)
-- Asool: har site sirf 1 bar add hogi.
--   * Same publisher + same domain dobara add nahi hoga.
--   * Sample domains (example.com, domain.com, test.com,
--     yoursite.com waghera) kabhi add nahi honge.
--   * Doosre publisher ki same domain par compete wala asool
--     waisa hi rahega (kam price = site transfer).
-- Ye file Supabase SQL Editor mein aik dafa run karni hai.
-- Pehle backup banta hai, phir same-publisher duplicates saaf
-- hotay hain (har domain ki 1 best row rehti hai), phir unique
-- index + sample trigger lagta hai.
-- ═══════════════════════════════════════════════════════════════════

-- 1) Domain normalize: https://www.Example.com/path/ -> example.com
CREATE OR REPLACE FUNCTION public.normalize_domain(v text)
RETURNS text LANGUAGE sql IMMUTABLE AS $$
  SELECT split_part(split_part(split_part(split_part(
           regexp_replace(
             regexp_replace(
               regexp_replace(lower(trim(coalesce(v,''))), '^https?://', ''),
               '^[^@]*@', ''),
             '^www\.', ''),
           '/', 1), '?', 1), '#', 1), ':', 1)
         -- trailing dots hatao
         ;
$$;
-- trailing dot strip ke liye final version:
CREATE OR REPLACE FUNCTION public.normalize_domain(v text)
RETURNS text LANGUAGE sql IMMUTABLE AS $$
  SELECT regexp_replace(
           split_part(split_part(split_part(split_part(
             regexp_replace(
               regexp_replace(
                 regexp_replace(lower(trim(coalesce(v,''))), '^https?://', ''),
                 '^[^@]*@', ''),
               '^www\.', ''),
             '/', 1), '?', 1), '#', 1), ':', 1),
           '\.+$', '');
$$;

-- 2) Sample domain pehchan
CREATE OR REPLACE FUNCTION public.is_sample_domain(v text)
RETURNS boolean LANGUAGE sql IMMUTABLE AS $$
  SELECT CASE
    WHEN public.normalize_domain(v) = '' THEN false
    WHEN split_part(public.normalize_domain(v), '.', -1)
         IN ('example','test','invalid','localhost','local') THEN true
    WHEN public.normalize_domain(v) IN (
      'example.com','example.net','example.org','domain.com',
      'yourdomain.com','yoursite.com','yourwebsite.com','mysite.com',
      'mywebsite.com','website.com','site.com','test.com',
      'testsite.com','sample.com','samplesite.com','demo.com',
      'demosite.com','placeholder.com','localhost','127.0.0.1','0.0.0.0'
    ) THEN true
    WHEN public.normalize_domain(v) ~ '(^|\.)example\.(com|net|org)$' THEN true
    WHEN public.normalize_domain(v) ~ '^(yoursite|yourwebsite|yourdomain|mysite|mywebsite|testsite|samplesite|demosite|placeholder)\.' THEN true
    ELSE false
  END;
$$;

-- 3) Report: abhi kitne same-publisher duplicates + sample rows hain
SELECT
  (SELECT count(*) FROM publisher_sites) AS total_rows,
  (SELECT count(*) FROM publisher_sites
    WHERE public.is_sample_domain(domain)) AS sample_rows,
  (SELECT coalesce(sum(c - 1), 0) FROM (
     SELECT count(*) AS c FROM publisher_sites
     GROUP BY
       CASE
         WHEN publisher_id IN ('uplyncio_team_official',
                               'ae12d527-68b2-495a-9d7e-c2b52db58b59')
           OR lower(coalesce(publisher_email,'')) = 'info@uplyncio.com'
         THEN 'info@uplyncio.com'
         ELSE coalesce(nullif(lower(coalesce(publisher_email,'')), ''),
                       publisher_id)
       END,
       public.normalize_domain(domain)
     HAVING count(*) > 1
   ) d) AS same_publisher_duplicate_extra_rows;

-- 4) Backup (sirf pehli dafa banta hai)
CREATE TABLE IF NOT EXISTS public.publisher_sites_duplicate_backup_20261218 AS
SELECT * FROM publisher_sites WHERE false;

INSERT INTO public.publisher_sites_duplicate_backup_20261218
SELECT ps.* FROM publisher_sites ps
WHERE public.is_sample_domain(ps.domain)
   OR ps.id IN (
     SELECT id FROM (
       SELECT id, row_number() OVER (
         PARTITION BY
           CASE
             WHEN publisher_id IN ('uplyncio_team_official',
                                   'ae12d527-68b2-495a-9d7e-c2b52db58b59')
               OR lower(coalesce(publisher_email,'')) = 'info@uplyncio.com'
             THEN 'info@uplyncio.com'
             ELSE coalesce(nullif(lower(coalesce(publisher_email,'')), ''),
                           publisher_id)
           END,
           public.normalize_domain(domain)
         ORDER BY
           CASE lower(coalesce(status,''))
             WHEN 'live' THEN 0 WHEN 'approved' THEN 0 WHEN 'active' THEN 0
             WHEN 'pending review' THEN 1 WHEN 'pending' THEN 1
             WHEN 'on hold' THEN 2 WHEN 'issues' THEN 3
             WHEN 'inactive' THEN 4 WHEN 'deactivated' THEN 4
             WHEN 'rejected' THEN 5 ELSE 6 END,
           price ASC NULLS LAST,
           created_at ASC NULLS LAST
       ) AS rn
       FROM publisher_sites
     ) ranked WHERE rn > 1
   )
ON CONFLICT DO NOTHING;

-- 5) Sample rows delete (backup upar ban gaya hai)
DELETE FROM publisher_sites
WHERE public.is_sample_domain(domain);

-- 6) Same-publisher duplicates delete — har domain ki 1 best row rehti hai
--    (Live pehle, phir kam price, phir purani row)
DELETE FROM publisher_sites ps
USING (
  SELECT id FROM (
    SELECT id, row_number() OVER (
      PARTITION BY
        CASE
          WHEN publisher_id IN ('uplyncio_team_official',
                                'ae12d527-68b2-495a-9d7e-c2b52db58b59')
            OR lower(coalesce(publisher_email,'')) = 'info@uplyncio.com'
          THEN 'info@uplyncio.com'
          ELSE coalesce(nullif(lower(coalesce(publisher_email,'')), ''),
                        publisher_id)
        END,
        public.normalize_domain(domain)
      ORDER BY
        CASE lower(coalesce(status,''))
          WHEN 'live' THEN 0 WHEN 'approved' THEN 0 WHEN 'active' THEN 0
          WHEN 'pending review' THEN 1 WHEN 'pending' THEN 1
          WHEN 'on hold' THEN 2 WHEN 'issues' THEN 3
          WHEN 'inactive' THEN 4 WHEN 'deactivated' THEN 4
          WHEN 'rejected' THEN 5 ELSE 6 END,
        price ASC NULLS LAST,
        created_at ASC NULLS LAST
    ) AS rn
    FROM publisher_sites
  ) ranked WHERE rn > 1
) dup
WHERE ps.id = dup.id;

-- 7) Hard unique block: same publisher + same domain dobara insert
--    database khud rok dega, frontend bypass ho tab bhi.
CREATE UNIQUE INDEX IF NOT EXISTS publisher_sites_publisher_domain_unique
ON publisher_sites (
  (CASE
     WHEN publisher_id IN ('uplyncio_team_official',
                           'ae12d527-68b2-495a-9d7e-c2b52db58b59')
       OR lower(coalesce(publisher_email,'')) = 'info@uplyncio.com'
     THEN 'info@uplyncio.com'
     ELSE coalesce(nullif(lower(coalesce(publisher_email,'')), ''),
                   publisher_id)
   END),
  (public.normalize_domain(domain))
);

-- 8) Sample domain trigger: insert/update par saaf English error
CREATE OR REPLACE FUNCTION public.block_sample_domain()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF public.is_sample_domain(NEW.domain) THEN
    RAISE EXCEPTION '"%" is a sample domain and cannot be added. Please add your real website domain.',
      public.normalize_domain(NEW.domain);
  END IF;
  NEW.domain := public.normalize_domain(NEW.domain);
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS publisher_sites_block_sample ON publisher_sites;
CREATE TRIGGER publisher_sites_block_sample
BEFORE INSERT OR UPDATE OF domain, url ON publisher_sites
FOR EACH ROW EXECUTE FUNCTION public.block_sample_domain();

-- 9) Final check: duplicates 0, sample 0 hona chahiye
SELECT
  (SELECT count(*) FROM publisher_sites) AS total_rows,
  (SELECT count(*) FROM publisher_sites
    WHERE public.is_sample_domain(domain)) AS sample_rows,
  (SELECT coalesce(sum(c - 1), 0) FROM (
     SELECT count(*) AS c FROM publisher_sites
     GROUP BY
       CASE
         WHEN publisher_id IN ('uplyncio_team_official',
                               'ae12d527-68b2-495a-9d7e-c2b52db58b59')
           OR lower(coalesce(publisher_email,'')) = 'info@uplyncio.com'
         THEN 'info@uplyncio.com'
         ELSE coalesce(nullif(lower(coalesce(publisher_email,'')), ''),
                       publisher_id)
       END,
       public.normalize_domain(domain)
     HAVING count(*) > 1
   ) d) AS same_publisher_duplicate_extra_rows;
