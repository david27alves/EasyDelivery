"use client";

import Modal from "@/components/ui/Modal";
import PrintIcon from "@mui/icons-material/Print";
import type { Pedido, Motoboy } from "@/types/database";
import { formatCurrency, formatStatus } from "@/lib/pedidos/format";
import { formatDate } from "@/lib/motoboys/format";
import styles from "@/app/admin/pedidos/pedidos.module.css";

interface VisualizarPedidoModalProps {
  pedido: Pedido & { motoboy: Motoboy | null };
  isOpen: boolean;
  onClose: () => void;
}

const statusBadgeClass: Record<string, string> = {
  pendente: styles.badgePendente,
  em_preparacao: styles.badgePreparacao,
  pronto: styles.badgePronto,
  em_andamento: styles.badgeAndamento,
  saindo_entrega: styles.badgeSaindo,
  entregue: styles.badgeEntregue,
  cancelado: styles.badgeCancelado,
};

export default function VisualizarPedidoModal({
  pedido,
  isOpen,
  onClose,
}: VisualizarPedidoModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Detalhes do Pedido #${pedido.numero_pedido}`}
      maxWidth="500px"
    >
      <div className={styles.formStack}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          <div className={styles.formField}>
            <label className={styles.formLabel}>Status</label>
            <div>
              <span className={`${styles.badge} ${statusBadgeClass[pedido.status]}`}>
                {formatStatus(pedido.status)}
              </span>
            </div>
          </div>
          <div className={styles.formField}>
            <label className={styles.formLabel}>Data/Hora</label>
            <div style={{ fontSize: "0.9375rem" }}>{formatDate(pedido.created_at)}</div>
          </div>
        </div>

        <div className={styles.formField}>
          <label className={styles.formLabel}>Cliente</label>
          <div style={{ fontSize: "0.9375rem", fontWeight: 500 }}>{pedido.cliente_nome}</div>
          <div style={{ fontSize: "0.875rem", color: "#5c5c5c" }}>{pedido.cliente_telefone}</div>
        </div>

        <div className={styles.formField}>
          <label className={styles.formLabel}>Endereço de Entrega</label>
          <div style={{ fontSize: "0.9375rem" }}>
            {pedido.endereco}, {pedido.numero}
          </div>
          <div style={{ fontSize: "0.875rem", color: "#5c5c5c" }}>
            {pedido.bairro} - {pedido.cidade || "Não informada"} ({pedido.cep})
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          <div className={styles.formField}>
            <label className={styles.formLabel}>Pagamento</label>
            <div style={{ fontSize: "0.9375rem" }}>
              {pedido.pagar_na_entrega ? (
                <>
                  Pagar na entrega
                  {pedido.forma_pagamento && (
                    <span style={{ display: "block", fontSize: "0.8125rem", color: "#5c5c5c" }}>
                      ({pedido.forma_pagamento})
                    </span>
                  )}
                </>
              ) : (
                "Já pago"
              )}
            </div>
          </div>
          <div className={styles.formField}>
            <label className={styles.formLabel}>Valor Total</label>
            <div style={{ fontSize: "1.125rem", fontWeight: 700, color: "#e85d04" }}>
              {formatCurrency(Number(pedido.valor_total))}
            </div>
          </div>
        </div>

        <div className={styles.formField}>
          <label className={styles.formLabel}>Motoboy</label>
          <div style={{ fontSize: "0.9375rem" }}>
            {pedido.motoboy ? pedido.motoboy.nome : "Não alocado"}
          </div>
        </div>

        <div className={styles.formActions} style={{ justifyContent: "flex-end", marginTop: "12px" }}>
          <button 
            type="button" 
            className={styles.secondaryBtn} 
            onClick={() => {/* Implementar impressão */}}
            style={{ gap: "8px" }}
          >
            <PrintIcon fontSize="small" />
            Imprimir
          </button>
          <button type="button" className={styles.secondaryBtn} onClick={onClose}>
            Fechar
          </button>
        </div>
      </div>
    </Modal>
  );
}
