import { createClient } from "@/lib/supabase/server";
import type { Motoboy } from "@/types/database";
import MotoboysClient from "./MotoboysClient";

export const metadata = {
  title: "Easy Delivery — Motoboys",
};

async function getMotoboys(): Promise<Motoboy[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("motoboys")
    .select("*")
    .order("nome", { ascending: true });

  if (error) {
    console.error("Erro ao buscar motoboys:", error.message);
    return [];
  }

  return data ?? [];
}

export default async function MotoboysPage() {
  const motoboys = await getMotoboys();

  return <MotoboysClient initialMotoboys={motoboys} />;
}
