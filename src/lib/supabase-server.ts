import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getEnvVars } from "@/lib/env";

/**
 * Cliente Supabase para Server Components, Server Actions y Route Handlers.
 * Consume `getEnvVars()` centralizado en `@/lib/env` para mantener una
 * sola fuente de verdad sobre las variables de entorno.
 */
export async function createServerSupabaseClient() {
  const cookieStore = await cookies();
  const { supabaseUrl, supabaseAnonKey } = getEnvVars();

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // setAll falla en Server Components donde las cookies son read-only.
          // Seguro ignorar: el middleware es quien refresca la sesión.
        }
      },
    },
  });
}
