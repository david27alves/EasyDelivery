import { createClient } from "@/lib/supabase/server";
import type { Pedido, Motoboy } from "@/types/database";
import PedidosFilters from "@/components/pedidos/PedidosFilters";
import NovoPedidoModal from "@/components/pedidos/NovoPedidoModal";
import PedidosKanban from "@/components/pedidos/PedidosKanban";
import adminStyles from "../admin.module.css";
import styles from "./pedidos.module.css";
import { Suspense } from "react";

export const metadata = {
  title: "EasyDelivery — Pedidos",
};

async function getPedidos(filters: {
  numero?: string;
  status?: string | string[];
  data?: string;
  motoboy?: string | string[];
}): Promise<(Pedido & { motoboy: Motoboy | null })[]> {
  const supabase = await createClient();
  let query = supabase
    .from("pedidos")
    .select("*, motoboy:motoboys(*)")
    .order("created_at", { ascending: false });

  if (filters.numero) {
    const num = parseInt(filters.numero);
    if (!isNaN(num)) {
      query = query.eq("numero_pedido", num);
    }
  }

  if (filters.status) {
    const statuses = Array.isArray(filters.status)
      ? filters.status
      : [filters.status];
    query = query.in("status", statuses);
  }

  if (filters.motoboy) {
    const motoboyIds = Array.isArray(filters.motoboy)
      ? filters.motoboy
      : [filters.motoboy];
    query = query.in("motoboy_id", motoboyIds);
  }

  if (filters.data) {
    const startOfDay = `${filters.data}T00:00:00.000Z`;
    const endOfDay = `${filters.data}T23:59:59.999Z`;
    query = query.gte("created_at", startOfDay).lte("created_at", endOfDay);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Erro ao buscar pedidos:", error.message);
    return [];
  }

  return data ?? [];
}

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

interface PageProps {
  searchParams: Promise<{
    numero?: string;
    status?: string;
    data?: string;
    motoboy?: string;
  }>;
}

export default async function PedidosPage({ searchParams }: PageProps) {
  const filters = await searchParams;
  const [pedidos, motoboys] = await Promise.all([
    getPedidos(filters),
    getMotoboys(),
  ]);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerText}>
          <h2 className={adminStyles.pageTitle}>Pedidos</h2>
          <p className={adminStyles.pageSubtitle}>
            Gestão e acompanhamento de pedidos em tempo real.
          </p>
        </div>
        <NovoPedidoModal />
      </header>

      <Suspense fallback={<div className={styles.filtersWrapper}>Carregando filtros...</div>}>
        <PedidosFilters motoboys={motoboys} />
      </Suspense>

      <PedidosKanban pedidos={pedidos} motoboys={motoboys} />
    </>
  );
}
