import { createHash } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "afterglow_admin";

export function tokenFor(password: string) {
  return createHash("sha256").update(`afterglow:${password}`).digest("hex");
}

/** Sessão admin válida = cookie com o hash da senha configurada em ADMIN_PASSWORD. */
export async function isAdmin(): Promise<boolean> {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return false;
  const cookieStore = await cookies();
  return cookieStore.get(ADMIN_COOKIE)?.value === tokenFor(password);
}
