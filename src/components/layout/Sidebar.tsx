import {
  Home, Users, FileText, AlertCircle, BarChart2,
  Map, Settings, LogOut, Activity, Bell, Cpu, Shield, GitBranch
} from 'lucide-react';
import type { UserRole } from '../../types';

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: UserRole[];
  badge?: number;
}

const navItems: NavItem[] = [
  { id: 'home', label: 'Dashboard', icon: Home, roles: ['asha', 'doctor', 'admin'] },
  { id: 'screening', label: 'New Screening', icon: Activity, roles: ['asha'] },
  { id: 'patients', label: 'Patients', icon: Users, roles: ['asha', 'doctor'] },
  { id: 'review', label: 'Review Queue', icon: FileText, roles: ['doctor'], badge: 2 },
  { id: 'referrals', label: 'Referrals', icon: AlertCircle, roles: ['asha', 'doctor'] },
  { id: 'analytics', label: 'Analytics', icon: BarChart2, roles: ['admin', 'doctor'] },
  { id: 'map', label: 'Risk Map', icon: Map, roles: ['admin'] },
  { id: 'asha-team', label: 'ASHA Team', icon: Users, roles: ['admin'] },
  { id: 'models', label: 'AI Models', icon: Cpu, roles: ['admin'] },
  { id: 'compliance', label: 'Compliance', icon: Shield, roles: ['admin'] },
  { id: 'alerts', label: 'Alerts', icon: Bell, roles: ['admin', 'doctor'], badge: 3 },
  { id: 'settings', label: 'Settings', icon: Settings, roles: ['asha', 'doctor', 'admin'] },
  { id: 'arch', label: 'Architecture', icon: GitBranch, roles: ['asha', 'doctor', 'admin'] },
];

interface SidebarProps {
  activeView: string;
  onNavigate: (view: string) => void;
  userRole: UserRole;
  userName: string;
}

export default function Sidebar({ activeView, onNavigate, userRole, userName }: SidebarProps) {
  const filtered = navItems.filter(item => item.roles.includes(userRole));

  return (
    <aside className="w-64 bg-neutral-900 text-white flex flex-col h-screen sticky top-0 overflow-y-auto">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-neutral-700">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-teal-500 flex items-center justify-center flex-shrink-0">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-white leading-tight">MediSense AI</p>
            <p className="text-xs text-neutral-400 leading-tight">Rural Health Platform</p>
          </div>
        </div>
      </div>

      {/* User info */}
      <div className="px-4 py-3 mx-3 mt-3 rounded-lg bg-neutral-800 border border-neutral-700">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
            {userName.slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">{userName}</p>
            <p className="text-xs text-neutral-400 capitalize">{userRole === 'asha' ? 'ASHA Worker' : userRole === 'admin' ? 'District Officer' : 'PHC Doctor'}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {filtered.map(item => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group ${
                isActive
                  ? 'bg-teal-600 text-white'
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-neutral-500 group-hover:text-neutral-300'}`} />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${isActive ? 'bg-teal-400 text-teal-900' : 'bg-red-500 text-white'}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Sync Status */}
      <div className="px-4 py-3 mx-3 mb-2 rounded-lg bg-emerald-900/30 border border-emerald-800/50">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-emerald-400 font-medium">Synced • 2 min ago</span>
        </div>
        <p className="text-xs text-neutral-500 mt-0.5">All data encrypted & backed up</p>
      </div>

      {/* Logout */}
      <div className="px-3 pb-4">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-neutral-400 hover:text-white hover:bg-neutral-800 transition-all">
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
