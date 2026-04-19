"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

/* ─── Types ──────────────────────────────────────────────────── */
interface MousePosition {
  x: number;
  y: number;
}

/* ─── Constants ──────────────────────────────────────────────── */
const COLORS = {
  navy: "#002355",
  navyDeep: "#001A3F",
  teal: "#0F8B8D",
  tealLight: "#17B5B7",
  tealGlow: "#0ADFDF",
  darkGray: "#111827",
  gold: "#C9A260",
  goldLight: "#E0C88A",
  white: "#FAFAF9",
};

/* ─── SVG Definitions (gradients, filters, clipPaths) ──────── */
const SvgDefs = () => (
  <defs>
    {/* ── Gradients ── */}
    <linearGradient id="flowMainGrad" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stopColor={COLORS.teal} stopOpacity="0" />
      <stop offset="15%" stopColor={COLORS.teal} stopOpacity="0.8" />
      <stop offset="50%" stopColor={COLORS.tealLight} stopOpacity="1" />
      <stop offset="85%" stopColor={COLORS.teal} stopOpacity="0.6" />
      <stop offset="100%" stopColor={COLORS.navy} stopOpacity="0" />
    </linearGradient>

    <linearGradient id="flowSecondaryGrad" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stopColor={COLORS.navy} stopOpacity="0" />
      <stop offset="20%" stopColor={COLORS.navy} stopOpacity="0.4" />
      <stop offset="50%" stopColor={COLORS.teal} stopOpacity="0.5" />
      <stop offset="80%" stopColor={COLORS.navy} stopOpacity="0.3" />
      <stop offset="100%" stopColor={COLORS.navy} stopOpacity="0" />
    </linearGradient>

    <linearGradient id="flowTertiaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor={COLORS.gold} stopOpacity="0" />
      <stop offset="30%" stopColor={COLORS.gold} stopOpacity="0.25" />
      <stop offset="70%" stopColor={COLORS.goldLight} stopOpacity="0.15" />
      <stop offset="100%" stopColor={COLORS.gold} stopOpacity="0" />
    </linearGradient>

    <radialGradient id="glowTeal" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor={COLORS.tealGlow} stopOpacity="0.05" />
      <stop offset="50%" stopColor={COLORS.teal} stopOpacity="0.02" />
      <stop offset="100%" stopColor={COLORS.teal} stopOpacity="0" />
    </radialGradient>

    <radialGradient id="glowNavy" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor={COLORS.navy} stopOpacity="0.2" />
      <stop offset="60%" stopColor={COLORS.navy} stopOpacity="0.05" />
      <stop offset="100%" stopColor={COLORS.navy} stopOpacity="0" />
    </radialGradient>

    <radialGradient id="glowGold" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor={COLORS.gold} stopOpacity="0.15" />
      <stop offset="70%" stopColor={COLORS.gold} stopOpacity="0.03" />
      <stop offset="100%" stopColor={COLORS.gold} stopOpacity="0" />
    </radialGradient>

    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#FFFFFF" />
      <stop offset="40%" stopColor="#F8FAFB" />
      <stop offset="100%" stopColor="#F0F5F7" />
    </linearGradient>

    {/* ── Filters ── */}
    <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="20" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>

    <filter id="heavyBlur" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="40" />
    </filter>

    <filter id="mediumBlur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="12" />
    </filter>

    <filter id="lightGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
    </filter>
  </defs>
);

/* ─── Layer 1: Background (large soft shapes) ────────────────── */
const BackgroundShapes = () => (
  <g className="layer-background" data-parallax-depth="0.02">
    {/* Giant teal orb — top left */}
    {/* Giant teal orb removed to prevent text reading interference */}

    {/* Navy orb — center-bottom */}
    <ellipse
      className="shape-bg shape-bg-2"
      cx="600"
      cy="650"
      rx="320"
      ry="280"
      fill="url(#glowNavy)"
      style={{ opacity: 0.15 }}
    />

    {/* Gold accent orb — mid-left */}
    <ellipse
      className="shape-bg shape-bg-3"
      cx="350"
      cy="420"
      rx="180"
      ry="160"
      fill="url(#glowGold)"
      style={{ opacity: 0.15 }}
    />

    {/* Very soft teal wash — right edge fade */}
    <ellipse
      className="shape-bg shape-bg-4"
      cx="900"
      cy="300"
      rx="350"
      ry="300"
      fill="url(#glowTeal)"
      style={{ opacity: 0.1 }}
    />
  </g>
);

