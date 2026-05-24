create table if not exists public.pedidos (
  id uuid primary key default gen_random_uuid(),
  numero_pedido serial not null,
  cliente_nome text not null,
  cliente_telefone text not null,
  endereco text not null,
  valor_total numeric(10, 2) not null,
  status text not null default 'pendente' check (status in ('pendente', 'em_preparacao', 'pronto', 'saindo_entrega', 'entregue', 'cancelado')),
  motoboy_id uuid references public.motoboys (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists pedidos_numero_idx on public.pedidos (numero_pedido);
create index if not exists pedidos_status_idx on public.pedidos (status);
create index if not exists pedidos_motoboy_id_idx on public.pedidos (motoboy_id);
create index if not exists pedidos_created_at_idx on public.pedidos (created_at);

drop trigger if exists pedidos_set_updated_at on public.pedidos;

create trigger pedidos_set_updated_at
  before update on public.pedidos
  for each row
  execute function public.set_updated_at();

alter table public.pedidos enable row level security;

create policy "Usuários autenticados leem pedidos"
  on public.pedidos
  for select
  to authenticated
  using (true);

create policy "Usuários autenticados inserem pedidos"
  on public.pedidos
  for insert
  to authenticated
  with check (true);

create policy "Usuários autenticados atualizam pedidos"
  on public.pedidos
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Usuários autenticados removem pedidos"
  on public.pedidos
  for delete
  to authenticated
  using (true);
