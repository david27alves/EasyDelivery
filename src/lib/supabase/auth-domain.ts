/** Domínio interno para mapear usuário → e-mail do Supabase Auth */
export const AUTH_EMAIL_DOMAIN =
  process.env.NEXT_PUBLIC_AUTH_EMAIL_DOMAIN ?? "easydelivery.local";

export function normalizeUsername(username: string): string {
  return username.trim().toLowerCase();
}

export function usernameToAuthEmail(username: string): string {
  return `${normalizeUsername(username)}@${AUTH_EMAIL_DOMAIN}`;
}
