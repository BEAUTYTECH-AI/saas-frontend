/**
 * Centraliza la lectura de variables de entorno públicas de Supabase.
 *
 * Motivación: antes la lectura de `process.env.NEXT_PUBLIC_*` estaba
 * duplicada entre el cliente del browser y el del servidor. Con esta
 * utilidad, ambos clientes comparten la misma fuente de verdad y la
 * validación de variables ausentes falla temprano con un mensaje claro
 * en lugar de romperse en tiempo de ejecución con un error opaco.
 */
export function getEnvVars(): { supabaseUrl: string; supabaseAnonKey: string } {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl) {
    throw new Error(
      "Missing environment variable: NEXT_PUBLIC_SUPABASE_URL"
    );
  }

  if (!supabaseAnonKey) {
    throw new Error(
      "Missing environment variable: NEXT_PUBLIC_SUPABASE_ANON_KEY"
    );
  }

  return { supabaseUrl, supabaseAnonKey };
}
