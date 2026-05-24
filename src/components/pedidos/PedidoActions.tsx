"use client";

import { useState, useRef, useEffect } from "react";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import styles from "@/app/admin/pedidos/pedidos.module.css";
import type { Pedido } from "@/types/database";

interface PedidoActionsProps {
  pedido: Pedido;
  onEdit: (pedido: Pedido) => void;
  onDelete: (id: string) => void;
}

export default function PedidoActions({ pedido, onEdit, onDelete }: PedidoActionsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={styles.actionsCell} ref={menuRef}>
      <button
        type="button"
        className={styles.actionBtn}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Ações"
      >
        <MoreVertIcon fontSize="small" />
      </button>

      {isOpen && (
        <div className={styles.actionMenu}>
          <button
            type="button"
            className={styles.actionMenuItem}
            onClick={() => {
              onEdit(pedido);
              setIsOpen(false);
            }}
          >
            <EditIcon fontSize="inherit" />
            Editar
          </button>
          <button
            type="button"
            className={`${styles.actionMenuItem} ${styles.actionMenuItemDelete}`}
            onClick={() => {
              if (confirm("Tem certeza que deseja excluir este pedido?")) {
                onDelete(pedido.id);
              }
              setIsOpen(false);
            }}
          >
            <DeleteIcon fontSize="inherit" />
            Excluir
          </button>
        </div>
      )}
    </div>
  );
}
