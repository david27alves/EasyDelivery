"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { getTenantId } from "@/lib/auth/get-tenant-id";
import { usernameToAuthEmail } from "@/lib/supabase/auth-domain";
import { revalidatePath } from "next/cache";

export type UserFormState = {
  error?: string;
  success?: boolean;
};

export async function createUser(
  _prevState: UserFormState,
  formData: FormData,
): Promise<UserFormState> {
  const username = (formData.get("username") as string | null)?.trim() ?? "";
  const password = (formData.get("password") as string | null) ?? "";

  if (!username) return { error: "Informe o nome de usuário." };
  if (password.length < 6) return { error: "A senha deve ter pelo menos 6 caracteres." };

  try {
    const tenant_id = await getTenantId();
    const adminSupabase = createAdminClient();
    
    const email = usernameToAuthEmail(username);
    const { data, error: authError } = await adminSupabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        username,
      },
    });

    if (authError) {
      console.error("Erro ao criar usuário no Auth (Admin):", authError);
      return { error: `Erro no sistema de autenticação: ${authError.message}` };
    }

    if (data.user) {
      // Cria o perfil vinculado ao tenant
      const { error: profileError } = await adminSupabase.from("profiles").insert({
        id: data.user.id,
        username,
        tenant_id,
      });

      if (profileError) {
        console.error("Erro ao criar perfil:", profileError);
        return { error: "Usuário criado, mas houve um erro ao configurar o perfil." };
      }
    }

  } catch (e) {
    return { error: (e as Error).message };
  }

  revalidatePath("/admin/cadastro/usuarios");
  return { success: true };
}

export async function deleteUser(userId: string): Promise<{ error?: string }> {
  const adminSupabase = createAdminClient();
  
  // Deleta o usuário do Auth e o perfil (cascata no banco cuidará de perfis se configurado, ou deletamos manualmente)
  const { error: authError } = await adminSupabase.auth.admin.deleteUser(userId);

  if (authError) {
    console.error("Erro ao excluir usuário no Auth:", authError);
    return { error: "Não foi possível excluir o usuário do sistema de autenticação." };
  }

  revalidatePath("/admin/cadastro/usuarios");
  return {};
}
