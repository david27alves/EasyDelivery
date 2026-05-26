"use client";

import { useActionState, useEffect, useState } from "react";
import { createUser, type UserFormState } from "@/app/actions/usuarios";
import Modal from "@/components/ui/Modal";
import styles from "@/app/admin/cadastro/motoboys/motoboys.module.css";

const initialState: UserFormState = {};

export default function NovoUsuarioModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [state, formAction, isPending] = useActionState(createUser, initialState);

  useEffect(() => {
    if (state.success) {
      setIsOpen(false);
    }
  }, [state.success]);

  return (
    <>
      <button className={styles.primaryBtn} onClick={() => setIsOpen(true)}>
        Novo Usuário
      </button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Cadastrar Novo Usuário"
      >
        <form action={formAction} className={styles.formStack}>
          <div className={styles.formField}>
            <label htmlFor="username" className={styles.formLabel}>
              Nome de Usuário
            </label>
            <input
              type="text"
              id="username"
              name="username"
              className={styles.formInput}
              placeholder="ex: joao.silva"
              required
            />
          </div>

          <div className={styles.formField}>
            <label htmlFor="password" className={styles.formLabel}>
              Senha
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className={styles.formInput}
              placeholder="Mínimo 6 caracteres"
              required
              minLength={6}
            />
          </div>

          {state.error && <p className={styles.error}>{state.error}</p>}

          <div className={styles.formActions}>
            <button
              type="submit"
              className={styles.primaryBtn}
              disabled={isPending}
            >
              {isPending ? "Cadastrando..." : "Cadastrar"}
            </button>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => setIsOpen(false)}
              disabled={isPending}
            >
              Cancelar
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
