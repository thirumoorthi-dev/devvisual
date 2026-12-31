import {
  Atom,
  Code2,
  Database,
  Globe,
  Layers,
  Smartphone,
} from 'lucide-react';

interface ModuleIconProps {
  name: string;
  className?: string;
  style?: React.CSSProperties;
}

export function ModuleIcon({ name, className = 'w-5 h-5', style }: ModuleIconProps) {
  switch (name) {
    case 'Code2':
      return <Code2 className={className} style={style} />;
    case 'Atom':
      return <Atom className={className} style={style} />;
    case 'Layers':
      return <Layers className={className} style={style} />;
    case 'Globe':
      return <Globe className={className} style={style} />;
    case 'Smartphone':
      return <Smartphone className={className} style={style} />;
    case 'Database':
      return <Database className={className} style={style} />;
    default:
      return <Code2 className={className} style={style} />;
  }
}
