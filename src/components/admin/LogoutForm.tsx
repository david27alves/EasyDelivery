"use client";

import { logout } from "@/app/actions/auth";
import styles from "@/app/admin/admin.module.css";

export default function LogoutForm() {
  return (
    <form action={logout} className={styles.logoutForm}>
      <button type="submit" className={styles.logoutBtn}>
        Sair
      </button>
    </form>
  );
}
