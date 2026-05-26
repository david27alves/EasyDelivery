"use server";

import { createClient } from "@/lib/supabase/server";
import { getTenantId } from "@/lib/auth/get-tenant-id";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export type MotoboyFormState = {
  error?: string;
};

export async function createMotoboy(
  _prevState: MotoboyFormState,
  formData: FormData,
): Promise<MotoboyFormState> {
  const nome = (formData.get("nome") as string | null)?.trim() ?? "";
  const telefone = (formData.get("telefone") as string | null)?.trim() ?? "";
  const placa = (formData.get("placa") as string | null)?.trim() || null;
  const ativo = formData.get("ativo") === "on";

  if (!nome) {
    return { error: "Informe o nome do motoboy." };
  }

  if (!telefone) {
    return { error: "Informe o telefone do motoboy." };
  }

  try {
    const tenant_id = await getTenantId();
    const supabase = await createClient();
    const { error } = await supabase.from("motoboys").insert({
      nome,
      telefone,
      placa,
      ativo,
      tenant_id,
    });

    if (error) {
      console.error("Erro ao cadastrar motoboy:", error);
      return { error: "Não foi possível cadastrar o motoboy. Tente novamente." };
    }
  } catch (e) {
    return { error: (e as Error).message };
  }

  revalidatePath("/admin/cadastro/motoboys");
  redirect("/admin/cadastro/motoboys");
}

export async function updateMotoboy(
  id: string,
  _prevState: MotoboyFormState,
  formData: FormData,
): Promise<MotoboyFormState> {
  const nome = (formData.get("nome") as string | null)?.trim() ?? "";
  const telefone = (formData.get("telefone") as string | null)?.trim() ?? "";
  const placa = (formData.get("placa") as string | null)?.trim() || null;
  const ativo = formData.get("ativo") === "on";

  if (!nome) {
    return { error: "Informe o nome do motoboy." };
  }

  if (!telefone) {
    return { error: "Informe o telefone do motoboy." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("motoboys")
    .update({
      nome,
      telefone,
      placa,
      ativo,
    })
    .eq("id", id);

  if (error) {
    console.error("Erro ao atualizar motoboy:", error);
    return { error: "Não foi possível atualizar o motoboy. Tente novamente." };
  }

  revalidatePath("/admin/cadastro/motoboys");
  redirect("/admin/cadastro/motoboys");
}
