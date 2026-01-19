import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { TopNavbar } from './TopNavbar';
import { 
  AlertTriangle, HardHat, Flame, UserX, Droplets, Shield, Eye, CheckCircle, 
  Filter, Search, X, MapPin, TrendingUp, Clock, User, MessageSquare, Camera,
  Wind, Activity, Users, Anchor, Package, Zap, HelpCircle, Wrench, BarChart3,
  ShieldAlert, PersonStanding
} from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface AlertsPageProps {
  onNavigate: (page: string) => void;
}

// Alert Type Configuration with Icons and Frequency
const alertTypeConfig = {
  // 🔴 Critical Frequency
  'Fire and Smoke Detection': { icon: Flame, frequency: 'critical' as const, color: 'destructive' },
  'Overboard Violence Detection': { icon: UserX, frequency: 'critical' as const, color: 'destructive' },
  'Unauthorized Boarding': { icon: ShieldAlert, frequency: 'critical' as const, color: 'destructive' },
  'Oil Spill Detection': { icon: Droplets, frequency: 'critical' as const, color: 'destructive' },
  'Blackout Alert': { icon: Zap, frequency: 'critical' as const, color: 'destructive' },
  
  // 🟠 Medium Frequency
  'Intrusion - Restricted Area': { icon: Shield, frequency: 'medium' as const, color: 'warning' },
  'Crew Behaviour Monitoring': { icon: PersonStanding, frequency: 'medium' as const, color: 'warning' },
  'Unattended Machine/Area': { icon: AlertTriangle, frequency: 'medium' as const, color: 'warning' },
  'Night Time Activity': { icon: Clock, frequency: 'medium' as const, color: 'warning' },
  'Overcrowding Monitoring': { icon: Users, frequency: 'medium' as const, color: 'warning' },
  
  // 🟡 Low Frequency
  'Safety Gear - Helmet': { icon: HardHat, frequency: 'low' as const, color: 'primary' },
  'Safety Gear - Vest': { icon: Shield, frequency: 'low' as const, color: 'primary' },
  'Safety Gear - Gloves': { icon: HardHat, frequency: 'low' as const, color: 'primary' },
  'Safety Gear - Harness': { icon: Anchor, frequency: 'low' as const, color: 'primary' },
  'Safety Gear - Shoes': { icon: HardHat, frequency: 'low' as const, color: 'primary' },
  'Safety Gear - Goggles': { icon: Eye, frequency: 'low' as const, color: 'primary' },
  'Process Monitoring': { icon: Activity, frequency: 'low' as const, color: 'primary' },
  'Person Headcount': { icon: Users, frequency: 'low' as const, color: 'primary' },
  'Muster Drills Monitoring': { icon: Users, frequency: 'low' as const, color: 'primary' },
  'Unattended Object': { icon: Package, frequency: 'low' as const, color: 'primary' },
  'Worker Productivity': { icon: BarChart3, frequency: 'low' as const, color: 'primary' },
};

