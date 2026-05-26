import AdminSidebar from "@/components/admin/AdminSidebar";
import { getDisplayUsername } from "@/lib/auth/get-display-username";
import { getTenantName } from "@/lib/auth/get-tenant-name";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import styles from "./admin.module.css";

export const metadata = {
  title: "EasyDelivery — Admin",
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const [username, tenantName] = await Promise.all([
    getDisplayUsername(
      user.id,
      user.user_metadata?.username as string | undefined,
    ),
    getTenantName(),
  ]);

  return (
    <div className={styles.layout}>
      <AdminSidebar username={username} tenantName={tenantName} />
      <main className={styles.main}>{children}</main>
    </div>
  );
}
