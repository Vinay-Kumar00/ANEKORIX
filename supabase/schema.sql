create table admins (user_id uuid primary key references auth.users on delete cascade);
create function is_admin() returns boolean language sql security definer set search_path=public as
$$ select exists(select 1 from admins where user_id = auth.uid()) $$;

create table employees (
  id uuid primary key default gen_random_uuid(),
  full_name text not null, job_title text not null, department text not null,
  intro text, bio text, skills text, technologies text, experience text, education text,
  linkedin text, github text, portfolio text, photo_url text,
  active boolean not null default true, featured boolean not null default false,
  created_at timestamptz not null default now()
);
-- private fields live apart so the public can never select them
create table employee_private (
  employee_id uuid primary key references employees on delete cascade,
  email text, joining_date date
);
create table inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(name) between 2 and 100),
  email text not null check (length(email) <= 200),
  phone text check (length(phone) <= 30), company text check (length(company) <= 100),
  service text check (length(service) <= 60), budget text check (length(budget) <= 60),
  message text not null check (length(message) between 10 and 3000),
  created_at timestamptz not null default now()
);

alter table admins enable row level security;
alter table employees enable row level security;
alter table employee_private enable row level security;
alter table inquiries enable row level security;
create policy read_team on employees for select using (active or is_admin());
create policy admin_team on employees for all using (is_admin()) with check (is_admin());
create policy admin_private on employee_private for all using (is_admin()) with check (is_admin());
create policy admin_inquiries on inquiries for all using (is_admin()) with check (is_admin());

-- the only public write path, with rate limits enforced in the database
create function submit_inquiry(p_name text, p_email text, p_phone text, p_company text, p_service text, p_budget text, p_message text)
returns void language plpgsql security definer set search_path=public as $$
begin
  if (select count(*) from inquiries where email = lower(p_email) and created_at > now() - interval '1 hour') >= 3
  or (select count(*) from inquiries where created_at > now() - interval '1 hour') >= 60
  then raise exception 'rate_limited'; end if;
  insert into inquiries(name,email,phone,company,service,budget,message)
  values (p_name,lower(p_email),p_phone,p_company,p_service,p_budget,p_message);
end $$;

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('photos','photos',true,2097152,array['image/jpeg','image/png','image/webp']);
create policy admin_photos on storage.objects for all
using (bucket_id='photos' and is_admin()) with check (bucket_id='photos' and is_admin());
