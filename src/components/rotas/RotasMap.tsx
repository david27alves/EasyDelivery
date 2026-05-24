"use client";

import dynamic from "next/dynamic";
import type { Pedido } from "@/types/database";

const MapComponent = dynamic(() => import("./MapComponent"), {
  ssr: false,
  loading: () => (
    <div style={{ height: "600px", width: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#f5f5f5", borderRadius: "8px" }}>
      <p>Carregando mapa...</p>
    </div>
  ),
});

interface RotasMapProps {
  pedidos: Pedido[];
}

export default function RotasMap({ pedidos }: RotasMapProps) {
  return <MapComponent pedidos={pedidos} />;
}
