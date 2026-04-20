import { useState, useCallback, useRef } from 'react';

interface UseMicBlowOptions {
  threshold?: number;
  onBlow?: () => void;
}

interface UseMicBlowReturn {
  isListening: boolean;
  isBlownOut: boolean;
  error: string | null;
  startListening: () => void;
}

export function useMicBlow({ threshold = 38, onBlow }: UseMicBlowOptions = {}): UseMicBlowReturn {
  const [isListening, setIsListening] = useState(false);
  const [isBlownOut, setIsBlownOut] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const rafRef = useRef<number>(0);
  const blownRef = useRef(false);

  const startListening = useCallback(async () => {
    if (blownRef.current || isListening) return;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const audioCtx = new AudioContext();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      setIsListening(true);

      const detect = () => {
        if (blownRef.current) return;

        analyser.getByteFrequencyData(dataArray);
        const avg = dataArray.reduce((sum, val) => sum + val, 0) / bufferLength;

        if (avg > threshold) {
          blownRef.current = true;
          setIsBlownOut(true);
          setIsListening(false);
          onBlow?.();
          stream.getTracks().forEach((t) => t.stop());
          audioCtx.close();
          return;
        }

        rafRef.current = requestAnimationFrame(detect);
      };

      detect();
    } catch {
      setError('Microphone access denied. Allow mic access to blow out the candles!');
    }
  }, [isListening, threshold, onBlow]);

  return { isListening, isBlownOut, error, startListening };
}
