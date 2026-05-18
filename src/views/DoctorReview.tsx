import { useState } from 'react';
import { CheckCircle, XCircle, AlertTriangle, ChevronRight, Clock, Eye, Brain, MessageSquare, Shield } from 'lucide-react';
import { mockScreenings, mockPatients } from '../data/mockData';
import type { Screening } from '../types';
import RiskBadge from '../components/shared/RiskBadge';
import ConfidenceBar from '../components/shared/ConfidenceBar';

const diseaseEmoji: Record<string, string> = {
  anaemia: '🩸',
  tb: '🫁',
  retinopathy: '👁️',
  malnutrition: '👶',
  skin: '🔬',
};

export default function DoctorReview() {
  const [selectedScreening, setSelectedScreening] = useState<Screening | null>(null);
  const [gradcamOpacity, setGradcamOpacity] = useState(50);
  const [annotation, setAnnotation] = useState('');
  const [actionConfirm, setActionConfirm] = useState<string | null>(null);
  const [confirmProgress, setConfirmProgress] = useState(0);
  const [confirmed, setConfirmed] = useState<Set<string>>(new Set());

  const pendingScreenings = mockScreenings.filter(s => !s.doctorVerified && s.riskLevel !== 'low');

  const handleActionHold = (action: string) => {
    setActionConfirm(action);
    setConfirmProgress(0);
    const interval = setInterval(() => {
      setConfirmProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setConfirmed(c => new Set([...c, selectedScreening!.id + action]));
          setActionConfirm(null);
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };

  if (selectedScreening) {
    const patient = mockPatients.find(p => p.id === selectedScreening.patientId);
    const isConfirmed = confirmed.has(selectedScreening.id + 'confirm');

    return (
      <div className="p-6 max-w-7xl mx-auto space-y-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setSelectedScreening(null)} className="p-2 rounded-lg hover:bg-neutral-100">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-neutral-900">Case Review</h2>
            <p className="text-sm text-neutral-500">Screening ID: {selectedScreening.id}</p>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <RiskBadge level={selectedScreening.riskLevel} size="md" pulse={selectedScreening.riskLevel === 'high'} />
            {isConfirmed && (
              <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full font-medium">
                ✓ Diagnosis Confirmed
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* LEFT: Patient Info */}
          <div className="space-y-4">
            <div className="bg-white border border-neutral-200 rounded-xl p-4">
              <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-3">Patient Demographics</p>
              {patient && (
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center font-bold text-teal-700">
                      {patient.initials}
                    </div>
                    <div>
                      <p className="font-semibold text-neutral-800">{patient.initials}</p>
                      <p className="text-xs text-neutral-500 font-mono">{patient.abhaId}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div><span className="text-neutral-500 text-xs">Age</span><p className="font-medium">{patient.age} years</p></div>
                    <div><span className="text-neutral-500 text-xs">Gender</span><p className="font-medium">{patient.gender === 'F' ? 'Female' : 'Male'}</p></div>
                    <div><span className="text-neutral-500 text-xs">Village</span><p className="font-medium">{patient.village}</p></div>
                    <div><span className="text-neutral-500 text-xs">Last Seen</span><p className="font-medium">{patient.lastScreened}</p></div>
                  </div>
                  {patient.knownConditions && patient.knownConditions.length > 0 && (
                    <div>
                      <p className="text-xs text-neutral-500">Known Conditions</p>
                      <div className="flex gap-1 flex-wrap mt-1">
                        {patient.knownConditions.map(c => (
                          <span key={c} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">{c}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Screening Metadata */}
            <div className="bg-white border border-neutral-200 rounded-xl p-4">
              <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-3">Screening Details</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Type</span>
                  <span className="font-medium capitalize flex items-center gap-1">
                    {diseaseEmoji[selectedScreening.type]} {selectedScreening.type}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">ASHA Worker</span>
                  <span className="font-medium">Priya Sharma</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Time</span>
                  <span className="font-medium">{new Date(selectedScreening.date).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Model</span>
                  <span className="font-mono text-xs text-teal-700">{selectedScreening.modelVersion}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Inference</span>
                  <span className="font-mono text-xs">{selectedScreening.processingTimeMs}ms</span>
                </div>
              </div>
            </div>

            {/* Audit Trail */}
            <div className="bg-white border border-neutral-200 rounded-xl p-4">
              <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-3 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" /> Audit Trail
              </p>
              <div className="space-y-2">
                {[
                  { time: '10:30 AM', action: 'Screening created by Priya Sharma' },
                  { time: '10:30 AM', action: 'AI inference completed (1840ms)' },
                  { time: '10:31 AM', action: 'HIGH risk — flagged for doctor review' },
                  { time: '10:32 AM', action: 'Grad-CAM generated & stored' },
                ].map((entry, i) => (
                  <div key={i} className="flex gap-2 text-xs">
                    <span className="text-neutral-400 font-mono flex-shrink-0">{entry.time}</span>
                    <span className="text-neutral-600">{entry.action}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CENTER: Image + Grad-CAM */}
          <div className="space-y-4">
            <div className="bg-white border border-neutral-200 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wide">Image Analysis</p>
                <div className="flex items-center gap-2">
                  <Eye className="w-3.5 h-3.5 text-neutral-400" />
                  <span className="text-xs text-neutral-500">Original</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={gradcamOpacity}
                    onChange={e => setGradcamOpacity(Number(e.target.value))}
                    className="w-20 accent-teal-500"
                  />
                  <span className="text-xs text-neutral-500">Grad-CAM</span>
                </div>
              </div>

              {/* Simulated Image with Grad-CAM overlay */}
              <div className="relative aspect-square bg-neutral-900 rounded-xl overflow-hidden">
                {/* Base image simulation */}
                <div className="absolute inset-0 bg-gradient-to-br from-neutral-700 via-neutral-600 to-neutral-800" />

                {/* Grad-CAM heatmap overlay */}
                <div
                  className="absolute inset-0"
                  style={{ opacity: gradcamOpacity / 100 }}
                >
                  <div className="absolute inset-0 bg-gradient-radial from-red-500/80 via-yellow-400/40 to-transparent"
                    style={{ background: 'radial-gradient(ellipse at 45% 55%, rgba(239,68,68,0.8) 0%, rgba(251,191,36,0.5) 30%, rgba(34,197,94,0.3) 60%, transparent 80%)' }}
                  />
                </div>

                {/* Labels */}
                <div className="absolute top-3 left-3">
                  <span className="text-xs bg-black/60 text-white px-2 py-1 rounded-full">
                    {gradcamOpacity > 50 ? 'Grad-CAM Heatmap' : 'Original Image'}
                  </span>
                </div>

                {/* Hotspot annotation */}
                {gradcamOpacity > 30 && (
                  <div className="absolute" style={{ top: '48%', left: '42%' }}>
                    <div className="w-12 h-8 border-2 border-red-400 rounded-full">
                      <div className="absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-red-500 text-white text-xs px-1.5 py-0.5 rounded">
                        Key region
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <p className="text-xs text-neutral-400 mt-2 text-center">
                Drag slider to toggle Grad-CAM explainability overlay
              </p>
            </div>

            {/* AI Case Summary */}
            <div className="bg-white border border-neutral-200 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <Brain className="w-4 h-4 text-purple-500" />
                <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wide">AI Case Summary</p>
                <span className="text-xs bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full ml-auto">Claude Haiku</span>
              </div>
              <div className="bg-purple-50 rounded-lg p-3 border border-purple-100">
                <p className="text-sm text-neutral-700 leading-relaxed">
                  Patient RS, 32F from Kotagiri shows severely low haemoglobin (7.8 g/dL) consistent with iron-deficiency anaemia. Combined with reported fatigue history, immediate iron supplementation and dietary counseling recommended. PHC referral within 48 hours advised.
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full border border-red-200">⚠ Urgent</span>
                  <span className="text-xs text-neutral-400">Generated in 1.2s</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Risk Score + Actions */}
          <div className="space-y-4">
            <div className="bg-white border border-neutral-200 rounded-xl p-4">
              <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-3">Risk Assessment</p>
              <div className="text-center py-4">
                <div className="text-5xl font-bold text-red-500 font-mono">
                  {Math.round(selectedScreening.confidence * 100)}
                </div>
                <p className="text-sm text-neutral-500 mt-1">Risk Score / 100</p>
              </div>
              <ConfidenceBar value={selectedScreening.confidence} />
              <div className="mt-3">
                <p className="text-sm font-semibold text-neutral-800">{selectedScreening.primaryLabel}</p>
                {selectedScreening.metricValue && (
                  <p className="text-xs text-teal-600 font-mono mt-0.5">
                    {selectedScreening.metricValue} {selectedScreening.metricUnit}
                  </p>
                )}
              </div>

              {/* Subgroup flags */}
              <div className="mt-3 pt-3 border-t border-neutral-100 space-y-1">
                <p className="text-xs font-medium text-neutral-600">Bias Check</p>
                {[
                  { label: 'Age group (25-40F)', value: 'AUC: 0.89 ✓' },
                  { label: 'Skin tone (ITA: 15-35)', value: 'AUC: 0.87 ✓' },
                ].map(item => (
                  <div key={item.label} className="flex justify-between text-xs">
                    <span className="text-neutral-500">{item.label}</span>
                    <span className="font-mono text-emerald-600">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Annotation */}
            <div className="bg-white border border-neutral-200 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare className="w-3.5 h-3.5 text-neutral-400" />
                <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wide">Doctor Annotation</p>
              </div>
              <textarea
                value={annotation}
                onChange={e => setAnnotation(e.target.value)}
                placeholder="Add clinical notes, observations, or instructions for the ASHA worker..."
                rows={4}
                className="w-full text-sm border border-neutral-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
              />
            </div>

            {/* Action Buttons */}
            <div className="bg-white border border-neutral-200 rounded-xl p-4 space-y-3">
              <p className="text-xs text-neutral-400 text-center">Hold button for 2 seconds to confirm action</p>

              {['confirm', 'escalate', 'reject'].map(action => {
                const isAction = actionConfirm === action;
                const isDone = confirmed.has(selectedScreening.id + action);
                const configs = {
                  confirm: { label: 'Confirm Diagnosis', icon: CheckCircle, color: 'bg-emerald-600 hover:bg-emerald-700', light: 'bg-emerald-50' },
                  escalate: { label: 'Escalate to Specialist', icon: AlertTriangle, color: 'bg-amber-600 hover:bg-amber-700', light: 'bg-amber-50' },
                  reject: { label: 'Reject — Retake Needed', icon: XCircle, color: 'bg-red-600 hover:bg-red-700', light: 'bg-red-50' },
                };
                const cfg = configs[action as keyof typeof configs];
                const Icon = cfg.icon;

                return (
                  <button
                    key={action}
                    onMouseDown={() => !isDone && handleActionHold(action)}
                    onTouchStart={() => !isDone && handleActionHold(action)}
                    className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all relative overflow-hidden ${
                      isDone ? 'bg-neutral-100 text-neutral-400 cursor-default' : `${cfg.color} text-white`
                    }`}
                  >
                    {isAction && (
                      <div
                        className="absolute left-0 top-0 h-full bg-white/20 transition-all duration-100"
                        style={{ width: `${confirmProgress}%` }}
                      />
                    )}
                    <Icon className="w-4 h-4 relative z-10" />
                    <span className="relative z-10">{isDone ? '✓ Done' : cfg.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-5">
      <div>
        <h2 className="text-xl font-bold text-neutral-900">Review Queue</h2>
        <p className="text-sm text-neutral-500">{pendingScreenings.length} cases awaiting your review</p>
      </div>

      {pendingScreenings.length === 0 ? (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-8 text-center">
          <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
          <p className="font-semibold text-emerald-800">All caught up!</p>
          <p className="text-sm text-emerald-600">No pending reviews at this time.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {pendingScreenings.map(s => {
            const patient = mockPatients.find(p => p.id === s.patientId);
            return (
              <button
                key={s.id}
                onClick={() => setSelectedScreening(s)}
                className="w-full bg-white border-2 border-neutral-200 hover:border-teal-400 rounded-xl p-4 flex items-center gap-4 transition-all hover:shadow-md text-left group"
              >
                <div className="text-2xl flex-shrink-0">{diseaseEmoji[s.type]}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-neutral-800">Patient {patient?.initials}</span>
                    <RiskBadge level={s.riskLevel} size="sm" pulse={s.riskLevel === 'high'} />
                    <span className="text-xs capitalize text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded-full">{s.type}</span>
                  </div>
                  <p className="text-sm text-neutral-700 mt-0.5">{s.primaryLabel}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-neutral-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />{new Date(s.date).toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs font-mono text-neutral-400">{s.modelVersion}</span>
                    <span className="text-xs text-neutral-400">AI: {Math.round(s.confidence * 100)}%</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  {s.metricValue && (
                    <span className="font-mono font-bold text-red-600">{s.metricValue} {s.metricUnit}</span>
                  )}
                  <span className="text-xs text-teal-600 group-hover:underline flex items-center gap-1">
                    Review <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
