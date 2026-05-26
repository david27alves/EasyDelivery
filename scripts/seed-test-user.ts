/**
 * Cria o usuário de teste: david / 1234
 *
 * Uso:
 *   1. Copie .env.example para .env.local e preencha as chaves do Supabase
 *   2. Rode a migration em supabase/migrations no SQL Editor do Supabase
 *   3. npm run seed:user
 */
import { config } from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { resolve } from "path";

config({ path: resolve(process.cwd(), ".env.local") });

const TEST_USERNAME = "david";
const TEST_PASSWORD = "123456";
const AUTH_DOMAIN =
  process.env.NEXT_PUBLIC_AUTH_EMAIL_DOMAIN ?? "easydelivery.local";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceRoleKey) {
  console.error(
    "Defina NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY em .env.local",
  );
  process.exit(1);
}

const email = `${TEST_USERNAME}@${AUTH_DOMAIN}`;

const supabase = createClient(url, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function main() {
  const { data: list } = await supabase.auth.admin.listUsers();
  const existing = list?.users.find(
    (u) => u.email?.toLowerCase() === email.toLowerCase(),
  );

  let userId = existing?.id;

  if (existing) {
    const { error } = await supabase.auth.admin.updateUserById(existing.id, {
      password: TEST_PASSWORD,
      user_metadata: { username: TEST_USERNAME },
    });
    if (error) throw error;
    console.log(`Usuário "${TEST_USERNAME}" já existia — senha atualizada.`);
  } else {
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password: TEST_PASSWORD,
      email_confirm: true,
      user_metadata: { username: TEST_USERNAME },
    });
    if (error) throw error;
    userId = data.user.id;
    console.log(`Usuário "${TEST_USERNAME}" criado.`);
  }

  if (!userId) {
    throw new Error("Não foi possível obter o id do usuário.");
  }

  // Garante que existe um tenant padrão
  const { data: tenantData, error: tenantError } = await supabase
    .from("tenants")
    .select("id")
    .limit(1)
    .single();

  let tenantId = tenantData?.id;

  if (tenantError || !tenantId) {
    console.log("Criando tenant padrão...");
    const { data: newTenant, error: createTenantError } = await supabase
      .from("tenants")
      .insert({ nome: "Empresa de Teste" })
      .select("id")
      .single();

    if (createTenantError) {
      console.error("Erro ao criar tenant padrão:", createTenantError);
      throw createTenantError;
    }
    tenantId = newTenant.id;
  }

  const { error: profileError } = await supabase.from("profiles").upsert(
    { id: userId, username: TEST_USERNAME, tenant_id: tenantId },
    { onConflict: "id" },
  );

  if (profileError) {
    console.error(
      "Erro ao salvar perfil. Verifique as migrations.",
    );
    throw profileError;
  }

  console.log(`Perfil vinculado ao tenant "${tenantId}". Login: usuário "${TEST_USERNAME}", senha "${TEST_PASSWORD}"`);
  console.log(`E-mail interno do Auth: ${email}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
