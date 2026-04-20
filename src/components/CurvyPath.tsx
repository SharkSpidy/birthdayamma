interface Message {
  author: string;
  text: string;
}

interface CurvyPathProps {
  messages: [Message, Message, Message, Message];
}

function DoodleCake() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(2px 2px 3px rgba(0,0,0,0.15))' }}>
      {/* candles */}
      <rect x="25" y="14" width="6" height="14" rx="2" fill="#ff6b6b" stroke="#c0392b" strokeWidth="1.2" />
      <rect x="48" y="12" width="6" height="16" rx="2" fill="#ffd93d" stroke="#f39c12" strokeWidth="1.2" />
      {/* flames - wobbly */}
      <path d="M28 14 Q30 8 32 12 Q31 6 28 10 Q26 6 28 14Z" fill="#ff9500" stroke="#e67e00" strokeWidth="0.8"/>
      <path d="M51 12 Q53 5 55 10 Q54 4 51 8 Q49 4 51 12Z" fill="#ff9500" stroke="#e67e00" strokeWidth="0.8"/>
      {/* top layer */}
      <path d="M18 30 Q40 26 62 30 L64 44 Q40 40 16 44 Z" fill="#f8a5c2" stroke="#e84393" strokeWidth="1.5" strokeLinejoin="round"/>
      {/* frosting drips */}
      <path d="M24 30 Q25 36 24 40" stroke="white" strokeWidth="3" strokeLinecap="round"/>
      <path d="M38 28 Q39 35 38 42" stroke="white" strokeWidth="3" strokeLinecap="round"/>
      <path d="M52 30 Q53 36 52 40" stroke="white" strokeWidth="3" strokeLinecap="round"/>
      {/* bottom layer */}
      <path d="M10 44 Q40 40 70 44 L68 62 Q40 58 12 62 Z" fill="#ffeaa7" stroke="#f1c40f" strokeWidth="1.5" strokeLinejoin="round"/>
      {/* plate */}
      <ellipse cx="40" cy="62" rx="34" ry="6" fill="#dfe6e9" stroke="#b2bec3" strokeWidth="1.2"/>
    </svg>
  );
}

function DoodlePopper() {
  return (
    <svg width="72" height="80" viewBox="0 0 72 80" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(2px 2px 3px rgba(0,0,0,0.15))' }}>
      {/* popper body - wobbly cone */}
      <path d="M8 70 Q12 50 28 30 Q36 20 42 18" stroke="#e74c3c" strokeWidth="10" strokeLinecap="round" fill="none"/>
      <path d="M8 70 Q12 50 28 30 Q36 20 42 18" stroke="#ff7675" strokeWidth="7" strokeLinecap="round" fill="none"/>
      {/* confetti bursting out */}
      <rect x="46" y="8" width="7" height="7" rx="1" fill="#ffd93d" transform="rotate(25 46 8)"/>
      <rect x="56" y="14" width="5" height="5" rx="1" fill="#6bcb77" transform="rotate(-15 56 14)"/>
      <rect x="52" y="24" width="6" height="6" rx="1" fill="#4d96ff" transform="rotate(40 52 24)"/>
      <circle cx="62" cy="8" r="4" fill="#ff6b6b"/>
      <circle cx="66" cy="22" r="3" fill="#fda085"/>
      <path d="M48 4 Q52 2 54 6" stroke="#e84393" strokeWidth="2" strokeLinecap="round"/>
      <path d="M60 30 Q64 28 65 33" stroke="#f39c12" strokeWidth="2" strokeLinecap="round"/>
      {/* stars */}
      <path d="M44 2 L45 5 L48 5 L46 7 L47 10 L44 8 L41 10 L42 7 L40 5 L43 5Z" fill="#ffd93d"/>
    </svg>
  );
}