/* ─── Layer 2: Main Flow Line ─────────────────────────────────── */
const FlowMainLine = () => (
  <g className="flow-main">
    {/* Primary elegant S-curve flowing left → right */}
    <path
      className="flow-main-path"
      d="M -50 820 C 120 850, 280 800, 420 750 S 600 550, 750 450 S 950 320, 1100 350 S 1300 250, 1520 280"
      stroke="url(#flowMainGrad)"
      strokeWidth="1.5"
      fill="none"
      strokeLinecap="round"
      strokeDasharray="2400"
      strokeDashoffset="2400"
      opacity="0.45"
    />
    {/* Glow duplicate */}
    <path
      className="flow-main-glow"
      d="M -50 820 C 120 850, 280 800, 420 750 S 600 550, 750 450 S 950 320, 1100 350 S 1300 250, 1520 280"
      stroke={COLORS.tealGlow}
      strokeWidth="6"
      fill="none"
      strokeLinecap="round"
      filter="url(#lightGlow)"
      strokeDasharray="2400"
      strokeDashoffset="2400"
      opacity="0.1"
    />
  </g>
);

/* ─── Layer 3: Secondary Flow Lines ───────────────────────────── */
const FlowSecondaryLines = () => (
  <g className="flow-secondary" data-parallax-depth="0.04">
    {/* Upper secondary wave */}
    <path
      className="flow-secondary-path flow-secondary-1"
      d="M -30 350 C 100 300, 220 280, 340 310 S 480 380, 600 340 S 740 260, 880 290 S 1020 360, 1160 310 S 1300 240, 1460 280"
      stroke="url(#flowSecondaryGrad)"
      strokeWidth="1.5"
      fill="none"
      strokeLinecap="round"
      strokeDasharray="2200"
      strokeDashoffset="2200"
      opacity="0.55"
    />

    {/* Lower secondary wave */}
    <path
      className="flow-secondary-path flow-secondary-2"
      d="M -40 560 C 100 520, 240 500, 370 530 S 510 600, 640 550 S 780 470, 920 500 S 1060 560, 1200 510 S 1340 440, 1500 470"
      stroke="url(#flowSecondaryGrad)"
      strokeWidth="1.2"
      fill="none"
      strokeLinecap="round"
      strokeDasharray="2200"
      strokeDashoffset="2200"
      opacity="0.4"
    />

    {/* Gold accent line — thinner, elegant */}
    <path
      className="flow-secondary-path flow-secondary-3"
      d="M -20 430 C 140 400, 280 370, 400 395 S 540 440, 680 410 S 820 360, 960 385 S 1100 430, 1240 395 S 1380 340, 1520 370"
      stroke="url(#flowTertiaryGrad)"
      strokeWidth="1"
      fill="none"
      strokeLinecap="round"
      strokeDasharray="2200"
      strokeDashoffset="2200"
      opacity="0.5"
    />
  </g>
);

