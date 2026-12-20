import { setCors, checkBodySize, apiError, getIp, rateLimit, sanitize, setApiHeaders, isSuspicious } from './_security.js';
import {
  sendBuyerOrderPlaced, sendBuyerOrderAccepted, sendBuyerOrderDelivered,
  sendBuyerOrderCancelled, sendBuyerOrderRejected, sendBuyerOrderInvoice,
  sendPublisherNewOrder, sendPublisherOrderComplete, sendPublisherOrderCancelled
} from './_email.js';

const SB = process.env.SUPABASE_URL;
const KEY = process.env.SUPABASE_SECRET_KEY;

function h() {
  return { 'apikey': KEY, 'Authorization': `Bearer ${KEY}`, 'Content-Type': 'application/json', 'Prefer': 'return=representation' };
}
// Store in-app notification in Supabase
async function notify(userId, title, message, type='info') {
  if(!SB || !KEY || !userId) return;
  try {
    await fetch(`${SB}/rest/v1/notifications`, {
      method: 'POST', headers: h(),
      body: JSON.stringify({ user_id: userId, title, message, type, read: false, created_at: new Date().toISOString() })
    });
  } catch(e) { console.warn('Notification insert error:', e.message); }
}
async function sb(path, method='GET', body=null) {
  const r = await fetch(`${SB}/rest/v1/${path}`, { method, headers: h(), body: body ? JSON.stringify(body) : null });
  const d = await r.json().catch(()=>({}));
  return { ok: r.ok, data: d };
}
function fmt(d){ return new Date(d||Date.now()).toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'}); }
// ONE order ID everywhere: UPL-YYYY-NNNNN (Bilal, 16 Dec 2026).
// Never generate an ORD-style ID again.
function uplFallbackId(){ return 'UPL-' + new Date().getFullYear() + '-' + String(10483 + Math.floor(Math.random()*80000)).padStart(5,'0'); }
async function nextOrderId(){
  try {
    const r = await fetch(`${SB}/rest/v1/rpc/next_order_tracking_id`, { method:'POST', headers:h(), body:'{}' });
    if (r.ok) { const v = await r.json(); if (typeof v==='string' && /^UPL-\d{4}-\d+$/.test(v)) return v; }
  } catch(e) {}
  return uplFallbackId();
}
// Display ID for titles, templates, notifications and dashboards:
// the UPL ID from whichever field carries it.
function dispId(o){
  if(!o) return '';
  const m = [o.tracking_id,o.order_id,o.id].join(' ').match(/UPL-\d{4}-\d+/i);
  return m ? m[0].toUpperCase() : String(o.tracking_id||o.order_id||o.id||'');
}
// Look an order up by the one UPL ID (also accepts a legacy order_id value
// so old rows keep working); patches always target the row's real order_id.
async function findOrder(id){
  let { data } = await sb('orders?order_id=eq.'+encodeURIComponent(id)+'&select=*');
  if (Array.isArray(data)&&data[0]) return data[0];
  ({ data } = await sb('orders?tracking_id=eq.'+encodeURIComponent(id)+'&select=*'));
  return (Array.isArray(data)&&data[0]) ? data[0] : null;
}
function invNum(){ return 'INV-' + new Date().getFullYear() + '-' + Date.now().toString().slice(-6); }
// ── ORDER FLOW RULES (Bilal, 16 Dec 2026) ──
// Acceptance: publisher has 3 days to accept, else auto-reject + buyer refund.
// In Progress: after accepting, publisher has 10 more days; reminder at day 7;
// not delivered by day 10 = auto-reject + refund.
// Delivery: live link is checked (client link + exact anchor) before Approval.
// Improvement: buyer may request max 3 improvements. Guarantee: link recover
// responsibility for 12 months after completion.
const DAY = 86400000, ACCEPT_DAYS = 3, DELIVER_DAYS = 10, REMIND_DAYS = 7, MAX_IMPROVEMENTS = 3, GUARANTEE_DAYS = 365;
function plusDays(d, n){ return new Date(new Date(d).getTime() + n*DAY).toISOString(); }
async function refundBuyer(o){
  if (!o.buyer_id) return;
  const br = await sb('users?id=eq.'+o.buyer_id+'&select=balance,reserved');
  if (Array.isArray(br.data)&&br.data[0]) {
    const u=br.data[0];
    await sb('users?id=eq.'+o.buyer_id,'PATCH',{ balance:parseFloat(u.balance||0)+parseFloat(o.price||0), reserved:Math.max(0,parseFloat(u.reserved||0)-parseFloat(o.price||0)) });
  }
}
async function autoReject(o, reason){
  await sb('orders?order_id=eq.'+o.order_id,'PATCH',{ status:'Rejected', rejection_reason:reason, updated_at:new Date().toISOString() });
  await refundBuyer(o);
  sendBuyerOrderRejected({ to:o.buyer_email, name:o.buyer_name, orderId:dispId(o), siteUrl:o.site_url, reason, price:o.price }).catch(()=>{});
  notify(o.buyer_id, 'Order Auto-Rejected', 'Your order '+dispId(o)+' for '+o.site_url+' was auto-rejected: '+reason+' $'+o.price+' refunded to your balance.', 'warning').catch(()=>{});
  if (o.publisher_id) notify(o.publisher_id, 'Order Auto-Rejected', 'Order '+dispId(o)+' for '+o.site_url+' was auto-rejected: '+reason, 'warning').catch(()=>{});
  if (o.publisher_email) sendPublisherOrderCancelled({ to:o.publisher_email, name:o.publisher_name, orderId:dispId(o), siteUrl:o.site_url, reason, price:o.publisher_price||o.price }).catch(()=>{});
}
// Sweep deadlines. Runs on a daily cron and lazily whenever orders are listed.
async function sweepDeadlines(){
  const out = { autoRejectedAcceptance:0, autoRejectedDelivery:0, reminders:0 };
  try {
    const now = Date.now();
    const { data: pend } = await sb('orders?status=eq.Pending&select=*&limit=200');
    for (const o of (Array.isArray(pend)?pend:[])) {
      const start = new Date(o.created_at||now).getTime();
      if (now - start > ACCEPT_DAYS*DAY) { await autoReject(o, 'Publisher did not accept within 3 days'); out.autoRejectedAcceptance++; }
    }
    for (const st of ['Accepted','In Progress','Revision Requested']) {
      const { data } = await sb('orders?status=eq.'+encodeURIComponent(st)+'&select=*&limit=200');
      for (const o of (Array.isArray(data)?data:[])) {
        const acc = new Date(o.accepted_at||o.created_at||now).getTime();
        const age = now - acc;
        if (age > DELIVER_DAYS*DAY) { await autoReject(o, 'Publisher did not deliver the live link within 10 days of accepting'); out.autoRejectedDelivery++; }
        else if (age >= REMIND_DAYS*DAY && !o.reminder_sent_at) {
          const daysLeft = Math.max(1, Math.ceil((DELIVER_DAYS*DAY-age)/DAY));
          await sb('orders?order_id=eq.'+o.order_id,'PATCH',{ reminder_sent_at:new Date().toISOString(), updated_at:new Date().toISOString() }).catch(()=>{});
          if (o.publisher_id) notify(o.publisher_id, '⏰ Order Deadline Reminder', 'Your order '+dispId(o)+' for '+o.site_url+' is still incomplete. Please complete it as soon as possible — it will be auto-rejected in '+daysLeft+' day(s) if the live link is not submitted.', 'warning').catch(()=>{});
          out.reminders++;
        }
      }
    }
  } catch(e) { console.warn('sweepDeadlines:', e.message); }
  return out;
}
function normUrl(u){
  try { const x=new URL(u); return (x.hostname.replace(/^www\./,'')+x.pathname.replace(/\/+$/,'')).toLowerCase(); }
  catch(e){ return String(u||'').trim().toLowerCase().replace(/^https?:\/\//,'').replace(/^www\./,'').replace(/\/+$/,''); }
}
function normText(t){ return String(t||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/gi,' ').replace(/&amp;/gi,'&').replace(/\s+/g,' ').trim().toLowerCase(); }
// Check the published page really contains the client's link with the exact anchor.
async function verifyLiveLink(liveUrl, targetUrl, anchorText){
  const problems = [];
  let html = '';
  try {
    const r = await fetch(liveUrl, { redirect:'follow', signal:AbortSignal.timeout(12000), headers:{ 'User-Agent':'Mozilla/5.0 (compatible; UplyncioLinkCheck/1.0)' } });
    if (!r.ok) return { ok:false, problems:['The published URL could not be opened (HTTP '+r.status+'). Please check the URL is live and public, then try again.'] };
    html = await r.text();
  } catch(e) {
    return { ok:false, problems:['We could not open this URL to verify it ('+(e.message||'network error')+'). Please make sure the article is live and publicly accessible, then try again.'] };
  }
  const anchors = [];
  const re = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi; let m;
  while ((m = re.exec(html)) !== null) {
    const hrefM = /href\s*=\s*["']([^"']+)["']/i.exec(m[1]);
    if (hrefM) anchors.push({ href:hrefM[1], text:normText(m[2]), rel:(/rel\s*=\s*["']([^"']*)["']/i.exec(m[1])||[])[1]||'' });
  }
  const wantUrl = normUrl(targetUrl), wantAnchor = normText(anchorText);
  const toTarget = anchors.filter(a => normUrl(a.href) === wantUrl);
  if (!toTarget.length) problems.push('Client link is missing: no link to '+targetUrl+' was found in this article. Please add the client link first, then send for approval.');
  else if (wantAnchor && !toTarget.some(a => a.text === wantAnchor)) {
    problems.push('Anchor text is wrong: the link to '+targetUrl+' uses "'+(toTarget[0].text||'(no text)')+'" but the client anchor is "'+anchorText+'". Please fix the anchor text exactly, then send for approval.');
  }
  return { ok: problems.length===0, problems };
}

export default async function handler(req, res) {
  setCors(req, res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  const ip = getIp(req);
  if (rateLimit('ord:'+ip, 60, 60000)) return apiError(res, 429, 'Too many requests.');

  try {
    const { resource, action } = req.query;

    // CAMPAIGNS
    if (resource === 'campaigns') {
      if (req.method === 'GET') {
        const { buyer_id } = req.query;
        let url = 'campaigns?select=*&order=created_at.desc';
        if (buyer_id) url += '&buyer_id=eq.'+buyer_id;
        const { data } = await sb(url);
        return res.status(200).json({ success: true, campaigns: Array.isArray(data)?data:[] });
      }
      if (req.method === 'POST') {
        const b = req.body||{};
        const cid = b.campaign_id||('CMP'+Math.floor(10000+Math.random()*90000));
        const { data, ok } = await sb('campaigns','POST',{...b, campaign_id:cid, created_at:new Date().toISOString()});
        return res.status(200).json({ success:ok, campaign:Array.isArray(data)?data[0]:data });
      }
      if (req.method === 'PATCH') {
        const { campaign_id } = req.query;
        const { data,ok } = await sb('campaigns?campaign_id=eq.'+encodeURIComponent(campaign_id),'PATCH',{...req.body, updated_at:new Date().toISOString()});
        return res.status(200).json({ success:ok, campaign:Array.isArray(data)?data[0]:data });
      }
      if (req.method === 'DELETE') {
        const { campaign_id } = req.query;
        await sb('campaigns?campaign_id=eq.'+encodeURIComponent(campaign_id),'DELETE');
        return res.status(200).json({ success:true });
      }
    }

    // DEADLINE SWEEP (daily cron + manual) — 3d acceptance / 7d reminder / 10d delivery
    if (action === 'sweep') {
      const result = await sweepDeadlines();
      return res.status(200).json({ success:true, ...result });
    }

    // GET ORDERS
    if (req.method === 'GET' && !action && !resource) {
      await sweepDeadlines();
      const { buyer_id, publisher_id, order_id, status, limit=100 } = req.query;
      let url = 'orders?select=*&limit='+limit+'&order=created_at.desc';
      if (buyer_id) url += '&buyer_id=eq.'+buyer_id;
      if (publisher_id) url += '&publisher_id=eq.'+publisher_id;
      if (order_id) url += '&order_id=eq.'+order_id;
      if (status) url += '&status=eq.'+encodeURIComponent(status);
      const { data } = await sb(url);
      return res.status(200).json({ success:true, orders:Array.isArray(data)?data:[] });
    }

    // PLACE ORDER
    if (action === 'place') {
      const b = req.body||{};
      if (!b.buyer_id||!b.site_url||!b.target_url||!b.anchor_text||!b.price)
        return apiError(res,400,'Missing required fields');
      const deadline = new Date(Date.now()+(parseInt(b.tat||7))*86400000).toISOString();
      const suppliedId = String(b.tracking_id || b.order_id || '');
      const singleOrderId = /^UPL-\d{4}-\d+$/i.test(suppliedId) ? suppliedId.toUpperCase() : await nextOrderId();
      const order = {
        order_id:singleOrderId, tracking_id:singleOrderId, buyer_id:b.buyer_id, buyer_email:b.buyer_email||'',
        buyer_name:b.buyer_name||'Buyer', publisher_id:b.publisher_id||'',
        publisher_email:b.publisher_email||'', publisher_name:b.publisher_name||'Publisher',
        site_url:b.site_url, site_da:parseInt(b.site_da)||0, site_dr:parseInt(b.site_dr)||0,
        target_url:b.target_url, anchor_text:b.anchor_text, service_type:b.service_type||'Guest Post',
        article_content:b.article_content||'', article_type:b.article_type||'buyer_provided',
        price:parseFloat(b.price)||0, publisher_price:parseFloat(b.publisher_price)||0,
        requirements:b.requirements||'', status:'Pending', campaign_id:b.campaign_id||null,
        deadline:plusDays(Date.now(), ACCEPT_DAYS), acceptance_deadline:plusDays(Date.now(), ACCEPT_DAYS),
        improvement_count:0, invoice_number:invNum(), created_at:new Date().toISOString(), updated_at:new Date().toISOString()
      };
      let { data,ok } = await sb('orders','POST',order);
      if (!ok) { const o2={...order}; delete o2.acceptance_deadline; delete o2.improvement_count; delete o2.tracking_id; ({ data,ok } = await sb('orders','POST',o2)); }
      if (!ok) return apiError(res,500,'Failed to create order');
      // Deduct buyer balance
      if (b.buyer_id) {
        const br = await sb('users?id=eq.'+b.buyer_id+'&select=balance,reserved');
        if (Array.isArray(br.data)&&br.data[0]) {
          const u=br.data[0];
          await sb('users?id=eq.'+b.buyer_id,'PATCH',{ balance:Math.max(0,parseFloat(u.balance||0)-order.price), reserved:parseFloat(u.reserved||0)+order.price });
        }
      }
      // Emails + In-app notifications
      sendBuyerOrderPlaced({ to:b.buyer_email, name:b.buyer_name, orderId:order.order_id, siteUrl:order.site_url, siteDA:order.site_da, siteDR:order.site_dr, price:order.price, anchorText:order.anchor_text, targetUrl:order.target_url, deadline:fmt(deadline) }).catch(()=>{});
      if (b.publisher_email) sendPublisherNewOrder({ to:b.publisher_email, name:b.publisher_name, orderId:order.order_id, siteUrl:order.site_url, buyerName:b.buyer_name, price:order.publisher_price, anchorText:order.anchor_text, targetUrl:order.target_url, deadline:fmt(deadline), requirements:order.requirements }).catch(()=>{});
      sendBuyerOrderInvoice({ to:b.buyer_email, name:b.buyer_name, invoiceNum:order.invoice_number, date:fmt(new Date()), orderId:order.order_id, siteUrl:order.site_url, siteDA:order.site_da, siteDR:order.site_dr, serviceType:order.service_type, anchorText:order.anchor_text, targetUrl:order.target_url, subtotal:order.price, platformFee:0, total:order.price }).catch(()=>{});
      // In-app notifications
      notify(b.buyer_id, 'Order Placed', 'Your order '+order.order_id+' for '+order.site_url+' has been placed ($'+order.price+')', 'order').catch(()=>{});
      if(order.publisher_id) notify(order.publisher_id, 'New Order', 'New order '+order.order_id+' on '+order.site_url+' from '+b.buyer_name, 'order').catch(()=>{});
      return res.status(200).json({ success:true, order:Array.isArray(data)?data[0]:data });
    }

    // ACCEPT
    if (action === 'accept') {
      const { order_id } = req.query;
      const o = await findOrder(order_id);
      if (!o) return apiError(res,404,'Order not found');
      if (o.status !== 'Pending') return apiError(res,409,'Order is not waiting for acceptance (status: '+o.status+')');
      if (Date.now() - new Date(o.created_at).getTime() > ACCEPT_DAYS*DAY) {
        await autoReject(o, 'Publisher did not accept within 3 days');
        return apiError(res,410,'Acceptance time is over — this order was auto-rejected after 3 days and the buyer was refunded.');
      }
      const deliveryDeadline = plusDays(Date.now(), DELIVER_DAYS);
      let acc = await sb('orders?order_id=eq.'+encodeURIComponent(o.order_id),'PATCH',{ status:'In Progress', accepted_at:new Date().toISOString(), deadline:deliveryDeadline, delivery_deadline:deliveryDeadline, updated_at:new Date().toISOString() });
      if (!acc.ok) await sb('orders?order_id=eq.'+encodeURIComponent(o.order_id),'PATCH',{ status:'In Progress', accepted_at:new Date().toISOString(), deadline:deliveryDeadline, updated_at:new Date().toISOString() });
      sendBuyerOrderAccepted({ to:o.buyer_email, name:o.buyer_name, orderId:dispId(o), siteUrl:o.site_url, publisherName:o.publisher_name, deadline:fmt(deliveryDeadline) }).catch(()=>{});
      notify(o.buyer_id, 'Order Accepted', o.publisher_name+' accepted your order '+dispId(o)+' for '+o.site_url, 'success').catch(()=>{});
      return res.status(200).json({ success:true });
    }

    // REJECT
    if (action === 'reject') {
      const { order_id } = req.query;
      const b = req.body||{};
      const o = await findOrder(order_id);
      if (!o) return apiError(res,404,'Order not found');
      await sb('orders?order_id=eq.'+encodeURIComponent(o.order_id),'PATCH',{ status:'Rejected', rejection_reason:b.reason||'Publisher rejected', updated_at:new Date().toISOString() });
      // Refund
      if (o.buyer_id) {
        const br = await sb('users?id=eq.'+o.buyer_id+'&select=balance,reserved');
        if (Array.isArray(br.data)&&br.data[0]) {
          const u=br.data[0];
          await sb('users?id=eq.'+o.buyer_id,'PATCH',{ balance:parseFloat(u.balance||0)+o.price, reserved:Math.max(0,parseFloat(u.reserved||0)-o.price) });
        }
      }
      sendBuyerOrderRejected({ to:o.buyer_email, name:o.buyer_name, orderId:dispId(o), siteUrl:o.site_url, reason:b.reason||'Publisher rejected', price:o.price }).catch(()=>{});
      notify(o.buyer_id, "Order Rejected", "Your order "+dispId(o)+" for "+o.site_url+" was rejected. $"+o.price+" refunded.", "warning").catch(()=>{});
      return res.status(200).json({ success:true });
    }

    // DELIVER
    if (action === 'deliver') {
      const { order_id } = req.query;
      const b = req.body||{};
      if (!b.live_url) return apiError(res,400,'live_url required');
      const o = await findOrder(order_id);
      if (!o) return apiError(res,404,'Order not found');
      // System checks the live article: client link + exact anchor must be present.
      const check = await verifyLiveLink(b.live_url, o.target_url, o.anchor_text);
      if (!check.ok) return res.status(422).json({ success:false, verified:false, problems:check.problems, error:check.problems[0] });
      await sb('orders?order_id=eq.'+encodeURIComponent(o.order_id),'PATCH',{ status:'Delivered', live_url:b.live_url, delivery_note:b.note||'', delivered_at:new Date().toISOString(), updated_at:new Date().toISOString() });
      sendBuyerOrderDelivered({ to:o.buyer_email, name:o.buyer_name, orderId:dispId(o), siteUrl:o.site_url, liveUrl:b.live_url, publisherName:o.publisher_name }).catch(()=>{});
      notify(o.buyer_id, "Order Delivered — Link Live", "Your order "+dispId(o)+" for "+o.site_url+" is live: "+b.live_url+" — please check it in your dashboard and approve it, or request an improvement.", "success").catch(()=>{});
      return res.status(200).json({ success:true, verified:true });
    }

    // CONFIRM DELIVERY → release payment
    if (action === 'confirm') {
      const { order_id } = req.query;
      const b = req.body||{};
      const o = await findOrder(order_id);
      if (!o) return apiError(res,404,'Order not found');
      await sb('orders?order_id=eq.'+encodeURIComponent(o.order_id),'PATCH',{ status:'Completed', confirmed_at:new Date().toISOString(), link_guarantee_until:new Date(Date.now()+GUARANTEE_DAYS*86400000).toISOString(), link_status:'Live', updated_at:new Date().toISOString() });
      // Pay publisher
      if (o.publisher_id) {
        const pr = await sb('users?id=eq.'+o.publisher_id+'&select=balance,total_earned,completed_orders');
        if (Array.isArray(pr.data)&&pr.data[0]) {
          const u=pr.data[0]; const earn=o.publisher_price||Math.round(o.price*0.75);
          await sb('users?id=eq.'+o.publisher_id,'PATCH',{ balance:parseFloat(u.balance||0)+earn, total_earned:parseFloat(u.total_earned||0)+earn, completed_orders:parseInt(u.completed_orders||0)+1, orders_completed:parseInt(u.orders_completed||0)+1 });
        }
      }
      // Clear buyer escrow
      if (o.buyer_id) {
        const br = await sb('users?id=eq.'+o.buyer_id+'&select=reserved');
        if (Array.isArray(br.data)&&br.data[0]) await sb('users?id=eq.'+o.buyer_id,'PATCH',{ reserved:Math.max(0,parseFloat(br.data[0].reserved||0)-o.price) });
      }
      sendPublisherOrderComplete({ to:o.publisher_email, name:o.publisher_name, orderId:dispId(o), siteUrl:o.site_url, price:o.publisher_price||o.price, liveUrl:o.live_url }).catch(()=>{});
      notify(o.publisher_id, "Payment Released", "Order "+dispId(o)+" completed! $"+(o.publisher_price||o.price)+" added to your balance.", "success").catch(()=>{});
      // Save review
      if (b.rating) await sb('reviews','POST',{ order_id, buyer_id:o.buyer_id, publisher_id:o.publisher_id, site_url:o.site_url, rating:parseInt(b.rating)||5, review:b.review||'', created_at:new Date().toISOString() }).catch(()=>{});
      return res.status(200).json({ success:true });
    }

    // REVISION
    if (action === 'revision') {
      const { order_id } = req.query;
      const b = req.body||{};
      const o = await findOrder(order_id);
      if (!o) return apiError(res,404,'Order not found');
      const used = parseInt(o.improvement_count||0);
      if (used >= MAX_IMPROVEMENTS) return apiError(res,403,'Improvement limit reached — the publisher is responsible for up to 3 improvements on this order, and all 3 have been used.');
      let rv = await sb('orders?order_id=eq.'+encodeURIComponent(o.order_id),'PATCH',{ status:'Revision Requested', revision_note:b.note||'', improvement_count:used+1, updated_at:new Date().toISOString() });
      if (!rv.ok) await sb('orders?order_id=eq.'+encodeURIComponent(o.order_id),'PATCH',{ status:'Revision Requested', revision_note:b.note||'', updated_at:new Date().toISOString() });
      if (o.publisher_id) notify(o.publisher_id, '📝 Improvement Requested ('+(used+1)+'/3)', 'Client requested an improvement on order '+dispId(o)+' for '+o.site_url+': '+(b.note||'Please check the order.'), 'warning').catch(()=>{});
      return res.status(200).json({ success:true, improvement_count:used+1, improvements_left:MAX_IMPROVEMENTS-(used+1) });
    }

    // DISPUTE
    if (action === 'dispute') {
      const { order_id } = req.query;
      const b = req.body||{};
      await sb('orders?order_id=eq.'+encodeURIComponent(o.order_id),'PATCH',{ status:'Disputed', dispute_reason:b.reason||'', dispute_opened_at:new Date().toISOString(), updated_at:new Date().toISOString() });
      return res.status(200).json({ success:true });
    }

    // CANCEL
    if (action === 'cancel') {
      const { order_id } = req.query;
      const b = req.body||{};
      const o = await findOrder(order_id);
      if (!o) return apiError(res,404,'Order not found');
      await sb('orders?order_id=eq.'+encodeURIComponent(o.order_id),'PATCH',{ status:'Cancelled', cancel_reason:b.reason||'', updated_at:new Date().toISOString() });
      if (o.buyer_id&&o.status!=='Completed') {
        const br = await sb('users?id=eq.'+o.buyer_id+'&select=balance,reserved');
        if (Array.isArray(br.data)&&br.data[0]) {
          const u=br.data[0];
          await sb('users?id=eq.'+o.buyer_id,'PATCH',{ balance:parseFloat(u.balance||0)+o.price, reserved:Math.max(0,parseFloat(u.reserved||0)-o.price) });
        }
      }
      sendBuyerOrderCancelled({ to:o.buyer_email, name:o.buyer_name, orderId:dispId(o), siteUrl:o.site_url, reason:b.reason, price:o.price }).catch(()=>{});
      notify(o.buyer_id, "Order Cancelled", "Order "+dispId(o)+" for "+o.site_url+" has been cancelled. $"+o.price+" refunded.", "warning").catch(()=>{});
      return res.status(200).json({ success:true });
    }

    // REVIEWS
    if (resource === 'reviews') {
      if (req.method==='GET') {
        const { publisher_id, buyer_id, site_url } = req.query;
        let url = 'reviews?select=*&order=created_at.desc&limit=50';
        if (publisher_id) url += '&publisher_id=eq.'+publisher_id;
        if (buyer_id) url += '&buyer_id=eq.'+buyer_id;
        if (site_url) url += '&site_url=eq.'+encodeURIComponent(site_url);
        const { data } = await sb(url);
        const revs = Array.isArray(data)?data:[];
        const avg = revs.length?revs.reduce((s,r)=>s+(r.rating||5),0)/revs.length:5;
        return res.status(200).json({ success:true, reviews:revs, avgRating:Math.round(avg*10)/10, count:revs.length });
      }
      if (req.method==='POST') {
        const { data,ok } = await sb('reviews','POST',{...req.body, created_at:new Date().toISOString()});
        return res.status(200).json({ success:ok, review:Array.isArray(data)?data[0]:data });
      }
    }

    // WITHDRAWALS
    if (resource === 'withdraw') {
      if (req.method==='POST') {
        const b = req.body||{};
        if (!b.publisher_id||!b.amount||!b.method) return apiError(res,400,'publisher_id, amount, method required');
        const amount = parseFloat(b.amount);
        if (amount < 20) return apiError(res,400,'Minimum withdrawal is $20');
        const pr = await sb('users?id=eq.'+b.publisher_id+'&select=balance');
        if (!Array.isArray(pr.data)||!pr.data[0]) return apiError(res,404,'Publisher not found');
        const balance = parseFloat(pr.data[0].balance||0);
        if (balance < amount) return apiError(res,400,'Insufficient balance');
        const fee = parseFloat((amount*(b.method==='paypal'?0.075:0.095)).toFixed(2));
        const net = parseFloat((amount-fee).toFixed(2));
        const { data,ok } = await sb('withdrawals','POST',{ publisher_id:b.publisher_id, amount, fee, net_amount:net, method:b.method, account_details:b.account_details||'', status:'Pending', created_at:new Date().toISOString() });
        if (!ok) return apiError(res,500,'Failed to create withdrawal');
        await sb('users?id=eq.'+b.publisher_id,'PATCH',{ balance:parseFloat((balance-amount).toFixed(2)) });
        return res.status(200).json({ success:true, withdrawal:Array.isArray(data)?data[0]:data, net, fee });
      }
      if (req.method==='GET') {
        const { publisher_id } = req.query;
        const { data } = await sb('withdrawals?publisher_id=eq.'+publisher_id+'&order=created_at.desc&limit=20');
        return res.status(200).json({ success:true, withdrawals:Array.isArray(data)?data:[] });
      }
    }

    // LINK MONITORING
    if (resource === 'links') {
      if (req.method==='GET') {
        const { buyer_id } = req.query;
        const { data } = await sb('orders?buyer_id=eq.'+buyer_id+'&status=eq.Completed&select=order_id,site_url,live_url,target_url,anchor_text,confirmed_at,link_guarantee_until,link_status&order=confirmed_at.desc');
        return res.status(200).json({ success:true, links:Array.isArray(data)?data:[] });
      }
      if (req.method==='POST') {
        const { order_id, live_url } = req.body||{};
        if (!live_url) return apiError(res,400,'live_url required');
        try {
          const odRow = await findOrder(order_id); const od = odRow ? [odRow] : [];
          const o = Array.isArray(od)?od[0]:null;
          let alive = false, status = 0, problems = [];
          if (o && o.target_url) { const c = await verifyLiveLink(live_url, o.target_url, o.anchor_text); alive = c.ok; problems = c.problems; }
          else { const r = await fetch(live_url,{ method:'HEAD', signal:AbortSignal.timeout(8000), redirect:'follow' }); alive = r.ok||r.status<500; status = r.status; }
          await sb('orders?order_id=eq.'+encodeURIComponent(o.order_id),'PATCH',{ link_status:alive?'Live':'Down', link_last_checked:new Date().toISOString() });
          // 12-month guarantee: publisher must recover a removed link.
          const inGuarantee = o && o.link_guarantee_until && new Date(o.link_guarantee_until).getTime() > Date.now();
          if (!alive && inGuarantee && o.publisher_id) notify(o.publisher_id, '⚠️ Link Removed — Recover It', 'The link for order '+dispId(o)+' on '+o.site_url+' is no longer live. You are responsible for recovering it within the 12-month guarantee (until '+fmt(o.link_guarantee_until)+'). '+(problems[0]||''), 'warning').catch(()=>{});
          return res.status(200).json({ success:true, alive, status, problems, in_guarantee:!!inGuarantee });
        } catch(e) {
          await sb('orders?order_id=eq.'+encodeURIComponent(o.order_id),'PATCH',{ link_status:'Unknown', link_last_checked:new Date().toISOString() });
          return res.status(200).json({ success:true, alive:false });
        }
      }
    }

    // ADMIN
    // ── BUYER ACTIVITY TRACKING ──
    if (resource === 'track') {
      const { buyer_id, query } = req.query;
      if (buyer_id && query) {
        try {
          const { data: user } = await sb('users?id=eq.'+encodeURIComponent(buyer_id)+'&select=id,search_history');
          if (Array.isArray(user) && user[0]) {
            var history = [];
            try { history = JSON.parse(user[0].search_history || '[]'); } catch(e) { history = []; }
            history.unshift({ query, time: new Date().toISOString() });
            if (history.length > 50) history = history.slice(0, 50);
            await sb('users?id=eq.'+encodeURIComponent(buyer_id), 'PATCH', { search_history: JSON.stringify(history), last_active: new Date().toISOString() });
          }
        } catch(e) {}
      }
      return res.status(200).json({ success: true });
    }

    if (resource === 'admin') {
      const k = req.headers['x-admin-key'];
      if (!k) return apiError(res,403,'Unauthorized');
      // Verify: either direct ADMIN_SECRET_KEY match, or validate session token
      const adminSecret = process.env.ADMIN_SECRET_KEY;
      const adminPwd = process.env.ADMIN_PASSWORD;
      let authorized = false;
      // Direct key match (for server-to-server)
      if (adminSecret && k === adminSecret) authorized = true;
      // Session token match: re-derive expected token from admin password
      if (!authorized && adminPwd) {
        const enc = new TextEncoder();
        const buf = enc.encode(adminPwd + '_admin_token_salt_2026');
        const hashBuf = await crypto.subtle.digest('SHA-256', buf);
        const expectedToken = Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2,'0')).join('');
        if (k === expectedToken) authorized = true;
      }
      if (!authorized) return apiError(res,403,'Unauthorized');

      if (action === 'stats') {
        // Use count queries for accurate totals (not limited by 1000 row default)
        async function getCount(table, filter) {
          const url = `${SB}/rest/v1/${table}?select=id${filter?'&'+filter:''}&limit=0`;
          const r = await fetch(url, { method: 'HEAD', headers: { ...h(), 'Prefer': 'count=exact' } });
          const range = r.headers.get('content-range') || '*/0';
          return parseInt(range.split('/')[1]) || 0;
        }
        const [totalOrders,pendingOrders,completedOrders,disputedOrders,totalUsers,buyers,publishers,totalSites,liveSites,pendingSites] = await Promise.all([
          getCount('orders'),
          getCount('orders','status=eq.Pending'),
          getCount('orders','status=eq.Completed'),
          getCount('orders','status=eq.Disputed'),
          getCount('users'),
          getCount('users','role=eq.buyer'),
          getCount('users','role=eq.publisher'),
          getCount('publisher_sites'),
          getCount('publisher_sites','status=eq.Live'),
          getCount('publisher_sites','status=eq.Pending%20Review')
        ]);
        // Get revenue and ratings (these need actual data, small result sets)
        const [ords,wds,revs] = await Promise.all([
          sb('orders?select=price&status=eq.Completed&limit=10000'),
          sb('withdrawals?select=status,net_amount&limit=1000'),
          sb('reviews?select=rating&limit=1000')
        ]);
        const os=Array.isArray(ords.data)?ords.data:[];
        const ws=Array.isArray(wds.data)?wds.data:[];
        const rs=Array.isArray(revs.data)?revs.data:[];
        return res.status(200).json({ success:true, stats:{
          totalOrders, pendingOrders, completedOrders, disputedOrders,
          totalRevenue:parseFloat(os.reduce((s,o)=>s+parseFloat(o.price||0),0).toFixed(2)),
          totalUsers, buyers, publishers,
          totalSites, liveSites, pendingSites,
          pendingWithdrawals:parseFloat(ws.filter(w=>w.status==='Pending').reduce((s,w)=>s+parseFloat(w.net_amount||0),0).toFixed(2)),
          avgRating:rs.length?Math.round(rs.reduce((s,r)=>s+(r.rating||5),0)/rs.length*10)/10:5
        }});
      }
      if (action==='resolve_dispute') {
        const { order_id } = req.query; const { winner,note } = req.body||{};
        const o = await findOrder(order_id);
        if (!o) return apiError(res,404,'Order not found');
        await sb('orders?order_id=eq.'+encodeURIComponent(o.order_id),'PATCH',{ status:winner==='buyer'?'Refunded':'Completed', dispute_resolution:note||'', dispute_resolved_at:new Date().toISOString(), updated_at:new Date().toISOString() });
        if (winner==='buyer'&&o.buyer_id) {
          const br=await sb('users?id=eq.'+o.buyer_id+'&select=balance,reserved');
          if (Array.isArray(br.data)&&br.data[0]) { const u=br.data[0]; await sb('users?id=eq.'+o.buyer_id,'PATCH',{ balance:parseFloat(u.balance||0)+o.price, reserved:Math.max(0,parseFloat(u.reserved||0)-o.price) }); }
        }
        return res.status(200).json({ success:true });
      }
      if (action==='approve_withdrawal') {
        const { withdrawal_id } = req.query;
        await sb('withdrawals?id=eq.'+withdrawal_id,'PATCH',{ status:'Paid', paid_at:new Date().toISOString() });
        return res.status(200).json({ success:true });
      }
      if (action==='all_orders') {
        const { status,limit=50,offset=0 } = req.query;
        let url = 'orders?select=*&order=created_at.desc&limit='+limit+'&offset='+offset;
        if (status) url += '&status=eq.'+status;
        const { data } = await sb(url);
        return res.status(200).json({ success:true, orders:Array.isArray(data)?data:[] });
      }
      if (action==='all_users') {
        const { data } = await sb('users?select=*&order=created_at.desc&limit=200');
        return res.status(200).json({ success:true, users:Array.isArray(data)?data:[] });
      }
      if (action==='publisher_sites') {
        const { publisher_id } = req.query;
        if (!publisher_id) return apiError(res, 400, 'Missing publisher_id');
        const { data } = await sb('publisher_sites?publisher_id=eq.'+encodeURIComponent(publisher_id)+'&select=domain,da,dr,price,status&order=da.desc&limit=50');
        return res.status(200).json({ success:true, sites:Array.isArray(data)?data:[] });
      }
      if (action==='top_sites') {
        const { data } = await sb('publisher_sites?select=domain,da,price,publisher_name,status&status=eq.Live&order=da.desc&limit=50');
        return res.status(200).json({ success:true, sites:Array.isArray(data)?data:[] });
      }
      if (action==='buyer_activity') {
        const { buyer_id } = req.query;
        if (!buyer_id) return apiError(res, 400, 'Missing buyer_id');
        const { data } = await sb('users?id=eq.'+encodeURIComponent(buyer_id)+'&select=search_history,last_active');
        var activity = [];
        if (Array.isArray(data) && data[0] && data[0].search_history) {
          try { activity = JSON.parse(data[0].search_history); } catch(e) {}
        }
        return res.status(200).json({ success: true, activity, lastActive: data?.[0]?.last_active });
      }
      if (action==='all_withdrawals') {
        const { data } = await sb('withdrawals?select=*&order=created_at.desc&limit=100');
        return res.status(200).json({ success:true, withdrawals:Array.isArray(data)?data:[] });
      }
    }

    return apiError(res, 404, 'Unknown action');
  } catch(e) {
    console.error('Orders API:', e.message);
    return apiError(res, 500, 'Server error');
  }
}
