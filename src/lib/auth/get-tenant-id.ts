import { createClient } from "@/lib/supabase/server";

export async function getTenantId(): Promise<string> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Usuário não autenticado.");
  }

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("tenant_id")
    .eq("id", user.id)
    .single();

  if (error || !profile) {
    console.error("Erro ao obter tenant_id:", error);
    throw new Error("Não foi possível identificar o tenant do usuário.");
  }

  return profile.tenant_id;
}