/* ─── Layer 4: Mid-level shapes (circles, organic forms) ─────── */
const MidLevelShapes = () => (
  <g className="shapes-mid" data-parallax-depth="0.08">
    {/* Teal ring — large */}
    <circle
      className="shape-mid shape-mid-ring-1"
      cx="180"
      cy="380"
      r="65"
      fill="none"
      stroke={COLORS.teal}
      strokeWidth="1"
      opacity="0.2"
    />
    <circle
      className="shape-mid shape-mid-ring-1-inner"
      cx="180"
      cy="380"
      r="45"
      fill="none"
      stroke={COLORS.teal}
      strokeWidth="0.5"
      opacity="0.12"
    />

    {/* Navy ring — mid-left */}
    <circle
      className="shape-mid shape-mid-ring-2"
      cx="420"
      cy="260"
      r="40"
      fill="none"
      stroke={COLORS.navy}
      strokeWidth="1"
      opacity="0.18"
    />

    {/* Faded background organic shapes to prevent text clash */}
    <ellipse
      className="shape-mid shape-mid-organic-1"
      cx="550"
      cy="300"
      rx="50"
      ry="35"
      fill={COLORS.teal}
      opacity="0.05"
      filter="url(#mediumBlur)"
      transform="rotate(-15 550 300)"
    />

    {/* Gold dot cluster — top-left accent */}
    <circle
      className="shape-mid shape-mid-gold-1"
      cx="140"
      cy="200"
      r="6"
      fill={COLORS.gold}
      opacity="0.2"
    />
    <circle
      className="shape-mid shape-mid-gold-2"
      cx="160"
      cy="220"
      r="4"
      fill={COLORS.gold}
      opacity="0.15"
    />
    <circle
      className="shape-mid shape-mid-gold-3"
      cx="125"
      cy="230"
      r="3"
      fill={COLORS.gold}
      opacity="0.12"
    />

    {/* Navy circle cluster — bottom-left */}
    <circle
      className="shape-mid shape-mid-navy-cluster-1"
      cx="80"
      cy="580"
      r="28"
      fill="none"
      stroke={COLORS.navy}
      strokeWidth="0.8"
      opacity="0.15"
    />
    <circle
      className="shape-mid shape-mid-navy-cluster-2"
      cx="120"
      cy="620"
      r="18"
      fill="none"
      stroke={COLORS.navy}
      strokeWidth="0.6"
      opacity="0.1"
    />

    {/* Scattered teal dots — data points feel */}
    {[
      { cx: 250, cy: 370, r: 2.5 },
      { cx: 370, cy: 440, r: 2 },
      { cx: 490, cy: 350, r: 3 },
      { cx: 620, cy: 470, r: 2 },
      { cx: 310, cy: 290, r: 1.8 },
      { cx: 440, cy: 540, r: 2.2 },
    ].map((dot, i) => (
      <circle
        key={`dot-${i}`}
        className={`shape-mid shape-mid-dot shape-mid-dot-${i}`}
        cx={dot.cx}
        cy={dot.cy}
        r={dot.r}
        fill={COLORS.teal}
        opacity="0.2"
      />
    ))}
  </g>
);

