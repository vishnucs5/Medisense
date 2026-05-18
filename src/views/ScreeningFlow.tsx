import { useState } from 'react';
import { Camera, Mic, ChevronRight, ChevronLeft, CheckCircle, RefreshCw, AlertTriangle, Volume2, ZoomIn, Crosshair, RotateCcw } from 'lucide-react';
import type { DiseaseType, RiskLevel } from '../types';
import RiskBadge from '../components/shared/RiskBadge';
import ConfidenceBar from '../components/shared/ConfidenceBar';

type Step = 'select' | 'patient' | 'capture' | 'processing' | 'result';

interface ScreeningResult {
  riskLevel: RiskLevel;
  confidence: number;
  primaryLabel: string;
  metricValue?: string;
  metricUnit?: string;
  explanation: string;
  processingTimeMs: number;
}

const diseaseOptions = [
  { id: 'anaemia' as DiseaseType, label: 'Anaemia', emoji: '🩸', time: '~2 min', desc: 'Lower eyelid photo', input: 'camera', model: 'MobileNetV3 · v2.1.0 · 7.2MB' },
  { id: 'tb' as DiseaseType, label: 'Cough / TB', emoji: '🫁', time: '~2 min', desc: '5-second cough recording', input: 'audio', model: 'YAMNet · v1.3.2 · 4.8MB' },
  { id: 'retinopathy' as DiseaseType, label: 'Eye / DR', emoji: '👁️', time: '~3 min', desc: 'Retinal fundus photo', input: 'camera', model: 'EfficientNet-B4 · v3.0.1 · 18.4MB' },
  { id: 'malnutrition' as DiseaseType, label: 'Malnutrition', emoji: '👶', time: '~3 min', desc: 'Face + arm photo', input: 'camera', model: 'CNN+MoveNet · v1.1.0 · 6.1MB' },
  { id: 'skin' as DiseaseType, label: 'Skin Condition', emoji: '🔬', time: '~2 min', desc: 'Close-up skin photo', input: 'camera', model: 'DenseNet-121 · v2.0.0 · 12.3MB' },
];

const mockResults: Record<DiseaseType, ScreeningResult> = {
  anaemia: {
    riskLevel: 'high',
    confidence: 0.91,
    primaryLabel: 'Severe Anaemia',
    metricValue: '7.8',
    metricUnit: 'g/dL',
    explanation: 'Haemoglobin is critically low (normal: 12–16 g/dL for women). This may cause severe fatigue, weakness, and shortness of breath. Immediate iron therapy and PHC referral recommended.',
    processingTimeMs: 1840,
  },
  tb: {
    riskLevel: 'medium',
    confidence: 0.78,
    primaryLabel: 'TB Risk Detected',
    explanation: 'Cough pattern shows elevated TB probability. Combined with reported symptoms (2+ weeks cough), NIKSHAY registration and sputum test recommended.',
    processingTimeMs: 1240,
  },
  retinopathy: {
    riskLevel: 'medium',
    confidence: 0.84,
    primaryLabel: 'DR Grade 2 — Moderate',
    explanation: 'Moderate diabetic retinopathy detected. Microaneurysms and hard exudates visible. Ophthalmology referral within 7 days. Continue diabetes management.',
    processingTimeMs: 2100,
  },
  malnutrition: {
    riskLevel: 'high',
    confidence: 0.88,
    primaryLabel: 'Severe Acute Malnutrition (SAM)',
    metricValue: '10.5',
    metricUnit: 'cm MUAC',
    explanation: 'Mid-upper arm circumference is critically below threshold (normal: >12.5cm). Child requires immediate therapeutic feeding and NRC admission.',
    processingTimeMs: 2400,
  },
  skin: {
    riskLevel: 'low',
    confidence: 0.93,
    primaryLabel: 'Normal — No Concern',
    explanation: 'No significant skin condition detected. Skin appears healthy. Routine monitoring at next visit recommended.',
    processingTimeMs: 1560,
  },
};

