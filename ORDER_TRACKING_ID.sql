-- ═══════════════════════════════════════════════════════════════════
-- Uplyncio Order ID — run whole file in Supabase SQL Editor
-- Format: UPL-YYYY-NNNNN  (e.g. UPL-2026-10485)
-- ONE order ID everywhere: email titles/templates + buyer (client),
-- publisher and admin dashboards. Re-running also converts any legacy
-- ORD-style order_id values to the same UPL ID.
-- Safe: adds a column/sequence/function/trigger and backfills IDs
-- for existing orders. Deletes nothing.
-- ═══════════════════════════════════════════════════════════════════

ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS tracking_id TEXT;

CREATE SEQUENCE IF NOT EXISTS public.upl_order_seq START WITH 10483;

CREATE OR REPLACE FUNCTION public.next_order_tracking_id()
RETURNS TEXT
LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  SELECT 'UPL-' || to_char(now(), 'YYYY') || '-' ||
         lpad(nextval('public.upl_order_seq')::text, 5, '0');
$$;
GRANT EXECUTE ON FUNCTION public.next_order_tracking_id() TO anon, authenticated;

-- Backfill existing orders that have no tracking ID yet
-- (oldest first; year taken from created_at when available)
DO $$
DECLARE r RECORD;
BEGIN
  FOR r IN SELECT id, created_at FROM public.orders
           WHERE tracking_id IS NULL OR tracking_id = ''
           ORDER BY created_at ASC NULLS LAST, id ASC
  LOOP
    UPDATE public.orders
       SET tracking_id = 'UPL-' ||
             COALESCE(to_char(r.created_at, 'YYYY'), to_char(now(), 'YYYY')) || '-' ||
             lpad(nextval('public.upl_order_seq')::text, 5, '0')
     WHERE id = r.id;
  END LOOP;
END $$;

-- Keep order_id in sync: it must be the same UPL ID (also converts
-- legacy ORD-style order_id values, e.g. the sample order, to UPL).
UPDATE public.orders SET order_id = tracking_id
 WHERE tracking_id IS NOT NULL
   AND (order_id IS NULL OR order_id = '' OR order_id !~ '^UPL-[0-9]{4}-[0-9]+$');

CREATE UNIQUE INDEX IF NOT EXISTS orders_tracking_id_unique
  ON public.orders (tracking_id);

-- Auto-assign on every new order insert if frontend did not supply one
CREATE OR REPLACE FUNCTION public.assign_order_tracking_id()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NEW.tracking_id IS NULL OR NEW.tracking_id = '' THEN
    NEW.tracking_id := public.next_order_tracking_id();
  END IF;
  IF NEW.order_id IS NULL OR NEW.order_id = ''
     OR NEW.order_id !~ '^UPL-[0-9]{4}-[0-9]+$' THEN
    NEW.order_id := NEW.tracking_id;
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS orders_assign_tracking_id ON public.orders;
CREATE TRIGGER orders_assign_tracking_id
  BEFORE INSERT ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.assign_order_tracking_id();
