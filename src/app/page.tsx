import { redirect } from "next/navigation";

/**
 * Root page — redirige a /login.
 *
 * Si el usuario ya tiene sesión, el middleware lo reenviará a /dashboard
 * cuando llegue a /login, así que con una sola redirección aquí cubrimos
 * ambos flujos sin duplicar lógica de auth.
 */
export default function HomePage() {
  redirect("/login");
}
