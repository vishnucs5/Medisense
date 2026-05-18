import { useState } from 'react';
import { Activity, Eye, EyeOff, Globe, Shield, Wifi } from 'lucide-react';
import type { UserRole } from '../types';

interface LoginScreenProps {
  onLogin: (role: UserRole, language: string) => void;
}

const demoAccounts = [
  { role: 'asha' as UserRole, email: 'asha@medisense.dev', label: 'ASHA Worker', desc: 'Priya Sharma · Kotagiri', color: 'bg-teal-50 border-teal-200 text-teal-800', badge: 'bg-teal-600', emoji: '👩‍⚕️' },
  { role: 'doctor' as UserRole, email: 'doctor@medisense.dev', label: 'PHC Doctor', desc: 'Dr. Anand Kumar · PHC Kotagiri', color: 'bg-blue-50 border-blue-200 text-blue-800', badge: 'bg-blue-600', emoji: '👨‍⚕️' },
  { role: 'admin' as UserRole, email: 'admin@medisense.dev', label: 'District Officer', desc: 'Lakshmi Devi · Nilgiris', color: 'bg-purple-50 border-purple-200 text-purple-800', badge: 'bg-purple-600', emoji: '📊' },
];

const languages = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'ml', label: 'Malayalam', native: 'മലയാളം' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
  { code: 'gu', label: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'or', label: 'Odia', native: 'ଓଡ଼ିଆ' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
  { code: 'pa', label: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  { code: 'as', label: 'Assamese', native: 'অসমীয়া' },
];

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedLang, setSelectedLang] = useState('en');
  const [showLangPicker, setShowLangPicker] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeDemo, setActiveDemo] = useState<UserRole | null>(null);

  const handleLogin = (role: UserRole) => {
    setIsLoading(true);
    setActiveDemo(role);
    setTimeout(() => {
      setIsLoading(false);
      onLogin(role, selectedLang);
    }, 1200);
  };

  const selectedLangData = languages.find(l => l.code === selectedLang);

  return (
    <div className="min-h-screen flex items-stretch">
      {/* Left panel - Hero image */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src="/medisense-hero.jpg"
          alt="ASHA worker performing disease screening"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-teal-900/80 to-teal-800/60" />
        <div className="relative z-10 flex flex-col justify-between p-10 text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg">MediSense AI</span>
          </div>
          <div>
            <h2 className="text-4xl font-bold leading-tight mb-4">
              Healthcare in your<br />
              <span className="text-teal-300">pocket.</span>
            </h2>
            <p className="text-teal-100 text-lg mb-6">
              AI-powered early disease screening for rural communities across India.
              Works offline. In 12 languages.
            </p>
            <div className="grid grid-cols-3 gap-4">
              {[
                { stat: '5', label: 'Disease Modules' },
                { stat: '12', label: 'Indian Languages' },
                { stat: '< 3s', label: 'AI Inference' },
              ].map(item => (
                <div key={item.stat} className="bg-white/10 rounded-xl p-3 text-center border border-white/20">
                  <p className="text-2xl font-bold">{item.stat}</p>
                  <p className="text-xs text-teal-200 mt-0.5">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right panel - Login */}
      <div className="flex-1 bg-gradient-to-br from-teal-900 via-teal-800 to-emerald-900 flex items-center justify-center p-4 lg:p-8">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10 lg:hidden">
        <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-teal-300/20 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md space-y-6">
        {/* Logo & Branding */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-xl">
            <Activity className="w-8 h-8 text-teal-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">MediSense AI</h1>
            <p className="text-teal-200 text-sm mt-1">Early Disease Screening Platform</p>
            <p className="text-teal-300 text-xs mt-1">For Rural & Underserved Communities</p>
          </div>
        </div>

        {/* Language Selector */}
        <div className="relative">
          <button
            onClick={() => setShowLangPicker(!showLangPicker)}
            className="w-full flex items-center justify-between px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white hover:bg-white/15 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-teal-200" />
              <span className="text-sm">{selectedLangData?.native} ({selectedLangData?.label})</span>
            </div>
            <span className="text-teal-300 text-xs">{showLangPicker ? '▲' : '▼'}</span>
          </button>
          {showLangPicker && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-xl border border-neutral-200 z-20 overflow-hidden">
              <div className="grid grid-cols-2 gap-0 max-h-48 overflow-y-auto">
                {languages.map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => { setSelectedLang(lang.code); setShowLangPicker(false); }}
                    className={`flex flex-col px-3 py-2 text-left hover:bg-teal-50 transition-colors ${
                      selectedLang === lang.code ? 'bg-teal-50 text-teal-700' : 'text-neutral-700'
                    }`}
                  >
                    <span className="text-sm font-medium">{lang.native}</span>
                    <span className="text-xs text-neutral-400">{lang.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 space-y-4">
          <div>
            <h2 className="text-lg font-bold text-neutral-900">Sign In</h2>
            <p className="text-xs text-neutral-500 mt-0.5">Use demo accounts below or enter credentials</p>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-neutral-600 uppercase tracking-wide">Email / ASHA ID</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="asha@medisense.dev"
                className="mt-1 w-full px-3 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-neutral-600 uppercase tracking-wide">Password</label>
              <div className="relative mt-1">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Test@1234"
                  className="w-full px-3 py-2.5 pr-10 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2">
            <Shield className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
            <p className="text-xs text-emerald-700">AES-256 encrypted · TLS 1.3 · DPDP compliant</p>
          </div>
        </div>

        {/* Demo Quick Login */}
        <div className="space-y-2">
          <p className="text-teal-200 text-xs text-center font-medium uppercase tracking-wide">Quick Demo Login</p>
          {demoAccounts.map(account => (
            <button
              key={account.role}
              onClick={() => handleLogin(account.role)}
              disabled={isLoading}
              className={`w-full border-2 rounded-xl px-4 py-3 flex items-center gap-3 transition-all hover:shadow-lg ${
                activeDemo === account.role && isLoading
                  ? 'bg-white border-teal-400 scale-95'
                  : 'bg-white/95 border-white/30 hover:bg-white hover:border-white hover:scale-[1.01]'
              }`}
            >
              <div className={`w-10 h-10 rounded-xl ${account.badge} flex items-center justify-center text-lg flex-shrink-0`}>
                {account.emoji}
              </div>
              <div className="flex-1 text-left">
                <p className="font-bold text-neutral-800 text-sm">{account.label}</p>
                <p className="text-xs text-neutral-500">{account.desc}</p>
              </div>
              {activeDemo === account.role && isLoading ? (
                <div className="w-5 h-5 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
              ) : (
                <span className="text-xs text-neutral-400">→</span>
              )}
            </button>
          ))}
        </div>

        {/* Offline + Trust indicators */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/10 border border-white/20 rounded-xl p-3 text-center">
            <Wifi className="w-5 h-5 text-teal-200 mx-auto mb-1" />
            <p className="text-xs text-teal-100 font-medium">Works Offline</p>
            <p className="text-xs text-teal-300">7-day continuity</p>
          </div>
          <div className="bg-white/10 border border-white/20 rounded-xl p-3 text-center">
            <Activity className="w-5 h-5 text-teal-200 mx-auto mb-1" />
            <p className="text-xs text-teal-100 font-medium">On-Device AI</p>
            <p className="text-xs text-teal-300">TFLite · ONNX</p>
          </div>
        </div>

        <p className="text-center text-teal-300/60 text-xs">
          MediSense AI v1.0 · Phase 1 MVP · Nilgiris Pilot<br />
          IRB Approved · DPDP Act 2023 Compliant
        </p>
      </div>
      </div>
    </div>
  );
}
