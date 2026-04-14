export default function Loading() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(145deg, #0A0A0A 0%, #1A1A2E 50%, #16213E 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
        {/* Spinner */}
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            border: "2px solid rgba(107, 78, 158, 0.2)",
            borderTopColor: "#C9A55C",
            animation: "spin 0.8s linear infinite",
          }}
        />
        <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.4)", letterSpacing: "0.5px" }}>
          Cargando...
        </p>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
