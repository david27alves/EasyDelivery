import adminStyles from "../admin.module.css";

export const metadata = {
  title: "Easy Delivery — Configurações",
};

export default function ConfiguracoesPage() {
  return (
    <>
      <h2 className={adminStyles.pageTitle}>Configurações</h2>
      <p className={adminStyles.pageSubtitle}>
        Gerencie as configurações gerais do sistema.
      </p>
      <div className={adminStyles.card}>
        <p>Configurações gerais do sistema em desenvolvimento.</p>
      </div>
    </>
  );
}
