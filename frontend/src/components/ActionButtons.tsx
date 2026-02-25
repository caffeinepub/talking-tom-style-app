import { useCallback } from 'react';
import { ActionType } from '../pages/Home';
import '../styles/character-animations.css';

interface ActionButtonsProps {
  onAction: (action: ActionType, x: number, y: number) => void;
  currentAction: ActionType;
}

interface ActionConfig {
  action: ActionType;
  label: string;
  emoji: string;
  colorClass: string;
  description: string;
}

const ACTIONS: ActionConfig[] = [
  {
    action: 'feed',
    label: 'Feed',
    emoji: '🍕',
    colorClass: 'btn-feed',
    description: 'Give a snack',
  },
  {
    action: 'play',
    label: 'Play',
    emoji: '⚽',
    colorClass: 'btn-play',
    description: 'Play together',
  },
  {
    action: 'poke',
    label: 'Poke',
    emoji: '👉',
    colorClass: 'btn-poke',
    description: 'Poke for fun',
  },
];

export default function ActionButtons({ onAction, currentAction }: ActionButtonsProps) {
  const handleClick = useCallback(
    (action: ActionType, e: React.MouseEvent<HTMLButtonElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top;
      onAction(action, x, y);
    },
    [onAction]
  );

  return (
    <div className="action-buttons-container">
      <p className="action-label">What should we do?</p>
      <div className="action-buttons-row">
        {ACTIONS.map(({ action, label, emoji, colorClass, description }) => (
          <button
            key={action}
            className={`action-btn ${colorClass} ${currentAction === action ? 'action-btn-active' : ''}`}
            onClick={(e) => handleClick(action, e)}
            disabled={currentAction !== 'idle' && currentAction !== action}
            aria-label={`${label}: ${description}`}
            title={description}
          >
            <span className="action-btn-emoji">{emoji}</span>
            <span className="action-btn-label">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
