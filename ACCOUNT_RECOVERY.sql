-- Uplyncio account recovery + inactivity rules (run once in Supabase SQL Editor)
-- Chatbot flow: registered email -> Buyer/Publisher -> 6-digit code by email
-- -> paste code in chat -> secure password-reset link / account reactivated.
-- Codes are stored HASHED only, expire in 10 minutes, max 5 attempts,
-- max 3 codes per email per hour. Passwords are never handled in chat.

create extension if not exists pgcrypto;

create table if not exists public.account_recovery_codes (
  id bigint generated always as identity primary key,
  email text not null,
  role text not null check (role in ('buyer','publisher')),
  purpose text not null check (purpose in ('password','reactivate')),
  code_hash text not null,
  attempts int not null default 0,
  used_at timestamptz,
  expires_at timestamptz not null default now() + interval '10 minutes',
  created_at timestamptz not null default now()
);
create index if not exists arc_email_idx on public.account_recovery_codes (lower(email), purpose, created_at desc);
alter table public.account_recovery_codes enable row level security;
-- No policies: only the SECURITY DEFINER functions below can touch this table.

create table if not exists public.account_activity (
  email text primary key,
  last_login_at timestamptz not null default now(),
  status text not null default 'active' check (status in ('active','restricted')),
  restricted_at timestamptz,
  updated_at timestamptz not null default now()
);
alter table public.account_activity enable row level security;

-- Request a code. Always returns ok (no account enumeration).
-- A code email is queued only if the email exists in auth.users with that role.
create or replace function public.request_account_code(p_email text, p_role text, p_purpose text)
returns jsonb language plpgsql security definer set search_path = public, auth as $$
declare
  v_email text := lower(trim(p_email));
  v_user auth.users%rowtype;
  v_code text;
  v_recent int;
begin
  if p_role not in ('buyer','publisher') or p_purpose not in ('password','reactivate') then
    return jsonb_build_object('ok', true);
  end if;
  select count(*) into v_recent from public.account_recovery_codes
   where lower(email) = v_email and created_at > now() - interval '1 hour';
  if v_recent >= 3 then return jsonb_build_object('ok', true); end if;

  select * into v_user from auth.users where lower(email) = v_email limit 1;
  if not found then return jsonb_build_object('ok', true); end if;
  if coalesce(v_user.raw_user_meta_data->>'role','buyer') <> p_role then
    return jsonb_build_object('ok', true);
  end if;

  v_code := lpad(((('x'||substr(encode(gen_random_bytes(4),'hex'),1,6))::bit(24)::int) % 1000000)::text, 6, '0'); -- crypto-secure random
  update public.account_recovery_codes set used_at = now()
   where lower(email) = v_email and purpose = p_purpose and used_at is null;
  insert into public.account_recovery_codes(email, role, purpose, code_hash)
  values (v_email, p_role, p_purpose,
          encode(digest(v_email || ':' || p_purpose || ':' || v_code, 'sha256'), 'hex'));

  insert into public.email_queue(to_email, subject, html, summary, status)
  values (v_email,
    '🔐 Your Uplyncio ' || case when p_purpose='reactivate' then 'reactivation' else 'recovery' end || ' code: ' || v_code,
    '<div style="font-family:Segoe UI,Helvetica,Arial,sans-serif;max-width:560px;margin:auto;padding:28px">'
    || '<h2 style="color:#0b1b2e">🔐 Uplyncio account ' || case when p_purpose='reactivate' then 'reactivation' else 'recovery' end || '</h2>'
    || '<p>Use this 6-digit code in the Uplyncio chatbot:</p>'
    || '<div style="font-size:36px;font-weight:900;letter-spacing:8px;color:#0b7c86;background:#e6fbf5;border:2px dashed #00c9a7;border-radius:14px;padding:16px;text-align:center">' || v_code || '</div>'
    || '<p>📋 Tap and hold the code to copy. It expires in <b>10 minutes</b>.</p>'
    || '<p style="color:#b91c1c"><b>Never share this code with anyone.</b> Uplyncio staff will never ask for it, and we will never ask for your password.</p>'
    || '<p>If you did not request this, ignore this email.</p></div>',
    jsonb_build_object('template','account_code','text','Your Uplyncio code is ' || v_code || '. It expires in 10 minutes. Never share it.'),
    'pending');
  return jsonb_build_object('ok', true);
end $$;

-- Verify a code. Returns {ok:true} once; wrong tries count toward 5-attempt lock.
create or replace function public.verify_account_code(p_email text, p_code text, p_purpose text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_email text := lower(trim(p_email));
  v_row public.account_recovery_codes%rowtype;
begin
  select * into v_row from public.account_recovery_codes
   where lower(email) = v_email and purpose = p_purpose and used_at is null
   order by created_at desc limit 1;
  if not found then return jsonb_build_object('ok', false); end if;
  if v_row.expires_at < now() or v_row.attempts >= 5 then
    return jsonb_build_object('ok', false);
  end if;
  if v_row.code_hash <> encode(digest(v_email || ':' || p_purpose || ':' || trim(p_code), 'sha256'), 'hex') then
    update public.account_recovery_codes set attempts = attempts + 1 where id = v_row.id;
    return jsonb_build_object('ok', false);
  end if;
  update public.account_recovery_codes set used_at = now() where id = v_row.id;
  if p_purpose = 'reactivate' then
    insert into public.account_activity(email, last_login_at, status, restricted_at, updated_at)
    values (v_email, now(), 'active', null, now())
    on conflict (email) do update
      set status='active', restricted_at=null, last_login_at=now(), updated_at=now();
  end if;
  return jsonb_build_object('ok', true);
end $$;

-- Called by the site after a successful login (authenticated users only).
create or replace function public.record_login_activity()
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_email text := lower(coalesce(auth.jwt()->>'email',''));
begin
  if v_email = '' then return jsonb_build_object('ok', false); end if;
  insert into public.account_activity(email, last_login_at, status, updated_at)
  values (v_email, now(), 'active', now())
  on conflict (email) do update
    set last_login_at = now(),
        status = case when public.account_activity.status='restricted'
                       and public.account_activity.restricted_at is not null
                      then 'restricted' else 'active' end,
        updated_at = now();
  return jsonb_build_object('ok', true);
end $$;

-- 1 month without login -> temporarily restricted.
-- Schedule daily with pg_cron if available:
--   select cron.schedule('restrict-inactive','0 3 * * *','select public.restrict_inactive_accounts()');
create or replace function public.restrict_inactive_accounts()
returns int language plpgsql security definer set search_path = public as $$
declare v_count int;
begin
  update public.account_activity
     set status='restricted', restricted_at=now(), updated_at=now()
   where status='active' and last_login_at < now() - interval '30 days';
  get diagnostics v_count = row_count;
  return v_count;
end $$;

revoke all on public.account_recovery_codes from anon, authenticated;
revoke all on public.account_activity from anon, authenticated;
grant execute on function public.request_account_code(text,text,text) to anon, authenticated;
grant execute on function public.verify_account_code(text,text,text) to anon, authenticated;
grant execute on function public.record_login_activity() to authenticated;