const captureInstructions: Record<DiseaseType, { title: string; steps: string[]; overlayType: string }> = {
  anaemia: {
    title: 'Conjunctiva Photo',
    steps: ['Ask patient to gently pull lower eyelid down', 'Position the oval guide over the inner eyelid', 'Ensure good lighting (use flash)', 'Hold still — auto-capture in 1.5s'],
    overlayType: 'oval',
  },
  tb: {
    title: 'Cough Recording',
    steps: ['Ask patient to cough 3 times deeply', 'Hold phone 30cm from patient\'s mouth', 'Recording will start in 3 seconds', 'Keep quiet — 5 second recording'],
    overlayType: 'audio',
  },
  retinopathy: {
    title: 'Retinal Photo',
    steps: ['Attach clip-on lens to phone camera', 'Darken the room as much as possible', 'Ask patient to look straight ahead', 'Align pupil in circle guide'],
    overlayType: 'circle',
  },
  malnutrition: {
    title: 'Face + Arm Photo',
    steps: ['Take clear face photo first', 'Then photograph left arm (bare)', 'Ensure full arm is in frame', 'Position ruler/guide alongside arm'],
    overlayType: 'arm',
  },
  skin: {
    title: 'Skin Close-Up',
    steps: ['Clean the skin area gently', 'Hold phone 5–8cm from skin', 'Tap screen to focus on lesion', 'Ensure even lighting, no shadow'],
    overlayType: 'square',
  },
};

