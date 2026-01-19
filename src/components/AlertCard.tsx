import { Clock, CheckCircle, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';

interface AlertCardProps {
  alert: {
    id: string;
    type: string;
    severity: 'normal' | 'warning' | 'critical';
    vesselName: string;
    timestamp: string;
    icon: any;
  };
  onClick?: () => void;
}

export function AlertCard({ alert, onClick }: AlertCardProps) {
  const Icon = alert.icon;
  
  const severityStyles = {
    critical: 'alert-critical',
    warning: 'alert-warning',
    normal: 'alert-normal',
  };

  const severityIcons = {
    critical: '🔴',
    warning: '🟡',
    normal: '🟢',
  };

  const severityColors = {
    critical: { bg: 'bg-destructive/20', text: 'text-destructive' },
    warning: { bg: 'bg-warning/20', text: 'text-warning' },
    normal: { bg: 'bg-success/20', text: 'text-success' },
  };

  const colors = severityColors[alert.severity];

  return (
    <div
      className={`p-4 rounded-lg ${severityStyles[alert.severity]} transition-all hover:scale-[1.02] cursor-pointer`}
      onClick={onClick}
    >
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colors.bg}`}>
          <Icon className={`w-5 h-5 ${colors.text}`} />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span>{severityIcons[alert.severity]}</span>
            <h4 className="text-foreground truncate">{alert.type}</h4>
          </div>
          <p className="text-sm text-muted-foreground mb-2">{alert.vesselName}</p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>{alert.timestamp}</span>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mt-3">
        <Button size="sm" variant="outline" className="flex-1 text-xs">
          <CheckCircle className="w-3 h-3 mr-1" />
          Acknowledge
        </Button>
        <Button size="sm" variant="outline" className="text-xs">
          <ExternalLink className="w-3 h-3" />
        </Button>
      </div>
    </div>
  );
}
