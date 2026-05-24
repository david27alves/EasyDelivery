"use client";

import { useState } from "react";
import Modal from "../ui/Modal";
import PedidoForm from "./PedidoForm";
import styles from "@/app/admin/pedidos/pedidos.module.css";

export default function NovoPedidoModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)} className={styles.primaryBtn}>
        + Novo pedido
      </button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Novo Pedido"
        maxWidth="35%"
      >
        {isOpen && (
          <div style={{ paddingTop: "12px" }}>
            <PedidoForm
              onSuccess={() => setIsOpen(false)}
              onCancel={() => setIsOpen(false)}
            />
          </div>
        )}
      </Modal>

    </>
  );
}
