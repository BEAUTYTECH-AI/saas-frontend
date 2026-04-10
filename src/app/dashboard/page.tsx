import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase-server";

/**
 * Dashboard — Server Component con verificación de sesión del lado del servidor.
 *
 * Defense-in-depth: aunque el middleware ya protege esta ruta, realizamos
 * una segunda verificación contra el servidor de Supabase Auth para
 * prevenir cualquier bypass (ej. matcher mal configurado, caching, etc.).
 */
export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return <h1>Dashboard</h1>;
}
