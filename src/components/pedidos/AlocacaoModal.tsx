"use client";

import { alocarPedido } from "@/app/actions/pedidos";
import styles from "@/app/admin/pedidos/pedidos.module.css";
import type { Motoboy } from "@/types/database";
import { useState, useTransition } from "react";
import Modal from "../ui/Modal";

interface AlocacaoModalProps {
  isOpen: boolean;
  onClose: () => void;
  pedidoId: string;
  numeroPedido: number;
  motoboys: Motoboy[];
}

export default function AlocacaoModal({
  isOpen,
  onClose,
  pedidoId,
  numeroPedido,
  motoboys,
}: AlocacaoModalProps) {
  const [isPending, startTransition] = useTransition();
  const [selectedMotoboyId, setSelectedMotoboyId] = useState("");

  const handleAlocar = () => {
    if (!selectedMotoboyId) return;

    startTransition(async () => {
      const result = await alocarPedido(pedidoId, selectedMotoboyId);
      if (result.error) {
        alert(result.error);
      } else {
        onClose();
      }
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Alocar Pedido #${numeroPedido}`}
    >
      <div className={styles.formStack}>
        <div className={styles.formField}>
          <label className={styles.formLabel} htmlFor="motoboy">
            Selecione o motoboy
          </label>
          <select
            id="motoboy"
            className={styles.formInput}
            value={selectedMotoboyId}
            onChange={(e) => setSelectedMotoboyId(e.target.value)}
            disabled={isPending}
          >
            <option value="">Selecione um motoboy ativo</option>
            {motoboys
              .filter((m) => m.ativo)
              .map((m) => (
                <option key={m.id} value={m.id}>
                  {m.nome}
                </option>
              ))}
          </select>
        </div>

        <div className={styles.formActions}>
          <button
            onClick={handleAlocar}
            disabled={isPending || !selectedMotoboyId}
            className={styles.primaryBtn}
            style={{ flex: 1 }}
          >
            {isPending ? "Alocando..." : "Confirmar Alocação"}
          </button>
          <button
            onClick={onClose}
            disabled={isPending}
            className={styles.secondaryBtn}
          >
            Cancelar
          </button>
        </div>
      </div>
    </Modal>
  );
}
