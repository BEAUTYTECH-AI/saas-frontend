"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="login-bg" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", position: "relative" }}>
      <div className="glow-purple" />
      <div className="glow-gold" />

      <div style={{ position: "relative", zIndex: 10, textAlign: "center", maxWidth: "420px" }}>
        <p style={{ fontSize: "64px", fontWeight: 700, color: "#C9A55C", lineHeight: 1, marginBottom: "16px" }}>
          :(
        </p>
        <h1 style={{ fontSize: "22px", fontWeight: 600, color: "#ffffff", marginBottom: "12px", letterSpacing: "-0.3px" }}>
          Algo salió mal
        </h1>
        <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.45)", marginBottom: "32px", lineHeight: 1.6 }}>
          Ocurrió un error inesperado. Puedes intentar de nuevo o volver al inicio.
        </p>
        <button onClick={reset} className="login-btn" style={{ maxWidth: "220px", margin: "0 auto", padding: "14px 24px" }}>
          Intentar de nuevo
        </button>
      </div>
    </div>
  );
}
