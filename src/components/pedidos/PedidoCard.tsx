import { Draggable } from "@hello-pangea/dnd";
import { formatCurrency } from "@/lib/pedidos/format";
import type { Pedido, Motoboy } from "@/types/database";
import VisibilityIcon from "@mui/icons-material/Visibility";
import PrintIcon from "@mui/icons-material/Print";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import PedidoActions from "@/components/pedidos/PedidoActions";
import AlocacaoPedido from "@/components/pedidos/AlocacaoPedido";
import { avancarStatusPedido } from "@/app/actions/pedidos";
import styles from "./pedidos-kanban.module.css";
import tableStyles from "@/app/admin/pedidos/pedidos.module.css";

interface PedidoCardProps {
  pedido: Pedido & { motoboy: Motoboy | null };
  index: number;
  motoboys: Motoboy[];
  onView: (pedido: Pedido & { motoboy: Motoboy | null }) => void;
  onEdit: (pedido: Pedido) => void;
  onDelete: (id: string) => void;
}

export default function PedidoCard({
  pedido,
  index,
  motoboys,
  onView,
  onEdit,
  onDelete,
}: PedidoCardProps) {
  const handleAvancar = async () => {
    const result = await avancarStatusPedido(pedido.id, pedido.status);
    if (result.error) {
      alert(result.error);
    }
  };

  const canAvancar = !["entregue", "cancelado"].includes(pedido.status);

  return (
    <Draggable draggableId={pedido.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`${styles.pedidoCard} ${
            snapshot.isDragging ? styles.dragging : ""
          }`}
        >
          <div className={styles.cardHeader}>
            <span className={styles.pedidoNumber}>#{pedido.numero_pedido}</span>
            <div className={styles.actions}>
              <button
                type="button"
                className={tableStyles.actionBtn}
                onClick={() => onView(pedido)}
                title="Visualizar Pedido"
              >
                <VisibilityIcon fontSize="small" />
              </button>
              {canAvancar && (
                <button
                  type="button"
                  className={`${tableStyles.actionBtn} ${styles.avancarBtn}`}
                  onClick={handleAvancar}
                  title="Próxima Etapa"
                >
                  <ArrowForwardIcon fontSize="small" />
                </button>
              )}
            </div>
          </div>

          <div className={styles.cardBody}>
            <div className={styles.clienteNome}>{pedido.cliente_nome}</div>
            <div className={styles.enderecoText}>
              {pedido.endereco}, {pedido.numero} - {pedido.bairro}
            </div>
            {/* <div className={styles.valorTotal}>
              {formatCurrency(Number(pedido.valor_total))}
            </div> */}
          </div>

          <div className={styles.cardFooter}>
            <div className={styles.motoboyInfo}>
              {pedido.motoboy ? (
                <span>🏍️ {pedido.motoboy.nome}</span>
              ) : (
                pedido.status === "pendente" || pedido.status === "em_preparacao" ? (
                  <AlocacaoPedido
                    pedidoId={pedido.id}
                    numeroPedido={pedido.numero_pedido}
                    motoboys={motoboys}
                  />
                ) : (
                  <span style={{ fontStyle: "italic", opacity: 0.6 }}>Sem motoboy</span>
                )
              )}
            </div>
            <PedidoActions
              pedido={pedido}
              onEdit={(p) => onEdit(p)}
              onDelete={onDelete}
            />
          </div>
        </div>
      )}
    </Draggable>
  );
}
