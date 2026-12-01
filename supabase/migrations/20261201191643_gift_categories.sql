-- Gift categories: one shared list instead of free text on each gift.
--
-- Typing the category by hand made "Kitchen" and "kitchen" two different
-- filters. Now each gift points to a category in gift_categories, whose
-- English name is unique whatever the case. Existing gifts are linked to the
-- starting categories by name; no gift or reservation is deleted.

create table public.gift_categories (
  id         uuid primary key default gen_random_uuid(),
  name_en    text not null check (length(trim(name_en)) between 1 and 40),
  name_fr    text not null default '' check (length(name_fr) <= 40),
  sort       int not null default 0,
  created_at timestamptz not null default now()
);

create unique index gift_categories_name_en_key
  on public.gift_categories (lower(trim(name_en)));

alter table public.gift_categories enable row level security;

create policy "couple manages gift categories" on public.gift_categories
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

insert into public.gift_categories (name_en, name_fr, sort) values
  ('Bathroom',         'Toilette',        1),
  ('Living',           'Salon',           2),
  ('Kitchen',          'Cuisine',         3),
  ('Dining',           'Salle à manger',  4),
  ('Bedroom',          'Chambre',         5),
  ('Travel',           'Voyage',          6),
  ('Laundry',          'Buanderie',       7),
  ('Cleaning',         'Ménage',          8),
  ('Living & Bedroom', 'Salon & chambre', 9);


-- Link each gift to its category ----------------------------------------------
alter table public.registry_gifts
  add column category_id uuid references public.gift_categories (id) on delete restrict;

update public.registry_gifts g
   set category_id = c.id
  from public.gift_categories c
 where lower(trim(c.name_en)) = case lower(trim(g.category_en))
                                  when 'dinning' then 'dining'
                                  else lower(trim(g.category_en))
                                end;

-- Every gift must have found its category; otherwise stop and change nothing.
do $$
declare
  missing text;
begin
  select string_agg(distinct coalesce(nullif(category_en, ''), '(empty)'), ', ')
    into missing
    from public.registry_gifts
   where category_id is null;
  if missing is not null then
    raise exception 'Gifts with no matching category: %', missing;
  end if;
end;
$$;

alter table public.registry_gifts
  alter column category_id set not null,
  drop column category_en,
  drop column category_fr;

create index registry_gifts_category_idx on public.registry_gifts (category_id);


-- The guests' gift list: category names from the shared list -------------------
create or replace function public.get_registry(p_token text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  g public.guests := private.guest_for_token(p_token);
begin
  if g.id is null then
    raise exception 'invalid_token';
  end if;
  return coalesce((
    select jsonb_agg(
             jsonb_build_object(
               'id', r.id,
               'title_en', r.title_en, 'title_fr', r.title_fr,
               'description_en', r.description_en, 'description_fr', r.description_fr,
               'category_en', c.name_en, 'category_fr', c.name_fr,
               'category_sort', c.sort,
               'photo_path', r.photo_path,
               'count', (
                 select count(*)
                 from public.gift_reservations res
                 join public.guests who on who.id = res.guest_id
                 where res.gift_id = r.id and who.deleted_at is null
               ),
               'mine', exists (
                 select 1 from public.gift_reservations res
                 where res.gift_id = r.id and res.guest_id = g.id
               )
             )
             order by r.sort, r.created_at
           )
    from public.registry_gifts r
    join public.gift_categories c on c.id = r.category_id
  ), '[]'::jsonb);
end;
$$;