export default function ScreeningFlow({ onNavigate }: { onNavigate: (v: string) => void }) {
  const [step, setStep] = useState<Step>('select');
  const [selectedDisease, setSelectedDisease] = useState<DiseaseType | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [captureQuality, setCaptureQuality] = useState<'good' | 'poor' | 'adjusting'>('adjusting');
  const [processingProgress, setProcessingProgress] = useState(0);
  const [result, setResult] = useState<ScreeningResult | null>(null);
  const [showVoiceGuide, setShowVoiceGuide] = useState(false);

  const selectedOption = diseaseOptions.find(d => d.id === selectedDisease);
  const instructions = selectedDisease ? captureInstructions[selectedDisease] : null;

  const simulateProcessing = () => {
    setStep('processing');
    setProcessingProgress(0);
    const interval = setInterval(() => {
      setProcessingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setResult(mockResults[selectedDisease!]);
            setStep('result');
          }, 200);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 150);
  };

  const handleCapture = () => {
    if (selectedOption?.input === 'audio') {
      setIsRecording(true);
      setTimeout(() => {
        setIsRecording(false);
        simulateProcessing();
      }, 3000);
    } else {
      simulateProcessing();
    }
  };

  const simulateQualityCheck = () => {
    setTimeout(() => setCaptureQuality('good'), 2000);
  };

  const handleDiseaseSelect = (disease: DiseaseType) => {
    setSelectedDisease(disease);
    setCaptureQuality('adjusting');
    setStep('patient');
  };

  if (step === 'select') {
    return (
      <div className="max-w-3xl mx-auto p-6 space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <button onClick={() => onNavigate('home')} className="p-2 rounded-lg hover:bg-neutral-100 transition-colors">
            <ChevronLeft className="w-5 h-5 text-neutral-600" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-neutral-900">Select Screening Type</h2>
            <p className="text-sm text-neutral-500">Choose the disease module to screen for</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {diseaseOptions.map(opt => (
            <button
              key={opt.id}
              onClick={() => handleDiseaseSelect(opt.id)}
              className="bg-white border-2 border-neutral-200 rounded-2xl p-5 text-left hover:border-teal-400 hover:shadow-lg transition-all group active:scale-95"
            >
              <div className="text-3xl mb-3">{opt.emoji}</div>
              <p className="font-bold text-neutral-800 text-base">{opt.label}</p>
              <p className="text-xs text-neutral-500 mt-1">{opt.desc}</p>
              <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-neutral-100">
                {opt.input === 'camera' ? <Camera className="w-3 h-3 text-teal-500" /> : <Mic className="w-3 h-3 text-purple-500" />}
                <span className="text-xs text-neutral-400 font-medium">{opt.time}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
          <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-amber-700">
            <strong>Clinical Notice:</strong> This is a screening tool, not a diagnosis. All HIGH RISK results require verification by a qualified doctor before clinical action.
          </p>
        </div>
      </div>
    );
  }

  if (step === 'patient') {
    return (
      <div className="max-w-2xl mx-auto p-6 space-y-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setStep('select')} className="p-2 rounded-lg hover:bg-neutral-100">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-neutral-900">Patient Consent</h2>
            <p className="text-sm text-neutral-500">{selectedOption?.label} screening</p>
          </div>
        </div>

        {/* AI Model Info */}
        <div className="bg-teal-50 border border-teal-100 rounded-xl p-4">
          <p className="text-xs font-semibold text-teal-700 uppercase tracking-wide mb-1">On-Device AI Model</p>
          <p className="text-sm font-mono text-teal-800">{selectedOption?.model}</p>
          <p className="text-xs text-teal-600 mt-1">✓ Running offline · AES-256 encrypted · DPDP compliant</p>
        </div>

        {/* Consent Form */}
        <div className="bg-white border border-neutral-200 rounded-xl p-5 space-y-4">
          <h3 className="font-semibold text-neutral-800">Patient Information</h3>
          <div className="grid grid-cols-2 gap-3">
            {['Age', 'Gender', 'Village', 'ABHA ID (optional)'].map(field => (
              <div key={field}>
                <label className="text-xs font-medium text-neutral-500 uppercase tracking-wide">{field}</label>
                <input className="mt-1 w-full px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder={`Enter ${field}`} />
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-neutral-100">
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" className="mt-0.5 w-4 h-4 accent-teal-600" />
              <span className="text-sm text-neutral-700">
                Patient has given verbal/written consent to be screened and for data to be stored securely as per <strong>DPDP Act 2023</strong>. Audio consent recorded? <span className="text-teal-600 underline cursor-pointer">Record now</span>
              </span>
            </label>
          </div>
        </div>

        <button
          onClick={() => { setStep('capture'); simulateQualityCheck(); }}
          className="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-xl py-4 font-bold text-base flex items-center justify-center gap-2 transition-colors shadow-md"
        >
          {selectedOption?.input === 'camera' ? <Camera className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          Start {selectedOption?.label} Screening
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    );
  }

  if (step === 'capture' && instructions) {
    return (
      <div className="max-w-2xl mx-auto p-6 space-y-4">
        <div className="flex items-center justify-between">
          <button onClick={() => setStep('patient')} className="p-2 rounded-lg hover:bg-neutral-100">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-1">
            {['select', 'patient', 'capture', 'result'].map((s, i) => (
              <div key={s} className={`h-1.5 rounded-full transition-all ${i <= 2 ? 'bg-teal-500 w-8' : 'bg-neutral-200 w-4'}`} />
            ))}
          </div>
          <button onClick={() => setShowVoiceGuide(!showVoiceGuide)} className="p-2 rounded-lg hover:bg-neutral-100">
            <Volume2 className={`w-5 h-5 ${showVoiceGuide ? 'text-teal-600' : 'text-neutral-500'}`} />
          </button>
        </div>

        <div>
          <h2 className="text-xl font-bold text-neutral-900">{instructions.title}</h2>
          <p className="text-sm text-neutral-500">Follow the guide for best results</p>
        </div>

        {/* Camera/Audio Preview */}
        <div className="relative bg-neutral-900 rounded-2xl overflow-hidden aspect-[4/3] flex items-center justify-center">
          {selectedOption?.input === 'audio' ? (
            <div className="flex flex-col items-center gap-4">
              <div className={`w-24 h-24 rounded-full border-4 flex items-center justify-center transition-all ${
                isRecording ? 'border-red-500 bg-red-500/10 animate-pulse' : 'border-neutral-600 bg-neutral-800'
              }`}>
                <Mic className={`w-10 h-10 ${isRecording ? 'text-red-400' : 'text-neutral-400'}`} />
              </div>
              {isRecording && (
                <div className="flex gap-1">
                  {[1,2,3,4,5,6,7,8].map(i => (
                    <div key={i} className="w-1 bg-red-400 rounded-full animate-bounce" style={{ height: `${Math.random() * 24 + 8}px`, animationDelay: `${i * 0.1}s` }} />
                  ))}
                </div>
              )}
              <p className="text-neutral-400 text-sm">{isRecording ? 'Recording... keep quiet' : 'Ready to record'}</p>
            </div>
          ) : (
            <>
              {/* Simulated camera view */}
              <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 via-neutral-700 to-neutral-800 opacity-80" />

              {/* Overlay guides */}
              {instructions.overlayType === 'oval' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className={`w-48 h-32 border-4 rounded-full transition-colors ${captureQuality === 'good' ? 'border-emerald-400' : 'border-white/50'}`} />
                </div>
              )}
              {instructions.overlayType === 'circle' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className={`w-40 h-40 border-4 rounded-full transition-colors ${captureQuality === 'good' ? 'border-emerald-400' : 'border-white/50'}`}>
                    <Crosshair className="w-full h-full text-white/20 p-8" />
                  </div>
                </div>
              )}
              {instructions.overlayType === 'square' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className={`w-48 h-48 border-4 rounded-xl transition-colors ${captureQuality === 'good' ? 'border-emerald-400' : 'border-white/50'}`} />
                </div>
              )}
              {['arm', 'oval', 'circle', 'square'].includes(instructions.overlayType) && (
                <div className="absolute top-3 right-3 flex items-center gap-2">
                  <ZoomIn className="w-4 h-4 text-white/70" />
                  <RotateCcw className="w-4 h-4 text-white/70" />
                </div>
              )}

              {/* Quality Indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                <div className={`px-4 py-1.5 rounded-full text-sm font-semibold ${
                  captureQuality === 'good' ? 'bg-emerald-500 text-white' : 'bg-neutral-700 text-neutral-300'
                }`}>
                  {captureQuality === 'good' ? '✓ Good — Hold still' : 'Adjust position...'}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Voice guide */}
        {showVoiceGuide && (
          <div className="bg-purple-50 border border-purple-100 rounded-xl p-3 flex items-center gap-3">
            <Volume2 className="w-4 h-4 text-purple-500 flex-shrink-0" />
            <p className="text-sm text-purple-700 italic">"नीचे की पलक को धीरे से खींचें। गोले को अंदर रखें।"</p>
          </div>
        )}

        {/* Instructions */}
        <div className="bg-white border border-neutral-200 rounded-xl p-4 space-y-2">
          {instructions.steps.map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5 ${
                i === 0 ? 'bg-teal-500 text-white' : 'bg-neutral-100 text-neutral-500'
              }`}>
                {i + 1}
              </div>
              <p className={`text-sm ${i === 0 ? 'text-neutral-800 font-medium' : 'text-neutral-500'}`}>{step}</p>
            </div>
          ))}
        </div>

        <button
          onClick={handleCapture}
          disabled={captureQuality !== 'good' && selectedOption?.input !== 'audio'}
          className={`w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 transition-all shadow-md ${
            captureQuality === 'good' || selectedOption?.input === 'audio'
              ? 'bg-teal-600 hover:bg-teal-700 text-white'
              : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
          }`}
        >
          {selectedOption?.input === 'audio' ? (
            <><Mic className="w-5 h-5" /> {isRecording ? 'Recording...' : 'Start Recording'}</>
          ) : (
            <><Camera className="w-5 h-5" /> Capture Photo</>
          )}
        </button>
      </div>
    );
  }

  if (step === 'processing') {
    return (
      <div className="max-w-md mx-auto p-6 flex flex-col items-center justify-center min-h-96 space-y-6">
        <div className="relative w-24 h-24">
          <div className="absolute inset-0 border-4 border-teal-100 rounded-full" />
          <div className="absolute inset-0 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-teal-600 font-bold font-mono text-sm">{Math.round(processingProgress)}%</span>
          </div>
        </div>
        <div className="text-center">
          <p className="text-xl font-bold text-neutral-800">Analyzing...</p>
          <p className="text-sm text-neutral-500 mt-1">On-device AI inference running</p>
        </div>
        <div className="w-full bg-neutral-100 rounded-full h-2">
          <div className="bg-teal-500 h-2 rounded-full transition-all duration-300" style={{ width: `${Math.min(processingProgress, 100)}%` }} />
        </div>
        <div className="text-xs text-neutral-400 space-y-1 text-center">
          <p>✓ Image preprocessing complete</p>
          <p className={processingProgress > 40 ? 'text-neutral-600' : ''}>
            {processingProgress > 40 ? '✓' : '⟳'} Running {selectedOption?.model?.split(' ')[0]} inference
          </p>
          <p className={processingProgress > 80 ? 'text-neutral-600' : ''}>
            {processingProgress > 80 ? '✓' : '⟳'} Computing Grad-CAM explanation
          </p>
        </div>
        <p className="text-xs text-neutral-400 bg-neutral-50 px-3 py-1 rounded-full font-mono">
          🔒 AES-256 encrypted · Not sent to cloud
        </p>
      </div>
    );
  }

  if (step === 'result' && result) {
    const riskColors = {
      low: { bg: 'bg-emerald-50', border: 'border-emerald-200', heading: 'text-emerald-800' },
      medium: { bg: 'bg-amber-50', border: 'border-amber-200', heading: 'text-amber-800' },
      high: { bg: 'bg-red-50', border: 'border-red-200', heading: 'text-red-800' },
    };
    const rc = riskColors[result.riskLevel];

    return (
      <div className="max-w-2xl mx-auto p-6 space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-neutral-900">Screening Result</h2>
          <button className="p-2 rounded-lg hover:bg-neutral-100" onClick={() => setShowVoiceGuide(!showVoiceGuide)}>
            <Volume2 className={`w-5 h-5 ${showVoiceGuide ? 'text-teal-600' : 'text-neutral-500'}`} />
          </button>
        </div>

        {showVoiceGuide && (
          <div className="bg-purple-50 border border-purple-100 rounded-xl p-3 flex items-center gap-3">
            <Volume2 className="w-4 h-4 text-purple-500 flex-shrink-0 animate-pulse" />
            <p className="text-sm text-purple-700 italic">🔊 Reading result aloud in Hindi...</p>
          </div>
        )}

        {/* Risk Banner */}
        <div className={`${rc.bg} ${rc.border} border-2 rounded-2xl p-5 text-center ${result.riskLevel === 'high' ? 'animate-pulse' : ''}`}>
          <RiskBadge level={result.riskLevel} size="lg" pulse={result.riskLevel === 'high'} />
          <p className={`text-xl font-bold mt-3 ${rc.heading}`}>{result.primaryLabel}</p>
          {result.metricValue && (
            <div className="mt-3">
              <span className="text-4xl font-bold text-neutral-800 font-mono">{result.metricValue}</span>
              <span className="text-lg text-neutral-600 ml-1">{result.metricUnit}</span>
            </div>
          )}
        </div>

        {/* Confidence */}
        <div className="bg-white border border-neutral-200 rounded-xl p-4">
          <ConfidenceBar value={result.confidence} />
          <div className="flex items-center justify-between mt-3 text-xs text-neutral-500">
            <span>Model: {selectedOption?.model}</span>
            <span className="font-mono">{result.processingTimeMs}ms</span>
          </div>
        </div>

        {/* Explanation */}
        <div className="bg-white border border-neutral-200 rounded-xl p-4">
          <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-2">What This Means</p>
          <p className="text-sm text-neutral-700 leading-relaxed">{result.explanation}</p>
          <button className="mt-3 flex items-center gap-2 text-xs text-teal-600 font-medium">
            <Volume2 className="w-3.5 h-3.5" /> Tap to hear in Hindi / தமிழ்
          </button>
        </div>

        {/* Doctor Review Notice */}
        {result.riskLevel === 'high' && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">
              <strong>Doctor Review Required.</strong> This case will be flagged for Dr. Anand Kumar (PHC Kotagiri) to review before any clinical action. Confidence: {Math.round(result.confidence * 100)}%
            </p>
          </div>
        )}

        {/* Disclaimer */}
        <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-3">
          <p className="text-xs text-neutral-500">
            ⚕️ <strong>Screening Tool Disclaimer:</strong> This is not a clinical diagnosis. Results are generated by AI and must be reviewed by a qualified healthcare professional. For emergency conditions, contact your nearest PHC immediately.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          {result.riskLevel !== 'low' && (
            <button className="w-full bg-red-600 hover:bg-red-700 text-white rounded-xl py-4 font-bold text-base flex items-center justify-center gap-2 transition-colors shadow-md">
              <AlertTriangle className="w-5 h-5" /> Create Referral to PHC
            </button>
          )}
          <button
            onClick={() => { setStep('select'); setSelectedDisease(null); setResult(null); }}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-xl py-3 font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <CheckCircle className="w-4 h-4" /> Save & Next Patient
          </button>
          <button
            onClick={() => { setStep('capture'); setCaptureQuality('adjusting'); simulateQualityCheck(); }}
            className="w-full border border-neutral-200 text-neutral-600 hover:bg-neutral-50 rounded-xl py-3 font-medium text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <RefreshCw className="w-4 h-4" /> Retake Photo
          </button>
        </div>
      </div>
    );
  }

  return null;
}
