import { useState } from 'react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import {
  Users, TrendingUp, AlertTriangle, MapPin, Activity,
  Download, RefreshCw, Cpu, Shield, CheckCircle
} from 'lucide-react';
import { mockDistrictStats, weeklyData, villageRiskData, modelPerformance, ashaWorkerStats, mockAlerts } from '../data/mockData';
import StatCard from '../components/shared/StatCard';
import AlertBanner from '../components/shared/AlertBanner';
import ConfidenceBar from '../components/shared/ConfidenceBar';

const DISEASE_COLORS = ['#1A7F64', '#7C3AED', '#2563EB', '#F7941D', '#0D9488'];
const DISEASE_LABELS = ['Anaemia', 'TB/Cough', 'Retinopathy', 'Malnutrition', 'Skin'];

const tabs = ['Overview', 'Risk Map', 'ASHA Team', 'AI Models', 'Compliance', 'Alerts'];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('Overview');
  const stats = mockDistrictStats;

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Tab Navigation */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-neutral-900">District Dashboard</h2>
          <p className="text-sm text-neutral-500">Nilgiris District · Tamil Nadu · Live data</p>
        </div>
        <div className="flex gap-1 bg-neutral-100 p-1 rounded-xl overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                activeTab === tab ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-500 hover:text-neutral-700'
              }`}
            >
              {tab}
              {tab === 'Alerts' && <span className="ml-1.5 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">3</span>}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'Overview' && (
        <div className="space-y-6">
          {/* Mission Banner */}
          <div className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl p-5 text-white">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <p className="text-teal-200 text-xs font-medium uppercase tracking-wide">Phase 1 MVP · Active Pilot</p>
                <h3 className="text-xl font-bold mt-1">Nilgiris District Health Program</h3>
                <p className="text-teal-100 text-sm mt-1">
                  38 ASHA workers · 6 villages · 5 disease modules · IRB Approved
                </p>
              </div>
              <div className="flex gap-3 flex-wrap">
                {[
                  { label: 'DPDP Act 2023', icon: '🔒' },
                  { label: 'AES-256 Encrypted', icon: '🛡️' },
                  { label: 'WCAG 2.1 AA', icon: '♿' },
                  { label: 'Offline-First', icon: '📱' },
                ].map(badge => (
                  <div key={badge.label} className="bg-white/10 border border-white/20 rounded-lg px-2.5 py-1.5 text-center">
                    <div className="text-base">{badge.icon}</div>
                    <p className="text-xs text-teal-200 mt-0.5">{badge.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard label="Total Screenings" value={stats.totalScreenings.toLocaleString()} icon={<Activity className="w-4 h-4" />} color="teal" trend={{ value: 14, positive: true }} subtitle="This month" />
            <StatCard label="High Risk Cases" value={stats.highRisk} icon={<AlertTriangle className="w-4 h-4" />} color="red" trend={{ value: 8, positive: false }} subtitle="Require action" />
            <StatCard label="Referrals Created" value={stats.referrals} icon={<TrendingUp className="w-4 h-4" />} color="amber" subtitle="PHC referrals" />
            <StatCard label="Active ASHA Workers" value={stats.activeAshaWorkers} icon={<Users className="w-4 h-4" />} color="emerald" subtitle="Across 6 villages" />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Weekly Trend */}
            <div className="lg:col-span-2 bg-white border border-neutral-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-neutral-800">Weekly Screening Trends</h3>
                  <p className="text-xs text-neutral-500">Last 7 days · Nilgiris District</p>
                </div>
                <button className="text-xs text-teal-600 hover:underline flex items-center gap-1">
                  <Download className="w-3 h-3" /> Export
                </button>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="screenings" stroke="#1A7F64" fill="#E8F5F1" strokeWidth={2} name="Screenings" />
                  <Area type="monotone" dataKey="highRisk" stroke="#D63B3B" fill="#FEF2F2" strokeWidth={2} name="High Risk" />
                  <Area type="monotone" dataKey="referrals" stroke="#F7941D" fill="#FFF7ED" strokeWidth={2} name="Referrals" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Disease Breakdown */}
            <div className="bg-white border border-neutral-200 rounded-xl p-5">
              <h3 className="font-semibold text-neutral-800 mb-1">Disease Distribution</h3>
              <p className="text-xs text-neutral-500 mb-4">1,247 total screenings</p>
              <ResponsiveContainer width="100%" height={150}>
                <PieChart>
                  <Pie
                    data={Object.entries(stats.diseaseBreakdown).map(([, val], i) => ({
                      name: DISEASE_LABELS[i], value: val
                    }))}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    dataKey="value"
                  >
                    {Object.entries(stats.diseaseBreakdown).map((_, i) => (
                      <Cell key={i} fill={DISEASE_COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-1.5 mt-2">
                {Object.entries(stats.diseaseBreakdown).map(([key, val], i) => (
                  <div key={key} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: DISEASE_COLORS[i] }} />
                    <span className="text-xs text-neutral-600 flex-1 capitalize">{DISEASE_LABELS[i]}</span>
                    <span className="text-xs font-mono font-medium text-neutral-700">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Village Risk */}
          <div className="bg-white border border-neutral-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-neutral-800">Village Risk Levels</h3>
              <span className="text-xs text-neutral-500">Sorted by risk score</span>
            </div>
            <div className="space-y-3">
              {villageRiskData.sort((a, b) => b.risk - a.risk).map(v => (
                <div key={v.village} className="flex items-center gap-4">
                  <div className="flex items-center gap-2 w-28">
                    <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                    <span className="text-sm font-medium text-neutral-700">{v.village}</span>
                  </div>
                  <div className="flex-1">
                    <div className="h-2.5 bg-neutral-100 rounded-full">
                      <div
                        className={`h-2.5 rounded-full transition-all ${
                          v.risk >= 80 ? 'bg-red-500' : v.risk >= 60 ? 'bg-amber-500' : 'bg-emerald-500'
                        }`}
                        style={{ width: `${v.risk}%` }}
                      />
                    </div>
                  </div>
                  <span className={`text-sm font-bold font-mono w-8 text-right ${
                    v.risk >= 80 ? 'text-red-600' : v.risk >= 60 ? 'text-amber-600' : 'text-emerald-600'
                  }`}>{v.risk}</span>
                  <span className="text-xs text-neutral-400 w-20 text-right">{v.screenings} screened</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Risk Map' && (
        <div className="space-y-5">
          <div className="bg-white border border-neutral-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-neutral-800">Disease Risk Heatmap</h3>
                <p className="text-xs text-neutral-500">Nilgiris District, Tamil Nadu · OpenStreetMap data</p>
              </div>
              <div className="flex gap-2">
                <button className="text-xs border border-neutral-200 px-3 py-1.5 rounded-lg hover:bg-neutral-50">Week</button>
                <button className="text-xs bg-teal-600 text-white px-3 py-1.5 rounded-lg">Month</button>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="relative bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-800 rounded-xl h-80 overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <svg width="100%" height="100%" viewBox="0 0 400 300">
                  <path d="M50,150 Q100,80 200,100 Q300,120 350,80 Q380,60 390,100 Q400,140 350,180 Q300,220 200,200 Q100,180 50,200 Z" fill="white" opacity="0.3" />
                  <path d="M80,180 Q150,160 200,170 Q250,180 280,160 Q300,145 290,180 Q280,210 230,215 Q180,220 130,210 Z" fill="white" opacity="0.2" />
                </svg>
              </div>

              {/* Village pins */}
              {villageRiskData.map((v, i) => {
                const positions = [
                  { x: '55%', y: '40%' }, { x: '35%', y: '45%' }, { x: '20%', y: '35%' },
                  { x: '48%', y: '60%' }, { x: '30%', y: '60%' }, { x: '25%', y: '48%' }
                ];
                const pos = positions[i];
                const color = v.risk >= 80 ? '#ef4444' : v.risk >= 60 ? '#f59e0b' : '#10b981';
                return (
                  <div key={v.village} className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer" style={{ left: pos.x, top: pos.y }}>
                    <div
                      className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold shadow-lg"
                      style={{ backgroundColor: color }}
                      title={`${v.village}: ${v.risk} risk`}
                    >
                      {v.risk}
                    </div>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      {v.village} · {v.screenings} screened · {v.highRisk} high risk
                    </div>
                  </div>
                );
              })}

              {/* Legend */}
              <div className="absolute bottom-4 right-4 bg-black/60 rounded-lg p-3">
                <p className="text-white text-xs font-semibold mb-2">Risk Score</p>
                <div className="space-y-1">
                  {[{ label: 'High (80+)', color: '#ef4444' }, { label: 'Medium (60-79)', color: '#f59e0b' }, { label: 'Low (<60)', color: '#10b981' }].map(l => (
                    <div key={l.label} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: l.color }} />
                      <span className="text-white text-xs">{l.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="absolute top-3 left-3 bg-black/60 text-white text-xs px-2 py-1 rounded-lg">
                📍 Nilgiris District, Tamil Nadu
              </div>
            </div>
          </div>

          {/* Outbreak Alerts */}
          <div className="bg-white border border-neutral-200 rounded-xl p-5">
            <h3 className="font-semibold text-neutral-800 mb-3">Active Outbreak Alerts (CUSUM Detection)</h3>
            <AlertBanner alerts={mockAlerts.filter(a => a.type === 'outbreak')} />
          </div>
        </div>
      )}

      {activeTab === 'ASHA Team' && (
        <div className="space-y-5">
          <div className="bg-white border border-neutral-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-neutral-800">ASHA Worker Performance</h3>
              <span className="text-xs text-neutral-500">Week of Jan 13–19, 2025</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-neutral-100">
                    <th className="text-left text-xs font-semibold text-neutral-500 pb-3 uppercase tracking-wide">Worker</th>
                    <th className="text-left text-xs font-semibold text-neutral-500 pb-3 uppercase tracking-wide">Village</th>
                    <th className="text-right text-xs font-semibold text-neutral-500 pb-3 uppercase tracking-wide">Screenings</th>
                    <th className="text-right text-xs font-semibold text-neutral-500 pb-3 uppercase tracking-wide">Referrals</th>
                    <th className="text-right text-xs font-semibold text-neutral-500 pb-3 uppercase tracking-wide">Follow-up %</th>
                    <th className="text-right text-xs font-semibold text-neutral-500 pb-3 uppercase tracking-wide">Avg Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-50">
                  {ashaWorkerStats.map(w => (
                    <tr key={w.name} className="hover:bg-neutral-50">
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-teal-100 flex items-center justify-center text-xs font-bold text-teal-700">
                            {w.name.slice(0, 1)}
                          </div>
                          <span className="font-medium text-neutral-800">{w.name}</span>
                        </div>
                      </td>
                      <td className="py-3 text-neutral-600">{w.village}</td>
                      <td className="py-3 text-right font-mono font-medium">{w.screeningsWeek}</td>
                      <td className="py-3 text-right font-mono">{w.referrals}</td>
                      <td className="py-3 text-right">
                        <span className={`font-mono font-medium ${w.followUpRate >= 90 ? 'text-emerald-600' : w.followUpRate >= 80 ? 'text-amber-600' : 'text-red-600'}`}>
                          {w.followUpRate}%
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <span className={`font-mono text-sm ${w.avgTime <= 3.5 ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {w.avgTime}m
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bar chart */}
          <div className="bg-white border border-neutral-200 rounded-xl p-5">
            <h3 className="font-semibold text-neutral-800 mb-4">Screenings by Worker This Week</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={ashaWorkerStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="screeningsWeek" fill="#1A7F64" radius={[4, 4, 0, 0]} name="Screenings" />
                <Bar dataKey="referrals" fill="#F7941D" radius={[4, 4, 0, 0]} name="Referrals" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeTab === 'AI Models' && (
        <div className="space-y-5">
          <div className="bg-white border border-neutral-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-teal-600" />
                <h3 className="font-semibold text-neutral-800">On-Device Model Registry</h3>
              </div>
              <button className="text-xs bg-teal-600 text-white px-3 py-1.5 rounded-lg flex items-center gap-1">
                <RefreshCw className="w-3 h-3" /> Check for Updates
              </button>
            </div>
            <div className="space-y-3">
              {modelPerformance.map(m => (
                <div key={m.model} className="border border-neutral-100 rounded-xl p-4 hover:border-teal-200 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold text-neutral-800 text-sm">{m.model}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs font-mono bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full">{m.version}</span>
                        <span className="text-xs text-neutral-400">{m.size}</span>
                        <span className="text-xs text-neutral-400">~{m.inferenceMs}ms</span>
                      </div>
                    </div>
                    <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full font-medium">✓ Deployed</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <p className="text-xs text-neutral-500 mb-1">AUC</p>
                      <ConfidenceBar value={m.auc} showLabel={false} />
                      <p className="text-xs font-mono font-bold mt-0.5 text-neutral-700">{m.auc.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-500 mb-1">Sensitivity</p>
                      <ConfidenceBar value={m.sensitivity} showLabel={false} />
                      <p className="text-xs font-mono font-bold mt-0.5 text-neutral-700">{m.sensitivity.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-500 mb-1">Specificity</p>
                      <ConfidenceBar value={m.specificity} showLabel={false} />
                      <p className="text-xs font-mono font-bold mt-0.5 text-neutral-700">{m.specificity.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pipeline status */}
          <div className="bg-white border border-neutral-200 rounded-xl p-5">
            <h3 className="font-semibold text-neutral-800 mb-4">ML Pipeline Status</h3>
            <div className="space-y-2">
              {[
                { stage: 'Data Ingestion (Label Studio)', status: 'active', note: '2,847 new samples this week' },
                { stage: 'Preprocessing (OpenCV + albumentations)', status: 'active', note: 'Running on GPU node' },
                { stage: 'Model Training (PyTorch Lightning)', status: 'idle', note: 'Last run: 3 days ago' },
                { stage: 'Evaluation (AUC, Sensitivity, Specificity)', status: 'passed', note: 'All thresholds met ✓' },
                { stage: 'INT8 Quantization (TFLite converter)', status: 'passed', note: 'Accuracy drop < 0.5%' },
                { stage: 'OTA Deployment via Backend', status: 'passed', note: 'v3.0.1 deployed to 38 devices' },
              ].map(item => (
                <div key={item.stage} className="flex items-center gap-3 py-2 border-b border-neutral-50">
                  <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                    item.status === 'active' ? 'bg-teal-500 animate-pulse' :
                    item.status === 'passed' ? 'bg-emerald-500' : 'bg-neutral-300'
                  }`} />
                  <span className="text-sm text-neutral-700 flex-1">{item.stage}</span>
                  <span className="text-xs text-neutral-400">{item.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Compliance' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Certifications */}
            <div className="bg-white border border-neutral-200 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-4 h-4 text-teal-600" />
                <h3 className="font-semibold text-neutral-800">Regulatory Compliance</h3>
              </div>
              <div className="space-y-3">
                {[
                  { item: 'DPDP Act 2023 (India Data Privacy)', status: 'compliant', detail: 'Consent flows implemented' },
                  { item: 'GDPR (EU Data Protection)', status: 'compliant', detail: 'Data minimization applied' },
                  { item: 'AES-256 Encryption at Rest', status: 'compliant', detail: 'react-native-encrypted-storage' },
                  { item: 'TLS 1.3 in Transit', status: 'compliant', detail: 'All API calls encrypted' },
                  { item: 'ABHA Integration (NHA Sandbox)', status: 'partial', detail: 'Testing in progress' },
                  { item: 'CDSCO SaMD Class B', status: 'pending', detail: 'Submission Q3 2025' },
                  { item: 'ISO 13485 QMS', status: 'pending', detail: 'Documentation underway' },
                  { item: 'NABH Telemedicine Guidelines', status: 'compliant', detail: 'Audit completed Jan 2025' },
                ].map(item => (
                  <div key={item.item} className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      item.status === 'compliant' ? 'bg-emerald-100 text-emerald-600' :
                      item.status === 'partial' ? 'bg-amber-100 text-amber-600' : 'bg-neutral-100 text-neutral-400'
                    }`}>
                      {item.status === 'compliant' ? '✓' : item.status === 'partial' ? '◐' : '○'}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-neutral-800">{item.item}</p>
                      <p className="text-xs text-neutral-400">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Security */}
            <div className="bg-white border border-neutral-200 rounded-xl p-5">
              <h3 className="font-semibold text-neutral-800 mb-4">Security & Audit</h3>
              <div className="space-y-3">
                {[
                  { label: 'Last Security Pentest', value: 'Jan 10, 2025', ok: true },
                  { label: 'Backup Frequency', value: 'Every 6 hours', ok: true },
                  { label: 'Sentry Error Tracking', value: 'Active · 0 P0 errors', ok: true },
                  { label: 'Audit Logs', value: 'Immutable · TimescaleDB', ok: true },
                  { label: 'Data Retention Policy', value: '7 years (auto-delete)', ok: true },
                  { label: 'k-Anonymity (ARX)', value: 'Applied before ML training', ok: true },
                ].map(item => (
                  <div key={item.label} className="flex items-center justify-between py-2 border-b border-neutral-50">
                    <span className="text-sm text-neutral-600">{item.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-neutral-700">{item.value}</span>
                      <CheckCircle className={`w-4 h-4 ${item.ok ? 'text-emerald-500' : 'text-neutral-300'}`} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Bias Monitoring */}
              <div className="mt-4 pt-4 border-t border-neutral-100">
                <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-3">Fairness & Bias Monitoring</p>
                {[
                  { group: 'Age <5 years', auc: 0.86, ok: true },
                  { group: 'Age 40-60 years', auc: 0.88, ok: true },
                  { group: 'Female', auc: 0.87, ok: true },
                  { group: 'Skin tone (dark, ITA <10)', auc: 0.83, ok: true },
                ].map(g => (
                  <div key={g.group} className="flex items-center gap-3 py-1.5">
                    <span className="text-xs text-neutral-600 w-36">{g.group}</span>
                    <div className="flex-1 h-1.5 bg-neutral-100 rounded-full">
                      <div className="h-1.5 bg-emerald-500 rounded-full" style={{ width: `${g.auc * 100}%` }} />
                    </div>
                    <span className="text-xs font-mono text-neutral-700 w-12 text-right">{g.auc.toFixed(2)}</span>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                  </div>
                ))}
                <p className="text-xs text-neutral-400 mt-2">All subgroup AUC within 5% of overall · WCAG 2.1 AA ✓</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Alerts' && (
        <div className="space-y-5">
          <div className="bg-white border border-neutral-200 rounded-xl p-5">
            <h3 className="font-semibold text-neutral-800 mb-4">Active Alerts ({mockAlerts.filter(a => !a.read).length} unread)</h3>
            <AlertBanner alerts={mockAlerts} />
          </div>

          <div className="bg-white border border-neutral-200 rounded-xl p-5">
            <h3 className="font-semibold text-neutral-800 mb-4">Outbreak Detection (CUSUM Algorithm)</h3>
            <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-4">
              <p className="text-xs font-mono text-neutral-600 leading-relaxed">
                Algorithm: CUSUM (Cumulative Sum) control chart<br />
                Window: 30-day rolling baseline per village cluster (5km radius)<br />
                <br />
                <span className="text-amber-600">AMBER Alert:</span> Cough positive rate &gt; 2× baseline<br />
                <span className="text-red-600">RED Alert:</span> Cough positive rate &gt; 3× baseline for 3+ consecutive days<br />
                <span className="text-amber-600">AMBER Alert:</span> ≥5 same skin diagnosis within 1km/7 days<br />
                <br />
                <span className="text-neutral-400">Last computed: 2 minutes ago · Next run: 58 minutes</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
