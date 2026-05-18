import { useState } from 'react';
import type { UserRole } from './types';
import { mockUsers } from './data/mockData';
import { mockAlerts } from './data/mockData';

import LoginScreen from './views/LoginScreen';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import ASHAHome from './views/ASHAHome';
import ScreeningFlow from './views/ScreeningFlow';
import PatientList from './views/PatientList';
import DoctorReview from './views/DoctorReview';
import AdminDashboard from './views/AdminDashboard';
import ReferralsView from './views/ReferralsView';
import TechArchView from './views/TechArchView';

type View =
  | 'home' | 'screening' | 'patients' | 'review'
  | 'referrals' | 'analytics' | 'map' | 'asha-team'
  | 'models' | 'compliance' | 'alerts' | 'settings' | 'arch';

const viewTitles: Record<View, string> = {
  home: 'Dashboard',
  screening: 'New Screening',
  patients: 'Patients',
  review: 'Review Queue',
  referrals: 'Referrals',
  analytics: 'Analytics',
  map: 'Risk Map',
  'asha-team': 'ASHA Team',
  models: 'AI Models',
  compliance: 'Compliance',
  alerts: 'Alerts',
  settings: 'Settings',
  arch: 'Architecture & Roadmap',
};

const defaultViews: Record<UserRole, View> = {
  asha: 'home',
  doctor: 'review',
  admin: 'analytics',
  patient: 'home',
};

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>('asha');
  const [language, setLanguage] = useState('EN');
  const [activeView, setActiveView] = useState<View>('home');

  const handleLogin = (role: UserRole, lang: string) => {
    setUserRole(role);
    setLanguage(lang.toUpperCase());
    setActiveView(defaultViews[role]);
    setLoggedIn(true);
  };

  const handleNavigate = (view: string) => {
    setActiveView(view as View);
  };

  if (!loggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const user = mockUsers[userRole];

  const renderView = () => {
    switch (activeView) {
      case 'home':
        if (userRole === 'asha') return <ASHAHome user={user} onNavigate={handleNavigate} />;
        if (userRole === 'doctor') return <DoctorReview />;
        if (userRole === 'admin') return <AdminDashboard />;
        return <ASHAHome user={user} onNavigate={handleNavigate} />;

      case 'screening':
        return <ScreeningFlow onNavigate={handleNavigate} />;

      case 'patients':
        return <PatientList onNavigate={handleNavigate} />;

      case 'review':
        return <DoctorReview />;

      case 'referrals':
        return <ReferralsView />;

      case 'analytics':
      case 'map':
      case 'asha-team':
      case 'models':
      case 'compliance':
      case 'alerts':
        return <AdminDashboard />;

      case 'arch':
        return <TechArchView />;

      case 'settings':
        return <SettingsView language={language} onLanguageChange={setLanguage} role={userRole} />;

      default:
        return <ASHAHome user={user} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="flex h-screen bg-neutral-50 overflow-hidden" style={{ fontFamily: "'Noto Sans', 'Hind', sans-serif" }}>
      <Sidebar
        activeView={activeView}
        onNavigate={handleNavigate}
        userRole={userRole}
        userName={user.name}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar
          title={viewTitles[activeView]}
          alerts={mockAlerts}
          isOnline={true}
          language={language}
        />
        <main className="flex-1 overflow-y-auto bg-neutral-50">
          {renderView()}
          {/* Arch link */}
          <div className="text-center pb-6 pt-2">
            <button
              onClick={() => handleNavigate('arch')}
              className="text-xs text-neutral-400 hover:text-teal-600 transition-colors underline"
            >
              View Full Architecture & Roadmap
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}

function SettingsView({ language, onLanguageChange, role }: { language: string; onLanguageChange: (l: string) => void; role: UserRole }) {
  const langs = ['EN', 'HI', 'KN', 'TA', 'TE', 'ML', 'MR', 'GU', 'OR', 'BN', 'PA', 'AS'];
  const langNames: Record<string, string> = {
    EN: 'English', HI: 'हिन्दी', KN: 'ಕನ್ನಡ', TA: 'தமிழ்', TE: 'తెలుగు',
    ML: 'മലയാളം', MR: 'मराठी', GU: 'ગુજરાતી', OR: 'ଓଡ଼ିଆ', BN: 'বাংলা',
    PA: 'ਪੰਜਾਬੀ', AS: 'অসমীয়া',
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <h2 className="text-xl font-bold text-neutral-900">Settings</h2>

      <div className="bg-white border border-neutral-200 rounded-xl p-5 space-y-4">
        <h3 className="font-semibold text-neutral-800">Language / भाषा</h3>
        <div className="grid grid-cols-3 gap-2">
          {langs.map(lang => (
            <button
              key={lang}
              onClick={() => onLanguageChange(lang)}
              className={`px-3 py-2 rounded-xl text-sm border-2 transition-all ${
                language === lang ? 'border-teal-500 bg-teal-50 text-teal-800 font-semibold' : 'border-neutral-200 text-neutral-600 hover:border-teal-300'
              }`}
            >
              <div>{langNames[lang]}</div>
              <div className="text-xs text-neutral-400 mt-0.5">{lang}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white border border-neutral-200 rounded-xl p-5 space-y-3">
        <h3 className="font-semibold text-neutral-800">Account</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between py-2 border-b border-neutral-50">
            <span className="text-neutral-500">Role</span>
            <span className="font-medium capitalize">{role === 'asha' ? 'ASHA Worker' : role === 'doctor' ? 'PHC Doctor' : 'District Officer'}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-neutral-50">
            <span className="text-neutral-500">App Version</span>
            <span className="font-mono">v1.0.0-mvp</span>
          </div>
          <div className="flex justify-between py-2 border-b border-neutral-50">
            <span className="text-neutral-500">AI Models</span>
            <span className="text-emerald-600 font-medium">5/5 loaded ✓</span>
          </div>
          <div className="flex justify-between py-2 border-b border-neutral-50">
            <span className="text-neutral-500">Offline Storage</span>
            <span className="font-mono">47MB / 2GB</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-neutral-500">Encryption</span>
            <span className="text-emerald-600 font-medium">AES-256 Active ✓</span>
          </div>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-sm text-amber-700">
        <strong>Privacy Notice (DPDP Act 2023):</strong> All patient data is stored encrypted on this device and your designated PHC server only. Data is not shared with third parties. Patients may request data deletion at any time.
      </div>
    </div>
  );
}
