import { Ship, ArrowLeft, MapPin, Users, Wifi, Clock, Camera, AlertTriangle, BarChart3, Settings } from 'lucide-react';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface VesselDetailsPageProps {
  onBack: () => void;
}

const alertTrendData = [
  { date: 'Oct 27', alerts: 3 },
  { date: 'Oct 28', alerts: 5 },
  { date: 'Oct 29', alerts: 2 },
  { date: 'Oct 30', alerts: 7 },
  { date: 'Oct 31', alerts: 4 },
  { date: 'Nov 1', alerts: 6 },
  { date: 'Nov 2', alerts: 3 },
];

const alertTypeData = [
  { name: 'PPE Violation', value: 35, color: '#ff7043' },
  { name: 'Restricted Area', value: 25, color: '#ffd740' },
  { name: 'Fire/Smoke', value: 20, color: '#ff5722' },
  { name: 'Man Overboard', value: 10, color: '#f44336' },
  { name: 'Other', value: 10, color: '#00b8d4' },
];

const cameras = [
  { id: '1', name: 'Bow Deck Camera', status: 'online', location: 'Forward Deck' },
  { id: '2', name: 'Stern Camera', status: 'online', location: 'Aft Deck' },
  { id: '3', name: 'Engine Room', status: 'offline', location: 'Engine Room' },
  { id: '4', name: 'Bridge View', status: 'online', location: 'Bridge' },
  { id: '5', name: 'Cargo Hold 1', status: 'online', location: 'Cargo Area' },
  { id: '6', name: 'Cargo Hold 2', status: 'online', location: 'Cargo Area' },
];

const crewMembers = [
  { name: 'Capt. James Wilson', role: 'Captain', status: 'On Duty', hours: '4h 23m' },
  { name: 'Sarah Martinez', role: 'Chief Engineer', status: 'On Duty', hours: '4h 23m' },
  { name: 'Michael Chen', role: 'First Officer', status: 'Off Duty', hours: '0h 0m' },
  { name: 'Emily Johnson', role: 'Safety Officer', status: 'On Duty', hours: '4h 23m' },
  { name: 'David Brown', role: 'Deck Hand', status: 'On Duty', hours: '3h 45m' },
  { name: 'Lisa Anderson', role: 'Engineer', status: 'On Duty', hours: '4h 10m' },
];

