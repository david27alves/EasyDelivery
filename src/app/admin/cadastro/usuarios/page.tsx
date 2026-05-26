import { createClient } from "@/lib/supabase/server";
import { getTenantId } from "@/lib/auth/get-tenant-id";
import type { Profile } from "@/types/database";
import NovoUsuarioModal from "@/components/admin/usuarios/NovoUsuarioModal";
import DeleteUserButton from "@/components/admin/usuarios/DeleteUserButton";
import adminStyles from "../../admin.module.css";
import styles from "../../pedidos/pedidos.module.css";

export const metadata = {
  title: "EasyDelivery — Usuários",
};

async function getUsuarios(): Promise<Profile[]> {
  const tenantId = await getTenantId();
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("tenant_id", tenantId)
    .order("username", { ascending: true });

  if (error) {
    console.error("Erro ao buscar usuários:", error.message);
    return [];
  }

  return data ?? [];
}

export default async function UsuariosPage() {
  const usuarios = await getUsuarios();

  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerText}>
          <h2 className={adminStyles.pageTitle}>Usuários</h2>
          <p className={adminStyles.pageSubtitle}>
            Gerencie os usuários que têm acesso ao painel da sua empresa.
          </p>
        </div>
        <NovoUsuarioModal />
      </header>

      <div className={adminStyles.tableContainer} style={{ marginTop: "2rem" }}>
        <table className={adminStyles.table}>
          <thead>
            <tr>
              <th>Nome de Usuário</th>
              <th>Criado em</th>
              <th style={{ textAlign: "right" }}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.length === 0 ? (
              <tr>
                <td colSpan={3} style={{ textAlign: "center", padding: "2rem" }}>
                  Nenhum usuário encontrado.
                </td>
              </tr>
            ) : (
              usuarios.map((usuario) => (
                <tr key={usuario.id}>
                  <td>{usuario.username}</td>
                  <td>{new Date(usuario.created_at).toLocaleDateString("pt-BR")}</td>
                  <td style={{ textAlign: "right" }}>
                    <DeleteUserButton userId={usuario.id} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
