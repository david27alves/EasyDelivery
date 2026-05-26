"use server";

import { createClient } from "@/lib/supabase/server";
import { getTenantId } from "@/lib/auth/get-tenant-id";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export type PedidoFormState = {
  error?: string;
  success?: boolean;
};

export async function createPedido(
  _prevState: PedidoFormState,
  formData: FormData,
): Promise<PedidoFormState> {
  const numero_pedido_raw = (formData.get("numero_pedido") as string | null)?.trim();
  const cliente_nome = (formData.get("cliente_nome") as string | null)?.trim() ?? "";
  const cliente_telefone = (formData.get("cliente_telefone") as string | null)?.trim() ?? "";
  const endereco = (formData.get("endereco") as string | null)?.trim() ?? "";
  const cidade = (formData.get("cidade") as string | null)?.trim() ?? "";
  const cep = (formData.get("cep") as string | null)?.trim() ?? "";
  const numero = (formData.get("numero") as string | null)?.trim() ?? "";
  const bairro = (formData.get("bairro") as string | null)?.trim() ?? "";
  const pagar_na_entrega = formData.get("pagar_na_entrega") === "on";
  const forma_pagamento = pagar_na_entrega ? (formData.get("forma_pagamento") as string | null)?.trim() : null;
  const valor_total_raw = (formData.get("valor_total") as string | null)?.trim() ?? "";
  const created_at = (formData.get("created_at") as string | null)?.trim();
  const status = "em_preparacao";

  if (!cliente_nome) return { error: "Informe o nome do cliente." };
  if (!cliente_telefone) return { error: "Informe o telefone do cliente." };
  if (!endereco) return { error: "Informe o endereço de entrega." };
  if (!cidade) return { error: "Informe a cidade." };
  if (!cep) return { error: "Informe o CEP." };
  if (!numero) return { error: "Informe o número." };
  if (!bairro) return { error: "Informe o bairro." };
  if (pagar_na_entrega && !forma_pagamento) return { error: "Informe a forma de pagamento." };
  if (!valor_total_raw) return { error: "Informe o valor total do pedido." };

  const valor_total = parseFloat(valor_total_raw.replace(",", "."));
  if (isNaN(valor_total)) return { error: "Valor total inválido." };

  const numero_pedido = numero_pedido_raw ? parseInt(numero_pedido_raw, 10) : undefined;
  if (numero_pedido_raw && isNaN(numero_pedido as number)) {
    return { error: "Número do pedido inválido." };
  }

  try {
    const tenant_id = await getTenantId();
    const supabase = await createClient();
    const { error } = await supabase.from("pedidos").insert({
      numero_pedido,
      cliente_nome,
      cliente_telefone,
      endereco,
      cidade,
      cep,
      numero,
      bairro,
      pagar_na_entrega,
      forma_pagamento,
      valor_total,
      status,
      tenant_id,
      created_at: created_at ? new Date(created_at).toISOString() : undefined,
    });

    if (error) {
      console.error("Erro ao cadastrar pedido:", error);
      return { error: "Não foi possível cadastrar o pedido. Tente novamente." };
    }
  } catch (e) {
    return { error: (e as Error).message };
  }

  revalidatePath("/admin/pedidos");
  return { success: true };
}

export async function deletePedido(id: string): Promise<{ error?: string }> {
  const supabase = await createClient();
  const { error } = await supabase.from("pedidos").delete().eq("id", id);

  if (error) {
    console.error("Erro ao excluir pedido:", error);
    return { error: "Não foi possível excluir o pedido." };
  }

  revalidatePath("/admin/pedidos");
  return {};
}

