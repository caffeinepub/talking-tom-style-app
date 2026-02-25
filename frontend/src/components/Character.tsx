import { useEffect, useRef, useState, useCallback } from 'react';
import { ActionType } from '../pages/Home';
import '../styles/character-animations.css';

interface CharacterProps {
  currentAction: ActionType;
  onCharacterClick: (x: number, y: number) => void;
}

export default function Character({ currentAction, onCharacterClick }: CharacterProps) {
  const [isBlinking, setIsBlinking] = useState(false);
  const [animClass, setAnimClass] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const blinkTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Random blink interval
  const scheduleBlink = useCallback(() => {
    const delay = 2000 + Math.random() * 3000; // 2–5 seconds
    blinkTimerRef.current = setTimeout(() => {
      setIsBlinking(true);
      setTimeout(() => {
        setIsBlinking(false);
        scheduleBlink();
      }, 200);
    }, delay);
  }, []);

  useEffect(() => {
    scheduleBlink();
    return () => {
      if (blinkTimerRef.current) clearTimeout(blinkTimerRef.current);
    };
  }, [scheduleBlink]);

  // Map action to CSS animation class
  useEffect(() => {
    if (currentAction === 'idle') {
      setAnimClass('');
      return;
    }
    const classMap: Record<ActionType, string> = {
      idle: '',
      click: 'anim-bounce',
      feed: 'anim-eat',
      play: 'anim-jump',
      poke: 'anim-poke',
    };
    setAnimClass(classMap[currentAction] || '');
  }, [currentAction]);

  const handleClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX;
    const y = rect.top + rect.height * 0.3; // near the face
    onCharacterClick(x, y);
  }, [onCharacterClick]);

  const isTalking = currentAction !== 'idle';
  const isEyeWide = currentAction === 'click' || currentAction === 'poke';

  return (
    <div
      ref={containerRef}
      className={`character-wrapper ${animClass}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label="Tap the character to interact"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          const rect = e.currentTarget.getBoundingClientRect();
          onCharacterClick(rect.left + rect.width / 2, rect.top + rect.height * 0.3);
        }
      }}
    >
      {/* Idle breathing/sway wrapper */}
      <div className="character-idle-anim">
        {/* Character image */}
        <div className="character-image-container">
          <img
            src="/assets/generated/character-idle.dim_400x500.png"
            alt="Interactive character"
            className="character-img"
            draggable={false}
          />

          {/* Blink overlay */}
          <div className={`blink-overlay ${isBlinking ? 'blinking' : ''}`} />

          {/* Eye widen overlay */}
          <div className={`eye-wide-overlay ${isEyeWide ? 'eye-wide-active' : ''}`} />

          {/* Mouth overlay */}
          <div className={`mouth-overlay ${isTalking ? 'mouth-talking' : ''}`} />

          {/* Glow effect on interaction */}
          <div className={`character-glow ${isTalking ? 'glow-active' : ''}`} />
        </div>
      </div>

      {/* Tap hint */}
      <p className="tap-hint">Tap me! 👆</p>
    </div>
  );
}
