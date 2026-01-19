import { ArrowLeft, Download, Calendar, Filter, TrendingUp, TrendingDown, FileText } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface ReportsPageProps {
  onBack: () => void;
}

const complianceData = [
  { month: 'May', score: 94.2 },
  { month: 'Jun', score: 95.8 },
  { month: 'Jul', score: 93.5 },
  { month: 'Aug', score: 96.1 },
  { month: 'Sep', score: 97.3 },
  { month: 'Oct', score: 96.8 },
  { month: 'Nov', score: 98.1 },
];

const uptimeData = [
  { week: 'Week 1', uptime: 99.2 },
  { week: 'Week 2', uptime: 98.8 },
  { week: 'Week 3', uptime: 99.5 },
  { week: 'Week 4', uptime: 99.1 },
];

const alertsByVessel = [
  { vessel: 'MV Pacific Dawn', alerts: 24 },
  { vessel: 'MV Atlantic Star', alerts: 18 },
  { vessel: 'MV Boston', alerts: 32 },
  { vessel: 'MV Nordic Explorer', alerts: 15 },
  { vessel: 'MV Southern Cross', alerts: 21 },
];

const incidentsByType = [
  { type: 'PPE Violation', count: 45, trend: '+12%' },
  { type: 'Restricted Area', count: 32, trend: '-5%' },
  { type: 'Fire/Smoke', count: 8, trend: '-20%' },
  { type: 'Man Overboard', count: 2, trend: '0%' },
  { type: 'Equipment Issue', count: 18, trend: '+8%' },
];

