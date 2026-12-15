-- Uplyncio: sheet data exact display (15 Dec 2026)
-- Run once in Supabase SQL Editor.
-- 1) TAT range (e.g. sheet "5-7") needs min/max columns; tat stays = max days.
-- 2) DA/DR decimal values (e.g. DR 0.4) must not be rounded by integer columns.

ALTER TABLE public.publisher_sites
  ADD COLUMN IF NOT EXISTS tat_min integer,
  ADD COLUMN IF NOT EXISTS tat_max integer;

-- Backfill max from existing tat where range is unknown.
UPDATE public.publisher_sites
SET tat_max = tat
WHERE tat_max IS NULL AND tat IS NOT NULL;

-- Preserve decimal DA/DR exactly as in the sheet.
ALTER TABLE public.publisher_sites
  ALTER COLUMN da TYPE numeric USING da::numeric,
  ALTER COLUMN dr TYPE numeric USING dr::numeric;

-- Verify:
-- SELECT column_name, data_type FROM information_schema.columns
-- WHERE table_name = 'publisher_sites'
--   AND column_name IN ('da','dr','tat','tat_min','tat_max');
