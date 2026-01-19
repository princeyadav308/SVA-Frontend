import { Sidebar } from './Sidebar';
import { TopNavbar } from './TopNavbar';
import { Ship, AlertTriangle, CheckCircle, TrendingUp, TrendingDown, Radio, Activity } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

const alertTrendData = [
  { day: 'Mon', alerts: 8 },
  { day: 'Tue', alerts: 12 },
  { day: 'Wed', alerts: 9 },
  { day: 'Thu', alerts: 15 },
  { day: 'Fri', alerts: 11 },
  { day: 'Sat', alerts: 7 },
  { day: 'Sun', alerts: 10 },
];

const recentAlerts = [
  { id: 1, type: 'PPE Violation', vessel: 'MV Boston', severity: 'critical', time: '2 min ago' },
  { id: 2, type: 'Oil Leak Detected', vessel: 'MV Boston', severity: 'warning', time: '15 min ago' },
  { id: 3, type: 'Restricted Area Entry', vessel: 'MV Atlantic Star', severity: 'warning', time: '1 hour ago' },
  { id: 4, type: 'High Wind Warning', vessel: 'MV Nordic Explorer', severity: 'info', time: '2 hours ago' },
  { id: 5, type: 'Equipment Check', vessel: 'MV Pacific Dawn', severity: 'info', time: '3 hours ago' },
];

