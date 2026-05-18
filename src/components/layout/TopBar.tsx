import { Bell, Globe, Wifi, WifiOff, Search } from 'lucide-react';
import type { AlertItem } from '../../types';

interface TopBarProps {
  title: string;
  alerts: AlertItem[];
  isOnline?: boolean;
  language?: string;
  onLanguageChange?: () => void;
}



export default function TopBar({ title, alerts, isOnline = true, language = 'EN', onLanguageChange }: TopBarProps) {
  const unreadCount = alerts.filter(a => !a.read).length;

  return (
    <header className="bg-white border-b border-neutral-200 px-6 py-3 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold text-neutral-900">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder="Search patients, screenings..."
            className="pl-9 pr-4 py-1.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg w-56 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          />
        </div>

        {/* Online/Offline indicator */}
        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
          isOnline ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
        }`}>
          {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
          <span>{isOnline ? 'Online' : 'Offline'}</span>
        </div>

        {/* Language Switcher */}
        <button
          onClick={onLanguageChange}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-neutral-200 text-xs font-medium text-neutral-600 hover:bg-neutral-50 transition-colors"
          aria-label="Change language"
        >
          <Globe className="w-3.5 h-3.5" />
          <span>{language}</span>
        </button>

        {/* Notifications */}
        <button
          className="relative p-2 rounded-lg hover:bg-neutral-50 transition-colors"
          aria-label={`${unreadCount} unread notifications`}
        >
          <Bell className="w-4.5 h-4.5 text-neutral-600 w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
