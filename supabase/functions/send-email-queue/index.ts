// Uplyncio email sender v2 — Supabase Edge Function "send-email-queue"
// Reads pending rows from public.email_queue, sends via Resend, marks sent/failed.
// Secrets (Supabase Dashboard > Edge Functions > Secrets):
//   RESEND_API_KEY  (lazmi — is ke baghair function 500 dega)
//   EMAIL_CRON_SECRET (optional ab — neeche guard dekho)
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided automatically.
//
// GUARD v2: request tab chalegi jab in mein se KOI EK match ho:
//   1) x-cron-secret header == EMAIL_CRON_SECRET secret, YA
//   2) apikey header == publishable key (cron SQL yehi bhejta hai), YA
//   3) Authorization: Bearer <publishable key>
// Wajah: secret mismatch baar baar ho raha tha, 82 emails pending atki theen.
// SECURITY NOTE (honest): publishable key public hai (site ke JS mein hoti hai),
// is liye koi bhi is function ko trigger karke queue process karwa sakta hai.
// Woh apni marzi ki email nahi bhej sakta — sirf jo pehle se queue mein hai
// wohi jayegi, aur Resend key kabhi bahar nahi aati. Phir bhi ye fallback
// hamesha ke liye nahi: jab secret theek se set ho jaye to v1 guard par
// wapas jana behtar hai.
import { createClient } from "jsr:@supabase/supabase-js@2";

const FROM = "Uplyncio <info@uplyncio.com>";
const PUBLISHABLE_KEY = "sb_publishable_WU1giuRq6nM-GbGhZZGJxg_dnWSwYS3";

Deno.serve(async (req) => {
  const secret = Deno.env.get("EMAIL_CRON_SECRET");
  const cronOk = !!secret && req.headers.get("x-cron-secret") === secret;
  const apikeyOk = req.headers.get("apikey") === PUBLISHABLE_KEY ||
    req.headers.get("authorization") === `Bearer ${PUBLISHABLE_KEY}`;
  if (!cronOk && !apikeyOk) {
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