export function VesselDetailsPage({ onBack }: VesselDetailsPageProps) {
  return (
    <div className="h-screen w-screen flex flex-col bg-background">
      {/* Header */}
      <div className="glassmorphism border-b border-primary/20 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div className="h-8 w-px bg-border" />
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-[#0097b2] flex items-center justify-center glow-effect">
                <Ship className="w-6 h-6 text-background" />
              </div>
              <div>
                <h1 className="text-foreground">MV Pacific Dawn</h1>
                <p className="text-sm text-muted-foreground">IMO 9234567 • Active</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="bg-success/20 text-success border-success/30">
              Status: Operational
            </Badge>
            <Badge className="bg-primary/20 text-primary border-primary/30">
              <Wifi className="w-3 h-3 mr-1" />
              Connected
            </Badge>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-5 gap-4 mt-6">
          <div className="p-4 rounded-lg bg-muted/50">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <MapPin className="w-4 h-4" />
              <span className="text-xs">Current Location</span>
            </div>
            <p className="text-foreground">North Pacific</p>
            <p className="text-xs text-muted-foreground">17°41'N 87°05'W</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/50">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Users className="w-4 h-4" />
              <span className="text-xs">Crew Onboard</span>
            </div>
            <p className="text-foreground">24 Members</p>
            <p className="text-xs text-success">All accounted</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/50">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Camera className="w-4 h-4" />
              <span className="text-xs">Cameras</span>
            </div>
            <p className="text-foreground">5 / 6 Online</p>
            <p className="text-xs text-warning">1 offline</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/50">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <AlertTriangle className="w-4 h-4" />
              <span className="text-xs">Active Alerts</span>
            </div>
            <p className="text-foreground">3 Alerts</p>
            <p className="text-xs text-destructive">1 critical</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/50">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Clock className="w-4 h-4" />
              <span className="text-xs">Last Sync</span>
            </div>
            <p className="text-foreground">2 min ago</p>
            <p className="text-xs text-success">Real-time</p>
          </div>
        </div>
      </div>

      {/* Tabs Content */}
      <div className="flex-1 overflow-auto p-6">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
            <TabsTrigger value="cameras">Cameras</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="crew">Crew</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="glassmorphism p-6 rounded-xl">
                <h3 className="text-foreground mb-4">Vessel Information</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Vessel Type</span>
                    <span className="text-foreground">Container Ship</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Flag</span>
                    <span className="text-foreground">Panama</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Built Year</span>
                    <span className="text-foreground">2018</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Length</span>
                    <span className="text-foreground">299.9 m</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Gross Tonnage</span>
                    <span className="text-foreground">145,000 GT</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Max Speed</span>
                    <span className="text-foreground">24.5 knots</span>
                  </div>
                </div>
              </div>

              <div className="glassmorphism p-6 rounded-xl">
                <h3 className="text-foreground mb-4">AI Monitoring Status</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">PPE Detection</span>
                    <Badge className="bg-success/20 text-success border-success/30">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Fire/Smoke Detection</span>
                    <Badge className="bg-success/20 text-success border-success/30">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Man Overboard</span>
                    <Badge className="bg-success/20 text-success border-success/30">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Restricted Area</span>
                    <Badge className="bg-success/20 text-success border-success/30">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Crowd Detection</span>
                    <Badge className="bg-warning/20 text-warning border-warning/30">Limited</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Object Detection</span>
                    <Badge className="bg-success/20 text-success border-success/30">Active</Badge>
                  </div>
                </div>
              </div>
            </div>

            <div className="glassmorphism p-6 rounded-xl">
              <h3 className="text-foreground mb-4">Recent Activity Timeline</h3>
              <div className="space-y-3">
                {[
                  { time: '2 min ago', event: 'Routine safety check completed', type: 'success' },
                  { time: '15 min ago', event: 'Crew member entered restricted area - Alert cleared', type: 'warning' },
                  { time: '1 hour ago', event: 'Camera 3 reconnected after maintenance', type: 'info' },
                  { time: '2 hours ago', event: 'PPE compliance scan completed - 98% compliance', type: 'success' },
                  { time: '4 hours ago', event: 'Fire drill completed successfully', type: 'success' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                    <div className={`w-2 h-2 mt-2 rounded-full ${
                      item.type === 'success' ? 'bg-success' :
                      item.type === 'warning' ? 'bg-warning' :
                      'bg-primary'
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm text-foreground">{item.event}</p>
                      <p className="text-xs text-muted-foreground mt-1">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Alerts Tab */}
          <TabsContent value="alerts" className="space-y-6">
            <div className="grid grid-cols-3 gap-6 mb-6">
              <div className="glassmorphism p-6 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground">Total Alerts (7d)</span>
                  <AlertTriangle className="w-5 h-5 text-primary" />
                </div>
                <p className="text-foreground">24 Alerts</p>
              </div>
              <div className="glassmorphism p-6 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground">Critical Alerts</span>
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                </div>
                <p className="text-foreground">3 Alerts</p>
              </div>
              <div className="glassmorphism p-6 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground">Avg Response Time</span>
                  <Clock className="w-5 h-5 text-success" />
                </div>
                <p className="text-foreground">4.2 min</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="glassmorphism p-6 rounded-xl">
                <h3 className="text-foreground mb-4">Alert Trend (7 Days)</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={alertTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 184, 212, 0.1)" />
                    <XAxis dataKey="date" stroke="rgba(225, 245, 254, 0.6)" />
                    <YAxis stroke="rgba(225, 245, 254, 0.6)" />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'rgba(15, 35, 65, 0.95)',
                        border: '1px solid rgba(0, 184, 212, 0.2)',
                        borderRadius: '8px',
                      }}
                    />
                    <Bar dataKey="alerts" fill="#00b8d4" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="glassmorphism p-6 rounded-xl">
                <h3 className="text-foreground mb-4">Alert Types Distribution</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={alertTypeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {alertTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'rgba(15, 35, 65, 0.95)',
                        border: '1px solid rgba(0, 184, 212, 0.2)',
                        borderRadius: '8px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {alertTypeData.map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-xs text-muted-foreground">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Cameras Tab */}
          <TabsContent value="cameras">
            <div className="grid grid-cols-3 gap-6">
              {cameras.map((camera) => (
                <div key={camera.id} className="glassmorphism rounded-xl overflow-hidden">
                  <div className="relative h-40 bg-background/50">
                    <div 
                      className="absolute inset-0 bg-cover bg-center"
                      style={{
                        backgroundImage: 'url(https://images.unsplash.com/photo-1660544282827-5e8533ef13a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGlwJTIwdmVzc2VsJTIwZGVja3xlbnwxfHx8fDE3NjIwOTY0MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)',
                        filter: camera.status === 'offline' ? 'grayscale(100%)' : 'none',
                      }}
                    />
                    <div className="absolute top-2 right-2">
                      <Badge className={camera.status === 'online' ? 'bg-success/90' : 'bg-destructive/90'}>
                        {camera.status === 'online' ? 'LIVE' : 'OFFLINE'}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="text-foreground mb-1">{camera.name}</h4>
                    <p className="text-sm text-muted-foreground">{camera.location}</p>
                    <Button className="w-full mt-3" variant="outline" size="sm" disabled={camera.status === 'offline'}>
                      <Camera className="w-4 h-4 mr-2" />
                      View Feed
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <div className="glassmorphism p-6 rounded-xl">
              <h3 className="text-foreground mb-4">Safety Analytics Dashboard</h3>
              <div className="grid grid-cols-4 gap-4 mb-6">
                <div className="p-4 rounded-lg bg-success/10 border border-success/20">
                  <p className="text-sm text-muted-foreground mb-1">Compliance Score</p>
                  <p className="text-foreground">96.8%</p>
                </div>
                <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                  <p className="text-sm text-muted-foreground mb-1">Uptime</p>
                  <p className="text-foreground">99.2%</p>
                </div>
                <div className="p-4 rounded-lg bg-warning/10 border border-warning/20">
                  <p className="text-sm text-muted-foreground mb-1">Avg Incidents/Day</p>
                  <p className="text-foreground">3.4</p>
                </div>
                <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
                  <p className="text-sm text-muted-foreground mb-1">Response Time</p>
                  <p className="text-foreground">4.2 min</p>
                </div>
              </div>
              <p className="text-center text-muted-foreground py-12">
                Detailed analytics charts and reports coming soon...
              </p>
            </div>
          </TabsContent>

          {/* Crew Tab */}
          <TabsContent value="crew">
            <div className="glassmorphism rounded-xl overflow-hidden">
              <div className="p-6 border-b border-primary/20">
                <h3 className="text-foreground">Crew Members ({crewMembers.length})</h3>
              </div>
              <div className="divide-y divide-border">
                {crewMembers.map((member, i) => (
                  <div key={i} className="p-4 flex items-center justify-between hover:bg-muted/30 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-[#0097b2] flex items-center justify-center">
                        <span className="text-background">{member.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="text-foreground">{member.name}</p>
                        <p className="text-sm text-muted-foreground">{member.role}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-sm text-foreground">{member.hours}</p>
                        <p className="text-xs text-muted-foreground">Shift Time</p>
                      </div>
                      <Badge className={member.status === 'On Duty' ? 'bg-success/20 text-success' : 'bg-muted text-muted-foreground'}>
                        {member.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
