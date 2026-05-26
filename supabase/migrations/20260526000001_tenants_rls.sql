-- Habilitar RLS na tabela tenants
alter table public.tenants enable row level security;

-- Política para permitir que o usuário leia apenas o próprio tenant
create policy "Usuários leem o próprio tenant"
  on public.tenants
  for select
  to authenticated
  using (id = (select tenant_id from public.profiles where id = auth.uid()));
