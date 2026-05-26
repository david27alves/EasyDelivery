"use client";

import { useState, useEffect } from "react";
import { DragDropContext, Droppable, DropResult } from "@hello-pangea/dnd";
import type { Pedido, Motoboy } from "@/types/database";
import PedidoCard from "./PedidoCard";
import Modal from "@/components/ui/Modal";
import PedidoForm from "@/components/pedidos/PedidoForm";
import VisualizarPedidoModal from "@/components/pedidos/VisualizarPedidoModal";
import { deletePedido, atualizarStatusPedido } from "@/app/actions/pedidos";
import styles from "./pedidos-kanban.module.css";

interface PedidosKanbanProps {
  pedidos: (Pedido & { motoboy: Motoboy | null })[];
  motoboys: Motoboy[];
}

const COLUMNS = [
  { id: "em_preparacao", title: "Em Preparação", status: ["em_preparacao", "pendente"] },
  { id: "pronto", title: "Pronto", status: ["pronto"] },
  { id: "saindo_entrega", title: "Saiu para Entrega", status: ["saindo_entrega", "em_andamento"] },
  { id: "entregue", title: "Entregue", status: ["entregue"] },
  { id: "cancelado", title: "Cancelado", status: ["cancelado"] },
];

export default function PedidosKanban({ pedidos, motoboys }: PedidosKanbanProps) {
  const [editingPedido, setEditingPedido] = useState<Pedido | null>(null);
  const [viewingPedido, setViewingPedido] = useState<(Pedido & { motoboy: Motoboy | null }) | null>(null);
  const [enabled, setEnabled] = useState(false);

  // Evitar erros de hidratação com dnd em Next.js
  useEffect(() => {
    setEnabled(true);
  }, []);

  const handleEdit = (pedido: Pedido) => {
    setEditingPedido(pedido);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Tem certeza que deseja excluir este pedido?")) {
      const result = await deletePedido(id);
      if (result.error) {
        alert(result.error);
      }
    }
  };

  const onDragEnd = async (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    // O droppableId das colunas é o próprio status (ou o primeiro do array de status)
    // Para simplificar, usaremos o ID da coluna como o novo status
    const newStatus = destination.droppableId;
    
    // Atualizar no banco de dados
    const updateResult = await atualizarStatusPedido(draggableId, newStatus);
    if (updateResult.error) {
      alert(updateResult.error);
    }
  };

  const getPedidosByColumn = (statusList: string[]) => {
    return pedidos.filter((p) => statusList.includes(p.status));
  };

  if (!enabled) return null;

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className={styles.kanbanBoard}>
        {COLUMNS.map((col) => {
          const colPedidos = getPedidosByColumn(col.status);
          return (
            <div key={col.id} className={styles.kanbanColumn}>
              <div className={styles.columnHeader}>
                <h3 className={styles.columnTitle}>{col.title}</h3>
                <span className={styles.columnCount}>{colPedidos.length}</span>
              </div>
              <Droppable droppableId={col.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`${styles.cardsContainer} ${
                      snapshot.isDraggingOver ? styles.draggingOver : ""
                    }`}
                  >
                    {colPedidos.length === 0 ? (
                      <div className={styles.emptyColumn}>Sem pedidos</div>
                    ) : (
                      colPedidos.map((pedido, index) => (
                        <PedidoCard
                          key={pedido.id}
                          pedido={pedido}
                          index={index}
                          motoboys={motoboys}
                          onView={setViewingPedido}
                          onEdit={handleEdit}
                          onDelete={handleDelete}
                        />
                      ))
                    )}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          );
        })}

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

        {viewingPedido && (
          <VisualizarPedidoModal
            pedido={viewingPedido}
            isOpen={!!viewingPedido}
            onClose={() => setViewingPedido(null)}
          />
        )}
      </div>
    </DragDropContext>
  );
}
