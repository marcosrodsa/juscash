"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { createBrowserSupabaseClient } from "@/lib/supabase";
import HeroFlowAnimation from "./hero-flow-animation";

/* ─── Animation variants ─────────────────────────────────────── */
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.8 } },
};

const itemFade = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" as const } },
};

/* ─── Company stats ──────────────────────────────────────────── */
const STATS = [
  { value: "1 MIL+", label: "Clientes por todo o Brasil" },
  { value: "5 MIL+", label: "Transações realizadas" },
  { value: "R$ 60 MI+", label: "Volume movimentado" },
];

/* ─── Icon components ── */
const IconCheck = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
      d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const IconChart = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
      d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
  </svg>
);

const IconLock = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
      d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
  </svg>
);

const IconInfo = () => (
  <svg width="16" height="16" fill="none" stroke="#002355" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
      d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
  </svg>
);

const IconEyeOff = () => (
  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
      d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
  </svg>
);

const IconEye = () => (
  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
      d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const IconSpinner = () => (
  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" style={{ animation: "spin 1s linear infinite" }}>
    <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
  </svg>
);

const IconCheckMark = () => (
  <svg width="10" height="10" fill="none" stroke="#002355" strokeWidth={3} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

/* ─── Pillar cards ───────────────────────────────────────────── */
const PILLARS = [
  {
    Icon: IconCheck,
    title: "Inteligência Jurídica",
    desc: "Dados estruturados de processos e antecipações realizados em tempo real.",
  },
  {
    Icon: IconChart,
    title: "Performance em Vendas",
    desc: "Funil completo com campanhas de mídia paga e diagnóstico de conversão.",
  },
  {
    Icon: IconLock,
    title: "Acesso Restrito",
    desc: "Painel exclusivo para colaboradores e líderes da equipe JusCash.",
  },
];

/* ─── Spin keyframe injected once ───────────────────────────── */
const SpinStyle = () => (
  <style>{`
    @keyframes spin { to { transform: rotate(360deg); } }
    .login-outer {
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
      gap: 120px;
      width: 100%;
      min-height: 100vh;
      background: #FFFFFF;
      position: relative;
      overflow: hidden;
    }
    .login-hero { display: flex; }
    .login-divider { display: block; }
    @media (max-width: 768px) {
      .login-outer {
        flex-direction: column;
        gap: 0;
        justify-content: center;
        padding: 24px 16px;
      }
      .login-hero { display: none; }
      .login-divider { display: none; }
    }
  `}</style>
);

/* ─── Main component ─────────────────────────────────────────── */
export const LoginPageFlow = () => {
  const router = useRouter();
  const supabase = createBrowserSupabaseClient();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        setError(signInError.message === "Invalid login credentials"
          ? "Email ou senha incorretos"
          : signInError.message);
        setLoading(false);
        return;
      }

      if (data.session) {
        router.push("/dashboard");
      }
    } catch (err) {
      setError("Erro ao conectar. Tente novamente.");
      setLoading(false);
    }
  };

  return (
    <>
      <SpinStyle />
      <div className="login-outer">

        {/* ═════════════════════════════════════
            HERO FLOW ANIMATION (full background)
        ═════════════════════════════════════ */}
        {/* <HeroFlowAnimation /> */}

        {/* ═════════════════════════════════════
            LADO ESQUERDO — Identidade
        ═════════════════════════════════════ */}
        <div className="login-hero" style={{
          position: "relative",
          zIndex: 10,
          maxWidth: 480,
          flexDirection: "column",
          justifyContent: "center",
        }}>

          {/* Conteúdo esquerdo */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            style={{
              position: "relative",
              zIndex: 10,
              display: "flex",
              flexDirection: "column",
              gap: 40,
            }}
          >
            {/* ── Logotipo topo ── */}
            <motion.div variants={itemFade} style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <img
                src="https://www.juscash.com.br/wp-content/themes/s3/assets/img/logo-white.svg"
                alt="JusCash Logo"
                style={{ height: 24, width: "auto" }}
              />
              <span style={{
                fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase",
                padding: "2px 8px", borderRadius: 20,
                color: "#002355", border: "1px solid rgba(0,35,85,0.25)",
                background: "rgba(0,35,85,0.05)",
              }}>Interno</span>
            </motion.div>

            {/* ── Centro: Headline + texto + pilares ── */}
            <div style={{ maxWidth: 480 }}>
              <motion.div variants={itemFade} style={{ marginBottom: 20 }}>
                <p style={{
                  fontSize: 9, textTransform: "uppercase", letterSpacing: "0.28em",
                  fontWeight: 500, color: "#0F8B8D", marginBottom: 16,
                }}>DASHBOARD</p>
                <h1 style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "clamp(2rem, 3.5vw, 3rem)",
                  fontWeight: 700, lineHeight: 1.1, color: "#111827",
                  margin: 0,
                }}>
                  Onde cada decisão{" "}
                  <em style={{ fontStyle: "normal", color: "#0F8B8D" }}>importa.</em>
                </h1>
              </motion.div>

              {/* Linha teal */}
              <motion.div variants={itemFade} style={{
                height: 2, width: 128, marginBottom: 20, opacity: 0.6,
                background: "linear-gradient(90deg, #0F8B8D, transparent)",
                borderRadius: 2,
              }} />

              <motion.p variants={itemFade} style={{
                fontSize: 13, lineHeight: 1.7, color: "#6B7280",
                marginBottom: 40,
              }}>
                A JusCash conecta advogados a um ecossistema completo de antecipação
                de precatórios e créditos judiciais, com inteligência de dados que
                transforma resultados em estratégia para toda a equipe.
              </motion.p>

              {/* Pilares */}
              <motion.div variants={stagger} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {PILLARS.map(({ Icon, title, desc }) => (
                  <motion.div key={title} variants={itemFade} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: "rgba(0,35,85,0.06)",
                      border: "1px solid rgba(0,35,85,0.12)",
                      color: "#002355",
                    }}>
                      <Icon />
                    </div>
                    <div>
                      <p style={{ fontSize: 13, fontWeight: 600, color: "#111827", marginBottom: 2 }}>{title}</p>
                      <p style={{ fontSize: 11, lineHeight: 1.6, color: "#6B7280" }}>{desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* ── Bottom: Stats ── */}
            <motion.div variants={stagger} style={{ display: "flex", gap: 40 }}>
              {STATS.map((s) => (
                <motion.div key={s.label} variants={itemFade}>
                  <p style={{
                    fontFamily: "'Inter', sans-serif", fontSize: "clamp(1.4rem, 2.2vw, 2rem)",
                    fontWeight: 700, color: "#002355", marginBottom: 2,
                  }}>{s.value}</p>
                  <p style={{
                    fontSize: 9, textTransform: "uppercase", letterSpacing: "0.2em",
                    color: "#9CA3AF",
                  }}>{s.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Borda separadora sutil centrada */}
        <div className="login-divider" style={{
          width: 1,
          height: "60vh",
          zIndex: 20,
          background: "linear-gradient(to bottom, transparent, rgba(15,139,141,0.25), transparent)",
        }} />

        {/* ═════════════════════════════════════
            LADO DIREITO — Formulário
        ═════════════════════════════════════ */}
        <div style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          maxWidth: 380,
        }}>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 1.2 }}
            style={{ width: "100%", maxWidth: 360 }}
          >
            {/* ── Glass card wrapper ── */}
            <div style={{
              background: "rgba(255,255,255,0.85)",
              backdropFilter: "blur(24px) saturate(180%)",
              WebkitBackdropFilter: "blur(24px) saturate(180%)",
              border: "1px solid rgba(15,139,141,0.1)",
              borderRadius: 20,
              padding: "36px 32px",
              boxShadow: "0 8px 40px rgba(0,35,85,0.06), 0 1px 3px rgba(0,0,0,0.04)",
            }}>
              {/* ── Cabeçalho ── */}
              <div style={{ marginBottom: 28 }}>
                <p style={{
                  fontSize: 9, textTransform: "uppercase", letterSpacing: "0.25em",
                  fontWeight: 500, color: "#002355", marginBottom: 10,
                }}>Área Restrita</p>
                <h2 style={{
                  fontFamily: "'Inter', sans-serif", fontSize: 26, fontWeight: 700,
                  color: "#111827", marginBottom: 8,
                }}>Bem-vindo de volta</h2>
                <p style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.6 }}>
                  Acesse o dashboard interno da JusCash com suas credenciais corporativas.
                </p>
              </div>

              {/* Linha teal */}
              <div style={{
                height: 1, width: "100%", marginBottom: 28,
                background: "#e5e7eb",
              }} />

              {/* Mensagem de erro */}
              {error && (
                <div style={{
                  padding: "12px 16px", borderRadius: 12,
                  background: "rgba(239, 68, 68, 0.1)",
                  border: "1px solid rgba(239, 68, 68, 0.3)",
                  marginBottom: 16,
                }}>
                  <p style={{ fontSize: 12, color: "#dc2626", margin: 0 }}>
                    {error}
                  </p>
                </div>
              )}

              {/* ── Formulário ── */}
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>

                {/* Email */}
                <div>
                  <label htmlFor="login-email-flow" style={{
                    display: "block", fontSize: 9, textTransform: "uppercase",
                    letterSpacing: "0.2em", fontWeight: 600, marginBottom: 8,
                    color: focusedField === "email" ? "#002355" : "#6B7280",
                    transition: "color 0.2s",
                  }}>
                    E-mail corporativo
                  </label>
                  <input
                    id="login-email-flow"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="nome@juscash.com.br"
                    className="input-dark"
                    style={{
                      width: "100%", borderRadius: 12,
                      padding: "12px 16px", fontSize: 13,
                      display: "block",
                    }}
                    autoComplete="email"
                    required
                  />
                </div>

                {/* Senha */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <label htmlFor="login-password-flow" style={{
                      fontSize: 9, textTransform: "uppercase", letterSpacing: "0.2em",
                      fontWeight: 600,
                      color: focusedField === "password" ? "#002355" : "#6B7280",
                      transition: "color 0.2s",
                    }}>
                      Senha
                    </label>
                    <button
                      type="button"
                      style={{ fontSize: 11, background: "none", border: "none", cursor: "pointer", color: "#6B7280", transition: "color 0.2s" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#002355")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "#6B7280")}
                    >
                      Esqueceu a senha?
                    </button>
                  </div>
                  <div style={{ position: "relative" }}>
                    <input
                      id="login-password-flow"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onFocus={() => setFocusedField("password")}
                      onBlur={() => setFocusedField(null)}
                      placeholder="••••••••••"
                      className="input-dark"
                      style={{
                        width: "100%", borderRadius: 12,
                        padding: "12px 48px 12px 16px", fontSize: 13,
                        display: "block",
                      }}
                      autoComplete="current-password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)",
                        background: "none", border: "none", cursor: "pointer",
                        color: "#9CA3AF", display: "flex", alignItems: "center",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#002355")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "#9CA3AF")}
                      aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                    >
                      {showPassword ? <IconEyeOff /> : <IconEye />}
                    </button>
                  </div>
                </div>

                {/* Lembrar-me */}
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={remember}
                    onClick={() => setRemember(!remember)}
                    style={{
                      width: 16, height: 16, borderRadius: 4, flexShrink: 0,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      border: `1px solid ${remember ? "#002355" : "rgba(0,0,0,0.15)"}`,
                      background: remember ? "rgba(0,35,85,0.1)" : "rgba(0,0,0,0.02)",
                      cursor: "pointer", transition: "all 0.2s",
                    }}
                  >
                    {remember && <IconCheckMark />}
                  </button>
                  <span
                    style={{ fontSize: 11, color: "#6B7280", cursor: "pointer", userSelect: "none" }}
                    onClick={() => setRemember(!remember)}
                  >
                    Manter sessão ativa neste dispositivo
                  </span>
                </div>

                {/* Botão principal */}
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: "100%", padding: "14px 24px", borderRadius: 12,
                    fontSize: 13, fontWeight: 600, letterSpacing: "0.05em",
                    border: "none", cursor: loading ? "wait" : "pointer",
                    background: loading
                      ? "rgba(0,35,85,0.5)"
                      : "#002355",
                    color: "#FFFFFF",
                    transition: "all 0.25s",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                    boxShadow: "0 4px 16px rgba(0,35,85,0.25)",
                  }}
                  onMouseEnter={(e) => {
                    if (!loading) {
                      e.currentTarget.style.filter = "brightness(1.12)";
                      e.currentTarget.style.transform = "translateY(-1px)";
                      e.currentTarget.style.boxShadow = "0 8px 28px rgba(0,35,85,0.35)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.filter = "brightness(1)";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,35,85,0.25)";
                  }}
                >
                  <AnimatePresence mode="wait">
                    {loading ? (
                      <motion.span
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{ display: "flex", alignItems: "center", gap: 8 }}
                      >
                        <IconSpinner />
                        Autenticando…
                      </motion.span>
                    ) : (
                      <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        Acessar Dashboard →
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </form>

              {/* ── Nota de acesso restrito ── */}
              <div style={{
                marginTop: 28, display: "flex", gap: 12, alignItems: "flex-start",
                borderRadius: 12, padding: "14px 16px",
                background: "rgba(0,35,85,0.03)",
                border: "1px solid rgba(0,35,85,0.08)",
              }}>
                <div style={{ flexShrink: 0, marginTop: 1 }}>
                  <IconInfo />
                </div>
                <p style={{ fontSize: 11, lineHeight: 1.65, color: "#6B7280" }}>
                  Este painel é de uso exclusivo da equipe JusCash. Para solicitar acesso,
                  entre em contato com o setor de{" "}
                  <span style={{ color: "#002355", fontWeight: 500 }}>TI ou seu gestor</span>.
                </p>
              </div>
            </div>

            {/* ── Rodapé ── */}
            <p style={{
              marginTop: 32, textAlign: "center", fontSize: 9,
              letterSpacing: "0.06em", color: "#9CA3AF",
            }}>
              © {new Date().getFullYear()} JusCash • Todos os direitos reservados
            </p>
          </motion.div>
        </div>

        {/* Responsive: ocultar esquerda em telas menores */}
        <style>{`
          @media (max-width: 1024px) {
            .login-left-panel { display: none !important; }
          }
        `}</style>
      </div>
    </>
  );
};
