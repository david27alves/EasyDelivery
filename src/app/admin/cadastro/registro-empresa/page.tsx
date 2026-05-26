import RegistroEmpresaForm from "@/components/auth/RegistroEmpresaForm";
import adminStyles from "../../admin.module.css";

export default function RegisterPage() {
  return (
    <main className={adminStyles.main}>
      <h2 className={adminStyles.pageTitle}>Registrar Nova Empresa</h2>
      <p className={adminStyles.pageSubtitle}>
        Crie uma nova conta de empresa e configure seu acesso administrativo.
      </p>
      <RegistroEmpresaForm />
    </main>
  );
}
