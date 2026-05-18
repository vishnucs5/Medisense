import { useState } from 'react';
import { Server, Database, Cpu, Shield, GitBranch, Cloud, Smartphone, Activity } from 'lucide-react';

const tabs = ['System Architecture', 'AI Pipeline', 'Tech Stack', 'Roadmap'];

const roadmapPhases = [
  {
    phase: 0, label: 'Foundation', months: 'Month 1–2', status: 'completed',
    deliverables: ['Monorepo setup (Turborepo)', 'GitHub Actions CI/CD', 'FastAPI skeleton + Auth', 'PostgreSQL schema v1 + Alembic', 'Docker Compose full stack', 'CONTRIBUTING.md + ADR log'],
    color: 'border-emerald-300 bg-emerald-50',
  },
  {
    phase: 1, label: 'MVP: Anaemia Module', months: 'Month 3–5', status: 'active',
    deliverables: ['Camera capture + conjunctiva overlay', 'MobileNetV3 INT8 TFLite (< 8MB)', 'Result screen with Hb estimate', 'Patient consent + demographics flow', 'Offline sync + doctor review queue', 'Hindi + Kannada language support'],
    color: 'border-teal-300 bg-teal-50',
    pilot: '2 PHCs in Karnataka · 20 ASHA workers · 200 patients',
  },
  {
    phase: 2, label: 'TB + Cough Module', months: 'Month 5–7', status: 'planned',
    deliverables: ['5-second guided cough recording UI', 'MFCC preprocessing pipeline', 'YAMNet fine-tuned cough classifier', 'NIKSHAY portal integration', 'SMS referral via MSG91', 'Grad-CAM audio visualization'],
    color: 'border-purple-200 bg-purple-50',
  },
  {
    phase: 3, label: 'Diabetic Retinopathy', months: 'Month 7–10', status: 'planned',
    deliverables: ['Clip-on lens guidance + DIY instructions', 'Real-time blur + centering quality check', 'EfficientNet-B4 DR grading (Grade 0–4)', 'NHM e-Sanjeevani telemedicine integration', 'Diabetic patient registry + HbA1c tracking'],
    color: 'border-blue-200 bg-blue-50',
  },
  {
    phase: 4, label: 'Malnutrition + Skin', months: 'Month 10–13', status: 'planned',
    deliverables: ['Child face + arm photo MUAC estimation', 'WHO Growth Chart integration', '7-class skin condition classifier', 'Leprosy detection model (NLP-India)', 'All 12 Indian languages', 'Offline PHC map (OSM data)'],
    color: 'border-orange-200 bg-orange-50',
  },
  {
    phase: 5, label: 'AI Copilot + Analytics', months: 'Month 13–16', status: 'planned',
    deliverables: ['LLM case summary (Ollama/Claude)', 'District risk heatmap (Leaflet.js)', 'Outbreak early-warning (CUSUM)', 'ASHA worker performance dashboard', 'Auto-generated weekly PDF reports', 'Predictive re-screening scheduler'],
    color: 'border-neutral-200 bg-neutral-50',
  },
  {
    phase: 6, label: 'Scale + Certification', months: 'Month 16–18', status: 'planned',
    deliverables: ['CDSCO SaMD Class B certification', 'ISO 13485 QMS documentation', 'Load test: 100K concurrent screenings/day', 'Security pen-test (external auditor)', 'NIC MeghRaj cloud migration', 'Train-the-trainer: 500 ASHA supervisors'],
    color: 'border-neutral-200 bg-neutral-50',
  },
];