const allAlerts = [
  {
    id: 'ALT-2025-001',
    type: 'Fire and Smoke Detection',
    vesselName: 'MV Boston',
    location: 'Engine Room - Sector B',
    timestamp: '2 minutes ago',
    dateTime: '03 Nov 2025, 14:32 UTC',
    status: 'active' as const,
    cameraId: 'CAM-E2',
    gps: '17°41\'23"N 87°05\'12"W',
    description: 'Smoke detected in auxiliary engine compartment. Fire suppression systems activated.',
    crewAck: 'pending' as const,
  },
  {
    id: 'ALT-2025-002',
    type: 'Safety Gear - Helmet',
    vesselName: 'MV Boston',
    location: 'Deck - Forward Section',
    timestamp: '5 minutes ago',
    dateTime: '03 Nov 2025, 14:27 UTC',
    status: 'active' as const,
    cameraId: 'CAM-D1',
    gps: '17°41\'23"N 87°05\'12"W',
    description: 'Worker detected without required safety helmet in active work zone.',
    crewAck: 'pending' as const,
  },
  {
    id: 'ALT-2025-003',
    type: 'Oil Spill Detection',
    vesselName: 'MV Boston',
    location: 'Port Side - Main Deck',
    timestamp: '15 minutes ago',
    dateTime: '03 Nov 2025, 14:17 UTC',
    status: 'acknowledged' as const,
    cameraId: 'CAM-D3',
    gps: '17°41\'23"N 87°05\'12"W',
    description: 'Minor oil leak detected from hydraulic system. Containment procedures initiated.',
    crewAck: 'confirmed' as const,
    acknowledgedBy: 'Deck Officer Chen',
  },
  {
    id: 'ALT-2025-004',
    type: 'Intrusion - Restricted Area',
    vesselName: 'MV Pacific Dawn',
    location: 'Cargo Bay 2 - Hazmat Zone',
    timestamp: '1 hour ago',
    dateTime: '03 Nov 2025, 13:32 UTC',
    status: 'acknowledged' as const,
    cameraId: 'CAM-C2',
    gps: '35°12\'33"N 138°45\'22"E',
    description: 'Unauthorized personnel detected in restricted cargo area.',
    crewAck: 'confirmed' as const,
    acknowledgedBy: 'Security Officer Martinez',
  },
  {
    id: 'ALT-2025-005',
    type: 'Night Time Activity',
    vesselName: 'MV Nordic Explorer',
    location: 'Aft Deck',
    timestamp: '2 hours ago',
    dateTime: '03 Nov 2025, 12:32 UTC',
    status: 'acknowledged' as const,
    cameraId: 'CAM-D2',
    gps: '59°55\'14"N 10°44\'23"E',
    description: 'Unusual movement detected during night watch hours.',
    crewAck: 'confirmed' as const,
  },
  {
    id: 'ALT-2025-006',
    type: 'Overcrowding Monitoring',
    vesselName: 'MV Southern Cross',
    location: 'Galley - Mess Hall',
    timestamp: '3 hours ago',
    dateTime: '03 Nov 2025, 11:32 UTC',
    status: 'resolved' as const,
    cameraId: 'CAM-G1',
    gps: '33°52\'10"S 151°12\'30"E',
    description: 'Maximum capacity exceeded in galley area during meal time.',
    crewAck: 'confirmed' as const,
  },
  {
    id: 'ALT-2025-007',
    type: 'Safety Gear - Vest',
    vesselName: 'MV Atlantic Star',
    location: 'Bridge Wing',
    timestamp: '4 hours ago',
    dateTime: '03 Nov 2025, 10:32 UTC',
    status: 'resolved' as const,
    cameraId: 'CAM-B3',
    gps: '42°15\'45"N 48°23\'11"W',
    description: 'Safety vest not worn in designated area.',
    crewAck: 'confirmed' as const,
  },
  {
    id: 'ALT-2025-008',
    type: 'Unattended Object',
    vesselName: 'MV Boston',
    location: 'Helipad',
    timestamp: '5 hours ago',
    dateTime: '03 Nov 2025, 09:32 UTC',
    status: 'resolved' as const,
    cameraId: 'CAM-D5',
    gps: '17°41\'23"N 87°05\'12"W',
    description: 'Unidentified object left unattended for extended period.',
    crewAck: 'confirmed' as const,
  },
  {
    id: 'ALT-2025-009',
    type: 'Unauthorized Boarding',
    vesselName: 'MV Atlantic Star',
    location: 'Starboard Access Point',
    timestamp: '6 hours ago',
    dateTime: '03 Nov 2025, 08:32 UTC',
    status: 'resolved' as const,
    cameraId: 'CAM-D4',
    gps: '42°15\'45"N 48°23\'11"W',
    description: 'Unauthorized approach detected at boarding area.',
    crewAck: 'confirmed' as const,
  },
  {
    id: 'ALT-2025-010',
    type: 'Crew Behaviour Monitoring',
    vesselName: 'MV Pacific Dawn',
    location: 'Control Room',
    timestamp: '7 hours ago',
    dateTime: '03 Nov 2025, 07:32 UTC',
    status: 'resolved' as const,
    cameraId: 'CAM-B1',
    gps: '35°12\'33"N 138°45\'22"E',
    description: 'Compliance violation detected in safety procedures.',
    crewAck: 'confirmed' as const,
  },
];

