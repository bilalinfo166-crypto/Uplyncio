// Uplyncio email sender — Supabase Edge Function "send-email-queue"
// Reads pending rows from public.email_queue, sends via Resend, marks sent/failed.
// Secrets (Supabase Dashboard > Edge Functions > Secrets):
//   RESEND_API_KEY  (copy from Vercel env — never commit it)
//   EMAIL_CRON_SECRET (any long random string; caller must send x-cron-secret)
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided automatically.
import { createClient } from "jsr:@supabase/supabase-js@2";

const FROM = "Uplyncio <info@uplyncio.com>";

Deno.serve(async (req) => {
  const secret = Deno.env.get("EMAIL_CRON_SECRET");
  if (secret && req.headers.get("x-cron-secret") !== secret) {
    return new Response(JSON.stringify({ error: "unauthorized" }), { status: 401 });
  }
  const resendKey = Deno.env.get("RESEND_API_KEY");
  if (!resendKey) {
    return new Response(JSON.stringify({ error: "RESEND_API_KEY secret not set" }), { status: 500 });
  }
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );

  const { data: rows, error } = await supabase
    .from("email_queue")
    .select("*")
    .eq("status", "pending")
    .order("created_at", { ascending: true })
    .limit(20);
  if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500 });

  let sent = 0, failed = 0;
  for (const row of rows ?? []) {
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: FROM, to: [row.to_email], subject: row.subject, html: row.html, text: row.summary?.text || undefined }),
      });
      const data = await r.json().catch(() => ({}));
      if (r.ok) {
        await supabase.from("email_queue")
          .update({ status: "sent", sent_at: new Date().toISOString(), attempts: (row.attempts ?? 0) + 1 })
          .eq("id", row.id);
        sent++;
      } else {
        const attempts = (row.attempts ?? 0) + 1;
        await supabase.from("email_queue")
          .update({ status: attempts >= 5 ? "failed" : "pending", attempts, last_error: JSON.stringify(data).slice(0, 500) })
          .eq("id", row.id);
        failed++;
      }
    } catch (e) {
      const attempts = (row.attempts ?? 0) + 1;
      await supabase.from("email_queue")
        .update({ status: attempts >= 5 ? "failed" : "pending", attempts, last_error: String(e).slice(0, 500) })
        .eq("id", row.id);
      failed++;
    }
  }
  return new Response(JSON.stringify({ ok: true, sent, failed, checked: rows?.length ?? 0 }), {
    headers: { "Content-Type": "application/json" },
  });
});
