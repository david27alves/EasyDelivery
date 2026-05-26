import RotasMap from "@/components/rotas/RotasMap";
import { createClient } from "@/lib/supabase/server";
import styles from "../admin.module.css";

async function getPedidosEmAberto() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("pedidos")
    .select("*")
    .in("status", ["pronto", "saindo_entrega", "em_andamento"])
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Erro ao buscar pedidos para o mapa:", error.message);
    return [];
  }

  return data ?? [];
}

export default async function RotasPage() {
  const pedidos = await getPedidosEmAberto();

  return (
    <>
      <h2 className={styles.pageTitle}>Rotas</h2>
      <p className={styles.pageSubtitle}>
        Visualize a localização dos pedidos em aberto no mapa.
      </p>

      <div style={{ marginTop: "2rem" }}>
        {pedidos.length === 0 ? (
          <div style={{ padding: "3rem", textAlign: "center", background: "#f9f9f9", borderRadius: "8px" }}>
            <p>Nenhum pedido em aberto para exibir no mapa.</p>
          </div>
        ) : (
          <RotasMap pedidos={pedidos} />
        )}
      </div>
    </>
  );
}
