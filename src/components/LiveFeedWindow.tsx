import { Video, Maximize2, Volume2, Camera, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

interface LiveFeedWindowProps {
  isVisible: boolean;
  onHide: () => void;
}

export function LiveFeedWindow({ isVisible, onHide }: LiveFeedWindowProps) {
  const [shouldRender, setShouldRender] = useState(isVisible);
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setShouldRender(true);
      setIsAnimatingOut(false);
      
      // Auto-hide after 10 seconds
      const timer = setTimeout(() => {
        handleAutoHide();
      }, 10000);

      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  const handleAutoHide = () => {
    setIsAnimatingOut(true);
    
    // Show toast notification
    toast('Preview removed — open from controls.', {
      duration: 4000,
      position: 'top-right',
      className: 'glassmorphism border border-primary/30',
    });

    // Wait for animation to complete before removing from DOM
    setTimeout(() => {
      setShouldRender(false);
      onHide();
      setIsAnimatingOut(false);
    }, 200); // Match animation duration
  };

  const handleManualClose = () => {
    setIsAnimatingOut(true);
    setTimeout(() => {
      setShouldRender(false);
      onHide();
      setIsAnimatingOut(false);
    }, 200);
  };

  if (!shouldRender) return null;

  return (
    <div 
      className={`absolute top-4 right-[420px] w-80 h-48 glassmorphism rounded-xl overflow-hidden border border-primary/30 z-20 transition-all duration-200 ${
        isAnimatingOut 
          ? 'opacity-0 translate-y-3' 
          : 'opacity-100 translate-y-0'
      }`}
      style={{
        animation: isVisible && !isAnimatingOut ? 'slideInFromTop 0.2s ease-out' : undefined
      }}
    >
      {/* Camera Feed */}
      <div className="relative h-full">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1660544282827-5e8533ef13a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGlwJTIwdmVzc2VsJTIwZGVja3xlbnwxfHx8fDE3NjIwOTY0MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)',
          }}
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />

        {/* Header */}
        <div className="absolute top-0 left-0 right-0 p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
            <span className="text-xs text-foreground">LIVE</span>
            <Camera className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Camera 01</span>
          </div>
          <div className="flex gap-2">
            <button className="p-1.5 rounded bg-background/50 hover:bg-background/70 transition-colors">
              <Volume2 className="w-3.5 h-3.5 text-foreground" />
            </button>
            <button className="p-1.5 rounded bg-background/50 hover:bg-background/70 transition-colors">
              <Maximize2 className="w-3.5 h-3.5 text-foreground" />
            </button>
            <button 
              onClick={handleManualClose}
              className="p-1.5 rounded bg-background/50 hover:bg-destructive/70 transition-colors"
              title="Close Preview"
            >
              <X className="w-3.5 h-3.5 text-foreground" />
            </button>
          </div>
        </div>

        {/* Footer Info */}
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <div className="text-xs text-foreground mb-1">MV Pacific Dawn - Deck View</div>
          <div className="text-xs text-muted-foreground">North Pacific • 2 Nov 2025 17:45:30 UTC</div>
        </div>

        {/* Scanning Indicator */}
        <div className="absolute left-3 top-1/2 -translate-y-1/2">
          <div className="flex items-center gap-2 px-2 py-1 rounded bg-success/20 border border-success/30">
            <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
            <span className="text-xs text-success">AI Monitoring</span>
          </div>
        </div>

        {/* Auto-hide Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-background/30">
          <div 
            className="h-full bg-primary/50"
            style={{
              animation: isVisible && !isAnimatingOut ? 'shrinkWidth 10s linear forwards' : undefined
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes slideInFromTop {
          from {
            opacity: 0;
            transform: translateY(-12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shrinkWidth {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }
      `}</style>
    </div>
  );
}
