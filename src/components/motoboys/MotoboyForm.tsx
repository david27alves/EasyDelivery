"use client";

import { type MotoboyFormState } from "@/app/actions/motoboys";
import styles from "@/app/admin/cadastro/motoboys/motoboys.module.css";
import type { Motoboy } from "@/types/database";
import Link from "next/link";
import { useActionState } from "react";

const initialState: MotoboyFormState = {};

interface MotoboyFormProps {
  motoboy?: Motoboy;
  action: (prevState: MotoboyFormState, formData: FormData) => Promise<MotoboyFormState>;
  onCancel?: () => void;
  isModal?: boolean;
}

export default function MotoboyForm({ motoboy, action, onCancel, isModal }: MotoboyFormProps) {
  const [state, formAction, pending] = useActionState(action, initialState);

  const formContent = (
    <div className={styles.formStack}>
      {state.error && <div className={styles.error}>{state.error}</div>}

      <div className={styles.formField}>
        <label className={styles.formLabel} htmlFor="nome">
          Nome *
        </label>
        <input
          id="nome"
          name="nome"
          type="text"
          required
          className={styles.formInput}
          placeholder="Nome completo"
          defaultValue={motoboy?.nome}
        />
      </div>

      <div className={styles.formField}>
        <label className={styles.formLabel} htmlFor="telefone">
          Telefone *
        </label>
        <input
          id="telefone"
          name="telefone"
          type="tel"
          required
          className={styles.formInput}
          placeholder="(00) 00000-0000"
          defaultValue={motoboy?.telefone}
        />
      </div>

      <div className={styles.formField}>
        <label className={styles.formLabel} htmlFor="placa">
          Placa da moto
        </label>
        <input
          id="placa"
          name="placa"
          type="text"
          className={styles.formInput}
          placeholder="ABC-1D23"
          defaultValue={motoboy?.placa ?? ""}
        />
      </div>

      <label className={styles.formCheckbox}>
        <input
          type="checkbox"
          name="ativo"
          defaultChecked={motoboy ? motoboy.ativo : true}
        />
        Motoboy ativo
      </label>

      <div className={styles.formActions}>
        <button
          type="submit"
          className={styles.primaryBtn}
          disabled={pending}
        >
          {pending ? "Salvando…" : "Salvar motoboy"}
        </button>
        {onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            className={styles.secondaryBtn}
          >
            Cancelar
          </button>
        ) : (
          <Link href="/admin/cadastro/motoboys" className={styles.secondaryBtn}>
            Cancelar
          </Link>
        )}
      </div>
    </div>
  );

  if (isModal) {
    return <form action={formAction}>{formContent}</form>;
  }

  return (
    <form action={formAction} className={styles.formCard}>
      {formContent}
    </form>
  );
}