const vessels = [
  { name: 'MV Pacific Dawn', lat: 45, lng: 35, status: 'normal' },
  { name: 'MV Atlantic Star', lat: 55, lng: 55, status: 'warning' },
  { name: 'MV Boston', lat: 35, lng: 65, status: 'critical' },
  { name: 'MV Nordic Explorer', lat: 65, lng: 45, status: 'normal' },
  { name: 'MV Southern Cross', lat: 25, lng: 75, status: 'normal' },
];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="h-screen w-screen flex flex-col bg-background overflow-hidden">
      <TopNavbar />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar currentPage="dashboard" onNavigate={onNavigate} />
        
        <div className="flex-1 overflow-auto p-6">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-foreground mb-2">Dashboard Overview</h1>
            <p className="text-muted-foreground">Real-time fleet monitoring and safety insights</p>
          </div>

          {/* Top Summary Cards */}
          <div className="grid grid-cols-3 gap-6 mb-6">
            {/* Fleet Overview */}
            <div className="glassmorphism p-6 rounded-xl hover:glow-effect transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Ship className="w-6 h-6 text-primary" />
                </div>
                <Badge className="bg-success/20 text-success">Active</Badge>
              </div>
              <h3 className="text-foreground mb-2">Fleet Overview</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Active Vessels</span>
                  <span className="text-success">24 / 24</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Offline</span>
                  <span className="text-muted-foreground">0</span>
                </div>
                <Progress value={100} className="h-2" />
              </div>
            </div>

            {/* Alerts Summary */}
            <div className="glassmorphism p-6 rounded-xl hover:glow-effect transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-warning/20 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-warning" />
                </div>
                <TrendingDown className="w-5 h-5 text-success" />
              </div>
              <h3 className="text-foreground mb-2">Alerts Today</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-destructive" />
                    <span className="text-sm text-muted-foreground">Critical</span>
                  </div>
                  <span className="text-destructive">3</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-warning" />
                    <span className="text-sm text-muted-foreground">Warning</span>
                  </div>
                  <span className="text-warning">8</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-sm text-muted-foreground">Info</span>
                  </div>
                  <span className="text-primary">15</span>
                </div>
              </div>
            </div>

            {/* Compliance Score */}
            <div className="glassmorphism p-6 rounded-xl hover:glow-effect transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-success/20 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-success" />
                </div>
                <TrendingUp className="w-5 h-5 text-success" />
              </div>
              <h3 className="text-foreground mb-2">PPE Compliance</h3>
              <div className="flex items-center gap-4">
                <div className="relative w-24 h-24">
                  <svg className="transform -rotate-90 w-24 h-24">
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="rgba(0, 184, 212, 0.2)"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="#00e676"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 40 * 0.981} ${2 * Math.PI * 40}`}
                      strokeLinecap="round"
                      className="glow-effect"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-success">98.1%</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Fleet Average</p>
                  <Badge className="bg-success/20 text-success">+1.2%</Badge>
                  <p className="text-xs text-muted-foreground mt-1">vs last week</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map & Alerts Section */}
          <div className="grid grid-cols-3 gap-6 mb-6">
            {/* Interactive Map */}
            <div className="col-span-2 glassmorphism p-6 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-foreground">Global Fleet Map</h3>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-success" />
                    <span className="text-xs text-muted-foreground">Normal</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-warning" />
                    <span className="text-xs text-muted-foreground">Warning</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-destructive" />
                    <span className="text-xs text-muted-foreground">Critical</span>
                  </div>
                </div>
              </div>
              
              <div className="relative h-96 bg-gradient-to-br from-background to-primary/5 rounded-lg overflow-hidden border border-primary/20">
                {/* Map Grid */}
                <div className="absolute inset-0">
                  <div className="absolute inset-0" style={{
                    backgroundImage: `
                      linear-gradient(rgba(0, 184, 212, 0.1) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(0, 184, 212, 0.1) 1px, transparent 1px)
                    `,
                    backgroundSize: '50px 50px'
                  }} />
                </div>

                {/* Vessel Markers */}
                {vessels.map((vessel, i) => (
                  <div
                    key={i}
                    className="absolute cursor-pointer group"
                    style={{
                      left: `${(vessel.lng / 90) * 50}%`,
                      top: `${(90 - vessel.lat) / 90 * 100}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                  >
                    <div className={`relative w-4 h-4 rounded-full ${
                      vessel.status === 'critical' ? 'bg-destructive animate-pulse' :
                      vessel.status === 'warning' ? 'bg-warning' :
                      'bg-success'
                    } glow-effect`}>
                      <div className={`absolute inset-0 rounded-full animate-ping ${
                        vessel.status === 'critical' ? 'bg-destructive' :
                        vessel.status === 'warning' ? 'bg-warning' :
                        'bg-success'
                      } opacity-75`} />
                    </div>
                    
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 glassmorphism rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                      <p className="text-sm text-foreground">{vessel.name}</p>
                      <p className="text-xs text-muted-foreground capitalize">{vessel.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Alerts Feed */}
            <div className="glassmorphism p-6 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-foreground">Recent Alerts</h3>
                <Button variant="ghost" size="sm" onClick={() => onNavigate('alerts')}>
                  View All
                </Button>
              </div>
              
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {recentAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`p-3 rounded-lg border-l-4 cursor-pointer hover:bg-muted/30 transition-colors ${
                      alert.severity === 'critical' ? 'border-destructive bg-destructive/5' :
                      alert.severity === 'warning' ? 'border-warning bg-warning/5' :
                      'border-primary bg-primary/5'
                    }`}
                    onClick={() => onNavigate('alerts')}
                  >
                    <div className="flex items-start justify-between mb-1">
                      <p className="text-sm text-foreground">{alert.type}</p>
                      <Badge className={
                        alert.severity === 'critical' ? 'bg-destructive/20 text-destructive' :
                        alert.severity === 'warning' ? 'bg-warning/20 text-warning' :
                        'bg-primary/20 text-primary'
                      }>
                        {alert.severity}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-1">{alert.vessel}</p>
                    <p className="text-xs text-muted-foreground">{alert.time}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="grid grid-cols-3 gap-6">
            {/* Alert Trend Chart */}
            <div className="col-span-2 glassmorphism p-6 rounded-xl">
              <h3 className="text-foreground mb-4">Alert Trend (Last 7 Days)</h3>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={alertTrendData}>
                  <defs>
                    <linearGradient id="alertGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00b8d4" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00b8d4" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 184, 212, 0.1)" />
                  <XAxis dataKey="day" stroke="rgba(225, 245, 254, 0.6)" />
                  <YAxis stroke="rgba(225, 245, 254, 0.6)" />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'rgba(15, 35, 65, 0.95)',
                      border: '1px solid rgba(0, 184, 212, 0.2)',
                      borderRadius: '8px',
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="alerts" 
                    stroke="#00b8d4" 
                    strokeWidth={3}
                    fill="url(#alertGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* System Health */}
            <div className="glassmorphism p-6 rounded-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-success/20 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-success" />
                </div>
                <h3 className="text-foreground">System Health</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-muted-foreground">Server Uptime</span>
                    <span className="text-success">99.8%</span>
                  </div>
                  <Progress value={99.8} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-muted-foreground">Edge Sync</span>
                    <span className="text-primary">45ms</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-xs text-muted-foreground">Optimal</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-muted-foreground">Connectivity</span>
                    <span className="text-success">Strong</span>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((bar) => (
                      <div
                        key={bar}
                        className="flex-1 bg-success rounded-sm"
                        style={{ height: `${bar * 4}px` }}
                      />
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-primary/20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Radio className="w-4 h-4 text-primary" />
                      <span className="text-sm text-muted-foreground">Data Stream</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                      <span className="text-xs text-success">Live</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
