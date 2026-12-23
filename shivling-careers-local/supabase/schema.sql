create table public.applications(
 id bigint generated always as identity primary key, created_at timestamptz default now(),
 county text not null, location text not null, position text not null,
 full_name text not null, phone text not null, email text not null,
 age int not null check(age between 18 and 65), education text not null, experience int not null,
 start_date date not null, shifts text not null, job_answer text not null, motivation text not null,
 unique(email,position));
alter table public.applications enable row level security;
grant insert on public.applications to anon;
create policy "public can apply" on public.applications for insert to anon with check (true);
