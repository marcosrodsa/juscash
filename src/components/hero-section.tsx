"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8 } },
};

export const HeroSection = () => {
  const bgRef = useRef<HTMLDivElement>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Parallax effect
  const parallaxY = scrollY * 0.35;
  // Overlay darkens slightly on scroll
  const overlayOpacity = Math.min(0.4, 0.1 + scrollY * 0.0008);
  // Content fades out on scroll
  const contentOpacity = Math.max(0, 1 - scrollY * 0.0025);
  const contentY = -scrollY * 0.12;

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-white">

      {/* ── Background Gradient ── */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0"
        style={{
          background: "linear-gradient(135deg, #F8FAFB 0%, rgba(15,139,141,0.06) 100%)",
          transform: `translateY(${parallaxY * 0.5}px)`,
          willChange: "transform",
        }}
      />


      {/* ── Content ── */}
      <div
        className="relative z-20 min-h-screen flex items-center px-6 sm:px-8 md:px-14 lg:px-20"
        style={{
          opacity: contentOpacity,
          transform: `translateY(${contentY}px)`,
        }}
      >
        <div className="w-full">
          {/* Mobile mini-header */}
          <div className="lg:hidden w-full pt-4 pb-6 mb-8">
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                style={{ background: "#0F8B8D" }}
              >
                J
              </div>
              <span className="text-text-dark text-xs font-semibold tracking-tight">
                JusCash
              </span>
            </div>
          </div>

          <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-[1fr_420px] gap-12 lg:gap-16 items-center py-16 lg:py-0">

            {/* ── LEFT: Brand + Headline + Stats ── */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="space-y-8"
            >
              {/* Wordmark */}
              <motion.div variants={fadeUp} className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-lg"
                  style={{ background: "#0F8B8D" }}
                >
                  J
                </div>
                <span className="text-text-muted text-xs font-semibold tracking-widest uppercase">
                  JusCash
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={fadeUp}
                className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.15] text-text-dark"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Antecipe honorários
                <br />
                <span style={{ color: "#0F8B8D" }}>advocatícios</span>
                <br />
                com a JusCash
              </motion.h1>

              {/* Accent line */}
              <motion.div
                variants={fadeIn}
                className="h-1 w-16 rounded-full"
                style={{ background: "#0F8B8D" }}
              />

              {/* Subtitle */}
              <motion.p
                variants={fadeUp}
                className="text-base md:text-lg leading-relaxed max-w-lg text-text-muted"
              >
                Solicite uma análise gratuita e receba em poucos dias o que levaria meses ou anos. Rápido, simples e seguro!
              </motion.p>

              {/* Stats */}
              <motion.div variants={stagger} className="flex gap-12 pt-4">
                {[
                  { value: "5K+", label: "Transações completadas" },
                  { value: "R$60M+", label: "Volume movimentado" },
                  { value: "1K+",    label: "Clientes atendidos" },
                ].map((s) => (
                  <motion.div key={s.label} variants={fadeUp}>
                    <p
                      className="text-3xl font-bold mb-1"
                      style={{ color: "#0F8B8D" }}
                    >
                      {s.value}
                    </p>
                    <p
                      className="text-xs uppercase tracking-wider font-medium"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {s.label}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* ── RIGHT: Login Card ── */}
            <motion.div
              initial={{ opacity: 0, x: 32, y: 16 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            >
              <div className="glass-card rounded-2xl p-8 space-y-6">

                {/* Header */}
                <div>
                  <h2
                    className="text-2xl font-bold text-text-dark mb-1"
                  >
                    Bem-vindo de volta
                  </h2>
                  <p className="text-sm text-text-muted">
                    Acesse seu dashboard de performance
                  </p>
                </div>

                {/* Divider */}
                <div
                  className="h-px w-full"
                  style={{ background: "var(--border)" }}
                />

                {/* Form */}
                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                  {/* Email */}
                  <div className="space-y-0">
                    <label
                      className="block text-xs uppercase tracking-wider font-semibold text-text-dark mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="seu@escritorio.com.br"
                      className="input-dark w-full rounded-lg px-4 py-3 text-sm"
                      autoComplete="email"
                    />
                  </div>

                  {/* Password */}
                  <div className="space-y-0">
                    <div className="flex justify-between mb-2">
                      <label
                        className="text-xs uppercase tracking-wider font-semibold text-text-dark"
                      >
                        Senha
                      </label>
                      <button
                        type="button"
                        className="text-xs font-medium transition-colors"
                        style={{ color: "#0F8B8D" }}
                        onMouseEnter={e => (e.currentTarget.style.color = "#17A39E")}
                        onMouseLeave={e => (e.currentTarget.style.color = "#0F8B8D")}
                      >
                        Esqueceu?
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••••"
                        className="input-dark w-full rounded-lg px-4 py-3 text-sm pr-11"
                        autoComplete="current-password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {showPassword ? (
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                          </svg>
                        ) : (
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* CTA */}
                  <button
                    type="submit"
                    className="w-full py-3 rounded-lg text-sm font-semibold tracking-wide mt-2 transition-all duration-300 btn-cta text-white"
                    style={{
                      background: "#0F8B8D",
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = "#17A39E";
                      e.currentTarget.style.transform = "translateY(-2px)";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = "#0F8B8D";
                      e.currentTarget.style.transform = "translateY(0)";
                    }}
                  >
                    Entrar no Dashboard →
                  </button>
                </form>

                {/* Divider */}
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
                  <span className="text-xs text-text-muted">ou</span>
                  <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
                </div>

                {/* Signup */}
                <p className="text-center text-sm text-text-muted">
                  Sem conta?{" "}
                  <Link
                    href="/auth/signup"
                    className="font-semibold transition-colors"
                    style={{ color: "#0F8B8D" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#17A39E")}
                    onMouseLeave={e => (e.currentTarget.style.color = "#0F8B8D")}
                  >
                    Solicitar acesso
                  </Link>
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* ── Scroll Indicator ── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: contentOpacity > 0.5 ? 1 : 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <span
          className="text-xs tracking-widest uppercase font-medium"
          style={{ color: "var(--text-muted)" }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10"
          style={{ background: "linear-gradient(to bottom, #0F8B8D, transparent)" }}
        />
      </motion.div>
    </div>
  );
};
