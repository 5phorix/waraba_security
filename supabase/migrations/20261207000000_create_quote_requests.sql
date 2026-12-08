create table public.quote_requests (
  id uuid primary key,
  created_at timestamptz not null default now(),
  name text not null,
  company text not null default '',
  email text not null,
  phone text not null default '',
  service text not null,
  location text not null,
  message text not null
);

alter table public.quote_requests enable row level security;