export async function updatePedido(
  id: string,
  _prevState: PedidoFormState,
  formData: FormData,
): Promise<PedidoFormState> {
  const numero_pedido_raw = (formData.get("numero_pedido") as string | null)?.trim();
  const cliente_nome = (formData.get("cliente_nome") as string | null)?.trim() ?? "";
  const cliente_telefone = (formData.get("cliente_telefone") as string | null)?.trim() ?? "";
  const endereco = (formData.get("endereco") as string | null)?.trim() ?? "";
  const cidade = (formData.get("cidade") as string | null)?.trim() ?? "";
  const cep = (formData.get("cep") as string | null)?.trim() ?? "";
  const numero = (formData.get("numero") as string | null)?.trim() ?? "";
  const bairro = (formData.get("bairro") as string | null)?.trim() ?? "";
  const pagar_na_entrega = formData.get("pagar_na_entrega") === "on";
  const forma_pagamento = pagar_na_entrega ? (formData.get("forma_pagamento") as string | null)?.trim() : null;
  const valor_total_raw = (formData.get("valor_total") as string | null)?.trim() ?? "";
  const created_at = (formData.get("created_at") as string | null)?.trim();
  const status = formData.get("status") as any;

  if (!cliente_nome) return { error: "Informe o nome do cliente." };
  if (!cliente_telefone) return { error: "Informe o telefone do cliente." };
  if (!endereco) return { error: "Informe o endereço de entrega." };
  if (!cidade) return { error: "Informe a cidade." };
  if (!cep) return { error: "Informe o CEP." };
  if (!numero) return { error: "Informe o número." };
  if (!bairro) return { error: "Informe o bairro." };
  if (pagar_na_entrega && !forma_pagamento) return { error: "Informe a forma de pagamento." };
  if (!valor_total_raw) return { error: "Informe o valor total do pedido." };

  const valor_total = parseFloat(valor_total_raw.replace(",", "."));
  if (isNaN(valor_total)) return { error: "Valor total inválido." };

  const numero_pedido = numero_pedido_raw ? parseInt(numero_pedido_raw, 10) : undefined;
  if (numero_pedido_raw && isNaN(numero_pedido as number)) {
    return { error: "Número do pedido inválido." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("pedidos").update({
    numero_pedido,
    cliente_nome,
    cliente_telefone,
    endereco,
    cidade,
    cep,
    numero,
    bairro,
    pagar_na_entrega,
    forma_pagamento,
    valor_total,
    status,
    created_at: created_at ? new Date(created_at).toISOString() : undefined,
  }).eq("id", id);

  if (error) {
    console.error("Erro ao atualizar pedido:", error);
    return { error: "Não foi possível atualizar o pedido. Tente novamente." };
  }

  revalidatePath("/admin/pedidos");
  return { success: true };
}

export async function alocarPedido(
  pedidoId: string,
  motoboyId: string,
): Promise<{ error?: string }> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("pedidos")
    .update({
      motoboy_id: motoboyId,
      status: "em_andamento",
    })
    .eq("id", pedidoId);

  revalidatePath("/admin/pedidos");
  return {};
}

export async function atualizarStatusPedido(id: string, newStatus: string): Promise<{ error?: string }> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("pedidos")
    .update({ status: newStatus })
    .eq("id", id);

  if (error) {
    console.error("Erro ao atualizar status:", error);
    return { error: "Não foi possível atualizar o status do pedido." };
  }

  revalidatePath("/admin/pedidos");
  return {};
}

export async function avancarStatusPedido(id: string, currentStatus: string): Promise<{ error?: string }> {
  let nextStatus: string | null = null;

  switch (currentStatus) {
    case "pendente":
      nextStatus = "em_preparacao";
      break;
    case "em_preparacao":
      nextStatus = "pronto";
      break;
    case "pronto":
      nextStatus = "saindo_entrega";
      break;
    case "saindo_entrega":
    case "em_andamento":
      nextStatus = "entregue";
      break;
    default:
      nextStatus = null;
  }

  if (!nextStatus) {
    return { error: "Este pedido já está na última etapa ou não pode ser avançado." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("pedidos")
    .update({ status: nextStatus })
    .eq("id", id);

  if (error) {
    console.error("Erro ao avançar status:", error);
    return { error: "Não foi possível avançar o status do pedido." };
  }

  revalidatePath("/admin/pedidos");
  return {};
}