export function ReportsPage({ onBack }: ReportsPageProps) {
  return (
    <div className="h-screen w-screen flex flex-col bg-background">
      {/* Header */}
      <div className="glassmorphism border-b border-primary/20 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div className="h-8 w-px bg-border" />
            <div>
              <h1 className="text-foreground">Reports & Analytics</h1>
              <p className="text-sm text-muted-foreground">Fleet-wide performance and compliance metrics</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Calendar className="w-4 h-4 mr-2" />
              Date Range
            </Button>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button className="bg-primary hover:bg-primary/90">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-4 gap-4">
          <div className="glassmorphism p-4 rounded-lg border border-success/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Fleet Compliance</span>
              <TrendingUp className="w-4 h-4 text-success" />
            </div>
            <p className="text-foreground mb-1">98.1%</p>
            <div className="flex items-center gap-2">
              <Badge className="bg-success/20 text-success text-xs">+1.3%</Badge>
              <span className="text-xs text-muted-foreground">vs last month</span>
            </div>
          </div>

          <div className="glassmorphism p-4 rounded-lg border border-primary/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">System Uptime</span>
              <TrendingUp className="w-4 h-4 text-primary" />
            </div>
            <p className="text-foreground mb-1">99.2%</p>
            <div className="flex items-center gap-2">
              <Badge className="bg-primary/20 text-primary text-xs">+0.4%</Badge>
              <span className="text-xs text-muted-foreground">vs last month</span>
            </div>
          </div>

          <div className="glassmorphism p-4 rounded-lg border border-warning/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Total Alerts</span>
              <TrendingDown className="w-4 h-4 text-warning" />
            </div>
            <p className="text-foreground mb-1">110</p>
            <div className="flex items-center gap-2">
              <Badge className="bg-warning/20 text-warning text-xs">-8%</Badge>
              <span className="text-xs text-muted-foreground">vs last month</span>
            </div>
          </div>

          <div className="glassmorphism p-4 rounded-lg border border-destructive/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Critical Incidents</span>
              <TrendingDown className="w-4 h-4 text-destructive" />
            </div>
            <p className="text-foreground mb-1">8</p>
            <div className="flex items-center gap-2">
              <Badge className="bg-destructive/20 text-destructive text-xs">-20%</Badge>
              <span className="text-xs text-muted-foreground">vs last month</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6 space-y-6">
        {/* Compliance Score Trend */}
        <div className="glassmorphism p-6 rounded-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-foreground mb-1">Fleet Compliance Score Trend</h3>
              <p className="text-sm text-muted-foreground">6-month compliance tracking across all vessels</p>
            </div>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={complianceData}>
              <defs>
                <linearGradient id="complianceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00e676" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#00e676" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 184, 212, 0.1)" />
              <XAxis dataKey="month" stroke="rgba(225, 245, 254, 0.6)" />
              <YAxis 
                stroke="rgba(225, 245, 254, 0.6)" 
                domain={[90, 100]}
                ticks={[90, 92, 94, 96, 98, 100]}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgba(15, 35, 65, 0.95)',
                  border: '1px solid rgba(0, 184, 212, 0.2)',
                  borderRadius: '8px',
                }}
              />
              <Area 
                type="monotone" 
                dataKey="score" 
                stroke="#00e676" 
                strokeWidth={3}
                fill="url(#complianceGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-2 gap-6">
          {/* Vessel Uptime */}
          <div className="glassmorphism p-6 rounded-xl">
            <h3 className="text-foreground mb-4">System Uptime (Last 4 Weeks)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={uptimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 184, 212, 0.1)" />
                <XAxis dataKey="week" stroke="rgba(225, 245, 254, 0.6)" />
                <YAxis 
                  stroke="rgba(225, 245, 254, 0.6)"
                  domain={[98, 100]}
                  ticks={[98, 98.5, 99, 99.5, 100]}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(15, 35, 65, 0.95)',
                    border: '1px solid rgba(0, 184, 212, 0.2)',
                    borderRadius: '8px',
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="uptime" 
                  stroke="#00b8d4" 
                  strokeWidth={3}
                  dot={{ fill: '#00b8d4', r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Alerts by Vessel */}
          <div className="glassmorphism p-6 rounded-xl">
            <h3 className="text-foreground mb-4">Alerts by Vessel (Last 30 Days)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={alertsByVessel} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 184, 212, 0.1)" />
                <XAxis type="number" stroke="rgba(225, 245, 254, 0.6)" />
                <YAxis type="category" dataKey="vessel" stroke="rgba(225, 245, 254, 0.6)" width={120} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(15, 35, 65, 0.95)',
                    border: '1px solid rgba(0, 184, 212, 0.2)',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="alerts" fill="#ffd740" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Incident Breakdown */}
        <div className="glassmorphism p-6 rounded-xl">
          <h3 className="text-foreground mb-4">Incident Breakdown by Type</h3>
          <div className="space-y-3">
            {incidentsByType.map((incident, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-foreground">{incident.type}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-foreground">{incident.count} incidents</span>
                      <Badge className={
                        incident.trend.startsWith('+') ? 'bg-warning/20 text-warning' :
                        incident.trend.startsWith('-') ? 'bg-success/20 text-success' :
                        'bg-muted text-muted-foreground'
                      }>
                        {incident.trend}
                      </Badge>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-background/50 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${(incident.count / 50) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Report Templates */}
        <div className="glassmorphism p-6 rounded-xl">
          <h3 className="text-foreground mb-4">Quick Report Templates</h3>
          <div className="grid grid-cols-3 gap-4">
            {[
              { name: 'Monthly Compliance Report', desc: 'Comprehensive compliance metrics', icon: FileText },
              { name: 'Incident Summary', desc: 'Detailed incident breakdown', icon: FileText },
              { name: 'Vessel Performance', desc: 'Individual vessel analytics', icon: FileText },
            ].map((template, i) => (
              <div key={i} className="p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer">
                <template.icon className="w-8 h-8 text-primary mb-3" />
                <h4 className="text-foreground mb-1">{template.name}</h4>
                <p className="text-sm text-muted-foreground mb-3">{template.desc}</p>
                <Button variant="outline" size="sm" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Generate
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