function DoodleHat() {
  return (
    <svg width="72" height="80" viewBox="0 0 72 80" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(2px 2px 3px rgba(0,0,0,0.15))' }}>
      {/* hat body - wobbly triangle */}
      <path d="M36 6 Q42 20 52 38 Q56 46 60 56 L12 56 Q16 46 20 38 Q30 20 36 6Z" fill="#ff9f1c" stroke="#e67e00" strokeWidth="1.5" strokeLinejoin="round"/>
      {/* stripes */}
      <path d="M24 36 Q36 32 48 36" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.7"/>
      <path d="M20 46 Q36 42 52 46" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.7"/>
      {/* brim */}
      <ellipse cx="36" cy="56" rx="26" ry="6" fill="#e67e00" stroke="#c0392b" strokeWidth="1.2"/>
      {/* pom pom */}
      <circle cx="36" cy="10" r="6" fill="#ff6b6b" stroke="#c0392b" strokeWidth="1.2"/>
      <circle cx="36" cy="10" r="3.5" fill="#ffd93d"/>
      {/* dots pattern */}
      <circle cx="32" cy="24" r="2.5" fill="white" opacity="0.6"/>
      <circle cx="40" cy="30" r="2.5" fill="white" opacity="0.6"/>
      <circle cx="36" cy="20" r="2" fill="white" opacity="0.4"/>
    </svg>
  );
}

interface MessageBoxProps {
  message: Message;
  side: 'left' | 'right';
  color: string;
  topPercent: number;
}

function MessageBox({ message, side, color, topPercent }: MessageBoxProps) {
  return (
    <div
      className="absolute max-w-[42%] sm:max-w-[38%]"
      style={{
        top: `${topPercent}%`,
        ...(side === 'left' ? { left: '2%' } : { right: '2%' }),
      }}
    >
      <div
        className="rounded-2xl p-3 sm:p-4 shadow-md"
        style={{
          background: color,
          border: '2.5px solid rgba(0,0,0,0.08)',
          transform: side === 'left' ? 'rotate(-2deg)' : 'rotate(2deg)',
        }}
      >
        <p className="text-xs sm:text-sm font-bold text-gray-700 mb-1">{message.author}</p>
        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{message.text}</p>
      </div>
      {/* little arrow pointing to path */}
      <div
        className="absolute top-1/2 -translate-y-1/2 w-0 h-0"
        style={
          side === 'left'
            ? { right: -10, borderTop: '8px solid transparent', borderBottom: '8px solid transparent', borderLeft: `10px solid ${color}` }
            : { left: -10, borderTop: '8px solid transparent', borderBottom: '8px solid transparent', borderRight: `10px solid ${color}` }
        }
      />
    </div>
  );
}

const BOX_COLORS = ['#fff3cd', '#fce4ec', '#e8f5e9', '#e3f2fd'];

export default function CurvyPath({ messages }: CurvyPathProps) {
  return (
    <div className="relative w-full" style={{ minHeight: 700 }}>
      {/* Background SVG curvy path */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 400 700"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* path glow/shadow */}
        <path
          d="M200 0 Q100 87 200 175 Q300 262 200 350 Q100 437 200 525 Q300 612 200 700"
          fill="none"
          stroke="rgba(253,167,71,0.3)"
          strokeWidth="18"
          strokeLinecap="round"
        />
        {/* main path - hand-drawn wobbly style */}
        <path
          d="M200 0 Q102 88 198 176 Q298 263 202 350 Q102 438 198 526 Q298 613 202 700"
          fill="none"
          stroke="#f6a623"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="12 5"
          style={{ opacity: 0.85 }}
        />
        {/* little footprints / stars along path */}
        {[70, 170, 270, 370, 470, 570].map((y, i) => (
          <circle key={i} cx={i % 2 === 0 ? 195 : 205} cy={y / 700 * 700} r="3" fill="#f6a623" opacity="0.5" />
        ))}
      </svg>

      {/* Doodle: Cake at ~10% */}
      <div className="absolute" style={{ top: '6%', left: '50%', transform: 'translateX(-50%) rotate(-6deg)', zIndex: 1 }}>
        <DoodleCake />
      </div>

      {/* Doodle: Popper at ~45% */}
      <div className="absolute" style={{ top: '43%', left: '50%', transform: 'translateX(-50%) rotate(8deg)', zIndex: 1 }}>
        <DoodlePopper />
      </div>

      {/* Doodle: Hat at ~75% */}
      <div className="absolute" style={{ top: '72%', left: '50%', transform: 'translateX(-50%) rotate(-5deg)', zIndex: 1 }}>
        <DoodleHat />
      </div>

      {/* Message boxes staggered left/right */}
      <MessageBox message={messages[0]} side="right" color={BOX_COLORS[0]} topPercent={14} />
      <MessageBox message={messages[1]} side="left" color={BOX_COLORS[1]} topPercent={33} />
      <MessageBox message={messages[2]} side="right" color={BOX_COLORS[2]} topPercent={55} />
      <MessageBox message={messages[3]} side="left" color={BOX_COLORS[3]} topPercent={76} />
    </div>
  );
}
