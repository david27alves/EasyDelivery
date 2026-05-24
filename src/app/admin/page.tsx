import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import { getDisplayUsername } from "@/lib/auth/get-display-username";
import { createClient } from "@/lib/supabase/server";
import styles from "./admin.module.css";

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const username = user
    ? await getDisplayUsername(
        user.id,
        user.user_metadata?.username as string | undefined,
      )
    : "Usuário";

  const cards = [
    { title: "Pedidos hoje", value: "—", icon: ReceiptLongIcon },
    { title: "Cardápio", value: "—", icon: DashboardIcon },
    { title: "Clientes", value: "—", icon: PeopleIcon },
  ];

  return (
    <>
      <h2 className={styles.pageTitle}>Olá, {username}</h2>
      <p className={styles.pageSubtitle}>
        Visão geral do painel administrativo do Easy Delivery.
      </p>
      <div className={styles.cards}>
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <article key={card.title} className={styles.card}>
              <div className={styles.cardHeader}>
                <Icon style={{ color: "#e85d04" }} />
                <h3 className={styles.cardTitle}>{card.title}</h3>
              </div>
              <p className={styles.cardValue}>{card.value}</p>
            </article>
          );
        })}
      </div>
    </>
  );
}
