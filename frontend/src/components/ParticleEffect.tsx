import { useEffect, useRef } from 'react';
import '../styles/particle-effects.css';

interface ParticleEffectProps {
  id: number;
  x: number;
  y: number;
  emoji: string;
  onComplete: (id: number) => void;
}

export default function ParticleEffect({ id, x, y, emoji, onComplete }: ParticleEffectProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete(id);
    }, 1400);
    return () => clearTimeout(timer);
  }, [id, onComplete]);

  // Random horizontal drift
  const drift = (Math.random() - 0.5) * 60;
  const size = 24 + Math.random() * 16;
  const duration = 1.0 + Math.random() * 0.4;

  return (
    <div
      ref={ref}
      className="particle"
      style={{
        left: x,
        top: y,
        fontSize: `${size}px`,
        '--drift': `${drift}px`,
        '--duration': `${duration}s`,
      } as React.CSSProperties}
      aria-hidden="true"
    >
      {emoji}
    </div>
  );
}
