import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { TopNavbar } from './TopNavbar';
import { Calendar, TrendingUp, Download, Ship, AlertTriangle, Lightbulb, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';

interface AnalyticsPageProps {
  onNavigate: (page: string) => void;
}

// All 16 Alert Types
const alertTypes = [
  'Safety Gear - Helmet',
  'Safety Gear - Vest',
  'Safety Gear - Gloves',
  'Safety Gear - Harness',
  'Safety Gear - Shoes',
  'Safety Gear - Goggles',
  'Fire and Smoke Detection',
  'Intrusion - Restricted Area',
  'Overboard Violence Detection',
  'Crew Behaviour Monitoring',
  'Unattended Machine/Area',
  'Process Monitoring',
  'Unauthorized Boarding',
  'Night Time Activity',
  'Overcrowding Monitoring',
  'Person Headcount',
  'Muster Drills Monitoring',
  'Unattended Object',
  'Worker Productivity',
  'Oil Spill Detection',
  'Blackout Alert',
];

const alertsOverTimeData = [
  { date: 'Oct 28', total: 18 },
  { date: 'Oct 29', total: 22 },
  { date: 'Oct 30', total: 15 },
  { date: 'Oct 31', total: 25 },
  { date: 'Nov 1', total: 19 },
  { date: 'Nov 2', total: 14 },
  { date: 'Nov 3', total: 10 },
];

const alertsByTypeData = [
  { type: 'Safety Gear - Helmet', count: 45 },
  { type: 'Safety Gear - Vest', count: 32 },
  { type: 'Fire Detection', count: 8 },
  { type: 'Restricted Area', count: 28 },
  { type: 'Overboard', count: 2 },
  { type: 'Crew Behaviour', count: 18 },
  { type: 'Unattended Machine', count: 15 },
  { type: 'Process Monitoring', count: 22 },
  { type: 'Unauthorized Boarding', count: 3 },
  { type: 'Night Activity', count: 25 },
  { type: 'Overcrowding', count: 12 },
  { type: 'Headcount', count: 8 },
  { type: 'Muster Drills', count: 6 },
  { type: 'Unattended Object', count: 14 },
  { type: 'Productivity', count: 35 },
  { type: 'Oil Spill', count: 5 },
];

const complianceByVesselData = [
  { vessel: 'MV Pacific Dawn', compliance: 98.5 },
  { vessel: 'MV Atlantic Star', compliance: 96.2 },
  { vessel: 'MV Boston', compliance: 94.8 },
  { vessel: 'MV Nordic Explorer', compliance: 99.1 },
  { vessel: 'MV Southern Cross', compliance: 97.3 },
];

const alertDensityData = [
  { zone: 'Deck', morning: 12, afternoon: 18, evening: 8, night: 15 },
  { zone: 'Engine Room', morning: 8, afternoon: 10, evening: 6, night: 4 },
  { zone: 'Bridge', morning: 5, afternoon: 7, evening: 4, night: 2 },
  { zone: 'Cargo Bay', morning: 10, afternoon: 15, evening: 9, night: 3 },
  { zone: 'Galley', morning: 6, afternoon: 12, evening: 8, night: 2 },
  { zone: 'Accommodation', morning: 3, afternoon: 5, evening: 4, night: 6 },
];

const COLORS = ['#00b8d4', '#00e676', '#ffd740', '#ff7043', '#7c4dff', '#ff4081'];

export function AnalyticsPage({ onNavigate }: AnalyticsPageProps) {
  const [dateRange, setDateRange] = useState('7days');
  const [selectedVessel, setSelectedVessel] = useState('all');
  const [alertTypeFilter, setAlertTypeFilter] = useState('all');
  const [viewMode, setViewMode] = useState('daily');

  return (
    <div className="h-screen w-screen flex flex-col bg-background overflow-hidden">
      <TopNavbar />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar currentPage="analytics" onNavigate={onNavigate} />
        
        <div className="flex-1 overflow-auto p-6">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-foreground mb-2">Fleet Analytics & Insights</h1>
            <p className="text-muted-foreground">Long-term patterns and trends across all 16+ detection categories</p>
          </div>

          {/* Filters Row */}
          <div className="glassmorphism p-4 rounded-xl mb-6">
            <div className="flex items-center gap-4">
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-48 bg-input-background">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7days">Last 7 Days</SelectItem>
                  <SelectItem value="30days">Last 30 Days</SelectItem>
                  <SelectItem value="90days">Last 90 Days</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedVessel} onValueChange={setSelectedVessel}>
                <SelectTrigger className="w-48 bg-input-background">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Vessels</SelectItem>
                  <SelectItem value="mv-boston">MV Boston</SelectItem>
                  <SelectItem value="mv-pacific">MV Pacific Dawn</SelectItem>
                  <SelectItem value="mv-atlantic">MV Atlantic Star</SelectItem>
                  <SelectItem value="mv-nordic">MV Nordic Explorer</SelectItem>
                  <SelectItem value="mv-southern">MV Southern Cross</SelectItem>
                </SelectContent>
              </Select>

              <Select value={alertTypeFilter} onValueChange={setAlertTypeFilter}>
                <SelectTrigger className="w-56 bg-input-background">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Alert Types</SelectItem>
                  {alertTypes.map((type) => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="flex-1" />

              <Button className="bg-primary hover:bg-primary/90">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>

          {/* Main Analytics Grid (2x2) */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* Top-Left: Line Chart - Total Alerts Over Time */}
            <div className="glassmorphism p-6 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-foreground mb-1">Total Alerts Over Time</h3>
                  <p className="text-sm text-muted-foreground">Daily alert frequency trend</p>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant={viewMode === 'daily' ? 'default' : 'ghost'}
                    size="sm" 
                    className="text-xs"
                    onClick={() => setViewMode('daily')}
                  >
                    Daily
                  </Button>
                  <Button 
                    variant={viewMode === 'weekly' ? 'default' : 'ghost'}
                    size="sm" 
                    className="text-xs"
                    onClick={() => setViewMode('weekly')}
                  >
                    Weekly
                  </Button>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={alertsOverTimeData}>
                  <defs>
                    <linearGradient id="alertLineGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00b8d4" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00b8d4" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 184, 212, 0.1)" />
                  <XAxis 
                    dataKey="date" 
                    stroke="rgba(225, 245, 254, 0.6)"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    stroke="rgba(225, 245, 254, 0.6)"
                    style={{ fontSize: '12px' }}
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
                    dataKey="total" 
                    stroke="#00b8d4" 
                    strokeWidth={3}
                    dot={{ fill: '#00b8d4', r: 5 }}
                    activeDot={{ r: 7, className: 'glow-effect' }}
                    fill="url(#alertLineGradient)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Top-Right: Bar Chart - Alerts by Type (16 Types) */}
            <div className="glassmorphism p-6 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-foreground mb-1">Alerts by Type</h3>
                  <p className="text-sm text-muted-foreground">Frequency across 16 detection categories</p>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={alertsByTypeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 184, 212, 0.1)" />
                  <XAxis 
                    dataKey="type" 
                    stroke="rgba(225, 245, 254, 0.6)"
                    style={{ fontSize: '9px' }}
                    angle={-45}
                    textAnchor="end"
                    height={100}
                    interval={0}
                  />
                  <YAxis 
                    stroke="rgba(225, 245, 254, 0.6)"
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'rgba(15, 35, 65, 0.95)',
                      border: '1px solid rgba(0, 184, 212, 0.2)',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                    {alertsByTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Bottom-Left: Donut Chart - PPE Compliance Rate by Vessel */}
            <div className="glassmorphism p-6 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-foreground mb-1">PPE Compliance by Vessel</h3>
                  <p className="text-sm text-muted-foreground">Safety equipment adherence rates</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <ResponsiveContainer width="40%" height={250}>
                  <PieChart>
                    <Pie
                      data={complianceByVesselData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="compliance"
                    >
                      {complianceByVesselData.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={COLORS[index % COLORS.length]}
                          className="hover:opacity-80 transition-opacity"
                        />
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
                <div className="flex-1 space-y-3">
                  {complianceByVesselData.map((vessel, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <span className="text-sm text-foreground">{vessel.vessel}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-foreground">{vessel.compliance}%</span>
                        {vessel.compliance >= 98 ? (
                          <TrendingUp className="w-4 h-4 text-success" />
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom-Right: Heatmap - Alert Frequency by Zone */}
            <div className="glassmorphism p-6 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-foreground mb-1">Alert Density Heatmap</h3>
                  <p className="text-sm text-muted-foreground">Incident patterns by zone & time</p>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={alertDensityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 184, 212, 0.1)" />
                  <XAxis 
                    dataKey="zone" 
                    stroke="rgba(225, 245, 254, 0.6)"
                    style={{ fontSize: '11px' }}
                  />
                  <YAxis 
                    stroke="rgba(225, 245, 254, 0.6)"
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'rgba(15, 35, 65, 0.95)',
                      border: '1px solid rgba(0, 184, 212, 0.2)',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend 
                    wrapperStyle={{ fontSize: '12px' }}
                    iconType="circle"
                  />
                  <Bar dataKey="morning" stackId="a" fill="#00b8d4" radius={[0, 0, 0, 0]} name="Morning (06-12)" />
                  <Bar dataKey="afternoon" stackId="a" fill="#00e676" radius={[0, 0, 0, 0]} name="Afternoon (12-18)" />
                  <Bar dataKey="evening" stackId="a" fill="#ffd740" radius={[0, 0, 0, 0]} name="Evening (18-00)" />
                  <Bar dataKey="night" stackId="a" fill="#ff7043" radius={[8, 8, 0, 0]} name="Night (00-06)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI Insights Section */}
          <div className="glassmorphism p-6 rounded-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-foreground">AI-Powered Insights</h3>
                <p className="text-sm text-muted-foreground">Key observations and intelligent recommendations</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {/* Insight 1 - Most Common Alert */}
              <div className="p-5 rounded-lg bg-destructive/10 border border-destructive/20 hover:bg-destructive/15 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-destructive/20 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-5 h-5 text-destructive" />
                  </div>
                  <div>
                    <h4 className="text-destructive mb-2">Most Frequent Alert</h4>
                    <p className="text-sm text-foreground mb-2">
                      <strong>Safety Gear - Helmet violations</strong> detected most frequently across fleet.
                    </p>
                    <p className="text-xs text-muted-foreground">
                      45 incidents in last 7 days, primarily on Cargo Deck areas.
                    </p>
                  </div>
                </div>
              </div>

              {/* Insight 2 - Positive Trend */}
              <div className="p-5 rounded-lg bg-success/10 border border-success/20 hover:bg-success/15 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-success/20 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <h4 className="text-success mb-2">Compliance Improved</h4>
                    <p className="text-sm text-foreground mb-2">
                      Safety Gear compliance improved by <strong>12%</strong> this month.
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Significant reduction in PPE violations fleet-wide.
                    </p>
                  </div>
                </div>
              </div>

              {/* Insight 3 - Pattern Detection */}
              <div className="p-5 rounded-lg bg-warning/10 border border-warning/20 hover:bg-warning/15 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-5 h-5 text-warning" />
                  </div>
                  <div>
                    <h4 className="text-warning mb-2">Night Activity Peak</h4>
                    <p className="text-sm text-foreground mb-2">
                      Night activity incidents peaked between <strong>01:00–03:00 hours</strong>.
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Recommend increased monitoring during these hours.
                    </p>
                  </div>
                </div>
              </div>

              {/* Insight 4 - Top Performer */}
              <div className="p-5 rounded-lg bg-primary/10 border border-primary/20 hover:bg-primary/15 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Ship className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-primary mb-2">Top Performer</h4>
                    <p className="text-sm text-foreground mb-2">
                      <strong>MV Nordic Explorer</strong> maintains highest compliance rate.
                    </p>
                    <p className="text-xs text-muted-foreground">
                      99.1% PPE compliance with minimal violations.
                    </p>
                  </div>
                </div>
              </div>

              {/* Insight 5 - Zone Analysis */}
              <div className="p-5 rounded-lg bg-primary/10 border border-primary/20 hover:bg-primary/15 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-primary mb-2">High Activity Zone</h4>
                    <p className="text-sm text-foreground mb-2">
                      <strong>Deck areas</strong> show highest alert frequency.
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Consider additional safety measures for deck operations.
                    </p>
                  </div>
                </div>
              </div>

              {/* Insight 6 - Fire Safety */}
              <div className="p-5 rounded-lg bg-success/10 border border-success/20 hover:bg-success/15 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-success/20 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <h4 className="text-success mb-2">Fire Safety Record</h4>
                    <p className="text-sm text-foreground mb-2">
                      Fire detection incidents <strong>decreased 35%</strong> quarter-over-quarter.
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Improved maintenance protocols showing results.
                    </p>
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
