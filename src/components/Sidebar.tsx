import { Ship, Radio, Bell, Anchor, FileText, BarChart3, Settings, Gauge } from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Gauge },
    { id: 'live-feed', label: 'Live Feed', icon: Radio },
    { id: 'alerts', label: 'Alerts', icon: Bell },
    { id: 'vessels', label: 'Vessels', icon: Ship },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="h-full w-64 glassmorphism flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-primary/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-[#0097b2] flex items-center justify-center glow-effect">
            <Anchor className="w-6 h-6 text-background" />
          </div>
          <div>
            <h1 className="text-primary tracking-wider">Samudranatra</h1>
            <p className="text-xs text-muted-foreground">Vessel Vision</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-primary/20 text-primary glow-effect border border-primary/30'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Fleet Status Widget */}
      <div className="p-4 m-4 rounded-lg bg-gradient-to-br from-primary/10 to-transparent border border-primary/20">
        <h4 className="text-primary mb-3">Fleet Status</h4>
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Active Vessels</span>
            <span className="text-success">24</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Alerts Today</span>
            <span className="text-warning">12</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Connection</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-sm text-success">Strong</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