/* ─── Layer 5: Foreground small elements (hexagons, accents) ── */
const ForegroundElements = () => (
  <g className="shapes-foreground" data-parallax-depth="0.12">
    {/* Hexagon — left area */}
    <polygon
      className="shape-fg shape-fg-hex-1"
      points="130,460 147,449 164,460 164,482 147,493 130,482"
      fill="none"
      stroke={COLORS.teal}
      strokeWidth="0.8"
      opacity="0.2"
    />

    {/* Hexagon — smaller, offset */}
    <polygon
      className="shape-fg shape-fg-hex-2"
      points="175,490 188,482 201,490 201,506 188,514 175,506"
      fill="none"
      stroke={COLORS.tealLight}
      strokeWidth="0.5"
      opacity="0.15"
    />

    {/* Diamond accent */}
    <rect
      className="shape-fg shape-fg-diamond-1"
      x="340"
      y="200"
      width="14"
      height="14"
      fill="none"
      stroke={COLORS.gold}
      strokeWidth="0.7"
      opacity="0.2"
      transform="rotate(45 347 207)"
    />

    {/* Small plus signs */}
    <g className="shape-fg shape-fg-plus-1" opacity="0.15" transform="translate(480, 250)">
      <line x1="-5" y1="0" x2="5" y2="0" stroke={COLORS.teal} strokeWidth="0.8" />
      <line x1="0" y1="-5" x2="0" y2="5" stroke={COLORS.teal} strokeWidth="0.8" />
    </g>

    <g className="shape-fg shape-fg-plus-2" opacity="0.12" transform="translate(220, 320)">
      <line x1="-4" y1="0" x2="4" y2="0" stroke={COLORS.navy} strokeWidth="0.6" />
      <line x1="0" y1="-4" x2="0" y2="4" stroke={COLORS.navy} strokeWidth="0.6" />
    </g>

    {/* Micro dots — particle field */}
    {[
      { cx: 100, cy: 350, r: 1.5, color: COLORS.teal },
      { cx: 290, cy: 420, r: 1, color: COLORS.gold },
      { cx: 460, cy: 340, r: 1.2, color: COLORS.teal },
      { cx: 190, cy: 550, r: 1.3, color: COLORS.navy },
      { cx: 380, cy: 500, r: 1, color: COLORS.teal },
      { cx: 520, cy: 440, r: 1.5, color: COLORS.gold },
      { cx: 60, cy: 430, r: 1, color: COLORS.teal },
      { cx: 440, cy: 280, r: 0.8, color: COLORS.tealLight },
    ].map((p, i) => (
      <circle
        key={`particle-${i}`}
        className={`shape-fg shape-fg-particle shape-fg-particle-${i}`}
        cx={p.cx}
        cy={p.cy}
        r={p.r}
        fill={p.color}
        opacity="0.25"
      />
    ))}

    {/* Small arc segment — decorative */}
    <path
      className="shape-fg shape-fg-arc-1"
      d="M 350 580 A 40 40 0 0 1 390 560"
      stroke={COLORS.teal}
      strokeWidth="0.8"
      fill="none"
      opacity="0.18"
      strokeLinecap="round"
    />

    {/* Minimal data line chart motif */}
    <polyline
      className="shape-fg shape-fg-chart"
      points="60,640 85,620 110,630 135,600 160,610 185,590"
      fill="none"
      stroke={COLORS.gold}
      strokeWidth="0.8"
      opacity="0.15"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </g>
);

/* ─── Layer 6: Interactive glow layer ──────────────────────── */
const InteractiveGlowLayer = ({ mouseX, mouseY }: { mouseX: number; mouseY: number }) => (
  <g className="layer-interactive" style={{ pointerEvents: "none" }}>
    <circle
      cx={mouseX}
      cy={mouseY}
      r="160"
      fill="url(#glowTeal)"
      className="pulse-spotlight"
      style={{ transition: "cx 0.8s cubic-bezier(0.2, 0.8, 0.2, 1), cy 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)" }}
    />
    <circle
      cx={mouseX}
      cy={mouseY}
      r="4"
      fill={COLORS.tealGlow}
      style={{ opacity: 0.4, filter: "blur(2px)", transition: "cx 0.8s cubic-bezier(0.2, 0.8, 0.2, 1), cy 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)" }}
    />
  </g>
);

/* ─── Main Hero Flow Animation Component ───────────────────── */
export default function HeroFlowAnimation() {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState<MousePosition>({ x: 400, y: 400 });
  const [isLoaded, setIsLoaded] = useState(false);
  const animFrameRef = useRef<number>(0);

  /* Mouse tracking with throttle */
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 1400;
    const y = ((e.clientY - rect.top) / rect.height) * 900;
    
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    animFrameRef.current = requestAnimationFrame(() => {
      setMouse({ x, y });
    });
  }, []);

  /* Parallax on mouse for layers (attached to window to bypass z-index blocks) */
  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [handleMouseMove]);

  /* Trigger entrance animations */
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  /* Parallax transform for layers */
  const getParallaxTransform = (depth: number) => {
    return "translate(0px, 0px)";
  };

  return (
    <div
      ref={containerRef}
      className="hero-flow-container"
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "auto",
        zIndex: 0,
      }}
    >
      {/* Inject animation styles */}
      <HeroFlowStyles />

      <svg
        ref={svgRef}
        className={`hero-flow-svg ${isLoaded ? "hero-flow-loaded" : ""}`}
        width="100%"
        height="100%"
        viewBox="0 0 1400 900"
        preserveAspectRatio="xMidYMid slice"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <SvgDefs />

        {/* Layer 1: Background (clean gradient) */}
        <rect width="1400" height="900" fill="url(#bgGrad)" />

        {/* Layer 2: Large soft background shapes */}
        <g style={{ transform: getParallaxTransform(0.02) }}>
          <BackgroundShapes />
        </g>

        {/* Layer 3: Secondary flow lines */}
        <g style={{ transform: getParallaxTransform(0.04) }}>
          <FlowSecondaryLines />
        </g>

        {/* Layer 4: Main flow line */}
        <g style={{ transform: getParallaxTransform(0.06) }}>
          <FlowMainLine />
        </g>

        {/* Layer 5: Mid-level shapes */}
        <g style={{ transform: getParallaxTransform(0.08) }}>
          <MidLevelShapes />
        </g>

        {/* Layer 6: Foreground elements */}
        <g style={{ transform: getParallaxTransform(0.12) }}>
          <ForegroundElements />
        </g>

        {/* Layer 7: Interactive cursor glow */}
        <InteractiveGlowLayer mouseX={mouse.x} mouseY={mouse.y} />
      </svg>
    </div>
  );
}

