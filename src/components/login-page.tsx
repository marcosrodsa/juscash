"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ─── Animation variants ─────────────────────────────────────── */
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11 } },
};

const itemFade = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65 } },
};

/* ─── Company stats ──────────────────────────────────────────── */
const STATS = [
  { value: "15K+", label: "Clientes atendidos" },
  { value: "98%", label: "Satisfação" },
  { value: "R$ 2B+", label: "Processados" },
];

/* ─── Icon components com width/height explícitos ── */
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
  <svg width="16" height="16" fill="none" stroke="#C9A260" viewBox="0 0 24 24">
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
  <svg width="10" height="10" fill="none" stroke="#C9A260" strokeWidth={3} viewBox="0 0 24 24">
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
  <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
);

/* ─── Main component ─────────────────────────────────────────── */
export const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const parallaxY = scrollY * 0.3;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <>
      <SpinStyle />
      <div style={{
        display: "flex",
        flexDirection: "row",
        width: "100%",
        minHeight: "100vh",
        background: "#060D1F",
        position: "relative",
        overflow: "hidden",
      }}>

        {/* ═════════════════════════════════════
            LADO ESQUERDO — Identidade
        ═════════════════════════════════════ */}
        <div style={{
          position: "relative",
          width: "58%",
          minHeight: "100vh",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }} className="login-left-panel">

          {/* Background Ken Burns + parallax */}
          <div
            ref={bgRef}
            className="ken-burns"
            style={{
              position: "absolute",
              top: "-7%",
              bottom: "-7%",
              left: 0,
              right: 0,
              backgroundImage: "url('/hero-images/crescimento-confianca.png')",
              backgroundSize: "cover",
              backgroundPosition: "center top",
              transform: `translateY(${parallaxY}px) scale(1.14)`,
              willChange: "transform",
            }}
          />

          {/* Overlays */}
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to right, #060D1F 35%, rgba(6,13,31,0.75) 65%, rgba(6,13,31,0.2))",
            pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to top, rgba(6,13,31,0.9) 0%, transparent 40%, rgba(6,13,31,0.5) 100%)",
            pointerEvents: "none",
          }} />
          <div className="grain" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />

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
              justifyContent: "space-between",
              height: "100%",
              minHeight: "100vh",
              padding: "48px 64px",
            }}
          >
            {/* ── Logotipo topo ── */}
            <motion.div variants={itemFade} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: "linear-gradient(135deg, #C9A260, #8B6830)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 700, fontSize: 13, color: "#060D1F",
              }}>J</div>
              <span style={{
                fontSize: 10, fontWeight: 600, letterSpacing: "0.28em",
                textTransform: "uppercase", color: "rgba(250,250,249,0.6)",
              }}>JusCash</span>
              <span style={{
                fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase",
                padding: "2px 8px", borderRadius: 20,
                color: "#C9A260", border: "1px solid rgba(201,162,96,0.35)",
                background: "rgba(201,162,96,0.08)",
              }}>Interno</span>
            </motion.div>

            {/* ── Centro: Headline + texto + pilares ── */}
            <div style={{ maxWidth: 480 }}>
              <motion.div variants={itemFade} style={{ marginBottom: 20 }}>
                <p style={{
                  fontSize: 9, textTransform: "uppercase", letterSpacing: "0.28em",
                  fontWeight: 500, color: "#C9A260", marginBottom: 16,
                }}>Plataforma de Gestão</p>
                <h1 style={{
                  fontFamily: "'Fraunces', serif",
                  fontSize: "clamp(2rem, 3.5vw, 3rem)",
                  fontWeight: 300, lineHeight: 1.1, color: "white",
                  margin: 0,
                }}>
                  Onde cada decisão{" "}
                  <em style={{ fontStyle: "normal", color: "#C9A260" }}>importa.</em>
                </h1>
              </motion.div>

              {/* Linha dourada */}
              <motion.div variants={itemFade} style={{
                height: 1, width: 128, marginBottom: 20, opacity: 0.5,
                background: "linear-gradient(90deg, #C9A260, transparent)",
              }} />

              <motion.p variants={itemFade} style={{
                fontSize: 13, lineHeight: 1.7, color: "rgba(250,250,249,0.55)",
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
                      background: "rgba(201,162,96,0.12)",
                      border: "1px solid rgba(201,162,96,0.22)",
                      color: "#C9A260",
                    }}>
                      <Icon />
                    </div>
                    <div>
                      <p style={{ fontSize: 13, fontWeight: 500, color: "white", marginBottom: 2 }}>{title}</p>
                      <p style={{ fontSize: 11, lineHeight: 1.6, color: "rgba(250,250,249,0.45)" }}>{desc}</p>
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
                    fontFamily: "'Fraunces', serif", fontSize: "clamp(1.4rem, 2.2vw, 2rem)",
                    fontWeight: 300, color: "#C9A260", marginBottom: 2,
                  }}>{s.value}</p>
                  <p style={{
                    fontSize: 9, textTransform: "uppercase", letterSpacing: "0.2em",
                    color: "rgba(250,250,249,0.4)",
                  }}>{s.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Borda separadora sutil */}
        <div style={{
          position: "absolute",
          left: "58%",
          top: "15%",
          bottom: "15%",
          width: 1,
          background: "linear-gradient(to bottom, transparent, rgba(201,162,96,0.2), transparent)",
        }} />

        {/* ═════════════════════════════════════
            LADO DIREITO — Formulário
        ═════════════════════════════════════ */}
        <div style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "48px 40px",
        }}>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            style={{ width: "100%", maxWidth: 360 }}
          >
            {/* ── Cabeçalho ── */}
            <div style={{ marginBottom: 32 }}>
              <p style={{
                fontSize: 9, textTransform: "uppercase", letterSpacing: "0.25em",
                fontWeight: 500, color: "#C9A260", marginBottom: 10,
              }}>Área Restrita</p>
              <h2 style={{
                fontFamily: "'Fraunces', serif", fontSize: 28, fontWeight: 300,
                color: "white", marginBottom: 8,
              }}>Bem-vindo de volta</h2>
              <p style={{ fontSize: 13, color: "rgba(250,250,249,0.45)", lineHeight: 1.6 }}>
                Acesse o dashboard interno da JusCash com suas credenciais corporativas.
              </p>
            </div>

            {/* Linha dourada */}
            <div style={{
              height: 1, width: "100%", marginBottom: 32, opacity: 0.25,
              background: "linear-gradient(90deg, #C9A260, transparent)",
            }} />

            {/* ── Formulário ── */}
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>

              {/* Email */}
              <div>
                <label htmlFor="login-email" style={{
                  display: "block", fontSize: 9, textTransform: "uppercase",
                  letterSpacing: "0.2em", fontWeight: 500, marginBottom: 8,
                  color: focusedField === "email" ? "#C9A260" : "rgba(250,250,249,0.4)",
                  transition: "color 0.2s",
                }}>
                  E-mail corporativo
                </label>
                <input
                  id="login-email"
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
                  <label htmlFor="login-password" style={{
                    fontSize: 9, textTransform: "uppercase", letterSpacing: "0.2em",
                    fontWeight: 500,
                    color: focusedField === "password" ? "#C9A260" : "rgba(250,250,249,0.4)",
                    transition: "color 0.2s",
                  }}>
                    Senha
                  </label>
                  <button
                    type="button"
                    style={{ fontSize: 11, background: "none", border: "none", cursor: "pointer", color: "rgba(250,250,249,0.4)", transition: "color 0.2s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A260")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(250,250,249,0.4)")}
                  >
                    Esqueceu a senha?
                  </button>
                </div>
                <div style={{ position: "relative" }}>
                  <input
                    id="login-password"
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
                      color: "rgba(250,250,249,0.35)", display: "flex", alignItems: "center",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A260")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(250,250,249,0.35)")}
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
                    border: `1px solid ${remember ? "#C9A260" : "rgba(255,255,255,0.18)"}`,
                    background: remember ? "rgba(201,162,96,0.15)" : "rgba(255,255,255,0.04)",
                    cursor: "pointer", transition: "all 0.2s",
                  }}
                >
                  {remember && <IconCheckMark />}
                </button>
                <span
                  style={{ fontSize: 11, color: "rgba(250,250,249,0.4)", cursor: "pointer", userSelect: "none" }}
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
                    ? "rgba(201,162,96,0.5)"
                    : "linear-gradient(135deg, #C9A260 0%, #8B6830 100%)",
                  color: "#060D1F",
                  transition: "all 0.25s",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    e.currentTarget.style.filter = "brightness(1.12)";
                    e.currentTarget.style.transform = "translateY(-1px)";
                    e.currentTarget.style.boxShadow = "0 10px 28px rgba(201,162,96,0.32)";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.filter = "brightness(1)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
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
              marginTop: 32, display: "flex", gap: 12, alignItems: "flex-start",
              borderRadius: 12, padding: "14px 16px",
              background: "rgba(201,162,96,0.06)",
              border: "1px solid rgba(201,162,96,0.15)",
            }}>
              <div style={{ flexShrink: 0, marginTop: 1 }}>
                <IconInfo />
              </div>
              <p style={{ fontSize: 11, lineHeight: 1.65, color: "rgba(250,250,249,0.45)" }}>
                Este painel é de uso exclusivo da equipe JusCash. Para solicitar acesso,
                entre em contato com o setor de{" "}
                <span style={{ color: "#C9A260" }}>TI ou seu gestor</span>.
              </p>
            </div>

            {/* ── Rodapé ── */}
            <p style={{
              marginTop: 40, textAlign: "center", fontSize: 9,
              letterSpacing: "0.06em", color: "rgba(250,250,249,0.2)",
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
