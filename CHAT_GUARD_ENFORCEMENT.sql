-- Uplyncio Order Chat Guard — server enforcement (Bilal, 19 Dec 2026)
-- Run in Supabase SQL Editor. Creates the violation log the admin can review,
-- and a block flag on users. When admin sets users.chat_blocked = true for a
-- publisher, all of that publisher's Live sites are moved to On Hold so buyers
-- no longer see them, until admin unblocks.

create table if not exists public.chat_violations (
  id uuid primary key default gen_random_uuid(),
  user_id text,
  user_email text,
  role text check (role in ('buyer','publisher')),
  order_id text,
  reason text,
  created_at timestamptz not null default now()
);

alter table public.users add column if not exists chat_blocked boolean not null default false;
alter table public.users add column if not exists chat_blocked_reason text;
alter table public.users add column if not exists chat_blocked_at timestamptz;

-- Publisher block hone par us ki Live sites buyer se hat jayen (On Hold)
create or replace function public.upl_chat_block_publisher_sites()
returns trigger as $$
begin
  if new.chat_blocked = true and coalesce(old.chat_blocked,false) = false then
    update public.publisher_sites
       set status = 'On Hold'
     where publisher_id::text = new.id::text
       and status = 'Live';
  end if;
  return new;
end;
$$ language plpgsql;

drop trigger if exists upl_chat_block_trigger on public.users;
create trigger upl_chat_block_trigger
  after update of chat_blocked on public.users
  for each row execute function public.upl_chat_block_publisher_sites();

select 'chat guard enforcement ready' as result,
       (select count(*) from public.chat_violations) as violations_logged,
       (select count(*) from public.users where chat_blocked) as blocked_users;
