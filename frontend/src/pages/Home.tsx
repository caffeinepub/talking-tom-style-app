import { useState, useCallback } from 'react';
import Character from '../components/Character';
import ActionButtons from '../components/ActionButtons';
import ParticleEffect from '../components/ParticleEffect';

export type ActionType = 'idle' | 'click' | 'feed' | 'play' | 'poke';

export interface Particle {
  id: number;
  x: number;
  y: number;
  emoji: string;
}

const EMOJIS = ['❤️', '⭐', '🎵', '✨', '🌟', '💫', '🎶', '💖', '🍀', '🎉'];

let particleIdCounter = 0;

export default function Home() {
  const [currentAction, setCurrentAction] = useState<ActionType>('idle');
  const [particles, setParticles] = useState<Particle[]>([]);

  const spawnParticles = useCallback((x: number, y: number, count = 3) => {
    const newParticles: Particle[] = Array.from({ length: count }, () => {
      const randomEmoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
      const offsetX = (Math.random() - 0.5) * 80;
      const offsetY = (Math.random() - 0.5) * 40;
      return {
        id: ++particleIdCounter,
        x: x + offsetX,
        y: y + offsetY,
        emoji: randomEmoji,
      };
    });
    setParticles(prev => [...prev, ...newParticles]);
  }, []);

  const removeParticle = useCallback((id: number) => {
    setParticles(prev => prev.filter(p => p.id !== id));
  }, []);

  const handleCharacterClick = useCallback((x: number, y: number) => {
    setCurrentAction('click');
    spawnParticles(x, y, 3);
    setTimeout(() => setCurrentAction('idle'), 1200);
  }, [spawnParticles]);

  const handleAction = useCallback((action: ActionType, x: number, y: number) => {
    setCurrentAction(action);
    const count = action === 'play' ? 4 : action === 'feed' ? 3 : 2;
    spawnParticles(x, y, count);
    const duration = action === 'play' ? 2000 : action === 'feed' ? 1800 : 1500;
    setTimeout(() => setCurrentAction('idle'), duration);
  }, [spawnParticles]);

  return (
    <div className="app-container">
      {/* Background */}
      <div className="app-bg" />

      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <span className="header-icon">🐱</span>
          <h1 className="header-title">Talking Tom</h1>
          <span className="header-icon">🐱</span>
        </div>
      </header>

      {/* Main content */}
      <main className="app-main">
        {/* Character stage */}
        <div className="character-stage">
          <Character
            currentAction={currentAction}
            onCharacterClick={handleCharacterClick}
          />
        </div>

        {/* Action buttons */}
        <ActionButtons onAction={handleAction} currentAction={currentAction} />
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p className="footer-text">
          Built with{' '}
          <span className="footer-heart">❤️</span>
          {' '}using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'talking-tom-app')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            caffeine.ai
          </a>
          {' '}· © {new Date().getFullYear()}
        </p>
      </footer>

      {/* Particle effects layer */}
      <div className="particles-layer" aria-hidden="true">
        {particles.map(p => (
          <ParticleEffect
            key={p.id}
            id={p.id}
            x={p.x}
            y={p.y}
            emoji={p.emoji}
            onComplete={removeParticle}
          />
        ))}
      </div>
    </div>
  );
}
