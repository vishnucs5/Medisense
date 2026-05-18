import { useState } from 'react';
import { Search, ChevronRight, Plus, Clock, MapPin } from 'lucide-react';
import { mockPatients } from '../data/mockData';
import RiskBadge from '../components/shared/RiskBadge';
import type { RiskLevel, DiseaseType } from '../types';

const diseaseEmoji: Record<DiseaseType, string> = {
  anaemia: '🩸',
  tb: '🫁',
  retinopathy: '👁️',
  malnutrition: '👶',
  skin: '🔬',
};

const referralStatusConfig = {
  pending: { label: 'Pending', color: 'bg-neutral-100 text-neutral-600' },
  notified: { label: 'PHC Notified', color: 'bg-blue-100 text-blue-700' },
  arrived: { label: 'Arrived at PHC', color: 'bg-amber-100 text-amber-700' },
  treated: { label: 'Treated ✓', color: 'bg-emerald-100 text-emerald-700' },
};

export default function PatientList({ onNavigate }: { onNavigate: (v: string) => void }) {
  const [search, setSearch] = useState('');
  const [filterRisk, setFilterRisk] = useState<RiskLevel | 'all'>('all');
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);

  const filtered = mockPatients.filter(p => {
    const matchSearch = p.initials.toLowerCase().includes(search.toLowerCase()) ||
      p.village.toLowerCase().includes(search.toLowerCase()) ||
      p.abhaId.toLowerCase().includes(search.toLowerCase());
    const lastRisk = p.screenings[0]?.riskLevel;
    const matchRisk = filterRisk === 'all' || lastRisk === filterRisk;
    return matchSearch && matchRisk;
  });

  const selectedPatientData = selectedPatient ? mockPatients.find(p => p.id === selectedPatient) : null;

  if (selectedPatientData) {
    return (
      <div className="max-w-3xl mx-auto p-6 space-y-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setSelectedPatient(null)} className="p-2 rounded-lg hover:bg-neutral-100">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h2 className="text-xl font-bold text-neutral-900">Patient Profile</h2>
        </div>

        {/* Patient Header */}
        <div className="bg-white border border-neutral-200 rounded-2xl p-5">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-full bg-teal-100 flex items-center justify-center text-lg font-bold text-teal-700 flex-shrink-0">
              {selectedPatientData.initials}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-bold text-neutral-900 text-lg">Patient {selectedPatientData.initials}</h3>
                {selectedPatientData.screenings[0] && (
                  <RiskBadge level={selectedPatientData.screenings[0].riskLevel} size="sm" />
                )}
              </div>
              <p className="text-xs text-neutral-500 font-mono mt-0.5">{selectedPatientData.abhaId}</p>
              <div className="flex items-center gap-3 mt-2 text-sm text-neutral-600">
                <span>{selectedPatientData.age}y</span>
                <span>·</span>
                <span>{selectedPatientData.gender === 'M' ? 'Male' : selectedPatientData.gender === 'F' ? 'Female' : 'Other'}</span>
                <span>·</span>
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{selectedPatientData.village}</span>
              </div>
              {selectedPatientData.knownConditions && selectedPatientData.knownConditions.length > 0 && (
                <div className="flex gap-2 mt-2 flex-wrap">
                  {selectedPatientData.knownConditions.map(c => (
                    <span key={c} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">{c}</span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Vitals row */}
          <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-neutral-100">
            <div className="text-center">
              <p className="text-xs text-neutral-500">Screenings</p>
              <p className="text-lg font-bold text-neutral-800">{selectedPatientData.screenings.length}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-neutral-500">Last Screened</p>
              <p className="text-sm font-semibold text-neutral-800">{selectedPatientData.lastScreened}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-neutral-500">Referral</p>
              {selectedPatientData.referralStatus ? (
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${referralStatusConfig[selectedPatientData.referralStatus].color}`}>
                  {referralStatusConfig[selectedPatientData.referralStatus].label}
                </span>
              ) : (
                <p className="text-sm font-semibold text-neutral-400">None</p>
              )}
            </div>
          </div>
        </div>

        {/* Referral Tracker */}
        {selectedPatientData.referralStatus && (
          <div className="bg-white border border-neutral-200 rounded-xl p-4">
            <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-3">Referral Status</p>
            <div className="flex items-center gap-2">
              {(['pending', 'notified', 'arrived', 'treated'] as const).map((status, i) => {
                const statusOrder = ['pending', 'notified', 'arrived', 'treated'];
                const currentIdx = statusOrder.indexOf(selectedPatientData.referralStatus!);
                const isCompleted = i <= currentIdx;
                return (
                  <div key={status} className="flex items-center gap-2 flex-1">
                    <div className={`flex-1 flex flex-col items-center gap-1`}>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${isCompleted ? 'bg-teal-500 text-white' : 'bg-neutral-100 text-neutral-400'}`}>
                        {isCompleted ? '✓' : i + 1}
                      </div>
                      <span className="text-xs text-neutral-500 text-center leading-tight">{referralStatusConfig[status].label.replace(' ✓', '')}</span>
                    </div>
                    {i < 3 && <div className={`flex-1 h-0.5 ${i < currentIdx ? 'bg-teal-500' : 'bg-neutral-200'}`} />}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Screening Timeline */}
        <div className="bg-white border border-neutral-200 rounded-xl p-4">
          <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-3">Screening History</p>
          <div className="space-y-3">
            {selectedPatientData.screenings.map((s, i) => (
              <div key={s.id} className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center text-sm">
                    {diseaseEmoji[s.type]}
                  </div>
                  {i < selectedPatientData.screenings.length - 1 && <div className="w-0.5 h-full bg-neutral-100 mt-1" />}
                </div>
                <div className="flex-1 bg-neutral-50 rounded-xl p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-neutral-800 capitalize">{s.type}</span>
                    <RiskBadge level={s.riskLevel} size="sm" />
                  </div>
                  <p className="text-xs text-neutral-500 mt-1">{new Date(s.date).toLocaleDateString('en-IN')}</p>
                  <p className="text-xs text-neutral-600 mt-1">{s.primaryLabel}</p>
                  {s.metricValue && (
                    <p className="text-xs font-mono text-teal-600 mt-0.5">{s.metricValue} {s.metricUnit}</p>
                  )}
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${s.doctorVerified ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                      {s.doctorVerified ? '✓ Doctor Verified' : '⏳ Awaiting Review'}
                    </span>
                    <span className="text-xs text-neutral-400 font-mono">{s.modelVersion}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => onNavigate('screening')}
          className="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-xl py-3 font-semibold text-sm flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" /> New Screening for This Patient
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-neutral-900">Patients</h2>
          <p className="text-sm text-neutral-500">{filtered.length} patients in your area</p>
        </div>
        <button
          onClick={() => onNavigate('screening')}
          className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Patient
        </button>
      </div>

      {/* Search + Filter */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by initials, ABHA ID, village..."
            className="w-full pl-9 pr-4 py-2.5 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
        <div className="flex gap-2">
          {(['all', 'high', 'medium', 'low'] as const).map(risk => (
            <button
              key={risk}
              onClick={() => setFilterRisk(risk)}
              className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${
                filterRisk === risk
                  ? 'bg-teal-600 text-white border-teal-600'
                  : 'bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50'
              }`}
            >
              {risk === 'all' ? 'All' : risk.charAt(0).toUpperCase() + risk.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Patient Cards */}
      <div className="space-y-2">
        {filtered.map(patient => {
          const lastScreening = patient.screenings[0];
          return (
            <button
              key={patient.id}
              onClick={() => setSelectedPatient(patient.id)}
              className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-4 flex items-center gap-4 hover:border-teal-300 hover:shadow-md transition-all text-left group"
            >
              <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-base font-bold text-teal-700 flex-shrink-0">
                {patient.initials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-neutral-800">Patient {patient.initials}</span>
                  <span className="text-xs text-neutral-400">·</span>
                  <span className="text-xs text-neutral-600">{patient.age}y {patient.gender}</span>
                </div>
                <p className="text-xs text-neutral-400 mt-0.5 font-mono truncate">{patient.abhaId}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-neutral-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />{patient.village}
                  </span>
                  <span className="text-xs text-neutral-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />{patient.lastScreened}
                  </span>
                  <div className="flex gap-1">
                    {patient.screenings.map(s => (
                      <span key={s.id} title={s.type}>{diseaseEmoji[s.type]}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2 flex-shrink-0">
                {lastScreening && <RiskBadge level={lastScreening.riskLevel} size="sm" />}
                {patient.referralStatus && (
                  <span className={`text-xs px-2 py-0.5 rounded-full ${referralStatusConfig[patient.referralStatus].color}`}>
                    {referralStatusConfig[patient.referralStatus].label}
                  </span>
                )}
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-400 flex-shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
