import { Clock, Ship, AlertTriangle, CheckCircle, Camera, Bell } from 'lucide-react';

interface Event {
  id: string;
  type: 'alert' | 'check' | 'camera' | 'vessel';
  title: string;
  time: string;
  vessel: string;
  icon: any;
}

const events: Event[] = [
  { id: '1', type: 'alert', title: 'PPE Violation Detected', time: '2 min ago', vessel: 'MV Boston', icon: AlertTriangle },
  { id: '2', type: 'check', title: 'Safety Check Completed', time: '15 min ago', vessel: 'MV Pacific', icon: CheckCircle },
  { id: '3', type: 'camera', title: 'Camera 04 Reconnected', time: '28 min ago', vessel: 'MV Atlantic', icon: Camera },
  { id: '4', type: 'vessel', title: 'Vessel Entered Zone', time: '1 hr ago', vessel: 'MV Nordic', icon: Ship },
  { id: '5', type: 'alert', title: 'Fire Alarm Cleared', time: '2 hr ago', vessel: 'MV Boston', icon: Bell },
];

export function EventTimeline() {
  const typeColors = {
    alert: 'text-warning',
    check: 'text-success',
    camera: 'text-primary',
    vessel: 'text-foreground',
  };

  return (
    <div className="h-20 glassmorphism border-t border-primary/20 px-6 flex items-center gap-4">
      <div className="flex items-center gap-2 text-muted-foreground min-w-fit">
        <Clock className="w-4 h-4" />
        <span className="text-sm">Recent Events</span>
      </div>
      
      <div className="flex-1 overflow-x-auto">
        <div className="flex gap-4 pb-2">
          {events.map((event) => {
            const Icon = event.icon;
            return (
              <div
                key={event.id}
                className="min-w-[280px] flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
              >
                <div className="w-8 h-8 rounded-lg bg-background/50 flex items-center justify-center">
                  <Icon className={`w-4 h-4 ${typeColors[event.type]}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-foreground truncate">{event.title}</div>
                  <div className="text-xs text-muted-foreground">{event.vessel} • {event.time}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