const trendData = [
  { day: 'Mon', count: 3 },
  { day: 'Tue', count: 5 },
  { day: 'Wed', count: 4 },
  { day: 'Thu', count: 7 },
  { day: 'Fri', count: 6 },
  { day: 'Sat', count: 4 },
  { day: 'Sun', count: 5 },
];

export function AlertsPage({ onNavigate }: AlertsPageProps) {
  const [selectedAlert, setSelectedAlert] = useState<any>(null);
  const [filterFrequency, setFilterFrequency] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterVessel, setFilterVessel] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [note, setNote] = useState('');

  const filteredAlerts = allAlerts.filter((alert) => {
    const alertConfig = alertTypeConfig[alert.type as keyof typeof alertTypeConfig];
    if (filterFrequency !== 'all' && alertConfig.frequency !== filterFrequency) return false;
    if (filterStatus !== 'all' && alert.status !== filterStatus) return false;
    if (filterVessel !== 'all' && alert.vesselName !== filterVessel) return false;
    if (filterType !== 'all' && alert.type !== filterType) return false;
    if (searchQuery && !alert.type.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !alert.vesselName.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !alert.id.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const criticalCount = allAlerts.filter(a => {
    const config = alertTypeConfig[a.type as keyof typeof alertTypeConfig];
    return config.frequency === 'critical' && a.status === 'active';
  }).length;

  const mediumCount = allAlerts.filter(a => {
    const config = alertTypeConfig[a.type as keyof typeof alertTypeConfig];
    return config.frequency === 'medium' && a.status === 'active';
  }).length;

  const lowCount = allAlerts.filter(a => {
    const config = alertTypeConfig[a.type as keyof typeof alertTypeConfig];
    return config.frequency === 'low' && a.status === 'active';
  }).length;

  const acknowledgedCount = allAlerts.filter(a => a.status === 'acknowledged').length;
  const resolvedToday = allAlerts.filter(a => a.status === 'resolved').length;

  return (
    <div className="h-screen w-screen flex flex-col bg-background overflow-hidden">
      <TopNavbar />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar currentPage="alerts" onNavigate={onNavigate} />
        
        <div className="flex-1 overflow-auto p-6">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-foreground mb-2">Alert Management Center</h1>
            <p className="text-muted-foreground">Monitor and manage fleet safety alerts with frequency-based priority classification</p>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-5 gap-4 mb-6">
            <div className="glassmorphism p-4 rounded-lg border-l-4 border-destructive">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Critical</span>
                <Flame className="w-5 h-5 text-destructive" />
              </div>
              <p className="text-destructive">{criticalCount}</p>
              <Badge className="bg-destructive/20 text-destructive text-xs mt-2">High Priority</Badge>
            </div>

            <div className="glassmorphism p-4 rounded-lg border-l-4 border-warning">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Medium</span>
                <AlertTriangle className="w-5 h-5 text-warning" />
              </div>
              <p className="text-warning">{mediumCount}</p>
              <Badge className="bg-warning/20 text-warning text-xs mt-2">Moderate Priority</Badge>
            </div>

            <div className="glassmorphism p-4 rounded-lg border-l-4 border-primary">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Low</span>
                <Activity className="w-5 h-5 text-primary" />
              </div>
              <p className="text-primary">{lowCount}</p>
              <Badge className="bg-primary/20 text-primary text-xs mt-2">Informational</Badge>
            </div>

            <div className="glassmorphism p-4 rounded-lg border-l-4 border-primary">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Acknowledged</span>
                <Eye className="w-5 h-5 text-primary" />
              </div>
              <p className="text-primary">{acknowledgedCount}</p>
            </div>

            <div className="glassmorphism p-4 rounded-lg border-l-4 border-success">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Resolved Today</span>
                <CheckCircle className="w-5 h-5 text-success" />
              </div>
              <p className="text-success">{resolvedToday}</p>
            </div>
          </div>

          {/* Filters Bar */}
          <div className="glassmorphism p-4 rounded-xl mb-6">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex-1 min-w-[250px] relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by Alert ID, Type, or Vessel..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-input-background"
                />
              </div>

              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Filters:</span>
              </div>

              <Select value={filterFrequency} onValueChange={setFilterFrequency}>
                <SelectTrigger className="w-48 bg-input-background">
                  <SelectValue placeholder="Frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Frequencies</SelectItem>
                  <SelectItem value="critical">🔴 Critical</SelectItem>
                  <SelectItem value="medium">🟠 Medium</SelectItem>
                  <SelectItem value="low">🟡 Low</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-56 bg-input-background">
                  <SelectValue placeholder="Alert Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Alert Types</SelectItem>
                  {Object.keys(alertTypeConfig).map((type) => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-40 bg-input-background">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="acknowledged">Acknowledged</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterVessel} onValueChange={setFilterVessel}>
                <SelectTrigger className="w-48 bg-input-background">
                  <SelectValue placeholder="Vessel" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Vessels</SelectItem>
                  <SelectItem value="MV Boston">MV Boston</SelectItem>
                  <SelectItem value="MV Atlantic Star">MV Atlantic Star</SelectItem>
                  <SelectItem value="MV Pacific Dawn">MV Pacific Dawn</SelectItem>
                  <SelectItem value="MV Nordic Explorer">MV Nordic Explorer</SelectItem>
                  <SelectItem value="MV Southern Cross">MV Southern Cross</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Alerts Table */}
          <div className="glassmorphism rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-primary/20 bg-muted/20">
                    <th className="text-left p-4 text-sm text-muted-foreground">Alert ID</th>
                    <th className="text-left p-4 text-sm text-muted-foreground">Alert Type</th>
                    <th className="text-left p-4 text-sm text-muted-foreground">Vessel Name</th>
                    <th className="text-left p-4 text-sm text-muted-foreground">Location</th>
                    <th className="text-left p-4 text-sm text-muted-foreground">Timestamp</th>
                    <th className="text-left p-4 text-sm text-muted-foreground">Frequency</th>
                    <th className="text-left p-4 text-sm text-muted-foreground">Status</th>
                    <th className="text-left p-4 text-sm text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAlerts.map((alert) => {
                    const alertConfig = alertTypeConfig[alert.type as keyof typeof alertTypeConfig];
                    const Icon = alertConfig.icon;
                    const isPulsing = alert.status === 'active' && alertConfig.frequency === 'critical';
                    
                    return (
                      <tr
                        key={alert.id}
                        className={`border-b border-primary/10 hover:bg-muted/30 transition-all cursor-pointer ${
                          isPulsing ? 'animate-pulse-slow' : ''
                        }`}
                        onClick={() => setSelectedAlert(alert)}
                      >
                        <td className="p-4">
                          <span className="text-sm text-foreground font-mono">{alert.id}</span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                              alertConfig.frequency === 'critical' ? 'bg-destructive/20' :
                              alertConfig.frequency === 'medium' ? 'bg-warning/20' :
                              'bg-primary/20'
                            }`}>
                              <Icon className={`w-4 h-4 ${
                                alertConfig.frequency === 'critical' ? 'text-destructive' :
                                alertConfig.frequency === 'medium' ? 'text-warning' :
                                'text-primary'
                              }`} />
                            </div>
                            <span className="text-sm text-foreground">{alert.type}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="text-sm text-foreground">{alert.vesselName}</span>
                        </td>
                        <td className="p-4">
                          <span className="text-sm text-muted-foreground">{alert.location}</span>
                        </td>
                        <td className="p-4">
                          <div>
                            <p className="text-sm text-foreground">{alert.timestamp}</p>
                            <p className="text-xs text-muted-foreground">{alert.dateTime}</p>
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge className={`${
                            alertConfig.frequency === 'critical' 
                              ? 'bg-destructive/20 text-destructive border-destructive/30 glow-effect' 
                              : alertConfig.frequency === 'medium'
                              ? 'bg-warning/20 text-warning border-warning/30'
                              : 'bg-primary/20 text-primary border-primary/30'
                          }`}>
                            {alertConfig.frequency === 'critical' ? '🔴' : alertConfig.frequency === 'medium' ? '🟠' : '🟡'}
                            {' '}
                            {alertConfig.frequency.charAt(0).toUpperCase() + alertConfig.frequency.slice(1)}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <Badge className={
                            alert.status === 'active' 
                              ? 'bg-destructive/20 text-destructive' 
                              : alert.status === 'acknowledged'
                              ? 'bg-primary/20 text-primary'
                              : 'bg-success/20 text-success'
                          }>
                            {alert.status}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-primary hover:bg-primary/20 glow-effect"
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {filteredAlerts.length === 0 && (
              <div className="p-12 text-center">
                <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-30" />
                <p className="text-muted-foreground">No alerts match your filters</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Side Drawer - Alert Details */}
        {selectedAlert && (() => {
          const alertConfig = alertTypeConfig[selectedAlert.type as keyof typeof alertTypeConfig];
          const Icon = alertConfig.icon;
          const frequencyGradient = 
            alertConfig.frequency === 'critical' ? 'from-destructive/30 to-destructive/10' :
            alertConfig.frequency === 'medium' ? 'from-warning/30 to-warning/10' :
            'from-primary/30 to-primary/10';
          
          return (
            <div className="w-[500px] glassmorphism border-l border-primary/20 flex flex-col animate-in slide-in-from-right">
              {/* Drawer Header with Frequency Color */}
              <div className={`p-6 border-b border-primary/20 bg-gradient-to-br ${frequencyGradient}`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      alertConfig.frequency === 'critical' ? 'bg-destructive/30 glow-effect' :
                      alertConfig.frequency === 'medium' ? 'bg-warning/30' :
                      'bg-primary/30'
                    }`}>
                      <Icon className={`w-6 h-6 ${
                        alertConfig.frequency === 'critical' ? 'text-destructive' :
                        alertConfig.frequency === 'medium' ? 'text-warning' :
                        'text-primary'
                      }`} />
                    </div>
                    <div>
                      <h3 className="text-foreground mb-1">Alert Details</h3>
                      <p className="text-sm text-muted-foreground font-mono">{selectedAlert.id}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedAlert(null)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>

                <div className="flex gap-2">
                  <Badge className={`${
                    alertConfig.frequency === 'critical' 
                      ? 'bg-destructive/30 text-destructive border-destructive/50' 
                      : alertConfig.frequency === 'medium'
                      ? 'bg-warning/30 text-warning border-warning/50'
                      : 'bg-primary/30 text-primary border-primary/50'
                  }`}>
                    {alertConfig.frequency === 'critical' ? '🔴' : alertConfig.frequency === 'medium' ? '🟠' : '🟡'}
                    {' '}
                    {alertConfig.frequency.toUpperCase()} PRIORITY
                  </Badge>
                  <Badge className={
                    selectedAlert.status === 'active' 
                      ? 'bg-destructive/30 text-destructive border-destructive/50' 
                      : selectedAlert.status === 'acknowledged'
                      ? 'bg-primary/30 text-primary border-primary/50'
                      : 'bg-success/30 text-success border-success/50'
                  }>
                    {selectedAlert.status.toUpperCase()}
                  </Badge>
                </div>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* Snapshot Image */}
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Snapshot</label>
                  <div className="aspect-video rounded-lg overflow-hidden border-2 border-primary/20">
                    <div 
                      className="w-full h-full bg-cover bg-center"
                      style={{
                        backgroundImage: 'url(https://images.unsplash.com/photo-1660544282827-5e8533ef13a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGlwJTIwdmVzc2VsJTIwZGVja3xlbnwxfHx8fDE3NjIwOTY0MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)',
                      }}
                    />
                  </div>
                </div>

                {/* Alert Information */}
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-muted-foreground">Alert Type</label>
                    <p className="text-foreground">{selectedAlert.type}</p>
                  </div>

                  <div>
                    <label className="text-sm text-muted-foreground">Description</label>
                    <p className="text-sm text-foreground">{selectedAlert.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm text-muted-foreground">Vessel</label>
                      <p className="text-foreground">{selectedAlert.vesselName}</p>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">Camera ID</label>
                      <p className="text-foreground font-mono">{selectedAlert.cameraId}</p>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-muted-foreground">Location</label>
                    <p className="text-foreground">{selectedAlert.location}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm text-muted-foreground">Timestamp</label>
                      <p className="text-sm text-foreground">{selectedAlert.dateTime}</p>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">GPS Coordinates</label>
                      <p className="text-sm text-foreground font-mono">{selectedAlert.gps}</p>
                    </div>
                  </div>
                </div>

                {/* Map View */}
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Location View
                  </label>
                  <div className="h-40 rounded-lg overflow-hidden border border-primary/20 bg-gradient-to-br from-background to-primary/5">
                    <div className="relative w-full h-full flex items-center justify-center">
                      <div className="absolute inset-0" style={{
                        backgroundImage: `
                          linear-gradient(rgba(0, 184, 212, 0.1) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(0, 184, 212, 0.1) 1px, transparent 1px)
                        `,
                        backgroundSize: '20px 20px'
                      }} />
                      <div className={`relative w-4 h-4 rounded-full ${
                        alertConfig.frequency === 'critical' ? 'bg-destructive' :
                        alertConfig.frequency === 'medium' ? 'bg-warning' :
                        'bg-primary'
                      } glow-effect`}>
                        <div className={`absolute inset-0 rounded-full ${
                          alertConfig.frequency === 'critical' ? 'bg-destructive' :
                          alertConfig.frequency === 'medium' ? 'bg-warning' :
                          'bg-primary'
                        } animate-ping opacity-75`} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Crew Acknowledgement */}
                <div className="glassmorphism p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-sm text-muted-foreground flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Crew Acknowledgement
                    </label>
                    <Badge className={
                      selectedAlert.crewAck === 'confirmed' 
                        ? 'bg-success/20 text-success' 
                        : 'bg-warning/20 text-warning'
                    }>
                      {selectedAlert.crewAck}
                    </Badge>
                  </div>
                  {selectedAlert.acknowledgedBy && (
                    <p className="text-sm text-foreground">Acknowledged by: <strong>{selectedAlert.acknowledgedBy}</strong></p>
                  )}
                </div>

                {/* Trend Chart - Alert Frequency */}
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Alert Frequency Trend (Last 7 Days)
                  </label>
                  <div className="glassmorphism p-4 rounded-lg">
                    <ResponsiveContainer width="100%" height={120}>
                      <LineChart data={trendData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 184, 212, 0.1)" />
                        <XAxis 
                          dataKey="day" 
                          stroke="rgba(225, 245, 254, 0.6)"
                          style={{ fontSize: '10px' }}
                        />
                        <YAxis 
                          stroke="rgba(225, 245, 254, 0.6)"
                          style={{ fontSize: '10px' }}
                        />
                        <Tooltip 
                          contentStyle={{
                            backgroundColor: 'rgba(15, 35, 65, 0.95)',
                            border: '1px solid rgba(0, 184, 212, 0.2)',
                            borderRadius: '8px',
                            fontSize: '12px',
                          }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="count" 
                          stroke={
                            alertConfig.frequency === 'critical' ? '#ff7043' :
                            alertConfig.frequency === 'medium' ? '#ffd740' :
                            '#00b8d4'
                          }
                          strokeWidth={2}
                          dot={{ 
                            fill: alertConfig.frequency === 'critical' ? '#ff7043' :
                                  alertConfig.frequency === 'medium' ? '#ffd740' :
                                  '#00b8d4', 
                            r: 3 
                          }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                    <p className="text-xs text-muted-foreground mt-2 text-center">
                      Similar {selectedAlert.type} alerts detected over the past week
                    </p>
                  </div>
                </div>

                {/* Add Note */}
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Add Investigation Note
                  </label>
                  <Textarea
                    placeholder="Enter investigation notes or remarks..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="bg-input-background min-h-[100px]"
                  />
                </div>
              </div>

              {/* Drawer Footer Actions */}
              <div className="p-6 border-t border-primary/20 space-y-3">
                {selectedAlert.status === 'active' && (
                  <Button className="w-full bg-primary/20 hover:bg-primary/30 text-primary border border-primary/50 glow-effect">
                    <Eye className="w-4 h-4 mr-2" />
                    Acknowledge Alert
                  </Button>
                )}
                {selectedAlert.status === 'acknowledged' && (
                  <Button className="w-full bg-success/20 hover:bg-success/30 text-success border border-success/50 glow-effect">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Mark as Resolved
                  </Button>
                )}
                <Button variant="outline" className="w-full" onClick={() => onNavigate('live-feed')}>
                  <Camera className="w-4 h-4 mr-2" />
                  View Live Feed
                </Button>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
