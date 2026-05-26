import { createClient } from "@/lib/supabase/server";

export async function getTenantName(): Promise<string> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return "EasyDelivery";

  const { data, error } = await supabase
    .from("profiles")
    .select("tenant_id, tenants(nome)")
    .eq("id", user.id)
    .single();

  if (error || !data) {
    console.error("Erro ao buscar tenant:", error);
    return "EasyDelivery";
  }

  // A estrutura do Supabase para rels de 1:1 via FK geralmente retorna um objeto ou array
  const tenant = Array.isArray(data.tenants) ? data.tenants[0] : data.tenants;

  return tenant?.nome ?? "EasyDelivery";
}
