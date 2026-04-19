"use client";

export default function DashboardPreview() {
  return (
    <div
      style={{
        position: "absolute",
        right: 0,
        top: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        opacity: 0.18,
        overflow: "hidden",
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1400 900"
        preserveAspectRatio="xMidYMid slice"
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <defs>
          {/* Gradients para gráficos */}
          <linearGradient id="gradientTeal" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0F8B8D" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#0F8B8D" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="gradientBlue" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#002355" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#002355" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* SEÇÃO TOP: Integrações */}
        <g>
          {/* Label */}
          <text x="100" y="40" fontSize="11" fontWeight="600" fill="#6b7280" style={{ textTransform: "uppercase" }}>
            Integrações
          </text>

          {/* Meta Badge */}
          <rect x="100" y="55" width="60" height="40" rx="8" fill="#1877F2" opacity="0.8" />
          <text x="130" y="80" textAnchor="middle" fontSize="20" fontWeight="bold" fill="white">
            f
          </text>

          {/* Google Badge */}
          <rect x="180" y="55" width="60" height="40" rx="8" fill="#EA4335" opacity="0.8" />
          <text x="210" y="80" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">
            G
          </text>

          {/* Excel Badge */}
          <rect x="260" y="55" width="60" height="40" rx="8" fill="#217346" opacity="0.8" />
          <text x="290" y="78" textAnchor="middle" fontSize="18" fontWeight="bold" fill="white">
            ∑
          </text>

          {/* CRM Badge */}
          <rect x="340" y="55" width="60" height="40" rx="8" fill="#0F8B8D" opacity="0.8" />
          <text x="370" y="80" textAnchor="middle" fontSize="18" fontWeight="bold" fill="white">
            ◉
          </text>
        </g>

        {/* SEÇÃO: KPI Cards (4 cards em grid) */}
        <g>
          {/* Card 1: Meta Ads */}
          <rect x="100" y="120" width="140" height="100" rx="8" fill="#0F8B8D" opacity="0.7" />
          <text x="115" y="145" fontSize="12" fontWeight="500" fill="white" opacity="0.8">
            Meta Ads
          </text>
          <text x="115" y="175" fontSize="24" fontWeight="bold" fill="white">
            R$ 125K
          </text>
          <text x="115" y="195" fontSize="11" fill="white" opacity="0.7">
            +12% semana
          </text>

          {/* Card 2: Google Ads */}
          <rect x="260" y="120" width="140" height="100" rx="8" fill="#002355" opacity="0.7" />
          <text x="275" y="145" fontSize="12" fontWeight="500" fill="white" opacity="0.8">
            Google Ads
          </text>
          <text x="275" y="175" fontSize="24" fontWeight="bold" fill="white">
            R$ 89K
          </text>
          <text x="275" y="195" fontSize="11" fill="white" opacity="0.7">
            +8% semana
          </text>

          {/* Card 3: Conversões */}
          <rect x="420" y="120" width="140" height="100" rx="8" fill="#0F8B8D" opacity="0.6" />
          <text x="435" y="145" fontSize="12" fontWeight="500" fill="white" opacity="0.8">
            Conversões
          </text>
          <text x="435" y="175" fontSize="24" fontWeight="bold" fill="white">
            1,247
          </text>
          <text x="435" y="195" fontSize="11" fill="white" opacity="0.7">
            +15% semana
          </text>

          {/* Card 4: ROI */}
          <rect x="580" y="120" width="140" height="100" rx="8" fill="#002355" opacity="0.6" />
          <text x="595" y="145" fontSize="12" fontWeight="500" fill="white" opacity="0.8">
            ROI Médio
          </text>
          <text x="595" y="175" fontSize="24" fontWeight="bold" fill="white">
            3.2x
          </text>
          <text x="595" y="195" fontSize="11" fill="white" opacity="0.7">
            +5% semana
          </text>
        </g>

        {/* SEÇÃO: Gráfico de Linhas com Área Preenchida */}
        <g>
          {/* Background card */}
          <rect x="100" y="250" width="620" height="280" rx="8" fill="#f8f9fa" opacity="0.4" />

          {/* Label */}
          <text x="120" y="280" fontSize="13" fontWeight="600" fill="#1f2937">
            Performance por Canal
          </text>

          {/* Grid lines */}
          {[1, 2, 3, 4].map((i) => (
            <line
              key={`grid-${i}`}
              x1="120"
              y1={295 + i * 45}
              x2="710"
              y2={295 + i * 45}
              stroke="#e5e7eb"
              strokeWidth="0.5"
              opacity="0.5"
            />
          ))}

          {/* Gráfico Meta Ads (Teal) - COM AREA PREENCHIDA */}
          <defs>
            <linearGradient id="areaTeal" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0F8B8D" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#0F8B8D" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon
            points="140,370 180,330 220,350 260,290 300,310 340,250 380,270 420,240 460,200 500,180 540,150 580,120 620,110 660,140 700,100"
            fill="url(#areaTeal)"
          />
          <polyline
            points="140,370 180,330 220,350 260,290 300,310 340,250 380,270 420,240 460,200 500,180 540,150 580,120 620,110 660,140 700,100"
            fill="none"
            stroke="#0F8B8D"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Gráfico Google Ads (Dark Blue) - COM AREA PREENCHIDA */}
          <defs>
            <linearGradient id="areaBlue" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#002355" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#002355" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon
            points="140,395 180,360 220,375 260,330 300,350 340,290 380,310 420,280 460,250 500,230 540,200 580,170 620,155 660,175 700,140"
            fill="url(#areaBlue)"
          />
          <polyline
            points="140,395 180,360 220,375 260,330 300,350 340,290 380,310 420,280 460,250 500,230 540,200 580,170 620,155 660,175 700,140"
            fill="none"
            stroke="#002355"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Legenda */}
          <circle cx="120" cy="465" r="3" fill="#0F8B8D" />
          <text x="130" y="470" fontSize="11" fill="#4b5563">
            Meta Ads
          </text>

          <circle cx="250" cy="465" r="3" fill="#002355" />
          <text x="260" y="470" fontSize="11" fill="#4b5563">
            Google Ads
          </text>
        </g>

        {/* SEÇÃO: Gráfico de Barras */}
        <g>
          {/* Background card */}
          <rect x="750" y="250" width="290" height="280" rx="8" fill="#f8f9fa" opacity="0.4" />

          {/* Label */}
          <text x="770" y="280" fontSize="13" fontWeight="600" fill="#1f2937">
            Distribuição
          </text>

          {/* Barra 1: Meta */}
          <rect x="770" y="320" width="20" height="160" rx="3" fill="#0F8B8D" opacity="0.85" />
          <text x="795" y="495" fontSize="10" fill="#6b7280" textAnchor="middle">
            Meta
          </text>
          <text x="780" y="310" fontSize="11" fontWeight="bold" fill="#0F8B8D" textAnchor="middle">
            45%
          </text>

          {/* Barra 2: Google */}
          <rect x="810" y="340" width="20" height="140" rx="3" fill="#002355" opacity="0.85" />
          <text x="835" y="495" fontSize="10" fill="#6b7280" textAnchor="middle">
            Google
          </text>
          <text x="820" y="330" fontSize="11" fontWeight="bold" fill="#002355" textAnchor="middle">
            38%
          </text>

          {/* Barra 3: Outros */}
          <rect x="850" y="380" width="20" height="100" rx="3" fill="#0F8B8D" opacity="0.6" />
          <text x="875" y="495" fontSize="10" fill="#6b7280" textAnchor="middle">
            Outros
          </text>
          <text x="860" y="370" fontSize="11" fontWeight="bold" fill="#0F8B8D" textAnchor="middle">
            17%
          </text>
        </g>

        {/* SEÇÃO: Métricas Rápidas */}
        <g>
          {/* Métrica 1: Cliques */}
          <rect x="100" y="570" width="150" height="80" rx="8" fill="#0F8B8D" opacity="0.5" />
          <text x="115" y="595" fontSize="11" fontWeight="500" fill="#1f2937" opacity="0.8">
            Cliques
          </text>
          <text x="115" y="630" fontSize="22" fontWeight="bold" fill="#002355">
            12.4K
          </text>

          {/* Métrica 2: Impressões */}
          <rect x="280" y="570" width="150" height="80" rx="8" fill="#002355" opacity="0.5" />
          <text x="295" y="595" fontSize="11" fontWeight="500" fill="white" opacity="0.8">
            Impressões
          </text>
          <text x="295" y="630" fontSize="22" fontWeight="bold" fill="white">
            285K
          </text>

          {/* Métrica 3: Taxa Conversão */}
          <rect x="460" y="570" width="150" height="80" rx="8" fill="#0F8B8D" opacity="0.4" />
          <text x="475" y="595" fontSize="11" fontWeight="500" fill="#1f2937" opacity="0.8">
            Taxa Conv.
          </text>
          <text x="475" y="630" fontSize="22" fontWeight="bold" fill="#002355">
            4.3%
          </text>

          {/* Métrica 4: Custo/Lead */}
          <rect x="640" y="570" width="150" height="80" rx="8" fill="#002355" opacity="0.4" />
          <text x="655" y="595" fontSize="11" fontWeight="500" fill="white" opacity="0.8">
            Custo/Lead
          </text>
          <text x="655" y="630" fontSize="22" fontWeight="bold" fill="white">
            R$ 42
          </text>
        </g>

        {/* SEÇÃO: Status Footer */}
        <g>
          <text x="100" y="750" fontSize="11" fontWeight="500" fill="#6b7280">
            ✓ Últimos 30 dias • Atualizado agora • 4 canais ativos
          </text>
        </g>
      </svg>
    </div>
  );
}
