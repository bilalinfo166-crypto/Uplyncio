-- Uplyncio: Link Insertion mein hamesha 1 link standard hai.
-- Buyer 2 links order kare to LI price x 1.5 (maslan $30 -> $45), ye order total mein code se lagta hai.
alter table public.publisher_sites
  add column if not exists li_max_links integer not null default 1;

update public.publisher_sites
set li_max_links = 1
where li_max_links is distinct from 1;

select count(*) as total_sites,
       count(*) filter (where li_max_links = 1) as li_one_link_sites
from public.publisher_sites;
