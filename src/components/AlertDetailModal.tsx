import { X, MapPin, Camera, Clock, User, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import oilLeakImage from 'figma:asset/c0416c46ad275da09868cbc28cf9e573fe9d72e6.png';

interface AlertDetailModalProps {
  alert: any;
  onClose: () => void;
}

export function AlertDetailModal({ alert, onClose }: AlertDetailModalProps) {
  if (!alert) return null;

  const Icon = alert.icon;
  const isOilLeak = alert.type === 'Oil Leak Detected';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="w-full max-w-2xl glassmorphism rounded-2xl border-2 border-primary/30 overflow-hidden">
        {/* Header */}
        <div className={`p-6 border-b ${
          alert.severity === 'critical' ? 'border-destructive/30 bg-destructive/10' :
          alert.severity === 'warning' ? 'border-warning/30 bg-warning/10' :
          'border-success/30 bg-success/10'
        }`}>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                alert.severity === 'critical' ? 'bg-destructive/20' :
                alert.severity === 'warning' ? 'bg-warning/20' :
                'bg-success/20'
              }`}>
                <Icon className={`w-7 h-7 ${
                  alert.severity === 'critical' ? 'text-destructive' :
                  alert.severity === 'warning' ? 'text-warning' :
                  'text-success'
                }`} />
              </div>
              <div>
                <h2 className="text-foreground mb-1">{alert.type}</h2>
                <p className="text-muted-foreground">{alert.vesselName}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <X className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Alert Image */}
          <div className="relative rounded-xl overflow-hidden h-64 bg-background/50">
            {isOilLeak ? (
              <img 
                src={oilLeakImage}
                alt="Oil leak detection"
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1660544282827-5e8533ef13a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGlwJTIwdmVzc2VsJTIwZGVja3xlbnwxfHx8fDE3NjIwOTY0MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)',
                }}
              />
            )}
            <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-destructive/90 text-white text-sm">
              {isOilLeak ? 'Environmental Alert: Oil Spill Detected' : 'Violation Detected'}
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <div className="glassmorphism p-3 rounded-lg">
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <Camera className="w-4 h-4" />
                  <span>{isOilLeak ? 'CAM 07' : 'Camera 02 - Deck View'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Alert Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Clock className="w-4 h-4" />
                <span className="text-sm">Timestamp</span>
              </div>
              <p className="text-foreground">{alert.timestamp}</p>
              <p className="text-sm text-muted-foreground">2 Nov 2025 15:32 UTC</p>
            </div>

            <div className="p-4 rounded-lg bg-muted/50">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">GPS Coordinates</span>
              </div>
              <p className="text-foreground">17°41'23"N</p>
              <p className="text-sm text-muted-foreground">87°05'12"W</p>
            </div>

            <div className="p-4 rounded-lg bg-muted/50">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Camera className="w-4 h-4" />
                <span className="text-sm">Camera ID</span>
              </div>
              <p className="text-foreground">{isOilLeak ? 'CAM-07' : 'CAM-02-DECK'}</p>
              <p className="text-sm text-muted-foreground">{isOilLeak ? 'Port Side Camera' : 'Bow Deck Camera'}</p>
            </div>

            <div className="p-4 rounded-lg bg-muted/50">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <User className="w-4 h-4" />
                <span className="text-sm">Acknowledgment</span>
              </div>
              <p className="text-foreground">Pending Review</p>
              <p className="text-sm text-muted-foreground">Not acknowledged</p>
            </div>
          </div>

          {/* AI Analysis */}
          <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
            <h4 className="text-primary mb-2">AI Analysis</h4>
            <p className="text-sm text-foreground">
              {isOilLeak ? (
                <>Computer vision detected oil discharge into the ocean from port side of the vessel. 
                Confidence: 96%. Recommended action: Immediate containment protocol activation and environmental authorities notification.</>
              ) : (
                <>Computer vision detected a crew member without required Personal Protective Equipment (PPE) in a designated safety zone. 
                Confidence: 94%. Recommended action: Immediate supervisor notification and safety briefing.</>
              )}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 border-t border-primary/20 flex gap-3">
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Close
          </Button>
          <Button className="flex-1 bg-primary hover:bg-primary/90">
            <CheckCircle className="w-4 h-4 mr-2" />
            Mark as Resolved
          </Button>
        </div>
      </div>
    </div>
  );
}
