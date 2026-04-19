"use client";

import { useState } from "react";

export default function DashboardDrawer() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: "fixed",
          left: isOpen ? "320px" : "20px",
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 40,
          width: "48px",
          height: "48px",
          borderRadius: "50%",
          backgroundColor: "#0F8B8D",
          border: "none",
          color: "white",
          fontSize: "20px",
          cursor: "pointer",
          boxShadow: "0 4px 12px rgba(15, 139, 141, 0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.3s ease",
          fontWeight: "bold",
        }}
        title={isOpen ? "Fechar preview" : "Abrir preview do dashboard"}
      >
        {isOpen ? "×" : "→"}
      </button>

      {/* Drawer Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.3)",
            zIndex: 39,
            animation: "fadeIn 0.3s ease",
          }}
        />
      )}

      {/* Drawer Panel */}
      <div
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          height: "100vh",
          width: "300px",
          backgroundColor: "white",
          boxShadow: isOpen ? "0 10px 40px rgba(0, 0, 0, 0.2)" : "none",
          zIndex: 41,
          overflowY: "auto",
          transform: isOpen ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 0.3s ease",
          padding: "32px 20px",
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: "32px" }}>
          <div style={{ fontSize: "12px", color: "#6b7280", fontWeight: "600", textTransform: "uppercase", marginBottom: "8px" }}>
            Preview
          </div>
          <h3 style={{ fontSize: "20px", fontWeight: "bold", color: "#002355", margin: "0 0 4px 0" }}>
            Dashboard
          </h3>
          <p style={{ fontSize: "12px", color: "#9ca3af", margin: 0 }}>
            Visualize suas métricas de performance
          </p>
        </div>

        {/* Integrações */}
        <div style={{ marginBottom: "24px" }}>
          <div style={{ fontSize: "11px", color: "#9ca3af", fontWeight: "600", textTransform: "uppercase", marginBottom: "12px" }}>
            Conectado
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "6px",
                backgroundColor: "#1877F2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "14px",
                fontWeight: "bold",
              }}
            >
              f
            </div>
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "6px",
                backgroundColor: "#EA4335",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "14px",
                fontWeight: "bold",
              }}
            >
              G
            </div>
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "6px",
                backgroundColor: "#217346",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "12px",
                fontWeight: "bold",
              }}
            >
              ∑
            </div>
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "6px",
                backgroundColor: "#0F8B8D",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "12px",
                fontWeight: "bold",
              }}
            >
              ◉
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "24px" }}>
          {[
            { label: "Meta Ads", value: "R$ 125K", trend: "+12%", color: "#0F8B8D" },
            { label: "Google Ads", value: "R$ 89K", trend: "+8%", color: "#002355" },
            { label: "Conversões", value: "1,247", trend: "+15%", color: "#0F8B8D" },
            { label: "ROI Médio", value: "3.2x", trend: "+5%", color: "#002355" },
          ].map((card, i) => (
            <div
              key={i}
              style={{
                padding: "12px",
                borderRadius: "8px",
                backgroundColor: "#f8f9fa",
                borderLeft: `3px solid ${card.color}`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <div>
                <div style={{ fontSize: "11px", color: "#6b7280", fontWeight: "500", marginBottom: "2px" }}>
                  {card.label}
                </div>
                <div style={{ fontSize: "16px", fontWeight: "bold", color: card.color }}>
                  {card.value}
                </div>
              </div>
              <div style={{ fontSize: "11px", color: "#10b981", fontWeight: "500" }}>
                {card.trend}
              </div>
            </div>
          ))}
        </div>

        {/* Mini Chart */}
        <div style={{ marginBottom: "24px" }}>
          <div style={{ fontSize: "11px", color: "#6b7280", fontWeight: "600", textTransform: "uppercase", marginBottom: "12px" }}>
            Performance
          </div>
          <svg viewBox="0 0 250 80" style={{ width: "100%", height: "60px" }}>
            <defs>
              <linearGradient id="tealGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0F8B8D" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#0F8B8D" stopOpacity="0" />
              </linearGradient>
            </defs>
            <polygon points="0,60 30,40 60,45 90,25 120,35 150,15 180,25 210,10 240,5" fill="url(#tealGrad)" />
            <polyline points="0,60 30,40 60,45 90,25 120,35 150,15 180,25 210,10 240,5" fill="none" stroke="#0F8B8D" strokeWidth="2" />
          </svg>
        </div>

        {/* Quick Stats */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "24px" }}>
          {[
            { label: "Cliques", value: "12.4K" },
            { label: "Impressões", value: "285K" },
            { label: "Taxa Conv.", value: "4.3%" },
          ].map((stat, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "8px 0",
                borderBottom: "1px solid #e5e7eb",
                fontSize: "12px",
              }}
            >
              <span style={{ color: "#6b7280" }}>{stat.label}</span>
              <span style={{ fontWeight: "bold", color: "#002355" }}>{stat.value}</span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "16px",
            borderRadius: "8px",
            backgroundColor: "#f3f4f6",
            textAlign: "center",
            fontSize: "11px",
            color: "#6b7280",
            borderTop: "1px solid #e5e7eb",
            marginTop: "auto",
          }}
        >
          <div style={{ marginBottom: "8px" }}>✓ Últimos 30 dias</div>
          <div style={{ marginBottom: "8px" }}>✓ 4 canais conectados</div>
          <div>✓ Atualizado agora</div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}
