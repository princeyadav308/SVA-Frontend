import { AlertTriangle, Flame, HardHat, UserX, CheckCircle, ExternalLink, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Alert {
  id: string;
  type: string;
  severity: 'normal' | 'warning' | 'critical';
  vesselName: string;
  timestamp: string;
  icon: any;
}

interface AlertPanelProps {
  alerts: Alert[];
  selectedVessel: any;
  onAlertClick: (alert: Alert) => void;
}

const alertData = [
  { time: '00:00', count: 2 },
  { time: '04:00', count: 1 },
  { time: '08:00', count: 5 },
  { time: '12:00', count: 3 },
  { time: '16:00', count: 7 },
  { time: '20:00', count: 4 },
  { time: '24:00', count: 2 },
];

export function AlertPanel({ alerts, selectedVessel, onAlertClick }: AlertPanelProps) {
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

  return (
    <div className="h-full w-96 glassmorphism flex flex-col">
      {/* Active Alerts Section */}
      <div className="p-4 border-b border-primary/20">
        <h3 className="text-foreground mb-1">Active Alerts</h3>
        <p className="text-sm text-muted-foreground">{alerts.length} alerts require attention</p>
      </div>

      {/* Alert List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {alerts.map((alert) => {
          const Icon = alert.icon;
          return (
            <div
              key={alert.id}
              className={`p-4 rounded-lg ${severityStyles[alert.severity]} transition-all hover:scale-[1.02] cursor-pointer`}
              onClick={() => onAlertClick(alert)}
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  alert.severity === 'critical' ? 'bg-destructive/20' :
                  alert.severity === 'warning' ? 'bg-warning/20' :
                  'bg-success/20'
                }`}>
                  <Icon className={`w-5 h-5 ${
                    alert.severity === 'critical' ? 'text-destructive' :
                    alert.severity === 'warning' ? 'text-warning' :
                    'text-success'
                  }`} />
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
        })}
      </div>

      {/* Vessel Info Section */}
      {selectedVessel && (
        <div className="p-4 border-t border-primary/20 space-y-4">
          <div>
            <h3 className="text-foreground mb-3">Vessel Info</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Vessel Name</span>
                <span className="text-sm text-foreground">{selectedVessel.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">IMO Number</span>
                <span className="text-sm text-foreground">{selectedVessel.imo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Location</span>
                <span className="text-sm text-foreground">{selectedVessel.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Crew Count</span>
                <span className="text-sm text-foreground">{selectedVessel.crew}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Connectivity</span>
                <span className="text-sm text-success flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-success" />
                  {selectedVessel.connectivity}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Last Sync</span>
                <span className="text-sm text-foreground">{selectedVessel.lastSync}</span>
              </div>
            </div>
          </div>

          {/* Alert Frequency Chart */}
          <div>
            <h4 className="text-sm text-muted-foreground mb-3">Alert Frequency (24h)</h4>
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={alertData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 184, 212, 0.1)" />
                  <XAxis 
                    dataKey="time" 
                    stroke="rgba(225, 245, 254, 0.6)" 
                    tick={{ fontSize: 10 }}
                  />
                  <YAxis 
                    stroke="rgba(225, 245, 254, 0.6)" 
                    tick={{ fontSize: 10 }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(15, 35, 65, 0.95)',
                      border: '1px solid rgba(0, 184, 212, 0.2)',
                      borderRadius: '8px',
                      color: '#e1f5fe'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="count" 
                    stroke="#00b8d4" 
                    strokeWidth={2}
                    dot={{ fill: '#00b8d4', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
