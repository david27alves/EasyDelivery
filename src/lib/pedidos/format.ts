import { PedidoStatus } from "@/types/database";

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function formatStatus(status: PedidoStatus): string {
  const map: Record<PedidoStatus, string> = {
    pendente: "Pendente",
    em_preparacao: "Em preparação",
    pronto: "Pronto",
    em_andamento: "Em andamento",
    saindo_entrega: "Saiu para entrega",
    entregue: "Entregue",
    cancelado: "Cancelado",
  };
  return map[status] || status;
}
