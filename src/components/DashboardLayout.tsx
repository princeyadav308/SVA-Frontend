import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { TopNavbar } from './TopNavbar';
import { MapView } from './MapView';
import { AlertPanel } from './AlertPanel';
import { LiveFeedWindow } from './LiveFeedWindow';
import { EventTimeline } from './EventTimeline';
import { AlertDetailModal } from './AlertDetailModal';
import { HardHat, Flame, UserX, AlertTriangle, Wind, Droplets } from 'lucide-react';

const mockVessels = [
  { 
    id: '1', 
    name: 'MV Pacific Dawn', 
    lat: 45, 
    lng: 35, 
    status: 'normal' as const, 
    imo: 'IMO 9234567', 
    location: 'North Pacific', 
    crew: 24, 
    connectivity: 'Strong', 
    lastSync: '2 min ago',
    origin: { lat: 35, lng: 20, name: 'Singapore', code: 'SG SIN' },
    destination: { lat: 50, lng: 45, name: 'Rotterdam', code: 'NL RTM' },
    heading: 45,
    speed: 12.3,
    course: 47,
    draught: 9.8,
    atd: '2025-11-20 14:30',
    eta: '2025-12-15 08:00',
    progress: 45
  },
  { 
    id: '2', 
    name: 'MV Atlantic Star', 
    lat: 55, 
    lng: 55, 
    status: 'warning' as const, 
    imo: 'IMO 9345678', 
    location: 'North Atlantic', 
    crew: 28, 
    connectivity: 'Moderate', 
    lastSync: '5 min ago',
    origin: { lat: 40, lng: 30, name: 'New York', code: 'US NYC' },
    destination: { lat: 60, lng: 70, name: 'London', code: 'GB LON' },
    heading: 85,
    speed: 10.1,
    course: 297,
    draught: 11.6,
    atd: '2025-11-24 08:51',
    eta: '2025-12-31 05:30',
    progress: 65
  },
  { 
    id: '3', 
    name: 'MV Boston', 
    lat: 35, 
    lng: 65, 
    status: 'critical' as const, 
    imo: 'IMO 9456789', 
    location: 'Caribbean Sea', 
    crew: 22, 
    connectivity: 'Strong', 
    lastSync: '1 min ago',
    origin: { lat: 25, lng: 50, name: 'Miami', code: 'US MIA' },
    destination: { lat: 40, lng: 75, name: 'Panama', code: 'PA PTY' },
    heading: 120,
    speed: 8.7,
    course: 125,
    draught: 10.2,
    atd: '2025-11-22 10:15',
    eta: '2025-12-05 18:45',
    progress: 80
  },
  { 
    id: '4', 
    name: 'MV Nordic Explorer', 
    lat: 65, 
    lng: 45, 
    status: 'normal' as const, 
    imo: 'IMO 9567890', 
    location: 'Norwegian Sea', 
    crew: 26, 
    connectivity: 'Strong', 
    lastSync: '3 min ago',
    origin: { lat: 55, lng: 35, name: 'Oslo', code: 'NO OSL' },
    destination: { lat: 70, lng: 55, name: 'Murmansk', code: 'RU MMK' },
    heading: 15,
    speed: 14.5,
    course: 18,
    draught: 8.4,
    atd: '2025-11-25 06:00',
    eta: '2025-12-10 12:30',
    progress: 30
  },
  { 
    id: '5', 
    name: 'MV Southern Cross', 
    lat: 25, 
    lng: 75, 
    status: 'normal' as const, 
    imo: 'IMO 9678901', 
    location: 'South Pacific', 
    crew: 20, 
    connectivity: 'Weak', 
    lastSync: '12 min ago',
    origin: { lat: 15, lng: 65, name: 'Sydney', code: 'AU SYD' },
    destination: { lat: 30, lng: 85, name: 'Auckland', code: 'NZ AKL' },
    heading: 270,
    speed: 11.2,
    course: 275,
    draught: 9.1,
    atd: '2025-11-23 09:20',
    eta: '2025-12-08 15:00',
    progress: 55
  },
];

const mockAlerts = [
  { id: '1', type: 'PPE Violation', severity: 'critical' as const, vesselName: 'MV Boston', timestamp: '2 minutes ago', icon: HardHat },
  { id: '2', type: 'Smoke Detected', severity: 'critical' as const, vesselName: 'MV Atlantic Star', timestamp: '15 minutes ago', icon: Flame },
  { id: '3', type: 'Man Overboard Alert', severity: 'critical' as const, vesselName: 'MV Pacific Dawn', timestamp: '1 hour ago', icon: UserX },
  { id: '4', type: 'Restricted Area Entry', severity: 'warning' as const, vesselName: 'MV Nordic Explorer', timestamp: '2 hours ago', icon: AlertTriangle },
  { id: '5', type: 'High Wind Warning', severity: 'warning' as const, vesselName: 'MV Southern Cross', timestamp: '3 hours ago', icon: Wind },
  { id: '6', type: 'Oil Leak Detected', severity: 'warning' as const, vesselName: 'MV Boston', timestamp: '4 hours ago', icon: Droplets },
];

interface DashboardLayoutProps {
  onNavigate: (page: string) => void;
}

export function DashboardLayout({ onNavigate }: DashboardLayoutProps) {
  const [selectedVessel, setSelectedVessel] = useState(mockVessels[0]);
  const [selectedAlert, setSelectedAlert] = useState<any>(null);
  const [showPreview, setShowPreview] = useState(false);

  return (
    <div className="h-screen w-screen flex flex-col bg-background overflow-hidden">
      {/* Top Navbar */}
      <TopNavbar />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar currentPage="dashboard" onNavigate={onNavigate} />

        {/* Center - Map View */}
        <div className="flex-1 p-4 relative">
          <MapView 
            vessels={mockVessels} 
            onVesselClick={(vessel) => setSelectedVessel(vessel)}
            onShowPreview={() => setShowPreview(true)}
          />
          <LiveFeedWindow 
            isVisible={showPreview}
            onHide={() => setShowPreview(false)}
          />
        </div>

        {/* Right Panel - Alerts */}
        <AlertPanel 
          alerts={mockAlerts}
          selectedVessel={selectedVessel}
          onAlertClick={(alert) => setSelectedAlert(alert)}
        />
      </div>

      {/* Bottom Timeline */}
      <EventTimeline />

      {/* Alert Detail Modal */}
      {selectedAlert && (
        <AlertDetailModal 
          alert={selectedAlert}
          onClose={() => setSelectedAlert(null)}
        />
      )}
    </div>
  );
}