import { useEffect, useRef } from 'react';
import Cake from '../components/Cake';
import PartyPoppers from '../components/PartyPoppers';
import { useMicBlow } from '../hooks/useMicBlow';

const HAPPY_BIRTHDAY = 'Happy Birthday!'.split('');

export default function CakeView() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const { isListening, isBlownOut, error, startListening } = useMicBlow({
    threshold: 38,
  });

  useEffect(() => {
    if (isBlownOut) {
      const audio = new Audio('/birthday.mp3');
      audio.volume = 0.8;
      audio.play().catch(() => {});
      audioRef.current = audio;
    }
    return () => {
      audioRef.current?.pause();
    };
  }, [isBlownOut]);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4 py-8"
      style={{
        background: 'linear-gradient(160deg, #fff8ee 0%, #fde8c8 50%, #ffd6a5 100%)',
      }}
    >
      {/* Background floating circles decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-10"
            style={{
              width: 40 + (i * 17) % 80,
              height: 40 + (i * 17) % 80,
              background: ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#ff9f1c'][i % 5],
              left: `${(i * 37 + 5) % 95}%`,
              top: `${(i * 23 + 10) % 90}%`,
              animation: `float ${3 + (i % 3)}s ease-in-out infinite`,
              animationDelay: `${i * 0.4}s`,
            }}
          />
        ))}
      </div>

      {/* Happy Birthday text – shown after candles blown */}
      {isBlownOut && (
        <div className="mb-4 flex flex-wrap justify-center gap-0.5 sm:gap-1">
          {HAPPY_BIRTHDAY.map((char, i) => (
            <span
              key={i}
              className="font-extrabold text-3xl sm:text-5xl"
              style={{
                display: 'inline-block',
                color: ['#ff6b6b', '#ff9f1c', '#ffd93d', '#6bcb77', '#4d96ff'][i % 5],
                animation: `letterBounce 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both`,
                animationDelay: `${i * 0.07}s`,
                textShadow: '2px 3px 0px rgba(0,0,0,0.12)',
                fontFamily: "'Georgia', serif",
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </div>
      )}

      {/* Subtitle before blowing */}
      {!isBlownOut && (
        <p
          className="mb-6 text-xl sm:text-2xl font-bold text-amber-800 text-center"
          style={{ fontFamily: "'Georgia', serif", textShadow: '1px 1px 0 rgba(255,255,255,0.6)' }}
        >
          {isListening ? 'Blow! 💨' : 'Make a wish and blow out the candles!'}
        </p>
      )}

      {/* Cake */}
      <div
        className="relative z-10 w-full flex justify-center"
        style={{ maxWidth: 400 }}
      >
        <div style={{ animation: isBlownOut ? 'none' : 'float 3s ease-in-out infinite' }}>
          <Cake isBlownOut={isBlownOut} />
        </div>

        {/* Listening indicator ring around cake */}
        {isListening && !isBlownOut && (
          <div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              border: '4px solid #ff6b6b',
              animation: 'listenPulse 1s ease-in-out infinite',
              borderRadius: 16,
            }}
          />
        )}
      </div>

      {/* Blow / Start button */}
      {!isBlownOut && (
        <div className="mt-8 flex flex-col items-center gap-3">
          <button
            onClick={startListening}
            disabled={isListening}
            className="relative group"
          >
            <span
              className="absolute inset-0 rounded-full"
              style={{ background: '#c0392b', transform: 'translate(4px, 5px)' }}
            />
            <span
              className="relative flex items-center gap-2 px-8 py-3 rounded-full font-extrabold text-white text-lg cursor-pointer select-none disabled:opacity-60"
              style={{
                background: isListening
                  ? 'linear-gradient(135deg, #ff6b6b 0%, #ff6b6b 100%)'
                  : 'linear-gradient(135deg, #ff6b6b 0%, #ff9f1c 100%)',
                border: '3px solid rgba(255,255,255,0.3)',
                boxShadow: '0 0 0 3px #ff9f1c',
                opacity: isListening ? 0.7 : 1,
                transition: 'all 0.2s',
              }}
            >
              {isListening ? (
                <>
                  <span className="w-3 h-3 rounded-full bg-white" style={{ animation: 'listenPulse 1s infinite' }} />
                  Listening…
                </>
              ) : (
                '🎤 Start Listening'
              )}
            </span>
          </button>

          {error && (
            <p className="text-sm text-red-600 text-center max-w-xs bg-red-50 rounded-xl px-4 py-2 shadow">
              {error}
            </p>
          )}

          {!isListening && !error && (
            <p className="text-xs text-amber-700 opacity-70 text-center">
              Click above, then blow into your mic!
            </p>
          )}
        </div>
      )}

      {/* After blown out message */}
      {isBlownOut && (
        <p
          className="mt-6 text-center text-lg sm:text-xl font-semibold text-amber-800"
          style={{ animation: 'popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 1.2s both' }}
        >
          May all your wishes come true! 🎉
        </p>
      )}

      {/* Party poppers when blown out */}
      {isBlownOut && <PartyPoppers />}
    </div>
  );
}
