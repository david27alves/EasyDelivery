import { createClient } from "@/lib/supabase/server";

export async function getDisplayUsername(
  userId: string,
  fallback?: string,
): Promise<string> {
  const supabase = await createClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("username")
    .eq("id", userId)
    .maybeSingle();

  return profile?.username ?? fallback ?? "Usuário";
}
