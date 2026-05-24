-- Adiciona 'em_andamento' aos status permitidos
alter table public.pedidos drop constraint if exists pedidos_status_check;
alter table public.pedidos add constraint pedidos_status_check 
  check (status in ('pendente', 'em_preparacao', 'pronto', 'em_andamento', 'saindo_entrega', 'entregue', 'cancelado'));
