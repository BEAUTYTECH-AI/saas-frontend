import Link from "next/link";

export default function NotFound() {
  return (
    <div className="login-bg" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", position: "relative" }}>
      <div className="glow-purple" />
      <div className="glow-gold" />

      <div style={{ position: "relative", zIndex: 10, textAlign: "center", maxWidth: "420px" }}>
        <p style={{ fontSize: "96px", fontWeight: 700, color: "#C9A55C", lineHeight: 1, marginBottom: "8px", letterSpacing: "-4px" }}>
          404
        </p>
        <h1 style={{ fontSize: "22px", fontWeight: 600, color: "#ffffff", marginBottom: "12px", letterSpacing: "-0.3px" }}>
          Página no encontrada
        </h1>
        <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.45)", marginBottom: "36px", lineHeight: 1.6 }}>
          La página que buscas no existe o fue movida a otra dirección.
        </p>
        <Link
          href="/dashboard"
          className="login-btn"
          style={{ display: "inline-block", padding: "14px 32px", textDecoration: "none", maxWidth: "240px" }}
        >
          Volver al dashboard
        </Link>
      </div>
    </div>
  );
}
