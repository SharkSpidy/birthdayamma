import FilmReel from '../components/FilmReel';
import CurvyPath from '../components/CurvyPath';

interface JourneyProps {
  onNavigate: () => void;
}

const MESSAGES: [
  { author: string; text: string },
  { author: string; text: string },
  { author: string; text: string },
  { author: string; text: string }
] = [
  {
    author: 'Ichayan',
    text: 'o my wonderful wife, thank you for being the heart of our home and my best friend. Every year with you is my favorite year yet. I love you more than words can say. Happy Birthday!',
  },
  {
    author: 'Sharon',
    text: 'Happy Birthday to the woman who started her parenting journey with me! Thanks for practicing on me so you could get it right for Minu and Nichu hehe, we make a great team. Love you, Ammaa!',
  },
  {
    author: 'Minu',
    text: "Happy Birthday to my first best friend! Thank you for being the woman I look up to and the first person I want to call when I have news. I hope your day is filled with as much love as you give to all of us every single day.",
  },
  {
    author: 'Nichu',
    text: "Happy Birthday, Amma! Thank you for being there for every milestone and for never letting me go through anything alone. You aren't just my Amma, you're my hero. Have the best day",
  },
];

export default function Journey({ onNavigate }: JourneyProps) {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: 'linear-gradient(160deg, #fff8ee 0%, #fde8c8 50%, #ffd6a5 100%)',
      }}
    >
      {/* Film reel at top */}
      <div className="sticky top-0 z-10">
        <FilmReel />
      </div>

      {/* Title */}
      <div className="text-center pt-8 pb-2 px-4">
        <h1
          className="text-3xl sm:text-4xl font-extrabold tracking-tight"
          style={{
            color: '#c0392b',
            fontFamily: "'Georgia', serif",
            textShadow: '2px 3px 0px rgba(253, 167, 71, 0.4)',
            letterSpacing: '-0.5px',
          }}
        >
          A Journey Through the Years
        </h1>
        <p className="mt-2 text-sm text-amber-700 font-medium opacity-80">
          Scroll down to relive the memories ✨
        </p>
      </div>

      {/* Curvy path section */}
      <div className="flex-1 px-2 sm:px-6 py-4">
        <CurvyPath messages={MESSAGES} />
      </div>

      {/* Press me button */}
      <div className="flex justify-center pb-12 pt-6">
        <button
          onClick={onNavigate}
          className="relative group"
          style={{ outline: 'none' }}
        >
          {/* button shadow layer */}
          <span
            className="absolute inset-0 rounded-full"
            style={{
              background: '#c0392b',
              transform: 'translate(4px, 5px)',
              borderRadius: '9999px',
            }}
          />
          <span
            className="relative flex items-center gap-2 px-10 py-4 rounded-full font-extrabold text-white text-xl cursor-pointer select-none"
            style={{
              background: 'linear-gradient(135deg, #ff6b6b 0%, #ff9f1c 100%)',
              border: '3px solid rgba(255,255,255,0.3)',
              boxShadow: '0 0 0 3px #ff9f1c',
              animation: 'pressMePulse 2s ease-in-out infinite',
              letterSpacing: '0.03em',
            }}
          >
            🎂 Press Me!
          </span>
        </button>
      </div>
    </div>
  );
}
