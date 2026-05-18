import { Phone, MapPin, Clock, AlertTriangle, ChevronRight, CheckCircle } from 'lucide-react';
import { mockPatients } from '../data/mockData';
import RiskBadge from '../components/shared/RiskBadge';

const phcList = [
  { name: 'PHC Kotagiri', distance: '2.3 km', phone: '04266-272001', beds: 12, open: true },
  { name: 'PHC Gudalur', distance: '8.1 km', phone: '04262-260001', beds: 8, open: true },
  { name: 'District Hospital Ooty', distance: '24 km', phone: '0423-2443001', beds: 120, open: true },
  { name: 'Government Medical College', distance: '89 km', phone: '0422-4000001', beds: 800, open: true },
];

const referralPipeline = [
  { patientId: 'p1', status: 'pending', urgency: 'urgent', phc: 'PHC Kotagiri', createdAt: '2025-01-15 10:31' },
  { patientId: 'p3', status: 'notified', urgency: 'soon', phc: 'District Hospital Ooty', createdAt: '2025-01-15 09:01' },
  { patientId: 'p4', status: 'arrived', urgency: 'urgent', phc: 'PHC Kotagiri', createdAt: '2025-01-14 14:01' },
  { patientId: 'p2', status: 'notified', urgency: 'routine', phc: 'PHC Kotagiri', createdAt: '2025-01-15 11:16' },
];

const urgencyConfig = {
  urgent: { label: 'Urgent', color: 'bg-red-100 text-red-700 border-red-200', icon: '🔴' },
  soon: { label: 'Soon (7 days)', color: 'bg-amber-100 text-amber-700 border-amber-200', icon: '🟡' },
  routine: { label: 'Routine', color: 'bg-blue-100 text-blue-700 border-blue-200', icon: '🔵' },
};

const statusConfig = {
  pending: { label: 'Referral Created', step: 0 },
  notified: { label: 'PHC Notified', step: 1 },
  arrived: { label: 'Patient Arrived', step: 2 },
  treated: { label: 'Treatment Done', step: 3 },
};

export default function ReferralsView() {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div>
        <h2 className="text-xl font-bold text-neutral-900">Referrals</h2>
        <p className="text-sm text-neutral-500">{referralPipeline.length} active referrals · Nilgiris District</p>
      </div>

      {/* NIKSHAY Integration Banner */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-xl p-4 text-white flex items-center gap-4">
        <div className="text-2xl">🫁</div>
        <div className="flex-1">
          <p className="font-semibold text-sm">NIKSHAY Integration Active</p>
          <p className="text-purple-200 text-xs">TB referrals auto-registered in India's national TB tracking system</p>
        </div>
        <button className="text-xs bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-colors">Open NIKSHAY →</button>
      </div>

      {/* Active Referrals */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-wide">Active Referrals</h3>
        {referralPipeline.map((ref, idx) => {
          const patient = mockPatients.find(p => p.id === ref.patientId);
          const lastScreening = patient?.screenings[0];
          const urg = urgencyConfig[ref.urgency as keyof typeof urgencyConfig];
          const statusCfg = statusConfig[ref.status as keyof typeof statusConfig];
          const steps = ['Created', 'PHC Notified', 'Arrived', 'Treated'];

          return (
            <div key={idx} className={`bg-white border-2 rounded-xl p-4 space-y-3 ${ref.urgency === 'urgent' ? 'border-red-200' : 'border-neutral-200'}`}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center font-bold text-teal-700">
                    {patient?.initials}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-neutral-800">Patient {patient?.initials}</span>
                      <span className="text-xs text-neutral-400">·</span>
                      <span className="text-xs text-neutral-500">{patient?.age}y {patient?.gender}</span>
                      {lastScreening && <RiskBadge level={lastScreening.riskLevel} size="sm" />}
                    </div>
                    <p className="text-xs text-neutral-500 mt-0.5">{lastScreening?.primaryLabel}</p>
                  </div>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full border font-medium ${urg.color}`}>
                  {urg.icon} {urg.label}
                </span>
              </div>

              {/* Referral Progress */}
              <div className="flex items-center gap-1">
                {steps.map((step, i) => (
                  <div key={step} className="flex items-center gap-1 flex-1">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                      i <= statusCfg.step ? 'bg-teal-500 text-white' : 'bg-neutral-100 text-neutral-400'
                    }`}>
                      {i <= statusCfg.step ? '✓' : i + 1}
                    </div>
                    <span className={`text-xs hidden md:block whitespace-nowrap ${i <= statusCfg.step ? 'text-teal-600 font-medium' : 'text-neutral-400'}`}>
                      {step}
                    </span>
                    {i < steps.length - 1 && (
                      <div className={`flex-1 h-0.5 mx-1 ${i < statusCfg.step ? 'bg-teal-500' : 'bg-neutral-200'}`} />
                    )}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs text-neutral-500">
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {ref.phc}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {ref.createdAt}</span>
              </div>

              {ref.urgency === 'urgent' && ref.status === 'pending' && (
                <div className="flex gap-2">
                  <button className="flex-1 bg-teal-600 hover:bg-teal-700 text-white rounded-lg py-2 text-xs font-semibold flex items-center justify-center gap-1 transition-colors">
                    <Phone className="w-3 h-3" /> Call PHC
                  </button>
                  <button className="flex-1 border border-neutral-200 text-neutral-700 hover:bg-neutral-50 rounded-lg py-2 text-xs font-medium flex items-center justify-center gap-1 transition-colors">
                    <CheckCircle className="w-3 h-3" /> Mark Transport Arranged
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Nearest PHC Finder */}
      <div>
        <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-wide mb-3">Nearest Facilities (OSM Data)</h3>
        <div className="space-y-2">
          {phcList.map(phc => (
            <div key={phc.name} className="bg-white border border-neutral-200 rounded-xl px-4 py-3 flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${phc.open ? 'bg-emerald-500' : 'bg-red-500'}`} />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-neutral-800 text-sm">{phc.name}</p>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="text-xs text-neutral-500 flex items-center gap-1"><MapPin className="w-3 h-3" />{phc.distance}</span>
                  <span className="text-xs text-neutral-500">{phc.beds} beds</span>
                  <span className="text-xs text-neutral-500">{phc.phone}</span>
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button className="text-xs border border-teal-200 text-teal-700 hover:bg-teal-50 rounded-lg px-2 py-1 transition-colors flex items-center gap-1">
                  <Phone className="w-3 h-3" /> Call
                </button>
                <button className="text-xs bg-teal-600 hover:bg-teal-700 text-white rounded-lg px-2 py-1 transition-colors flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> Directions
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* e-Sanjeevani Integration */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-blue-800">NHM e-Sanjeevani Telemedicine</p>
          <p className="text-xs text-blue-600 mt-1">
            DR Grade 2+ patients eligible for telemedicine consultation. Integration active — book video call with ophthalmologist within 24 hours for Grade 3–4 cases.
          </p>
          <button className="mt-2 text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg flex items-center gap-1 w-fit transition-colors">
            <ChevronRight className="w-3 h-3" /> Open e-Sanjeevani
          </button>
        </div>
      </div>
    </div>
  );
}
