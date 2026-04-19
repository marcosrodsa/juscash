"use client";

import GeometricBackground from "./geometric-background";

export default function HeroSectionSimple() {
  return (
    <div style={{ width: "100%", minHeight: "100vh", backgroundColor: "#ffffff", display: "flex", alignItems: "center", paddingLeft: "32px", paddingRight: "32px", position: "relative" }}>
      <GeometricBackground />
      <div style={{ maxWidth: "80rem", margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1fr 420px", gap: "64px", alignItems: "center", position: "relative", zIndex: 10 }}>
        {/* Left */}
        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <img
              src="https://www.juscash.com.br/wp-content/themes/s3/assets/img/logo-white.svg"
              alt="JusCash Logo"
              style={{ height: "32px", width: "auto" }}
            />
          </div>

          <h1 style={{ fontSize: "48px", fontWeight: "bold", lineHeight: "1.15", color: "#111827" }}>
            Dashboard de<br />
            <span style={{ color: "#0F8B8D" }}>performance</span><br />
            JusCash
          </h1>

          <div style={{ height: "4px", width: "64px", borderRadius: "9999px", background: "#0F8B8D" }} />

          <p style={{ fontSize: "18px", lineHeight: "1.5", maxWidth: "32rem", color: "#4b5563" }}>
            Visualize a performance de cada canal, diagnostique gargalos no funil e tome decisões baseadas em dados.
          </p>

          <div style={{ display: "flex", gap: "48px", paddingTop: "16px" }}>
            {[
              { value: "15K", label: "Advogados no funil" },
              { value: "1.2K", label: "Transações realizadas" },
              { value: "6", label: "Canais de aquisição" },
            ].map((s) => (
              <div key={s.label}>
                <p style={{ fontSize: "30px", fontWeight: "bold", marginBottom: "4px", color: "#0F8B8D" }}>
                  {s.value}
                </p>
                <p style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: "500", color: "#6b7280" }}>
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Login Form */}
        <div style={{ backgroundColor: "white", borderRadius: "16px", padding: "32px", border: "1px solid #e5e7eb", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }}>
          <h2 style={{ fontSize: "24px", fontWeight: "bold", color: "#111827", marginBottom: "4px" }}>Bem-vindo de volta</h2>
          <p style={{ fontSize: "14px", color: "#6b7280", marginBottom: "24px" }}>Acesse seu dashboard de performance</p>

          <div style={{ height: "1px", width: "100%", marginBottom: "24px", background: "rgba(15,139,141,0.1)" }} />

          <form style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div>
              <label style={{ display: "block", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: "600", color: "#111827", marginBottom: "8px" }}>
                Email
              </label>
              <input
                type="email"
                placeholder="seu@escritorio.com.br"
                style={{ width: "100%", borderRadius: "8px", paddingLeft: "16px", paddingRight: "16px", paddingTop: "12px", paddingBottom: "12px", fontSize: "14px", border: "1px solid #d1d5db", backgroundColor: "#f3f4f6" }}
              />
            </div>

            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <label style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: "600", color: "#111827" }}>
                  Senha
                </label>
                <button type="button" style={{ fontSize: "12px", fontWeight: "500", color: "#0F8B8D", background: "none", border: "none", cursor: "pointer" }}>
                  Esqueceu?
                </button>
              </div>
              <input
                type="password"
                placeholder="••••••••••"
                style={{ width: "100%", borderRadius: "8px", paddingLeft: "16px", paddingRight: "16px", paddingTop: "12px", paddingBottom: "12px", fontSize: "14px", border: "1px solid #d1d5db", backgroundColor: "#f3f4f6" }}
              />
            </div>

            <button
              type="submit"
              style={{ width: "100%", paddingTop: "12px", paddingBottom: "12px", borderRadius: "8px", fontSize: "14px", fontWeight: "600", color: "white", background: "#002355", border: "none", cursor: "pointer", transition: "opacity 0.2s" }}
            >
              Entrar no Dashboard →
            </button>
          </form>

          <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "24px 0" }}>
            <div style={{ flex: 1, height: "1px", backgroundColor: "#e5e7eb" }} />
            <span style={{ fontSize: "12px", color: "#9ca3af" }}>ou</span>
            <div style={{ flex: 1, height: "1px", backgroundColor: "#e5e7eb" }} />
          </div>

          <p style={{ textAlign: "center", fontSize: "14px", color: "#6b7280" }}>
            Sem conta?{" "}
            <a href="/auth/signup" style={{ fontWeight: "600", color: "#0F8B8D", textDecoration: "none" }}>
              Solicitar acesso
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
