create table settings (
  id int primary key default 1 check (id = 1),
  name text, tagline text, heading text, subheading text, about text, email text, phone text, address text
);
insert into settings (id) values (1);
create table items (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('service','project')),
  title text not null, description text, link text,
  created_at timestamptz not null default now()
);
alter table settings enable row level security;
alter table items enable row level security;
create policy read_settings on settings for select using (true);
create policy admin_settings on settings for update using (is_admin()) with check (is_admin());
create policy read_items on items for select using (true);
create policy admin_items on items for all using (is_admin()) with check (is_admin());
