"use client";

import { useActionState } from "react";
import { createTenant } from "@/app/actions/tenants";
import styles from "@/app/admin/cadastro/motoboys/motoboys.module.css";
import Link from "next/link";

export default function RegistroEmpresaForm() {
  const [state, formAction, isPending] = useActionState(createTenant, {});

  return (
    <div className={styles.formCard} style={{ margin: "40px auto" }}>
      <h2>Registrar Empresa</h2>
      <form action={formAction} className={styles.formStack}>
        {state.error && <p className={styles.error}>{state.error}</p>}

        <div className={styles.formField}>
          <label className={styles.formLabel}>Nome da Empresa</label>
          <input name="nomeEmpresa" className={styles.formInput} required />
        </div>

        <div className={styles.formField}>
          <label className={styles.formLabel}>Usuário Administrador</label>
          <input name="usernameAdmin" className={styles.formInput} required />
        </div>

        <div className={styles.formField}>
          <label className={styles.formLabel}>Senha</label>
          <input name="passwordAdmin" type="password" className={styles.formInput} required minLength={6} />
        </div>

        <button type="submit" className={styles.primaryBtn} disabled={isPending}>
          {isPending ? "Registrando..." : "Registrar Empresa"}
        </button>
        
      </form>
    </div>
  );
}
