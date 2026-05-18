import type { RiskLevel } from '../../types';

interface RiskBadgeProps {
  level: RiskLevel;
  size?: 'sm' | 'md' | 'lg';
  pulse?: boolean;
}

const shapes = {
  low: '●',
  medium: '▲',
  high: '⬡',
};

const configs = {
  low: {
    bg: 'bg-emerald-100',
    text: 'text-emerald-800',
    border: 'border-emerald-300',
    label: 'LOW RISK',
  },
  medium: {
    bg: 'bg-amber-100',
    text: 'text-amber-800',
    border: 'border-amber-300',
    label: 'MEDIUM RISK',
  },
  high: {
    bg: 'bg-red-100',
    text: 'text-red-800',
    border: 'border-red-400',
    label: 'HIGH RISK',
  },
};

const sizes = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-sm px-3 py-1',
  lg: 'text-base px-4 py-2 font-bold',
};

export default function RiskBadge({ level, size = 'md', pulse = false }: RiskBadgeProps) {
  const cfg = configs[level];
  const sz = sizes[size];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold ${cfg.bg} ${cfg.text} ${cfg.border} ${sz} ${pulse && level === 'high' ? 'animate-pulse' : ''}`}
      aria-label={`Risk level: ${level}`}
    >
      <span aria-hidden="true">{shapes[level]}</span>
      {cfg.label}
    </span>
  );
}