const techStackSections = [
  {
    title: 'Mobile App',
    icon: Smartphone,
    color: 'text-teal-600',
    items: [
      ['Framework', 'React Native (Expo Managed)'],
      ['Language', 'TypeScript (strict mode)'],
      ['UI Library', 'NativeWind + Custom Design System'],
      ['Navigation', 'Expo Router v3 (file-based)'],
      ['State', 'Zustand + TanStack Query v5'],
      ['Local DB', 'WatermelonDB (SQLite, offline-first)'],
      ['On-Device AI', 'TFLite via react-native-fast-tflite'],
      ['Camera', 'Expo Camera + Vision Camera'],
      ['Audio', 'Expo AV'],
      ['Encryption', 'react-native-encrypted-storage'],
      ['i18n', 'i18next + expo-localization (12 langs)'],
      ['Testing', 'Jest + Detox (E2E)'],
    ],
  },
  {
    title: 'Backend API',
    icon: Server,
    color: 'text-blue-600',
    items: [
      ['Framework', 'FastAPI (Python 3.11+)'],
      ['Language', 'Python + Pydantic v2 (strict types)'],
      ['Auth', 'JWT + OAuth2 + ABHA Integration'],
      ['Database', 'PostgreSQL 16 + Redis 7'],
      ['ORM', 'SQLAlchemy 2.0 (async) + Alembic'],
      ['Storage', 'MinIO (self-hosted S3)'],
      ['Queue', 'Celery + Redis broker'],
      ['Docs', 'Auto OpenAPI/Swagger via FastAPI'],
      ['Rate Limit', 'slowapi + Redis'],
    ],
  },
  {
    title: 'AI / ML Pipeline',
    icon: Cpu,
    color: 'text-purple-600',
    items: [
      ['Training', 'PyTorch 2.x + Lightning'],
      ['Experiments', 'MLflow (self-hosted)'],
      ['On-Device', 'TFLite (INT8) + ONNX Runtime Mobile'],
      ['Cloud Infer', 'TorchServe (heavy models fallback)'],
      ['Data Version', 'DVC (Data Version Control)'],
      ['Annotation', 'Label Studio (self-hosted)'],
      ['Preprocessing', 'OpenCV + albumentations'],
      ['NLP/LLM', 'LangChain + Ollama / Anthropic Claude'],
      ['Audio ML', 'librosa + YAMNet'],
      ['Vision ML', 'EfficientNet-B4, MobileNetV3, DenseNet-121'],
    ],
  },
  {
    title: 'Infrastructure',
    icon: Cloud,
    color: 'text-amber-600',
    items: [
      ['Containers', 'Docker + Docker Compose / Kubernetes'],
      ['CI/CD', 'GitHub Actions'],
      ['Proxy', 'Nginx + Let\'s Encrypt (TLS 1.3)'],
      ['Monitoring', 'Prometheus + Grafana'],
      ['Logging', 'Loki + Grafana'],
      ['Errors', 'Sentry (mobile + backend)'],
      ['Cloud', 'AWS ECS Fargate / NIC MeghRaj (India Gov)'],
      ['IaC', 'Terraform'],
      ['Secrets', 'AWS Secrets Manager / HashiCorp Vault'],
    ],
  },
];

const architectureLayers = [
  { id: 'mobile', label: 'Mobile App Layer', desc: 'Offline-first React Native + TFLite on-device inference', color: 'bg-teal-500' },
  { id: 'sync', label: 'Sync Layer', desc: 'WatermelonDB sync protocol · Conflict resolution · Offline queue', color: 'bg-teal-400' },
  { id: 'api', label: 'FastAPI Backend', desc: 'RequestID → RateLimiter → AuthJWT → RoleGuard → AuditLogger → Handler', color: 'bg-blue-500' },
  { id: 'queue', label: 'Async Job Queue', desc: 'Celery + Redis · Cloud inference · Report generation · OTA model updates', color: 'bg-purple-500' },
  { id: 'db', label: 'Data Layer', desc: 'PostgreSQL 16 + TimescaleDB (audit) · Redis (cache) · MinIO (medical images)', color: 'bg-amber-500' },
  { id: 'ml', label: 'ML Pipeline', desc: 'PyTorch training → INT8 quantization → MLflow registry → OTA deployment', color: 'bg-rose-500' },
];

