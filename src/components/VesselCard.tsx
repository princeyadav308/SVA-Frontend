import { Ship, MapPin, Users, Wifi, AlertTriangle } from 'lucide-react';
import { Badge } from './ui/badge';

interface VesselCardProps {
  vessel: {
    id: string;
    name: string;
    status: 'normal' | 'warning' | 'critical';
    imo: string;
    location: string;
    crew: number;
    connectivity: string;
    alerts?: number;
  };
  onClick?: () => void;
}

export function VesselCard({ vessel, onClick }: VesselCardProps) {
  const statusColors = {
    normal: { bg: 'bg-success/20', text: 'text-success', border: 'border-success/30' },
    warning: { bg: 'bg-warning/20', text: 'text-warning', border: 'border-warning/30' },
    critical: { bg: 'bg-destructive/20', text: 'text-destructive', border: 'border-destructive/30' },
  };

  const colors = statusColors[vessel.status];

  return (
    <div
      className={`glassmorphism p-5 rounded-xl border-2 ${colors.border} hover:scale-[1.02] transition-all cursor-pointer`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center`}>
            <Ship className={`w-6 h-6 ${colors.text}`} />
          </div>
          <div>
            <h4 className="text-foreground">{vessel.name}</h4>
            <p className="text-xs text-muted-foreground">{vessel.imo}</p>
          </div>
        </div>
        <Badge className={`${colors.bg} ${colors.text} border-0 capitalize`}>
          {vessel.status}
        </Badge>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="w-4 h-4 text-muted-foreground" />
          <span className="text-foreground">{vessel.location}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Users className="w-4 h-4 text-muted-foreground" />
          <span className="text-foreground">{vessel.crew} crew members</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Wifi className="w-4 h-4 text-muted-foreground" />
          <span className="text-foreground">{vessel.connectivity}</span>
        </div>
        {vessel.alerts !== undefined && vessel.alerts > 0 && (
          <div className="flex items-center gap-2 text-sm">
            <AlertTriangle className="w-4 h-4 text-warning" />
            <span className="text-warning">{vessel.alerts} active alerts</span>
          </div>
        )}
      </div>
    </div>
  );
}
