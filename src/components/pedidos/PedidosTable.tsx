"use client";

import { useState } from "react";
import { formatDate } from "@/lib/motoboys/format";
import { formatCurrency, formatStatus } from "@/lib/pedidos/format";
import type { Pedido, Motoboy } from "@/types/database";
import AlocacaoPedido from "@/components/pedidos/AlocacaoPedido";
import PedidoActions from "@/components/pedidos/PedidoActions";
import Modal from "@/components/ui/Modal";
import PedidoForm from "@/components/pedidos/PedidoForm";
import { deletePedido } from "@/app/actions/pedidos";
import styles from "@/app/admin/pedidos/pedidos.module.css";

interface PedidosTableProps {
  pedidos: (Pedido & { motoboy: Motoboy | null })[];
  motoboys: Motoboy[];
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

export default function PedidosTable({ pedidos, motoboys }: PedidosTableProps) {
  const [editingPedido, setEditingPedido] = useState<Pedido | null>(null);

  const handleEdit = (pedido: Pedido) => {
    setEditingPedido(pedido);
  };

  const handleDelete = async (id: string) => {
    const result = await deletePedido(id);
    if (result.error) {
      alert(result.error);
    }
  };

  return (
    <div className={styles.tableWrap}>
      {pedidos.length === 0 ? (
        <div className={styles.empty}>
          <p className={styles.emptyTitle}>Nenhum pedido encontrado</p>
          <p className={styles.emptyText}>
            Os pedidos aparecerão aqui assim que forem realizados.
          </p>
        </div>
      ) : (
        <>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>#</th>
                <th>Cliente</th>
                <th>Endereço</th>
                <th>Valor</th>
                <th>Status</th>
                <th>Motoboy</th>
                <th>Data</th>
              </tr>
            </thead>
            <tbody>
              {pedidos.map((pedido) => (
                <tr key={pedido.id}>
                  <td><strong>{pedido.numero_pedido}</strong></td>
                  <td>
                    <div>{pedido.cliente_nome}</div>
                    <div style={{ fontSize: "0.75rem", color: "#5c5c5c" }}>
                      {pedido.cliente_telefone}
                    </div>
                  </td>
                  <td style={{ maxWidth: "250px" }}>{pedido.endereco}, {pedido.numero}, {pedido.bairro}</td>
                  <td>{formatCurrency(Number(pedido.valor_total))}</td>
                  <td>
                    <span
                      className={`${styles.badge} ${
                        statusBadgeClass[pedido.status]
                      }`}
                    >
                      {formatStatus(pedido.status)}
                    </span>
                  </td>
                  <td>
                    {pedido.motoboy ? (
                      <span style={{ fontSize: "0.875rem", fontWeight: 500 }}>
                        {pedido.motoboy.nome}
                      </span>
                    ) : (
                      pedido.status === "pendente" && (
                        <AlocacaoPedido
                          pedidoId={pedido.id}
                          numeroPedido={pedido.numero_pedido}
                          motoboys={motoboys}
                        />
                      )
                    )}
                  </td>
                  <td>{formatDate(pedido.created_at)}</td>
                  <td className={styles.actionsCell}>
                    <PedidoActions 
                      pedido={pedido} 
                      onEdit={handleEdit} 
                      onDelete={handleDelete} 
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {editingPedido && (
            <Modal
              isOpen={!!editingPedido}
              onClose={() => setEditingPedido(null)}
              title={`Editar Pedido #${editingPedido.numero_pedido}`}
              maxWidth="35%"
            >
              <PedidoForm
                pedido={editingPedido}
                onSuccess={() => setEditingPedido(null)}
                onCancel={() => setEditingPedido(null)}
              />
            </Modal>
          )}
        </>
      )}
    </div>
  );
}
