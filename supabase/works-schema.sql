create table if not exists public.works (
  id text primary key,
  number text not null default '',
  title text not null,
  client text not null default '',
  roles text[] not null default '{}',
  year text not null default '',
  image text not null default '',
  gallery text[] not null default '{}',
  summary text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists works_set_updated_at on public.works;

create trigger works_set_updated_at
before update on public.works
for each row
execute function public.set_updated_at();

alter table public.works enable row level security;

drop policy if exists "Allow public works read" on public.works;

create policy "Allow public works read"
on public.works
for select
to anon
using (true);

insert into storage.buckets (id, name, public)
values ('works', 'works', true)
on conflict (id) do update set public = true;
