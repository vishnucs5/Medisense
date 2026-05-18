import type { AlertItem } from '../../types';
import { AlertTriangle, Bell, Info, X } from 'lucide-react';

interface AlertBannerProps {
  alerts: AlertItem[];
  onDismiss?: (id: string) => void;
  compact?: boolean;
}

const severityConfig = {
  red: {
    bg: 'bg-red-50 border-red-200',
    text: 'text-red-800',
    icon: AlertTriangle,
    iconColor: 'text-red-500',
    dot: 'bg-red-500',
  },
  amber: {
    bg: 'bg-amber-50 border-amber-200',
    text: 'text-amber-800',
    icon: AlertTriangle,
    iconColor: 'text-amber-500',
    dot: 'bg-amber-500',
  },
  info: {
    bg: 'bg-blue-50 border-blue-200',
    text: 'text-blue-800',
    icon: Info,
    iconColor: 'text-blue-500',
    dot: 'bg-blue-500',
  },
};

export default function AlertBanner({ alerts, onDismiss, compact = false }: AlertBannerProps) {
  const unread = alerts.filter(a => !a.read);

  if (unread.length === 0) return null;

  if (compact) {
    return (
      <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
        <Bell className="w-4 h-4 text-red-500 flex-shrink-0" />
        <span className="text-sm text-red-700 font-medium">{unread.length} active alerts</span>
        <span className="ml-auto bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
          {unread.length}
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {unread.map(alert => {
        const cfg = severityConfig[alert.severity];
        const Icon = cfg.icon;
        return (
          <div key={alert.id} className={`flex items-start gap-3 border rounded-lg px-4 py-3 ${cfg.bg}`}>
            <div className={`flex-shrink-0 mt-0.5 w-2 h-2 rounded-full ${cfg.dot} mt-2`} />
            <Icon className={`w-4 h-4 flex-shrink-0 mt-0.5 ${cfg.iconColor}`} />
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium ${cfg.text}`}>{alert.message}</p>
              {alert.village && (
                <p className="text-xs text-neutral-500 mt-0.5">📍 {alert.village}</p>
              )}
            </div>
            {onDismiss && (
              <button
                onClick={() => onDismiss(alert.id)}
                className="flex-shrink-0 text-neutral-400 hover:text-neutral-600 transition-colors"
                aria-label="Dismiss alert"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
