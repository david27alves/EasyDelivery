-- Perfis com nome de usuário (login na UI é por username, não por e-mail)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique,
  created_at timestamptz not null default now()
);

create index if not exists profiles_username_idx on public.profiles (lower(username));

alter table public.profiles enable row level security;

create policy "Usuário lê o próprio perfil"
  on public.profiles
  for select
  to authenticated
  using (auth.uid() = id);

create policy "Usuário atualiza o próprio perfil"
  on public.profiles
  for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);
