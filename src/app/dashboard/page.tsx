import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase-server";

const STATS = [
  {
    title: "Reservas hoy",
    value: "12",
    subtitle: "+3 desde ayer",
  },
  {
    title: "Conversaciones activas",
    value: "8",
    subtitle: "2 requieren atención",
  },
  {
    title: "Contactos",
    value: "147",
    subtitle: "+5 esta semana",
  },
  {
    title: "Ingresos del mes",
    value: "$3,240",
    subtitle: "Meta: $5,000",
  },
];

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

  return (
    <>
      <div className="dashboard-grid">
        {STATS.map((stat) => (
          <div key={stat.title} className="dashboard-card">
            <p className="dashboard-card-title">{stat.title}</p>
            <p className="dashboard-card-value">{stat.value}</p>
            <p className="dashboard-card-subtitle">{stat.subtitle}</p>
          </div>
        ))}
      </div>
    </>
  );
}
