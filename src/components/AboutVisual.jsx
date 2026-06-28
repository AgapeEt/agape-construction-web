export default function AboutVisual() {
  const cols = [102, 159, 216, 273];
  const rows = [55, 93, 131, 169, 207, 245];
  const lit  = new Set(['0-0','2-1','1-3','3-2','0-5','3-4','1-1','2-4']);

  return (
    <div className="about-visual-wrap">
      <svg
        viewBox="0 0 500 390"
        xmlns="http://www.w3.org/2000/svg"
        className="about-visual-svg"
        aria-hidden="true"
      >
        {/* Background */}
        <rect width="500" height="390" fill="#17181c" />

        {/* Blueprint grid */}
        {Array.from({ length: 13 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={(i + 1) * 30} x2="500" y2={(i + 1) * 30}
            stroke="rgba(205,210,219,0.04)" strokeWidth="1" />
        ))}
        {Array.from({ length: 16 }, (_, i) => (
          <line key={`v${i}`} x1={(i + 1) * 30} y1="0" x2={(i + 1) * 30} y2="390"
            stroke="rgba(205,210,219,0.04)" strokeWidth="1" />
        ))}

        {/* 3D roof */}
        <path d="M75,40 L108,20 L392,20 L360,40"
          fill="rgba(205,210,219,0.05)" stroke="rgba(205,210,219,0.28)" strokeWidth="1" />

        {/* 3D right side face */}
        <path d="M360,40 L392,20 L392,270 L360,290"
          fill="rgba(205,210,219,0.03)" stroke="rgba(205,210,219,0.18)" strokeWidth="1" />

        {/* Main facade */}
        <rect x="75" y="40" width="285" height="250"
          fill="rgba(205,210,219,0.015)" stroke="rgba(205,210,219,0.55)" strokeWidth="1.5" />

        {/* Windows */}
        {cols.map((cx, col) =>
          rows.map((cy, row) => (
            <rect key={`w${col}-${row}`}
              x={cx} y={cy} width="43" height="24"
              fill={lit.has(`${col}-${row}`) ? 'rgba(205,210,219,0.22)' : 'rgba(205,210,219,0.04)'}
              stroke="rgba(205,210,219,0.2)" strokeWidth="0.75" />
          ))
        )}

        {/* Corner brackets */}
        <path d="M75,57 L75,40 L92,40"  fill="none" stroke="rgba(205,210,219,0.9)" strokeWidth="2" strokeLinecap="square" />
        <path d="M343,40 L360,40 L360,57" fill="none" stroke="rgba(205,210,219,0.9)" strokeWidth="2" strokeLinecap="square" />
        <path d="M75,273 L75,290 L92,290"  fill="none" stroke="rgba(205,210,219,0.9)" strokeWidth="2" strokeLinecap="square" />
        <path d="M343,290 L360,290 L360,273" fill="none" stroke="rgba(205,210,219,0.9)" strokeWidth="2" strokeLinecap="square" />

        {/* Corner dots */}
        <circle cx="75"  cy="40"  r="3" fill="rgba(205,210,219,0.65)" />
        <circle cx="360" cy="40"  r="3" fill="rgba(205,210,219,0.65)" />
        <circle cx="75"  cy="290" r="3" fill="rgba(205,210,219,0.65)" />
        <circle cx="360" cy="290" r="3" fill="rgba(205,210,219,0.65)" />

        {/* Vertical dimension line */}
        <line x1="52" y1="40" x2="52" y2="290"
          stroke="rgba(205,210,219,0.14)" strokeWidth="0.75" strokeDasharray="4,4" />
        <line x1="46" y1="40"  x2="58" y2="40"  stroke="rgba(205,210,219,0.35)" strokeWidth="1" />
        <line x1="46" y1="290" x2="58" y2="290" stroke="rgba(205,210,219,0.35)" strokeWidth="1" />
        <text x="40" y="168" textAnchor="middle"
          fill="rgba(205,210,219,0.28)" fontSize="8" letterSpacing="1"
          fontFamily="Outfit, system-ui, sans-serif"
          transform="rotate(-90,40,168)">24.5 m</text>

        {/* Horizontal dimension line */}
        <line x1="75" y1="310" x2="360" y2="310"
          stroke="rgba(205,210,219,0.14)" strokeWidth="0.75" strokeDasharray="4,4" />
        <line x1="75"  y1="304" x2="75"  y2="316" stroke="rgba(205,210,219,0.35)" strokeWidth="1" />
        <line x1="360" y1="304" x2="360" y2="316" stroke="rgba(205,210,219,0.35)" strokeWidth="1" />
        <text x="217" y="325" textAnchor="middle"
          fill="rgba(205,210,219,0.28)" fontSize="8" letterSpacing="1"
          fontFamily="Outfit, system-ui, sans-serif">28.0 m</text>

        {/* Ground line */}
        <line x1="20" y1="296" x2="480" y2="296"
          stroke="rgba(205,210,219,0.18)" strokeWidth="1" />

        {/* Shadow */}
        <ellipse cx="217" cy="302" rx="145" ry="6" fill="rgba(0,0,0,0.5)" />

        {/* Labels */}
        <text x="217" y="350" textAnchor="middle"
          fill="rgba(205,210,219,0.38)" fontSize="8" letterSpacing="3.5"
          fontFamily="Outfit, system-ui, sans-serif" fontWeight="600">
          NORTH ELEVATION — TYPICAL FACADE
        </text>
        <text x="217" y="368" textAnchor="middle"
          fill="rgba(205,210,219,0.2)" fontSize="7" letterSpacing="2.5"
          fontFamily="Outfit, system-ui, sans-serif">
          AGAPE CONSTRUCTION P.L.C. | SCALE 1:100
        </text>

        {/* Animated scan line */}
        <rect x="75" y="40" width="285" height="2" fill="rgba(205,210,219,0.5)">
          <animate attributeName="opacity"
            values="0;1;1;0;0" keyTimes="0;0.04;0.78;0.86;1"
            dur="5s" repeatCount="indefinite" />
          <animateTransform attributeName="transform" type="translate"
            values="0,0; 0,0; 0,250; 0,250; 0,0"
            keyTimes="0;0.04;0.78;0.86;1"
            dur="5s" repeatCount="indefinite" />
        </rect>
      </svg>
    </div>
  );
}
