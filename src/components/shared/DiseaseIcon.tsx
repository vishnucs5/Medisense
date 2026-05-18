import type { DiseaseType } from '../../types';
import { Eye, Mic, Activity, Baby, Scan } from 'lucide-react';

interface DiseaseIconProps {
  type: DiseaseType;
  className?: string;
}

const icons: Record<DiseaseType, React.ComponentType<{ className?: string }>> = {
  anaemia: Activity,
  tb: Mic,
  retinopathy: Eye,
  malnutrition: Baby,
  skin: Scan,
};

const colors: Record<DiseaseType, string> = {
  anaemia: 'text-red-500',
  tb: 'text-purple-500',
  retinopathy: 'text-blue-500',
  malnutrition: 'text-orange-500',
  skin: 'text-teal-500',
};

export default function DiseaseIcon({ type, className = 'w-5 h-5' }: DiseaseIconProps) {
  const Icon = icons[type];
  return <Icon className={`${className} ${colors[type]}`} />;
}

export { colors as diseaseColors };
