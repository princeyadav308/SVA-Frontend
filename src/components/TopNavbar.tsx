import { Search, Bell, User, CheckCircle } from 'lucide-react';
import { Badge } from './ui/badge';

export function TopNavbar() {
  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="h-16 glassmorphism border-b border-primary/20 flex items-center justify-between px-6">
      {/* Search Bar */}
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search vessels by name, ID, or region..."
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-input-background border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-foreground placeholder:text-muted-foreground"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">
        {/* Date & Time */}
        <div className="text-right">
          <div className="text-sm text-foreground">{currentTime}</div>
          <div className="text-xs text-muted-foreground">{currentDate}</div>
        </div>

        {/* System Health */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/20 border border-success/30">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-xs text-success">System Online</span>
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-muted transition-colors">
          <Bell className="w-5 h-5 text-foreground" />
          <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-destructive text-xs">
            7
          </Badge>
        </button>

        {/* User Profile */}
        <button className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted transition-colors">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-[#0097b2] flex items-center justify-center">
            <User className="w-4 h-4 text-background" />
          </div>
        </button>
      </div>
    </div>
  );
}
