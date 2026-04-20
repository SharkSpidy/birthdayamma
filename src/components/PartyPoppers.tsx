import { useMemo } from 'react';

interface ConfettiPiece {
  id: number;
  color: string;
  size: number;
  tx: number;
  ty: number;
  rot: number;
  delay: number;
  duration: number;
  shape: 'rect' | 'circle';
  side: 'left' | 'right';
}

const COLORS = [
  '#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff',
  '#ff9f1c', '#f48fb1', '#a5f3fc', '#fde68a',
  '#fb923c', '#34d399', '#f472b6', '#60a5fa',
];

function useConfetti(count: number): ConfettiPiece[] {
  return useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      color: COLORS[i % COLORS.length],
      size: 6 + Math.random() * 10,
      tx: (Math.random() - 0.5) * 220,
      ty: -(160 + Math.random() * 280),
      rot: (Math.random() - 0.5) * 720,
      delay: Math.random() * 0.6,
      duration: 1.2 + Math.random() * 1.4,
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
      side: i < count / 2 ? 'left' : 'right',
    }));
  }, [count]);
}

interface PopperSVGProps {
  flip?: boolean;
}

function PopperSVG({ flip }: PopperSVGProps) {
  return (
    <svg
      width="90"
      height="90"
      viewBox="0 0 90 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: flip ? 'scaleX(-1)' : 'none' }}
    >
      <path
        d="M10 80 Q22 58 38 40 Q50 26 62 20"
        stroke="#e74c3c"
        strokeWidth="14"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M10 80 Q22 58 38 40 Q50 26 62 20"
        stroke="#ff7675"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M10 80 Q22 58 38 40 Q50 26 62 20"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.3"
        strokeDasharray="6 8"
      />
    </svg>
  );
}

export default function PartyPoppers() {
  const confetti = useConfetti(60);

  return (
    <>
      {/* Left popper */}
      <div className="fixed bottom-4 left-2 z-50" style={{ animation: 'popperBounce 0.5s ease-out' }}>
        <PopperSVG />
        {confetti
          .filter((c) => c.side === 'left')
          .map((c) => (
            <div
              key={c.id}
              className="absolute"
              style={{
                bottom: '60%',
                left: '60%',
                width: c.size,
                height: c.size,
                backgroundColor: c.color,
                borderRadius: c.shape === 'circle' ? '50%' : '2px',
                animation: `confettiFly ${c.duration}s ease-out ${c.delay}s both`,
                '--tx': `${c.tx}px`,
                '--ty': `${c.ty}px`,
                '--rot': `${c.rot}deg`,
              } as React.CSSProperties}
            />
          ))}
      </div>

      {/* Right popper */}
      <div className="fixed bottom-4 right-2 z-50" style={{ animation: 'popperBounce 0.5s ease-out' }}>
        <PopperSVG flip />
        {confetti
          .filter((c) => c.side === 'right')
          .map((c) => (
            <div
              key={c.id}
              className="absolute"
              style={{
                bottom: '60%',
                right: '60%',
                width: c.size,
                height: c.size,
                backgroundColor: c.color,
                borderRadius: c.shape === 'circle' ? '50%' : '2px',
                animation: `confettiFly ${c.duration}s ease-out ${c.delay}s both`,
                '--tx': `${-c.tx}px`,
                '--ty': `${c.ty}px`,
                '--rot': `${c.rot}deg`,
              } as React.CSSProperties}
            />
          ))}
      </div>
    </>
  );
}
