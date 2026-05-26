-- 1. Create tenants table
create table if not exists public.tenants (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  created_at timestamptz not null default now()
);

-- 2. Add tenant_id to profiles, motoboys, pedidos
alter table public.profiles add column if not exists tenant_id uuid references public.tenants(id);
alter table public.motoboys add column if not exists tenant_id uuid references public.tenants(id);
alter table public.pedidos add column if not exists tenant_id uuid references public.tenants(id);

-- 3. Create a default tenant for existing data
do $$
declare
  default_tenant_id uuid;
begin
  -- Check if there's already a tenant to avoid duplicates if migration runs twice
  select id into default_tenant_id from public.tenants limit 1;
  
  if default_tenant_id is null then
    insert into public.tenants (nome) values ('Default Tenant') returning id into default_tenant_id;
  end if;

  update public.profiles set tenant_id = default_tenant_id where tenant_id is null;
  update public.motoboys set tenant_id = default_tenant_id where tenant_id is null;
  update public.pedidos set tenant_id = default_tenant_id where tenant_id is null;
end $$;

-- 4. Make tenant_id NOT NULL after migration
alter table public.profiles alter column tenant_id set not null;
alter table public.motoboys alter column tenant_id set not null;
alter table public.pedidos alter column tenant_id set not null;

-- 5. Update RLS Policies
-- First drop existing ones
drop policy if exists "Usuários autenticados leem motoboys" on public.motoboys;
drop policy if exists "Usuários autenticados inserem motoboys" on public.motoboys;
drop policy if exists "Usuários autenticados atualizam motoboys" on public.motoboys;
drop policy if exists "Usuários autenticados removem motoboys" on public.motoboys;

drop policy if exists "Usuários autenticados leem pedidos" on public.pedidos;
drop policy if exists "Usuários autenticados inserem pedidos" on public.pedidos;
drop policy if exists "Usuários autenticados atualizam pedidos" on public.pedidos;
drop policy if exists "Usuários autenticados removem pedidos" on public.pedidos;

-- Motoboys
create policy "Usuários leem motoboys do próprio tenant"
  on public.motoboys for select to authenticated
  using (tenant_id = (select tenant_id from public.profiles where id = auth.uid()));

create policy "Usuários inserem motoboys no próprio tenant"
  on public.motoboys for insert to authenticated
  with check (tenant_id = (select tenant_id from public.profiles where id = auth.uid()));

create policy "Usuários atualizam motoboys do próprio tenant"
  on public.motoboys for update to authenticated
  using (tenant_id = (select tenant_id from public.profiles where id = auth.uid()));

create policy "Usuários removem motoboys do próprio tenant"
  on public.motoboys for delete to authenticated
  using (tenant_id = (select tenant_id from public.profiles where id = auth.uid()));

-- Pedidos
create policy "Usuários leem pedidos do próprio tenant"
  on public.pedidos for select to authenticated
  using (tenant_id = (select tenant_id from public.profiles where id = auth.uid()));

create policy "Usuários inserem pedidos no próprio tenant"
  on public.pedidos for insert to authenticated
  with check (tenant_id = (select tenant_id from public.profiles where id = auth.uid()));

create policy "Usuários atualizam pedidos do próprio tenant"
  on public.pedidos for update to authenticated
  using (tenant_id = (select tenant_id from public.profiles where id = auth.uid()));

create policy "Usuários removem pedidos do próprio tenant"
  on public.pedidos for delete to authenticated
  using (tenant_id = (select tenant_id from public.profiles where id = auth.uid()));
