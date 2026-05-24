"use client";

import styles from "@/app/admin/pedidos/pedidos.module.css";
import type { Motoboy } from "@/types/database";
import { useState } from "react";
import AlocacaoModal from "./AlocacaoModal";

interface AlocacaoPedidoProps {
  pedidoId: string;
  numeroPedido: number;
  motoboys: Motoboy[];
}

export default function AlocacaoPedido({
  pedidoId,
  numeroPedido,
  motoboys,
}: AlocacaoPedidoProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className={styles.primaryBtn}
        style={{ padding: "6px 12px", fontSize: "0.8125rem", borderRadius: "8px" }}
      >
        Alocar
      </button>

      <AlocacaoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        pedidoId={pedidoId}
        numeroPedido={numeroPedido}
        motoboys={motoboys}
      />
    </>
  );
}
