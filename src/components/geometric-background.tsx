"use client";

export default function GeometricBackground() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1400 900"
        preserveAspectRatio="xMidYMid slice"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
        }}
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F8B8D" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#002355" stopOpacity="0.08" />
          </linearGradient>

          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0F8B8D" stopOpacity="0" />
            <stop offset="50%" stopColor="#0F8B8D" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#0F8B8D" stopOpacity="0" />
          </linearGradient>

          {/* Animated pattern */}
          <pattern id="dotPattern" patternUnits="userSpaceOnUse" width="60" height="60">
            <circle cx="30" cy="30" r="1.5" fill="#0F8B8D" opacity="0.1" />
          </pattern>
        </defs>

        {/* Base gradient fill */}
        <rect width="1400" height="900" fill="url(#accentGrad)" />

        {/* Top-left decorative circles */}
        <circle cx="100" cy="150" r="120" fill="none" stroke="#0F8B8D" strokeWidth="1" opacity="0.15" />
        <circle cx="100" cy="150" r="90" fill="none" stroke="#0F8B8D" strokeWidth="1" opacity="0.1" />
        <circle cx="100" cy="150" r="60" fill="none" stroke="#0F8B8D" strokeWidth="1" opacity="0.08" />

        {/* Diagonal lines - left side */}
        <line x1="0" y1="0" x2="300" y2="300" stroke="#0F8B8D" strokeWidth="2" opacity="0.12" />
        <line x1="0" y1="100" x2="300" y2="400" stroke="#0F8B8D" strokeWidth="1.5" opacity="0.08" />
        <line x1="0" y1="200" x2="300" y2="500" stroke="#0F8B8D" strokeWidth="1" opacity="0.06" />

        {/* Curved wave lines - background */}
        <path
          d="M 0 400 Q 350 350 700 400 T 1400 400"
          stroke="#002355"
          strokeWidth="1.5"
          fill="none"
          opacity="0.1"
        />
        <path
          d="M 0 500 Q 350 450 700 500 T 1400 500"
          stroke="#0F8B8D"
          strokeWidth="1"
          fill="none"
          opacity="0.08"
        />

        {/* Right side decorative elements */}
        <g opacity="0.12">
          <line x1="1400" y1="0" x2="1100" y2="300" stroke="#002355" strokeWidth="1.5" />
          <line x1="1400" y1="50" x2="1100" y2="350" stroke="#002355" strokeWidth="1" opacity="0.8" />
        </g>

        {/* Floating geometric shapes - top right */}
        <g opacity="0.1">
          <rect x="1050" y="100" width="80" height="80" fill="none" stroke="#0F8B8D" strokeWidth="1" />
          <rect x="1070" y="120" width="80" height="80" fill="none" stroke="#0F8B8D" strokeWidth="1" />
        </g>

        {/* Hexagon pattern - left side */}
        <g opacity="0.08">
          <polygon points="150,700 180,685 210,700 210,730 180,745 150,730" fill="none" stroke="#0F8B8D" strokeWidth="1" />
          <polygon points="220,740 250,725 280,740 280,770 250,785 220,770" fill="none" stroke="#002355" strokeWidth="1" />
        </g>

        {/* Vertical accent line - center */}
        <line x1="700" y1="0" x2="700" y2="900" stroke="#0F8B8D" strokeWidth="1" opacity="0.05" />

        {/* Bottom accent elements */}
        <g opacity="0.1">
          <circle cx="200" cy="850" r="40" fill="none" stroke="#002355" strokeWidth="1.5" />
          <circle cx="200" cy="850" r="25" fill="none" stroke="#002355" strokeWidth="1" />
        </g>

        {/* Subtle dot grid */}
        <rect width="1400" height="900" fill="url(#dotPattern)" opacity="0.5" />

        {/* Right side flowing lines */}
        <path
          d="M 1200 0 Q 1300 200 1200 400 Q 1100 600 1200 800"
          stroke="#0F8B8D"
          strokeWidth="1.5"
          fill="none"
          opacity="0.1"
        />
      </svg>
    </div>
  );
}
