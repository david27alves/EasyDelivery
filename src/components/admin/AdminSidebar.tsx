import AdminNav from "@/components/admin/AdminNav";
import LogoutForm from "@/components/admin/LogoutForm";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import styles from "@/app/admin/admin.module.css";

type AdminSidebarProps = {
  username: string;
  tenantName: string;
};

export default function AdminSidebar({ username, tenantName }: AdminSidebarProps) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <RestaurantMenuIcon className={styles.brandIcon} />
        <h1 className={styles.brandTitle}>EasyDelivery</h1>
      </div>

      <AdminNav />

      <div className={styles.footer}>
        <p className={styles.footerLabel}>Empresa: {tenantName}</p>
        <p className={styles.footerLabel}>Conectado como</p>
        <p className={styles.footerUser}>{username.toUpperCase()}</p>
        <LogoutForm />
      </div>
    </aside>
  );
}
