// Uplyncio publisher sites-review notification email.
// RULE (Bilal, 18 Dec 2026): publisher approval/review notifications must
// always be sent in this branded template — never plain text.
// One bulk email per publisher: approved count + not approved count + reason.

export function publisherSitesReviewEmail({ name = 'Publisher', approved = 0, notApproved = 0 } = {}) {
  const subject = `Uplyncio — Your sites review: ${approved.toLocaleString('en-US')} approved, ${notApproved.toLocaleString('en-US')} not approved`;
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Uplyncio</title></head>
<body style="margin:0;padding:0;background:#eef2f7;font-family:Arial,Helvetica,sans-serif">
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#eef2f7;padding:28px 12px"><tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 8px 30px rgba(6,18,31,.12)">
  <tr><td style="background:#06121f;padding:28px 32px;text-align:center;border-bottom:4px solid #00d4aa">
    <img src="https://uplyncio.com/logo-email.png" width="52" height="52" alt="Uplyncio" style="display:block;margin:0 auto 10px">
    <div style="font-size:26px;font-weight:800;color:#ffffff;letter-spacing:.3px">Uply<span style="color:#4f7cff">ncio</span></div>
    <div style="font-size:11px;font-weight:700;color:rgba(255,255,255,.55);letter-spacing:2.5px;text-transform:uppercase;margin-top:6px">Guest Post Marketplace</div>
  </td></tr>
  <tr><td style="padding:32px">
    <h1 style="margin:0 0 14px;font-size:22px;color:#06121f">Your sites review is complete</h1>
    <p style="margin:0 0 22px;font-size:15px;line-height:1.65;color:#334155">Hi ${name},<br>We have completed the review of your sites on Uplyncio.</p>
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 22px"><tr>
      <td width="50%" style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:18px;text-align:center">
        <div style="font-size:30px;font-weight:800;color:#15803d">${approved.toLocaleString('en-US')}</div>
        <div style="font-size:13px;font-weight:700;color:#166534;margin-top:4px">Approved — live on buyer page</div>
      </td>
      <td width="12"></td>
      <td width="50%" style="background:#fffbeb;border:1px solid #fde68a;border-radius:12px;padding:18px;text-align:center">
        <div style="font-size:30px;font-weight:800;color:#b45309">${notApproved.toLocaleString('en-US')}</div>
        <div style="font-size:13px;font-weight:700;color:#92400e;margin-top:4px">Not approved — still pending</div>
      </td>
    </tr></table>
    <p style="margin:0 0 16px;font-size:14px;line-height:1.65;color:#475569">Sites are approved when they meet our listing rules: <strong>DR 10+</strong>, <strong>100+ monthly traffic</strong>, and <strong>20+ ranked keywords</strong>. Any site that was not approved did not meet one or more of these requirements in the latest check, so it remains pending and is not shown to buyers.</p>
    <table cellpadding="0" cellspacing="0" border="0" style="margin:24px auto 8px"><tr>
      <td style="border-radius:10px;background:#4f7cff"><a href="https://uplyncio.com/publisher.html" style="display:inline-block;padding:14px 28px;font-size:15px;font-weight:700;color:#ffffff;text-decoration:none">Open Publisher Dashboard</a></td>
      <td width="12"></td>
      <td style="border-radius:10px;background:#00d4aa"><a href="https://uplyncio.com/buyer.html" style="display:inline-block;padding:14px 28px;font-size:15px;font-weight:700;color:#06121f;text-decoration:none">View Buyer Page</a></td>
    </tr></table>
    <p style="margin:20px 0 0;font-size:14px;line-height:1.65;color:#475569">Thank you for publishing with Uplyncio.</p>
  </td></tr>
  <tr><td style="background:#06121f;padding:24px 32px;text-align:center">
    <div style="font-size:16px;font-weight:800;color:#ffffff">Uply<span style="color:#4f7cff">ncio</span></div>
    <p style="margin:8px 0 14px;font-size:12px;line-height:1.6;color:rgba(255,255,255,.55)">Guest posting &amp; link building marketplace.<br>Thousands of verified publisher sites.</p>
    <p style="margin:0;font-size:12px">
      <a href="https://uplyncio.com" style="color:rgba(255,255,255,.65);text-decoration:none;margin:0 8px">Home</a>
      <a href="https://uplyncio.com/buyer.html" style="color:rgba(255,255,255,.65);text-decoration:none;margin:0 8px">Marketplace</a>
      <a href="https://uplyncio.com/publisher.html" style="color:rgba(255,255,255,.65);text-decoration:none;margin:0 8px">Publisher</a>
      <a href="mailto:info@uplyncio.com" style="color:rgba(255,255,255,.65);text-decoration:none;margin:0 8px">info@uplyncio.com</a>
    </p>
    <p style="margin:14px 0 0;font-size:11px;color:rgba(255,255,255,.35)">© 2026 Uplyncio. All rights reserved.</p>
  </td></tr>
</table>
</td></tr></table>
</body></html>`;
  return { subject, html };
}
