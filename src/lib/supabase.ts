import { createBrowserClient } from "@supabase/ssr";
import { getEnvVars } from "@/lib/env";

/**
 * Cliente Supabase para uso en Client Components.
 * Consume `getEnvVars()` centralizado en `@/lib/env` para evitar
 * duplicación con el cliente de servidor.
 */
export function createClient() {
  const { url, anonKey } = getEnvVars();
  return createBrowserClient(url, anonKey);
}
