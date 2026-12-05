import {
  Award,
  Briefcase,
  Building2,
  Calculator,
  Compass,
  Cpu,
  FileCheck2,
  FolderKanban,
  Globe,
  HardHat,
  Landmark,
  Lightbulb,
  SearchCheck,
  ShieldCheck,
  Store,
  Target,
  TrendingUp,
  Truck,
  Users,
  Zap,
} from 'lucide-react';
import { IndustryIconKey } from '../data/industries';
import { ServiceIconKey } from '../data/services';

export function ServiceIcon({
  iconKey,
  className = 'w-6 h-6',
}: {
  iconKey: ServiceIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case 'briefcase':
      return <Briefcase className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'fileCheck':
      return <FileCheck2 className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'users':
      return <Users className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'calculator':
      return <Calculator className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'searchCheck':
      return <SearchCheck className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'trendingUp':
      return <TrendingUp className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'folderKanban':
      return <FolderKanban className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function IndustryIcon({
  iconKey,
  className = 'w-6 h-6',
}: {
  iconKey: IndustryIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case 'hotel':
      return <Building2 className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'globeHeart':
      return <Globe className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'landmark':
      return <Landmark className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'zap':
      return <Zap className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'truck':
      return <Truck className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'hardHat':
      return <HardHat className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'store':
      return <Store className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function ValueIcon({
  iconKey,
  className = 'w-7 h-7',
}: {
  iconKey: 'target' | 'shield' | 'lightbulb' | 'resilience' | 'award';
  className?: string;
}) {
  switch (iconKey) {
    case 'target':
      return <Target className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'resilience':
      return <Compass className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'award':
      return <Award className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
}
