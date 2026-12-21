# Uplyncio Email Templates A–Z

Canonical templates: `emails/notifications.js` (21 templates, logo header/footer, dark navy + teal, mobile table HTML, plain-text in `summary.text`).
Queue helper: `UplyncioEmail.queue(template, to, data)` → Supabase `email_queue` (return=minimal) + localStorage backup.
Sender: Supabase Edge Function `send-email-queue` via Resend. **Not sending until Bilal completes Resend key + Edge Function deploy + cron SQL** (see EMAIL_SYSTEM_GUIDE). No fake sent claims.

## Templates
welcome, signup_otp, email_verified, login_alert, forgot_password, password_reset_success, password_changed, email_changed, publisher_site_report, publisher_new_order, buyer_order_placed, order_completed, order_cancelled, withdraw_requested, withdraw_paid, withdraw_rejected, inquiry_received, admin_new_order, admin_new_user, admin_withdraw_request, admin_inquiry.
Variables use `{{name}}`, `{{email}}`, `{{order_id}}`, `{{site_url}}`, `{{amount}}`, etc. Missing values render `—`.

## Wiring status
- Publisher site-add report: already queued by duplicate system.
- Buyer order placed: buyer confirmation + publisher new order + admin alert queued in buyer.html.
- Content-order inquiry: buyer + admin queued.
- Withdraw requested: publisher + admin queued in publisher.html. NOTE current withdraw action itself is toast/local only, no withdrawals DB insert yet.
- Withdraw paid / order completed / order cancelled: admin.html queues when action succeeds AND recipient email exists in loaded record. Current admin order/withdrawal API is phase-2 backend dependent; no reject-withdraw UI exists yet (template ready).
- Welcome + admin new user: queued on homepage publisher/buyer signup success. Login alert: queued on publisher login success path.
- Contact inquiry: visitor confirmation + admin alert queued.
- Auth OTP/confirm/recovery/email-change/invite/reauthentication: Supabase sends these itself. Paste ready HTML from `emails/supabase-auth/*.html` into Supabase Dashboard → Authentication → Email Templates (Confirm signup, Magic Link/OTP, Reset Password, Change Email, Invite, Reauthentication). Subject lines are in each file `<title>`.

## Bilal paste steps (auth templates)
1. Supabase project → Authentication → Email Templates.
2. Open each template, replace body with matching file in `emails/supabase-auth/`, set subject from file title, Save.
3. Complete Resend sender steps so queued notifications actually send.

## Update 2026-12-15 — verification code + link, Uplyncio sender name
- Every auth template in `emails/supabase-auth/` now contains BOTH the one-time verification code `{{ .Token }}` AND the verification link button `{{ .ConfirmationURL }}` in the same email (confirm-signup, magic-link-otp, recovery, email-change, invite, reauthentication), with the restored old Uplyncio logo (`logo-email-old.png`; `logo-email.png` and `logo-email-v2.png` contain the same old-logo artwork for already-pasted templates) in header/footer.
- IMPORTANT: repo files alone do not change the emails Supabase sends. Until the steps below are done in the Supabase Dashboard, auth mail still arrives from "Supabase Auth <noreply@mail.app.supabase.io>" with the default body.
- Sender name/address (Bilal, Supabase Dashboard): Authentication → SMTP Settings → Enable custom SMTP → Sender name: `Uplyncio`, Sender email: `no-reply@uplyncio.com` (Resend-verified domain), Host: `smtp.resend.com`, Port: `465`, Username: `resend`, Password: the Resend API key (enter it only in the Supabase dashboard, never in chat). Save.
- Then paste each updated `emails/supabase-auth/*.html` body into Authentication → Email Templates (matching template), set the subject from the file `<title>`, and Save. After that, verification mail comes from Uplyncio with code + link in one email.

## Update 2026-12-21 — 6-digit code setup (Bilal dashboard steps, lazmi)
Code mail simple/default aa raha tha aur 8-digit tha: is ka matlab hai Supabase Dashboard mein
(1) OTP length abhi 8 hai, aur (2) branded template paste nahi hua. Repo/code se ye dono nahi badalte.
Bilal ko Supabase Dashboard mein ye karna hai:
1. Authentication → Providers/Settings (Email): **OTP length = 6**, **Confirm email ON**.
   Password minimum length **10** + required characters, leaked-password protection ON (agar option ho).
2. Authentication → Email Templates: har template ka body repo ki matching file se replace karke Save:
   Confirm signup ← `emails/supabase-auth/confirm-signup.html` (subject: Confirm your Uplyncio account),
   Reset Password ← `recovery.html`, Magic Link/OTP ← `magic-link-otp.html`,
   Change Email ← `email-change.html`, Invite ← `invite.html`, Reauthentication ← `reauthentication.html`.
3. Us ke baad naya signup test: mail Uplyncio template mein, code **6-digit**, sahi code = dashboard,
   ghalat code = red error, Resend 1 minute baad naya code (purana code band ho jata hai).
Frontend (21 Dec) ready hai: 6 boxes, double-verify guard, resend 60s countdown, newest-code message.
