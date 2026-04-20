interface CakeProps {
  isBlownOut: boolean;
}

const CANDLES = [
  { x: 88, color: '#ff6b6b', dark: '#c0392b', height: 36 },
  { x: 120, color: '#ffd93d', dark: '#f39c12', height: 40 },
  { x: 155, color: '#6bcb77', dark: '#27ae60', height: 34 },
  { x: 190, color: '#4d96ff', dark: '#2980b9', height: 38 },
  { x: 222, color: '#ff9f1c', dark: '#e67e00', height: 36 },
];

export default function Cake({ isBlownOut }: CakeProps) {
  return (
    <svg
      viewBox="0 0 320 290"
      width="100%"
      style={{ maxWidth: 360 }}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* === CANDLES === */}
      {CANDLES.map((c, i) => (
        <g key={i}>
          {/* stripes on candle */}
          <rect x={c.x - 8} y={125 - c.height} width={16} height={c.height} rx="4" fill={c.color} />
          {[0, 1, 2].map((s) => (
            <rect
              key={s}
              x={c.x - 8}
              y={125 - c.height + 6 + s * 10}
              width={16}
              height={4}
              rx="1"
              fill={c.dark}
              opacity="0.35"
            />
          ))}
          {/* wick */}
          <line x1={c.x} y1={125 - c.height} x2={c.x} y2={118 - c.height} stroke="#4a3728" strokeWidth="2" strokeLinecap="round" />
          {/* flame */}
          {!isBlownOut && (
            <g className="flame-group" style={{ transformOrigin: `${c.x}px ${118 - c.height}px` }}>
              <ellipse
                cx={c.x}
                cy={112 - c.height}
                rx="7"
                ry="12"
                fill="#ff9500"
                opacity="0.9"
                className="flame-outer"
              />
              <ellipse
                cx={c.x}
                cy={113 - c.height}
                rx="4"
                ry="7"
                fill="#ffd700"
                className="flame-inner"
              />
              <ellipse
                cx={c.x}
                cy={115 - c.height}
                rx="2"
                ry="3"
                fill="white"
                opacity="0.6"
              />
            </g>
          )}
          {/* smoke after blown out */}
          {isBlownOut && (
            <g className="smoke">
              <circle cx={c.x} cy={110 - c.height} r="3" fill="gray" opacity="0" className="smoke-puff" style={{ animationDelay: `${i * 0.1}s` }} />
            </g>
          )}
        </g>
      ))}

      {/* === TOP LAYER === */}
      {/* frosting on top surface */}
      <ellipse cx="160" cy="125" rx="88" ry="14" fill="#fce4ec" />
      {/* layer body */}
      <rect x="72" y="125" width="176" height="38" rx="4" fill="#f48fb1" />
      {/* frosting drips */}
      {[90, 108, 126, 144, 162, 180, 198, 216, 232].map((x, i) => (
        <path
          key={i}
          d={`M ${x} 125 Q ${x + 4} 136 ${x} 145 Q ${x - 4} 150 ${x} 156`}
          fill="none"
          stroke="white"
          strokeWidth="7"
          strokeLinecap="round"
          opacity="0.85"
        />
      ))}
      {/* top layer bottom ellipse */}
      <ellipse cx="160" cy="163" rx="88" ry="14" fill="#e91e8c" opacity="0.6" />

      {/* === MIDDLE LAYER === */}
      <ellipse cx="160" cy="163" rx="108" ry="16" fill="#fff9c4" />
      <rect x="52" y="163" width="216" height="45" rx="4" fill="#fff176" />
      {/* decorative dots */}
      {[80, 106, 132, 158, 184, 210, 236].map((x, i) => (
        <circle key={i} cx={x} cy={183} r="5" fill={['#ff6b6b', '#4d96ff', '#6bcb77', '#ffd93d', '#ff9f1c', '#f48fb1', '#a78bfa'][i % 7]} opacity="0.8" />
      ))}
      <ellipse cx="160" cy="208" rx="108" ry="16" fill="#f9a825" opacity="0.5" />

      {/* === BOTTOM LAYER === */}
      <ellipse cx="160" cy="208" rx="128" ry="18" fill="#ffe0b2" />
      <rect x="32" y="208" width="256" height="50" rx="4" fill="#ffcc02" />
      {/* wavy pattern */}
      <path d="M 32 228 Q 64 220 96 228 Q 128 236 160 228 Q 192 220 224 228 Q 256 236 288 228" fill="none" stroke="#f9a825" strokeWidth="2.5" opacity="0.6" />
      <path d="M 32 240 Q 64 232 96 240 Q 128 248 160 240 Q 192 232 224 240 Q 256 248 288 240" fill="none" stroke="#f9a825" strokeWidth="2.5" opacity="0.6" />
      <ellipse cx="160" cy="258" rx="128" ry="18" fill="#ffa000" opacity="0.5" />

      {/* === PLATE === */}
      <ellipse cx="160" cy="268" rx="148" ry="14" fill="#f5f5f5" />
      <ellipse cx="160" cy="268" rx="140" ry="10" fill="white" stroke="#e0e0e0" strokeWidth="1.5" />
    </svg>
  );
}
