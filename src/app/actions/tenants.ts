"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { usernameToAuthEmail } from "@/lib/supabase/auth-domain";
import { redirect } from "next/navigation";

export type TenantFormState = {
  error?: string;
};

export async function createTenant(
  _prevState: TenantFormState,
  formData: FormData,
): Promise<TenantFormState> {
  const nomeEmpresa = (formData.get("nomeEmpresa") as string | null)?.trim() ?? "";
  const usernameAdmin = (formData.get("usernameAdmin") as string | null)?.trim() ?? "";
  const passwordAdmin = (formData.get("passwordAdmin") as string | null) ?? "";

  if (!nomeEmpresa) return { error: "Informe o nome da empresa." };
  if (!usernameAdmin) return { error: "Informe o usuário do administrador." };
  if (passwordAdmin.length < 6) return { error: "A senha deve ter pelo menos 6 caracteres." };

  const adminSupabase = createAdminClient();

  // 1. Criar Tenant
  const { data: tenant, error: tenantError } = await adminSupabase
    .from("tenants")
    .insert({ nome: nomeEmpresa })
    .select("id")
    .single();

  if (tenantError) {
    console.error("Erro ao criar tenant:", tenantError);
    return { error: "Não foi possível criar a empresa." };
  }

  // 2. Criar Usuário Admin no Auth
  const { data: user, error: authError } = await adminSupabase.auth.admin.createUser({
    email: usernameToAuthEmail(usernameAdmin),
    password: passwordAdmin,
    email_confirm: true,
    user_metadata: { username: usernameAdmin },
  });

  if (authError || !user.user) {
    console.error("Erro ao criar admin:", authError);
    return { error: "Não foi possível criar o usuário administrador." };
  }

  // 3. Vincular Admin ao Tenant
  const { error: profileError } = await adminSupabase.from("profiles").insert({
    id: user.user.id,
    username: usernameAdmin,
    tenant_id: tenant.id,
  });

  if (profileError) {
    console.error("Erro ao criar perfil admin:", profileError);
    return { error: "Empresa criada, mas houve erro ao vincular o admin." };
  }

  redirect("/login");
}
