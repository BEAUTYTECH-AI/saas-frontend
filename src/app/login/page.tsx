"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { createClient } from "@/lib/supabase";

// Instancia del cliente Supabase a nivel de módulo: se crea una sola vez
// al cargar el módulo, no en cada render del componente. Esto evita que
// `useEffect` observe una nueva referencia cada render y previene loops
// de efectos, además de ahorrar trabajo innecesario en los re-renders.
const supabase = createClient();

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    // Usamos getUser() en lugar de getSession() porque getSession() solo
    // lee las cookies localmente y su user object no está verificado.
    // getUser() contacta al servidor de Supabase Auth para validar el token.
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        router.replace("/dashboard");
      } else {
        setCheckingSession(false);
      }
    });
    // `supabase` es constante de módulo (fuera del componente), no necesita
    // estar en el array de deps.
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.log("Error de Supabase:", error);
      setError(error.message || "Credenciales inválidas. Verifica tu correo y contraseña.");
      setLoading(false);
      return;
    }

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

        {/* Title + Tagline */}
        <h1 className="text-3xl font-medium tracking-[-0.5px] text-white mb-1">
          BeautyChat
        </h1>
        <p className="text-[#6B6B6B] text-sm mb-7 text-center">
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

          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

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
        <p className="mt-5 text-sm text-[#6B6B6B] text-center">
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
