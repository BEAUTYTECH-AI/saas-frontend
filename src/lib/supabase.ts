import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getEnvVars } from "@/lib/env";

/**
 * Cliente Supabase browser con patrón singleton explícito.
 *
 * Aunque createBrowserClient internamente deduplica por URL+key, el patrón
 * de llamar createClient() dentro del render genera una nueva referencia
 * de `supabase.auth` en cada render. Eso rompe arrays de dependencias de
 * hooks y dispara re-ejecuciones innecesarias de efectos.
 *
 * Con el cache a nivel de módulo garantizamos una sola instancia durante
 * toda la vida de la sesión del browser.
 */
let client: SupabaseClient | null = null;

export function createClient(): SupabaseClient {
  if (client) return client;
  const { supabaseUrl, supabaseAnonKey } = getEnvVars();
  client = createBrowserClient(supabaseUrl, supabaseAnonKey);
  return client;
}
