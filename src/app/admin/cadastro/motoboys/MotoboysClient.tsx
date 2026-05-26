"use client";

import { useState } from "react";
import { formatDate, formatTelefone } from "@/lib/motoboys/format";
import type { Motoboy } from "@/types/database";
import adminStyles from "../../admin.module.css";
import styles from "./motoboys.module.css";
import MotoboyModal from "@/components/motoboys/MotoboyModal";

interface MotoboysClientProps {
  initialMotoboys: Motoboy[];
}

export default function MotoboysClient({ initialMotoboys }: MotoboysClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMotoboy, setSelectedMotoboy] = useState<Motoboy | undefined>(undefined);

  const handleOpenNew = () => {
    setSelectedMotoboy(undefined);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (motoboy: Motoboy) => {
    setSelectedMotoboy(motoboy);
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setSelectedMotoboy(undefined);
  };

  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerText}>
          <h2 className={adminStyles.pageTitle}>Motoboys</h2>
          <p className={adminStyles.pageSubtitle}>
            Cadastro e gestão de motoboys para entregas.
          </p>
        </div>
        <button 
          onClick={handleOpenNew} 
          className={styles.primaryBtn}
        >
          + Novo motoboy
        </button>
      </header>

      <div className={styles.tableWrap}>
        {initialMotoboys.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>Nenhum motoboy cadastrado</p>
            <p className={styles.emptyText}>
              Cadastre o primeiro motoboy para começar as entregas.
            </p>
            <button 
              onClick={handleOpenNew} 
              className={styles.primaryBtn}
            >
              + Cadastrar motoboy
            </button>
          </div>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Telefone</th>
                <th>Placa</th>
                <th>Status</th>
                <th>Cadastro</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {initialMotoboys.map((motoboy) => (
                <tr key={motoboy.id}>
                  <td>{motoboy.nome}</td>
                  <td>{formatTelefone(motoboy.telefone)}</td>
                  <td>{motoboy.placa ?? "—"}</td>
                  <td>
                    <span
                      className={`${styles.badge} ${
                        motoboy.ativo ? styles.badgeActive : styles.badgeInactive
                      }`}
                    >
                      {motoboy.ativo ? "Ativo" : "Inativo"}
                    </span>
                  </td>
                  <td>{formatDate(motoboy.created_at)}</td>
                  <td>
                    <button
                      onClick={() => handleOpenEdit(motoboy)}
                      className={styles.editBtn}
                    >
                      Editar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <MotoboyModal 
        isOpen={isModalOpen} 
        onClose={handleClose}
        motoboy={selectedMotoboy}
      />
    </>
  );
}