export default function TechArchView() {
  const [activeTab, setActiveTab] = useState('System Architecture');

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold text-neutral-900">Technical Architecture</h2>
          <p className="text-sm text-neutral-500">Production-grade system design · 18-month roadmap</p>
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
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'System Architecture' && (
        <div className="space-y-5">
          {/* Layer Diagram */}
          <div className="bg-white border border-neutral-200 rounded-xl p-6">
            <h3 className="font-semibold text-neutral-800 mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4 text-teal-600" /> System Layer Architecture
            </h3>
            <div className="space-y-2">
              {architectureLayers.map((layer, i) => (
                <div key={layer.id} className="relative">
                  <div className={`${layer.color} text-white rounded-xl px-4 py-3 flex items-center gap-3`}>
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">
                      {i + 1}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{layer.label}</p>
                      <p className="text-xs text-white/80">{layer.desc}</p>
                    </div>
                  </div>
                  {i < architectureLayers.length - 1 && (
                    <div className="flex justify-center py-1">
                      <div className="w-0.5 h-4 bg-neutral-300" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Data Flow */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white border border-neutral-200 rounded-xl p-5">
              <h3 className="font-semibold text-neutral-800 mb-3 flex items-center gap-2">
                <Database className="w-4 h-4 text-blue-500" /> Offline-First Sync Pattern
              </h3>
              <div className="space-y-2">
                {[
                  '1. All writes go to local WatermelonDB first (instant UX)',
                  '2. WatermelonDB sync adapter pushes to backend when online',
                  '3. Conflict resolution: server wins on clinical data',
                  '4. Client wins on UI preferences',
                  '5. Pending sync count shown in UI header',
                  '6. 7-day offline queue tested on Redmi 9A (2GB RAM)',
                ].map((step, i) => (
                  <div key={i} className="flex gap-2 text-sm text-neutral-600">
                    <div className="w-4 h-4 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs flex-shrink-0 mt-0.5 font-bold">
                      {i + 1}
                    </div>
                    <span>{step.slice(3)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-neutral-200 rounded-xl p-5">
              <h3 className="font-semibold text-neutral-800 mb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-purple-500" /> On-Device Inference Pattern
              </h3>
              <div className="space-y-2">
                {[
                  'Load TFLite model from app bundle on first launch',
                  'ModelManager singleton caches models in memory',
                  'Inference runs on background thread (never blocks UI)',
                  'Results via async callback with confidence scores',
                  'If confidence < 0.60 → flagged for human review',
                  'OTA updates: SHA256 validated before atomic swap',
                ].map((step, i) => (
                  <div key={i} className="flex gap-2 text-sm text-neutral-600">
                    <div className="w-4 h-4 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xs flex-shrink-0 mt-0.5 font-bold">
                      {i + 1}
                    </div>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Database Schema */}
          <div className="bg-white border border-neutral-200 rounded-xl p-5">
            <h3 className="font-semibold text-neutral-800 mb-3 flex items-center gap-2">
              <Database className="w-4 h-4 text-amber-500" /> Core Database Schema
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                {
                  table: 'users',
                  fields: ['id', 'role (ASHA/Doctor/Admin)', 'asha_id', 'phc_id', 'abha_id', 'lang_pref', 'created_at'],
                },
                {
                  table: 'patients',
                  fields: ['id', 'abha_id', 'age', 'gender', 'village', 'gps_coords', 'consent_signed_at'],
                },
                {
                  table: 'screenings',
                  fields: ['id', 'patient_id', 'asha_id', 'type', 'image_path', 'audio_path', 'model_version', 'risk_score', 'doctor_verified', 'created_at', 'synced_at'],
                },
                {
                  table: 'referrals',
                  fields: ['id', 'screening_id', 'patient_id', 'phc_id', 'urgency', 'status', 'transport_arranged', 'arrived_at'],
                },
                {
                  table: 'audit_logs',
                  fields: ['id', 'user_id', 'action', 'entity_type', 'entity_id', 'ip', 'timestamp'],
                  note: '(TimescaleDB · Immutable)',
                },
              ].map(schema => (
                <div key={schema.table} className="bg-neutral-50 rounded-xl p-3 border border-neutral-100">
                  <div className="flex items-center gap-1.5 mb-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    <p className="font-mono text-sm font-bold text-neutral-700">{schema.table}</p>
                    {schema.note && <span className="text-xs text-neutral-400">{schema.note}</span>}
                  </div>
                  <div className="space-y-0.5">
                    {schema.fields.map(f => (
                      <p key={f} className="font-mono text-xs text-neutral-500">· {f}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'AI Pipeline' && (
        <div className="space-y-5">
          {/* Pipeline Flow */}
          <div className="bg-white border border-neutral-200 rounded-xl p-5">
            <h3 className="font-semibold text-neutral-800 mb-4">ML Training & Deployment Pipeline</h3>
            <div className="flex flex-col gap-2">
              {[
                { stage: 'Data Ingestion', detail: 'Label Studio annotation + DVC versioning + k-anonymity (ARX)', color: 'bg-blue-500' },
                { stage: 'Preprocessing', detail: 'OpenCV + albumentations · Augment, normalize, resize per disease', color: 'bg-indigo-500' },
                { stage: 'Model Training', detail: 'PyTorch 2.x + Lightning on GPU · AUC ≥ 0.90, Sensitivity ≥ 0.90', color: 'bg-purple-500' },
                { stage: 'Evaluation + Bias Check', detail: 'Subgroup analysis (age/gender/skin tone) · Performance gap < 5%', color: 'bg-rose-500' },
                { stage: 'INT8 Quantization', detail: 'TFLite converter · Accuracy drop < 0.5% · Target < 10MB per model', color: 'bg-amber-500' },
                { stage: 'Device Validation', detail: 'Inference < 3s on Redmi 9A (2GB RAM) · Latency + memory tests', color: 'bg-orange-500' },
                { stage: 'MLflow Registry', detail: 'Version tag + changelog + SHA256 checksum + performance metrics', color: 'bg-teal-500' },
                { stage: 'OTA Deployment', detail: 'Backend serves .tflite file · App validates + atomic swap on device', color: 'bg-emerald-500' },
              ].map((step, i) => (
                <div key={step.stage} className="flex items-start gap-3">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className={`w-7 h-7 rounded-full ${step.color} text-white flex items-center justify-center text-xs font-bold`}>
                      {i + 1}
                    </div>
                    {i < 7 && <div className="w-0.5 h-4 bg-neutral-200" />}
                  </div>
                  <div className="flex-1 pb-2">
                    <p className="font-semibold text-neutral-800 text-sm">{step.stage}</p>
                    <p className="text-xs text-neutral-500">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Model Specs */}
          <div className="bg-white border border-neutral-200 rounded-xl p-5">
            <h3 className="font-semibold text-neutral-800 mb-4">Disease-Specific Model Specifications</h3>
            <div className="space-y-4">
              {[
                { disease: '🩸 Anaemia Detection', base: 'MobileNetV3-Large', input: '224×224 RGB (conjunctiva)', output: 'Hb regression + Low/Normal/High', target: 'AUC ≥ 0.87', dataset: 'Mithra et al. 2020 (~4,000 samples)' },
                { disease: '🫁 TB / Cough Detection', base: 'YAMNet + 1D CNN on MFCC', input: '5-sec audio → mel-spectrogram 128×128', output: 'Cough probability + TB risk score', target: 'Sensitivity ≥ 0.89 at 10% FPR', dataset: 'Coughvid + FluSense + custom' },
                { disease: '👁️ Diabetic Retinopathy', base: 'EfficientNet-B4', input: '512×512 fundus image', output: 'DR Grade 0–4 classification', target: 'Quadratic kappa ≥ 0.85', dataset: 'Kaggle EyePACS 2019 (88k), Messidor-2' },
                { disease: '👶 Child Malnutrition', base: 'CNN + MoveNet Lightning (pose)', input: 'Face photo + MUAC from arm photo', output: 'SAM / MAM / Normal', target: 'Sensitivity ≥ 0.88', dataset: 'UNICEF anthropometry + field data' },
                { disease: '🔬 Skin Conditions', base: 'DenseNet-121', input: '224×224 close-up skin photo', output: '7-class (leprosy, fungal, melanoma, eczema, psoriasis, vitiligo, normal)', target: 'Top-1 ≥ 0.82, Top-3 ≥ 0.95', dataset: 'ISIC 2020 + DermNet NZ + leprosy dataset' },
              ].map(m => (
                <div key={m.disease} className="border border-neutral-100 rounded-xl p-4">
                  <p className="font-semibold text-neutral-800">{m.disease}</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                    <div><p className="text-xs text-neutral-400">Base Model</p><p className="text-xs font-mono text-neutral-700">{m.base}</p></div>
                    <div><p className="text-xs text-neutral-400">Input</p><p className="text-xs font-mono text-neutral-700">{m.input}</p></div>
                    <div><p className="text-xs text-neutral-400">Output</p><p className="text-xs font-mono text-neutral-700">{m.output}</p></div>
                    <div><p className="text-xs text-neutral-400">Target</p><p className="text-xs font-mono text-emerald-600 font-bold">{m.target}</p></div>
                    <div className="col-span-2"><p className="text-xs text-neutral-400">Dataset</p><p className="text-xs text-neutral-600">{m.dataset}</p></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Tech Stack' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {techStackSections.map(section => {
            const Icon = section.icon;
            return (
              <div key={section.title} className="bg-white border border-neutral-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Icon className={`w-5 h-5 ${section.color}`} />
                  <h3 className="font-semibold text-neutral-800">{section.title}</h3>
                </div>
                <div className="space-y-2">
                  {section.items.map(([label, value]) => (
                    <div key={label} className="flex items-start gap-3 py-1.5 border-b border-neutral-50">
                      <span className="text-xs font-medium text-neutral-500 w-24 flex-shrink-0 pt-0.5">{label}</span>
                      <span className="text-xs text-neutral-700 font-mono">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'Roadmap' && (
        <div className="space-y-4">
          {roadmapPhases.map(phase => (
            <div key={phase.phase} className={`border-2 rounded-xl p-5 ${phase.color}`}>
              <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold bg-neutral-200 text-neutral-600 px-2 py-0.5 rounded-full">PHASE {phase.phase}</span>
                    <h3 className="font-bold text-neutral-800">{phase.label}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      phase.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                      phase.status === 'active' ? 'bg-teal-100 text-teal-700' :
                      'bg-neutral-100 text-neutral-500'
                    }`}>
                      {phase.status === 'completed' ? '✓ Done' : phase.status === 'active' ? '🟢 In Progress' : '○ Planned'}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-500 mt-0.5 flex items-center gap-1">
                    <GitBranch className="w-3 h-3" /> {phase.months}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {phase.deliverables.map(d => (
                  <div key={d} className="flex items-start gap-1.5 text-xs text-neutral-600">
                    <span className={`mt-0.5 flex-shrink-0 ${phase.status === 'completed' ? 'text-emerald-500' : phase.status === 'active' ? 'text-teal-500' : 'text-neutral-400'}`}>
                      {phase.status === 'completed' ? '✓' : '□'}
                    </span>
                    {d}
                  </div>
                ))}
              </div>
              {phase.pilot && (
                <div className="mt-3 pt-3 border-t border-neutral-200">
                  <p className="text-xs text-teal-700 font-medium flex items-center gap-1">
                    <Shield className="w-3 h-3" /> Pilot: {phase.pilot} · IRB Approved
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
