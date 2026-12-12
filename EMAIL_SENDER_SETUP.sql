-- Uplyncio email sender setup — run whole file in Supabase SQL Editor (safe).
-- Adds retry columns + a pg_cron job that calls the send-email-queue
-- Edge Function every minute. BEFORE the cron can send, Bilal must:
--   1) Deploy Edge Function "send-email-queue" (code: supabase/functions/send-email-queue/index.ts)
--   2) Set secrets RESEND_API_KEY + EMAIL_CRON_SECRET in Edge Functions > Secrets
--   3) Replace REPLACE_WITH_EMAIL_CRON_SECRET below with the same secret, then run.
-- Resend domain uplyncio.com is ALREADY verified (DKIM/SPF DNS present, checked 2026-12-12).
-- Do NOT touch Google Workspace MX records.

ALTER TABLE public.email_queue ADD COLUMN IF NOT EXISTS attempts INT DEFAULT 0;
ALTER TABLE public.email_queue ADD COLUMN IF NOT EXISTS last_error TEXT;

CREATE EXTENSION IF NOT EXISTS pg_cron;
CREATE EXTENSION IF NOT EXISTS pg_net;

SELECT cron.unschedule('uplyncio-send-email-queue')
WHERE EXISTS (SELECT 1 FROM cron.job WHERE jobname = 'uplyncio-send-email-queue');

SELECT cron.schedule(
  'uplyncio-send-email-queue',
  '* * * * *',
  $$
  SELECT net.http_post(
    url := 'https://ridafwpazwqjhimecyyl.supabase.co/functions/v1/send-email-queue',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'x-cron-secret', 'REPLACE_WITH_EMAIL_CRON_SECRET'
    ),
    body := '{}'::jsonb
  );
  $$
);
