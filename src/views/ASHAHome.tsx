import { Camera, ChevronRight, Clock, Wifi } from 'lucide-react';
import { mockPatients, mockAlerts } from '../data/mockData';
import type { User } from '../types';
import RiskBadge from '../components/shared/RiskBadge';
import AlertBanner from '../components/shared/AlertBanner';


interface ASHAHomeProps {
  user: User;
  onNavigate: (view: string) => void;
}

const diseaseCards = [
  { id: 'anaemia-screen', label: 'Anaemia', emoji: '🩸', time: '~2 min', color: 'from-red-400 to-red-600', desc: 'Conjunctiva photo' },
  { id: 'tb-screen', label: 'Cough / TB', emoji: '🫁', time: '~2 min', color: 'from-purple-400 to-purple-600', desc: 'Audio recording' },
  { id: 'eye-screen', label: 'Eye / DR', emoji: '👁️', time: '~3 min', color: 'from-blue-400 to-blue-600', desc: 'Retinal photo' },
  { id: 'nutrition-screen', label: 'Malnutrition', emoji: '👶', time: '~3 min', color: 'from-orange-400 to-orange-600', desc: 'Face + arm photo' },
  { id: 'skin-screen', label: 'Skin', emoji: '🔬', time: '~2 min', color: 'from-teal-400 to-teal-600', desc: 'Close-up photo' },
  { id: 'full-screen', label: 'Full Checkup', emoji: '⚕️', time: '~12 min', color: 'from-neutral-600 to-neutral-800', desc: 'All 5 modules' },
];

export default function ASHAHome({ user, onNavigate }: ASHAHomeProps) {
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const recentAlerts = mockAlerts.filter(a => !a.read).slice(0, 2);

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl p-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-teal-200 text-sm font-medium">{today}</p>
            <h2 className="text-2xl font-bold mt-1">{greeting}, {user.name.split(' ')[0]} 🙏</h2>
            <p className="text-teal-100 text-sm mt-1">📍 {user.village} · {user.phc}</p>
          </div>
          <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-1.5">
            <Wifi className="w-4 h-4 text-teal-200" />
            <span className="text-xs text-teal-100 font-medium">Synced</span>
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 mt-5">
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">{user.screensToday}</p>
            <p className="text-xs text-teal-200 mt-0.5">Screened Today</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">{user.pendingReferrals}</p>
            <p className="text-xs text-teal-200 mt-0.5">Pending Referrals</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">0</p>
            <p className="text-xs text-teal-200 mt-0.5">Pending Sync</p>
          </div>
        </div>
      </div>

      {/* Active Alerts */}
      {recentAlerts.length > 0 && (
        <div>
          <AlertBanner alerts={recentAlerts} />
        </div>
      )}

      {/* Main CTA */}
      <button
        onClick={() => onNavigate('screening')}
        className="w-full bg-amber-500 hover:bg-amber-600 text-white rounded-2xl p-5 flex items-center justify-between shadow-lg shadow-amber-200 transition-all hover:shadow-xl hover:scale-[1.01] active:scale-[0.99]"
        aria-label="Start new patient screening"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
            <Camera className="w-7 h-7 text-white" />
          </div>
          <div className="text-left">
            <p className="text-xl font-bold">Start New Screening</p>
            <p className="text-amber-100 text-sm">Select disease → Capture → Get result</p>
          </div>
        </div>
        <ChevronRight className="w-6 h-6 text-white/70" />
      </button>

      {/* Disease Quick Select */}
      <div>
        <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-3">Quick Select Disease</h3>
        <div className="grid grid-cols-3 gap-3">
          {diseaseCards.map(card => (
            <button
              key={card.id}
              onClick={() => onNavigate('screening')}
              className="bg-white border border-neutral-200 rounded-xl p-4 text-left hover:border-teal-300 hover:shadow-md transition-all group"
            >
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center text-lg mb-3`}>
                {card.emoji}
              </div>
              <p className="font-semibold text-neutral-800 text-sm leading-tight">{card.label}</p>
              <p className="text-xs text-neutral-500 mt-0.5">{card.desc}</p>
              <div className="flex items-center gap-1 mt-2">
                <Clock className="w-3 h-3 text-neutral-400" />
                <span className="text-xs text-neutral-400">{card.time}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Patients */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider">Recent Patients</h3>
          <button onClick={() => onNavigate('patients')} className="text-xs text-teal-600 font-medium hover:underline flex items-center gap-1">
            View all <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <div className="space-y-2">
          {mockPatients.slice(0, 5).map(patient => {
            const lastScreening = patient.screenings[0];
            return (
              <button
                key={patient.id}
                onClick={() => onNavigate('patients')}
                className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 flex items-center gap-4 hover:border-teal-300 hover:shadow-sm transition-all text-left"
              >
                <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-sm font-bold text-teal-700 flex-shrink-0">
                  {patient.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-neutral-800 text-sm">{patient.initials}</span>
                    <span className="text-xs text-neutral-400">·</span>
                    <span className="text-xs text-neutral-500">{patient.age}{patient.gender}</span>
                    <span className="text-xs text-neutral-400">·</span>
                    <span className="text-xs text-neutral-500">{patient.village}</span>
                  </div>
                  <p className="text-xs text-neutral-400 mt-0.5 truncate">{patient.abhaId}</p>
                </div>
                <div className="flex-shrink-0">
                  {lastScreening && <RiskBadge level={lastScreening.riskLevel} size="sm" />}
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-400 flex-shrink-0" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Offline Notice */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
        <div className="text-blue-500 mt-0.5">
          <Wifi className="w-4 h-4" />
        </div>
        <div>
          <p className="text-sm font-medium text-blue-800">Offline Mode Ready</p>
          <p className="text-xs text-blue-600 mt-0.5">
            All AI models loaded on device. Screenings saved locally and will sync when connection is restored.
            Last offline test: 7-day continuity ✓
          </p>
        </div>
      </div>
    </div>
  );
}
