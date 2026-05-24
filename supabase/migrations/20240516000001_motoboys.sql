create table if not exists public.motoboys (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  telefone text not null,
  placa text,
  ativo boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists motoboys_nome_idx on public.motoboys (lower(nome));
create index if not exists motoboys_ativo_idx on public.motoboys (ativo);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists motoboys_set_updated_at on public.motoboys;

create trigger motoboys_set_updated_at
  before update on public.motoboys
  for each row
  execute function public.set_updated_at();

alter table public.motoboys enable row level security;

create policy "Usuários autenticados leem motoboys"
  on public.motoboys
  for select
  to authenticated
  using (true);

create policy "Usuários autenticados inserem motoboys"
  on public.motoboys
  for insert
  to authenticated
  with check (true);

create policy "Usuários autenticados atualizam motoboys"
  on public.motoboys
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Usuários autenticados removem motoboys"
  on public.motoboys
  for delete
  to authenticated
  using (true);