/* ─── Animation Styles ───────────────────────────────────────── */
const HeroFlowStyles = () => (
  <style>{`
    /* ═══════════════════════════════════════════════════════
       HERO FLOW ANIMATION SYSTEM
       Layers: background → flow-secondary → flow-main → 
               shapes-mid → shapes-foreground → interactive
    ═══════════════════════════════════════════════════════ */

    /* ── Trim-path: flow lines draw in ── */
    .hero-flow-loaded .flow-main-path {
      animation: trimPathMain 3s cubic-bezier(0.4, 0, 0.2, 1) 0.3s forwards;
    }
    .hero-flow-loaded .flow-main-glow {
      animation: trimPathMain 3.2s cubic-bezier(0.4, 0, 0.2, 1) 0.5s forwards;
    }
    .hero-flow-loaded .flow-secondary-1 {
      animation: trimPathSecondary 2.8s cubic-bezier(0.4, 0, 0.2, 1) 0.6s forwards;
    }
    .hero-flow-loaded .flow-secondary-2 {
      animation: trimPathSecondary 3s cubic-bezier(0.4, 0, 0.2, 1) 0.8s forwards;
    }
    .hero-flow-loaded .flow-secondary-3 {
      animation: trimPathSecondary 3.2s cubic-bezier(0.4, 0, 0.2, 1) 1s forwards;
    }

    @keyframes trimPathMain {
      0% { stroke-dashoffset: 2400; }
      100% { stroke-dashoffset: 0; }
    }

    @keyframes trimPathSecondary {
      0% { stroke-dashoffset: 2200; }
      100% { stroke-dashoffset: 0; }
    }

    /* ── After draw-in: continuous flow shimmer ── */
    .hero-flow-loaded .flow-main-path {
      animation: trimPathMain 3s cubic-bezier(0.4, 0, 0.2, 1) 0.3s forwards,
                 flowShimmer 8s ease-in-out 3.5s infinite;
    }

    @keyframes flowShimmer {
      0%, 100% { opacity: 0.85; stroke-width: 2.5; }
      50% { opacity: 0.95; stroke-width: 2.8; }
    }

    /* ── Scale breathing: background shapes ── */
    .hero-flow-loaded .shape-bg-1 {
      animation: breatheSlow 12s ease-in-out infinite;
    }
    .hero-flow-loaded .shape-bg-2 {
      animation: breatheSlow 14s ease-in-out 2s infinite;
    }
    .hero-flow-loaded .shape-bg-3 {
      animation: breatheMedium 10s ease-in-out 1s infinite;
    }
    .hero-flow-loaded .shape-bg-4 {
      animation: breatheSlow 16s ease-in-out 3s infinite;
    }

    @keyframes breatheSlow {
      0%, 100% { transform: scale(1); opacity: inherit; }
      50% { transform: scale(1.08); }
    }

    @keyframes breatheMedium {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.12); }
    }

    /* ── Drift: mid-level shapes float ── */
    .hero-flow-loaded .shape-mid-ring-1 {
      animation: driftUpDown 14s ease-in-out infinite;
    }
    .hero-flow-loaded .shape-mid-ring-1-inner {
      animation: driftUpDown 14s ease-in-out 0.5s infinite;
    }
    .hero-flow-loaded .shape-mid-ring-2 {
      animation: driftLeftRight 12s ease-in-out 1s infinite;
    }
    .hero-flow-loaded .shape-mid-fill-1 {
      animation: driftDiagonal 16s ease-in-out 2s infinite, breatheSlow 12s ease-in-out infinite;
    }
    .hero-flow-loaded .shape-mid-organic-1 {
      animation: driftUpDown 18s ease-in-out 3s infinite, morphOrg 20s ease-in-out infinite;
    }

    @keyframes driftUpDown {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-12px); }
    }

    @keyframes driftLeftRight {
      0%, 100% { transform: translateX(0); }
      50% { transform: translateX(10px); }
    }

    @keyframes driftDiagonal {
      0%, 100% { transform: translate(0, 0); }
      33% { transform: translate(8px, -6px); }
      66% { transform: translate(-4px, -10px); }
    }

    @keyframes morphOrg {
      0%, 100% { rx: 50; ry: 35; }
      50% { rx: 55; ry: 40; }
    }

    /* ── Gold dots subtle pulse ── */
    .hero-flow-loaded .shape-mid-gold-1 {
      animation: pulseDot 4s ease-in-out infinite;
    }
    .hero-flow-loaded .shape-mid-gold-2 {
      animation: pulseDot 4s ease-in-out 0.8s infinite;
    }
    .hero-flow-loaded .shape-mid-gold-3 {
      animation: pulseDot 4s ease-in-out 1.6s infinite;
    }

    @keyframes pulseDot {
      0%, 100% { opacity: 0.2; r: inherit; }
      50% { opacity: 0.35; }
    }

    /* ── Data dots twinkle ── */
    .hero-flow-loaded .shape-mid-dot {
      animation: twinkle 6s ease-in-out infinite;
    }
    .hero-flow-loaded .shape-mid-dot-0 { animation-delay: 0s; }
    .hero-flow-loaded .shape-mid-dot-1 { animation-delay: 1s; }
    .hero-flow-loaded .shape-mid-dot-2 { animation-delay: 2s; }
    .hero-flow-loaded .shape-mid-dot-3 { animation-delay: 3s; }
    .hero-flow-loaded .shape-mid-dot-4 { animation-delay: 4s; }
    .hero-flow-loaded .shape-mid-dot-5 { animation-delay: 5s; }

    @keyframes twinkle {
      0%, 100% { opacity: 0.15; }
      50% { opacity: 0.4; }
    }

    /* ── Foreground elements: entrance + float ── */
    .hero-flow-loaded .shape-fg-hex-1 {
      animation: fadeInScale 1.2s ease-out 1.5s forwards, rotateGentleCW 30s linear infinite;
      opacity: 0;
      transform-origin: 147px 471px;
    }
    .hero-flow-loaded .shape-fg-hex-2 {
      animation: fadeInScale 1.2s ease-out 1.7s forwards, rotateGentleCCW 36s linear infinite;
      opacity: 0;
      transform-origin: 188px 498px;
    }

    @keyframes fadeInScale {
      0% { opacity: 0; transform: scale(0.6); }
      100% { opacity: 0.2; transform: scale(1); }
    }

    @keyframes rotateGentleCW {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    @keyframes rotateGentleCCW {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(-360deg); }
    }

    /* ── Diamond rotate ── */
    .hero-flow-loaded .shape-fg-diamond-1 {
      animation: driftUpDown 10s ease-in-out infinite;
    }

    /* ── Plus signs float ── */
    .hero-flow-loaded .shape-fg-plus-1 {
      animation: driftDiagonal 14s ease-in-out infinite;
    }
    .hero-flow-loaded .shape-fg-plus-2 {
      animation: driftUpDown 12s ease-in-out 2s infinite;
    }

    /* ── Particles float upward ── */
    .hero-flow-loaded .shape-fg-particle {
      animation: particleFloat 8s ease-in-out infinite;
    }
    .hero-flow-loaded .shape-fg-particle-0 { animation-delay: 0s; animation-duration: 7s; }
    .hero-flow-loaded .shape-fg-particle-1 { animation-delay: 1.2s; animation-duration: 9s; }
    .hero-flow-loaded .shape-fg-particle-2 { animation-delay: 0.6s; animation-duration: 8s; }
    .hero-flow-loaded .shape-fg-particle-3 { animation-delay: 2.4s; animation-duration: 10s; }
    .hero-flow-loaded .shape-fg-particle-4 { animation-delay: 1.8s; animation-duration: 7.5s; }
    .hero-flow-loaded .shape-fg-particle-5 { animation-delay: 3s; animation-duration: 9.5s; }
    .hero-flow-loaded .shape-fg-particle-6 { animation-delay: 0.3s; animation-duration: 11s; }
    .hero-flow-loaded .shape-fg-particle-7 { animation-delay: 2s; animation-duration: 8.5s; }

    @keyframes particleFloat {
      0%, 100% { transform: translate(0, 0); opacity: 0.25; }
      25% { transform: translate(4px, -8px); opacity: 0.35; }
      50% { transform: translate(-2px, -14px); opacity: 0.2; }
      75% { transform: translate(6px, -6px); opacity: 0.3; }
    }

    /* ── Chart motif draw ── */
    .hero-flow-loaded .shape-fg-chart {
      stroke-dasharray: 200;
      stroke-dashoffset: 200;
      animation: trimPathChart 2s ease-out 2s forwards;
    }

    @keyframes trimPathChart {
      0% { stroke-dashoffset: 200; }
      100% { stroke-dashoffset: 0; }
    }

    /* ── Arc segment ── */
    .hero-flow-loaded .shape-fg-arc-1 {
      stroke-dasharray: 80;
      stroke-dashoffset: 80;
      animation: trimPathChart 1.5s ease-out 2.5s forwards;
    }

    /* ── Navy cluster rings pulse ── */
    .hero-flow-loaded .shape-mid-navy-cluster-1 {
      animation: ringPulse 8s ease-in-out infinite;
    }
    .hero-flow-loaded .shape-mid-navy-cluster-2 {
      animation: ringPulse 8s ease-in-out 1s infinite;
    }

    @keyframes ringPulse {
      0%, 100% { transform: scale(1); opacity: 0.15; }
      50% { transform: scale(1.06); opacity: 0.22; }
    }

    /* ── Continuous flowing motion on main lines (post draw-in) ── */
    .hero-flow-loaded .flow-main-glow {
      animation: trimPathMain 3.2s cubic-bezier(0.4, 0, 0.2, 1) 0.5s forwards,
                 flowPulseGlow 6s ease-in-out 4s infinite;
    }

    @keyframes flowPulseGlow {
      0%, 100% { opacity: 0.15; stroke-width: 6; }
      50% { opacity: 0.35; stroke-width: 8; }
    }

    /* ── Secondary flow continuous undulation ── */
    .hero-flow-loaded .flow-secondary-1,
    .hero-flow-loaded .flow-secondary-2 {
      animation: trimPathSecondary 2.8s cubic-bezier(0.4, 0, 0.2, 1) 0.6s forwards;
    }

    /* ── Overall SVG entrance ── */
    .hero-flow-svg {
      opacity: 0;
      transition: opacity 1s ease-out;
    }
    .hero-flow-svg.hero-flow-loaded {
      opacity: 1;
    }
    
    /* ── Interactive Spotlight Pulse ── */
    @keyframes pulseOpacity {
      0%, 100% { opacity: 0.05; transform: scale(1); }
      50% { opacity: 0.2; transform: scale(1.15); }
    }
    .pulse-spotlight {
      animation: pulseOpacity 3s ease-in-out infinite;
      transform-origin: center center;
    }
  `}</style>
);
