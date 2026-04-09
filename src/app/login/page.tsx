"use client";

// Forzamos render dinámico: la página lee cookies de Supabase Auth vía
// getUser() en el efecto inicial. Aunque es un Client Component, evitamos
// cualquier optimización estática que pudiera cachear estado de sesión.
export const dynamic = "force-dynamic";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { AuthError } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase";

// Singleton del cliente Supabase: se obtiene una sola vez por módulo.
// createClient() ahora cachea internamente (ver src/lib/supabase.ts).
const supabase = createClient();

/**
 * Traduce errores de Supabase Auth a mensajes en español amigables.
 * Mantenemos un fallback genérico para no filtrar detalles internos,
 * pero cubrimos los casos más comunes para una mejor UX — incluyendo
 * el rate limit de Supabase (#17 de la auditoría).
 */
function mapAuthError(error: AuthError): string {
  const msg = error.message.toLowerCase();

  if (msg.includes("invalid login credentials")) {
    return "Correo o contraseña incorrectos.";
  }
  if (msg.includes("email not confirmed")) {
    return "Debes confirmar tu correo antes de iniciar sesión.";
  }
  if (msg.includes("rate limit") || msg.includes("too many requests")) {
    return "Demasiados intentos. Espera unos minutos antes de volver a intentar.";
  }
  if (msg.includes("network") || msg.includes("fetch")) {
    return "Error de conexión. Verifica tu internet e intenta de nuevo.";
  }

  return "No pudimos iniciar sesión. Intenta de nuevo.";
}

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    // Verificación inicial de sesión contra el servidor de Supabase Auth.
    // Usamos getUser() (no getSession()) porque getUser() valida el JWT
    // contra el servidor; getSession() solo lee cookies sin verificar.
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        router.replace("/dashboard");
      } else {
        setCheckingSession(false);
      }
    });

    // Listener de cambios de auth: reacciona a logins en otras pestañas,
    // refresh de token, o expiración de sesión mientras el usuario está
    // en esta página. Previene estados inconsistentes entre tabs.
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && session) {
        router.replace("/dashboard");
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      // Log completo del error para debugging / futuro Sentry.
      // El usuario solo ve el mensaje traducido.
      console.error("Supabase auth error:", authError);
      setError(mapAuthError(authError));
      setLoading(false);
      return;
    }

    // SIGNED_IN dispara también onAuthStateChange, pero redirigimos
    // aquí de inmediato para mejor UX (sin esperar el round-trip del listener).
    router.replace("/dashboard");
  }

  if (checkingSession) {
    return (
      <div className="login-bg flex min-h-screen items-center justify-center">
        <div className="glow-purple" />
        <div className="glow-gold" />
      </div>
    );
  }

  return (
    <div className="login-bg flex min-h-screen items-center justify-center px-4 relative overflow-hidden">
      {/* Glow effects */}
      <div className="glow-purple" />
      <div className="glow-gold" />

      {/* Decorative corner lines (desktop only) */}
      <div className="corner-line corner-top-left" />
      <div className="corner-line corner-top-right" />
      <div className="corner-line corner-bottom-left" />
      <div className="corner-line corner-bottom-right" />

      <div className="relative z-10 w-full max-w-sm flex flex-col items-center">
        {/* Logo with float animation and gold glow behind */}
        <div className="relative mb-4">
          <div className="logo-glow" />
          <Image
            src="/logo.png"
            alt="BeautyChat"
            width={100}
            height={100}
            priority
            className="logo-float relative z-10"
          />
        </div>

        {/* Title + Tagline — contraste subido de #6B6B6B a #9B9B9B
            para cumplir WCAG AA con margen sobre el fondo #0A0A0A. */}
        <h1 className="text-3xl font-medium tracking-[-0.5px] text-white mb-1">
          BeautyChat
        </h1>
        <p className="text-[#9B9B9B] text-sm mb-7 text-center">
          Automatiza tus reservas con IA y WhatsApp
        </p>

        {/* Login form */}
        <form onSubmit={handleSubmit} className="w-full space-y-4">
          <div>
            <label htmlFor="email" className="login-label">
              Correo electrónico
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="tu@email.com"
              className="login-input"
              autoComplete="email"
            />
          </div>

          <div>
            <label htmlFor="password" className="login-label">
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              className="login-input"
              autoComplete="current-password"
            />
          </div>

          {/* Live region SIEMPRE presente en DOM para que los lectores de
              pantalla anuncien el error la primera vez que aparezca.
              aria-atomic asegura que se lea el mensaje completo. */}
          <div role="alert" aria-live="assertive" aria-atomic="true">
            {error && <div className="login-error">{error}</div>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="login-btn"
          >
            {loading ? "Iniciando sesión..." : "Iniciar sesión"}
          </button>
        </form>

        {/* Registration — deshabilitado hasta que exista la página.
            Usamos <span aria-disabled="true"> en lugar de <a href="#"> para
            evitar que lectores de pantalla y usuarios de teclado lo perciban
            como un enlace navegable roto. */}
        <p className="mt-5 text-sm text-[#9B9B9B] text-center">
          ¿No tienes cuenta?{" "}
          <span
            aria-disabled="true"
            className="text-[#C9A55C] cursor-not-allowed"
          >
            Próximamente
          </span>
        </p>
      </div>
    </div>
  );
}
