import { useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { TopNavbar } from './TopNavbar';
import { Camera, Maximize2, Download, AlertTriangle, Signal, Activity, Play, Clock, Image as ImageIcon, X } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';

interface LiveFeedPageProps {
  onNavigate: (page: string) => void;
}

const vessels = [
  { id: 'mv-boston', name: 'MV Boston' },
  { id: 'mv-pacific', name: 'MV Pacific Dawn' },
  { id: 'mv-atlantic', name: 'MV Atlantic Star' },
  { id: 'mv-nordic', name: 'MV Nordic Explorer' },
  { id: 'mv-southern', name: 'MV Southern Cross' },
];

const locations = [
  { id: 'bridge', name: 'Bridge' },
  { id: 'deck', name: 'Deck' },
  { id: 'engine', name: 'Engine Room' },
  { id: 'cargo', name: 'Cargo Bay' },
  { id: 'galley', name: 'Galley' },
  { id: 'accommodation', name: 'Accommodation' },
];

const camerasData = {
  'bridge': [
    { id: 'cam-b1', name: 'Bridge Main View', status: 'online', fps: 30, latency: 45, hasAlert: false },
    { id: 'cam-b2', name: 'Navigation Console', status: 'online', fps: 30, latency: 52, hasAlert: false },
    { id: 'cam-b3', name: 'Bridge Wing Port', status: 'online', fps: 25, latency: 48, hasAlert: false },
  ],
  'deck': [
    { id: 'cam-d1', name: 'Forward Deck', status: 'online', fps: 30, latency: 48, hasAlert: true },
    { id: 'cam-d2', name: 'Aft Deck', status: 'online', fps: 30, latency: 61, hasAlert: false },
    { id: 'cam-d3', name: 'Port Side Main', status: 'online', fps: 30, latency: 55, hasAlert: false },
    { id: 'cam-d4', name: 'Starboard Side', status: 'online', fps: 30, latency: 58, hasAlert: false },
    { id: 'cam-d5', name: 'Helipad Area', status: 'online', fps: 25, latency: 63, hasAlert: false },
  ],
  'engine': [
    { id: 'cam-e1', name: 'Main Engine Room', status: 'online', fps: 30, latency: 72, hasAlert: false },
    { id: 'cam-e2', name: 'Auxiliary Systems', status: 'offline', fps: 0, latency: 0, hasAlert: false },
    { id: 'cam-e3', name: 'Generator Room', status: 'online', fps: 30, latency: 68, hasAlert: false },
  ],
  'cargo': [
    { id: 'cam-c1', name: 'Cargo Bay 1', status: 'online', fps: 30, latency: 65, hasAlert: false },
    { id: 'cam-c2', name: 'Cargo Bay 2', status: 'online', fps: 30, latency: 68, hasAlert: false },
  ],
  'galley': [
    { id: 'cam-g1', name: 'Galley Main', status: 'online', fps: 30, latency: 50, hasAlert: false },
  ],
  'accommodation': [
    { id: 'cam-a1', name: 'Corridor Deck 1', status: 'online', fps: 30, latency: 54, hasAlert: false },
    { id: 'cam-a2', name: 'Corridor Deck 2', status: 'online', fps: 30, latency: 56, hasAlert: false },
  ],
};

const recentDetections = [
  { id: 1, type: 'PPE Violation', camera: 'Forward Deck', time: '14:32', severity: 'critical', thumbnail: true, hasScreenshot: true },
  { id: 2, type: 'Fire Detection', camera: 'Engine Room', time: '14:15', severity: 'critical', thumbnail: true, hasScreenshot: true },
  { id: 3, type: 'Restricted Area', camera: 'Cargo Bay 1', time: '13:45', severity: 'warning', thumbnail: true, hasScreenshot: true },
  { id: 4, type: 'Unattended Object', camera: 'Bridge', time: '12:20', severity: 'warning', thumbnail: true, hasScreenshot: true },
  { id: 5, type: 'Overcrowding', camera: 'Aft Deck', time: '11:30', severity: 'warning', thumbnail: true, hasScreenshot: false },
  { id: 6, type: 'Night Activity', camera: 'Port Side', time: '03:15', severity: 'info', thumbnail: true, hasScreenshot: true },
];

// AI-Captured Screenshots Data
const aiScreenshots = [
  { 
    id: 1, 
    timestamp: '03 Nov 2025, 14:32 UTC', 
    alertType: 'PPE Violation - Missing Helmet', 
    severity: 'critical',
    camera: 'CAM-D1 - Forward Deck',
    vessel: 'MV Boston'
  },
  { 
    id: 2, 
    timestamp: '03 Nov 2025, 14:15 UTC', 
    alertType: 'Fire and Smoke Detection', 
    severity: 'critical',
    camera: 'CAM-E2 - Engine Room',
    vessel: 'MV Boston'
  },
  { 
    id: 3, 
    timestamp: '03 Nov 2025, 13:45 UTC', 
    alertType: 'Intrusion - Restricted Area', 
    severity: 'warning',
    camera: 'CAM-C1 - Cargo Bay 1',
    vessel: 'MV Pacific Dawn'
  },
  { 
    id: 4, 
    timestamp: '03 Nov 2025, 12:20 UTC', 
    alertType: 'Unattended Object Detected', 
    severity: 'warning',
    camera: 'CAM-B1 - Bridge',
    vessel: 'MV Boston'
  },
  { 
    id: 5, 
    timestamp: '03 Nov 2025, 11:48 UTC', 
    alertType: 'Oil Spill Detection', 
    severity: 'critical',
    camera: 'CAM-D3 - Port Side Main',
    vessel: 'MV Atlantic Star'
  },
  { 
    id: 6, 
    timestamp: '03 Nov 2025, 10:22 UTC', 
    alertType: 'Night Time Activity', 
    severity: 'info',
    camera: 'CAM-D2 - Aft Deck',
    vessel: 'MV Nordic Explorer'
  },
];

export function LiveFeedPage({ onNavigate }: LiveFeedPageProps) {
  const [selectedVessel, setSelectedVessel] = useState('mv-boston');
  const [selectedLocation, setSelectedLocation] = useState('deck');
  const [selectedCamera, setSelectedCamera] = useState(camerasData.deck[0]);
  const [showToast, setShowToast] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [selectedScreenshot, setSelectedScreenshot] = useState<any>(null);

  const handleLocationChange = (location: string) => {
    setSelectedLocation(location);
    const cameras = camerasData[location as keyof typeof camerasData];
    setSelectedCamera(cameras[0]);
  };

  const cameras = camerasData[selectedLocation as keyof typeof camerasData];

  // Simulate AI violation detection and auto screenshot
  useEffect(() => {
    if (selectedCamera.hasAlert) {
      const timer = setTimeout(() => {
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [selectedCamera]);

  return (
    <div className="h-screen w-screen flex flex-col bg-background overflow-hidden">
      <TopNavbar />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar currentPage="live-feed" onNavigate={onNavigate} />
        
        <div className="flex-1 flex overflow-hidden">
          {/* Left Panel - Selectors */}
          <div className="w-72 glassmorphism p-6 space-y-6 overflow-y-auto">
            <div>
              <h3 className="text-foreground mb-4">Camera Selection</h3>
              
              <div className="space-y-4">
                {/* Vessel Selector */}
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Vessel</label>
                  <Select value={selectedVessel} onValueChange={setSelectedVessel}>
                    <SelectTrigger className="w-full bg-input-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {vessels.map((vessel) => (
                        <SelectItem key={vessel.id} value={vessel.id}>
                          {vessel.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Location Selector */}
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Location</label>
                  <Select value={selectedLocation} onValueChange={handleLocationChange}>
                    <SelectTrigger className="w-full bg-input-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.map((location) => (
                        <SelectItem key={location.id} value={location.id}>
                          {location.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Camera List */}
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Camera ({cameras.length})</label>
                  <div className="space-y-2">
                    {cameras.map((camera) => (
                      <button
                        key={camera.id}
                        onClick={() => setSelectedCamera(camera)}
                        className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                          selectedCamera.id === camera.id
                            ? 'border-primary bg-primary/10 glow-effect'
                            : camera.hasAlert
                            ? 'border-destructive/50 bg-destructive/5 hover:border-destructive'
                            : 'border-primary/20 hover:border-primary/50 hover:bg-muted/30'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2">
                            <Camera className={`w-4 h-4 ${
                              camera.status === 'online' ? 'text-success' : 'text-muted-foreground'
                            }`} />
                            <span className="text-sm text-foreground">{camera.name}</span>
                          </div>
                          {camera.hasAlert && (
                            <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Badge className={
                            camera.status === 'online' 
                              ? 'bg-success/20 text-success text-xs' 
                              : 'bg-muted text-muted-foreground text-xs'
                          }>
                            {camera.status}
                          </Badge>
                          {camera.status === 'online' && (
                            <span>{camera.fps} FPS</span>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Connection Info */}
            <div className="glassmorphism p-4 rounded-lg">
              <h4 className="text-primary mb-3">Connection Status</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Signal Strength</span>
                  <div className="flex items-center gap-2">
                    <Signal className="w-4 h-4 text-success" />
                    <span className="text-sm text-success">Strong</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Bandwidth</span>
                  <span className="text-sm text-foreground">2.4 Mbps</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Active Streams</span>
                  <span className="text-sm text-foreground">1 / 4</span>
                </div>
              </div>
            </div>
          </div>

          {/* Center Panel - Video Feed */}
          <div className="flex-1 flex flex-col p-6 overflow-hidden">
            {/* Main Video Feed */}
            <div className="flex-1 mb-6">
              <div className="h-full glassmorphism rounded-xl overflow-hidden">
                <div className="relative h-full">
                  {/* Video Feed */}
                  <div 
                    className={`absolute inset-0 bg-cover bg-center border-4 ${
                      selectedCamera.hasAlert ? 'border-destructive animate-pulse' : 'border-transparent'
                    }`}
                    style={{
                      backgroundImage: 'url(https://images.unsplash.com/photo-1660544282827-5e8533ef13a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGlwJTIwdmVzc2VsJTIwZGVja3xlbnwxfHx8fDE3NjIwOTY0MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)',
                      filter: selectedCamera.status === 'offline' ? 'grayscale(100%)' : 'none',
                    }}
                  />

                  {/* Top-Right Overlays */}
                  <div className="absolute top-4 right-4 space-y-2">
                    {/* Connection Status */}
                    <div className="glassmorphism px-4 py-2 rounded-lg flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        selectedCamera.status === 'online' ? 'bg-success animate-pulse' : 'bg-destructive'
                      }`} />
                      <span className="text-sm text-foreground capitalize">{selectedCamera.status}</span>
                    </div>

                    {/* FPS & Latency */}
                    {selectedCamera.status === 'online' && (
                      <>
                        <div className="glassmorphism px-4 py-2 rounded-lg flex items-center gap-2">
                          <Activity className="w-4 h-4 text-primary" />
                          <span className="text-sm text-foreground">{selectedCamera.fps} FPS</span>
                        </div>
                        <div className="glassmorphism px-4 py-2 rounded-lg flex items-center gap-2">
                          <Signal className="w-4 h-4 text-success" />
                          <span className="text-sm text-foreground">{selectedCamera.latency}ms</span>
                        </div>
                      </>
                    )}

                    {/* Alert Indicator */}
                    {selectedCamera.hasAlert && (
                      <div className="glassmorphism px-4 py-2 rounded-lg flex items-center gap-2 border-2 border-destructive animate-pulse">
                        <AlertTriangle className="w-4 h-4 text-destructive" />
                        <span className="text-sm text-destructive">Violation Detected</span>
                      </div>
                    )}
                  </div>

                  {/* AI Screenshot Toast Notification */}
                  {showToast && (
                    <div className="absolute bottom-20 right-4 animate-in slide-in-from-right fade-in duration-300">
                      <div className="glassmorphism px-6 py-4 rounded-lg border-2 border-primary glow-effect max-w-sm">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                            <Camera className="w-5 h-5 text-primary animate-pulse" />
                          </div>
                          <div>
                            <p className="text-sm text-foreground mb-1">
                              <strong>⚠️ Violation Detected</strong>
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Screenshot Captured Automatically
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Bottom Info Bar */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background/90 to-transparent">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Camera className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-foreground">{selectedCamera.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {vessels.find(v => v.id === selectedVessel)?.name} • {locations.find(l => l.id === selectedLocation)?.name}
                          </p>
                        </div>
                      </div>
                      <div className="text-sm text-foreground">
                        {new Date().toLocaleTimeString()}
                      </div>
                    </div>
                  </div>

                  {/* Offline Overlay */}
                  {selectedCamera.status === 'offline' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-background/60 backdrop-blur-sm">
                      <div className="text-center">
                        <AlertTriangle className="w-16 h-16 text-destructive mx-auto mb-4" />
                        <p className="text-foreground mb-2">Camera Offline</p>
                        <p className="text-sm text-muted-foreground">Connection lost. Attempting to reconnect...</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Camera Thumbnail Grid */}
            <div className="grid grid-cols-6 gap-3">
              {cameras.map((camera) => (
                <button
                  key={camera.id}
                  onClick={() => setSelectedCamera(camera)}
                  className={`group relative aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                    selectedCamera.id === camera.id 
                      ? 'border-primary glow-effect' 
                      : camera.hasAlert
                      ? 'border-destructive/60'
                      : 'border-primary/20 hover:border-primary/50'
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-background" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Camera className={`w-6 h-6 ${
                      camera.status === 'online' ? 'text-primary' : 'text-muted-foreground'
                    }`} />
                  </div>
                  
                  {/* Hover Preview */}
                  <div className="absolute inset-0 bg-background/90 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Play className="w-8 h-8 text-primary" />
                  </div>

                  {/* Camera Name */}
                  <div className="absolute bottom-0 left-0 right-0 p-1.5 bg-background/90">
                    <p className="text-xs text-foreground truncate">{camera.name}</p>
                  </div>

                  {/* Status Indicators */}
                  {camera.status === 'online' && (
                    <div className="absolute top-1 right-1">
                      <div className={`w-2 h-2 rounded-full ${
                        camera.hasAlert ? 'bg-destructive animate-pulse' : 'bg-success'
                      }`} />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Right Panel - Quick Controls */}
          <div className="w-72 glassmorphism p-6 space-y-4">
            <h3 className="text-foreground mb-4">Quick Controls</h3>
            
            <Button 
              className="w-full bg-destructive/20 hover:bg-destructive/30 text-destructive border-2 border-destructive/50 glow-effect"
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              Trigger Manual Alert
            </Button>

            <div className="space-y-2">
              <Button 
                className="w-full bg-primary/20 hover:bg-primary/30 text-primary border border-primary/50"
              >
                <Download className="w-4 h-4 mr-2" />
                Capture Snapshot
              </Button>
              <p className="text-xs text-muted-foreground px-2">
                Manual screenshots available anytime. AI automatically captures images during detected events.
              </p>
            </div>

            <Button 
              className="w-full bg-primary/20 hover:bg-primary/30 text-primary border border-primary/50 glow-effect"
              onClick={() => setShowGallery(true)}
            >
              <ImageIcon className="w-4 h-4 mr-2" />
              View AI-Captured Screenshots
            </Button>

            <Button 
              className="w-full bg-muted/30 hover:bg-muted/50 text-foreground border border-primary/20"
            >
              <Maximize2 className="w-4 h-4 mr-2" />
              Fullscreen Mode
            </Button>

            <div className="pt-4 border-t border-primary/20">
              <h4 className="text-foreground mb-3">Recording Options</h4>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <div className="w-2 h-2 rounded-full bg-destructive mr-2 animate-pulse" />
                  Start Recording
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Clock className="w-4 h-4 mr-2" />
                  View Recordings
                </Button>
              </div>
            </div>

            {/* Camera Details */}
            <div className="pt-4 border-t border-primary/20">
              <h4 className="text-foreground mb-3">Camera Details</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Camera ID</span>
                  <span className="text-foreground font-mono">{selectedCamera.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Resolution</span>
                  <span className="text-foreground">1920x1080</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Frame Rate</span>
                  <span className="text-foreground">{selectedCamera.fps} FPS</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Codec</span>
                  <span className="text-foreground">H.264</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-primary/20">
                  <span className="text-muted-foreground">Auto Screenshot</span>
                  <span className="text-primary">Enabled (AI-Triggered)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Timeline - Recent Detections */}
      <div className="h-48 glassmorphism border-t border-primary/20 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-foreground">Recent Detections</h3>
          <Button variant="ghost" size="sm" onClick={() => onNavigate('alerts')}>
            View All Alerts
          </Button>
        </div>
        
        <div className="flex gap-3 overflow-x-auto pb-2">
          {recentDetections.map((detection) => (
            <div
              key={detection.id}
              className="flex-shrink-0 w-56 cursor-pointer group"
            >
              <div className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all mb-2 ${
                detection.severity === 'critical' 
                  ? 'border-destructive group-hover:glow-effect' 
                  : detection.severity === 'warning'
                  ? 'border-warning group-hover:border-warning/80'
                  : 'border-primary/30 group-hover:border-primary/60'
              }`}>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-background" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Play className="w-10 h-10 text-primary opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>
                
                {/* Screenshot Camera Icon Overlay */}
                {detection.hasScreenshot && (
                  <div className="absolute top-2 left-2 group-hover/icon:scale-110 transition-transform">
                    <div className="relative">
                      <div className="w-7 h-7 rounded-full bg-primary/90 flex items-center justify-center glow-effect">
                        <Camera className="w-4 h-4 text-background" />
                      </div>
                      {/* Tooltip */}
                      <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 opacity-0 group-hover/icon:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                        <div className="glassmorphism px-3 py-1.5 rounded text-xs text-foreground">
                          Screenshot captured automatically — click to view
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Severity Badge */}
                <div className="absolute top-2 right-2">
                  <Badge className={
                    detection.severity === 'critical' 
                      ? 'bg-destructive/90 text-white' 
                      : detection.severity === 'warning'
                      ? 'bg-warning/90 text-background'
                      : 'bg-primary/90 text-white'
                  }>
                    {detection.severity}
                  </Badge>
                </div>
              </div>
              
              <div className="space-y-1">
                <p className="text-sm text-foreground">{detection.type}</p>
                <p className="text-xs text-muted-foreground">{detection.camera}</p>
                <div className="flex items-center gap-2">
                  <Clock className="w-3 h-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{detection.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Screenshots Gallery Modal */}
      <Dialog open={showGallery} onOpenChange={setShowGallery}>
        <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto glassmorphism border-2 border-primary/30">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-foreground">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <ImageIcon className="w-5 h-5 text-primary" />
              </div>
              AI-Captured Screenshots
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              Automatically captured during alert detections • {aiScreenshots.length} total screenshots
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid grid-cols-3 gap-4 mt-4">
            {aiScreenshots.map((screenshot) => (
              <div
                key={screenshot.id}
                className="group cursor-pointer"
                onClick={() => setSelectedScreenshot(screenshot)}
              >
                <div className={`aspect-video rounded-lg overflow-hidden border-2 mb-2 transition-all ${
                  screenshot.severity === 'critical' 
                    ? 'border-destructive/50 hover:border-destructive group-hover:glow-effect' 
                    : screenshot.severity === 'warning'
                    ? 'border-warning/50 hover:border-warning'
                    : 'border-primary/30 hover:border-primary'
                }`}>
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-background flex items-center justify-center relative">
                    <Camera className="w-12 h-12 text-primary opacity-40" />
                    
                    {/* Severity Badge */}
                    <div className="absolute top-2 right-2">
                      <Badge className={`text-xs ${
                        screenshot.severity === 'critical' 
                          ? 'bg-destructive/90 text-white' 
                          : screenshot.severity === 'warning'
                          ? 'bg-warning/90 text-background'
                          : 'bg-primary/90 text-white'
                      }`}>
                        {screenshot.severity}
                      </Badge>
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Maximize2 className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                </div>
                
                <div className="space-y-1">
                  <p className="text-sm text-foreground">{screenshot.alertType}</p>
                  <p className="text-xs text-muted-foreground">{screenshot.camera}</p>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{screenshot.timestamp}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Screenshot Preview Modal */}
      {selectedScreenshot && (
        <Dialog open={!!selectedScreenshot} onOpenChange={() => setSelectedScreenshot(null)}>
          <DialogContent className="max-w-3xl glassmorphism border-2 border-primary/30">
            <DialogHeader>
              <div className="flex items-center justify-between">
                <DialogTitle className="text-foreground">{selectedScreenshot.alertType}</DialogTitle>
                <Badge className={
                  selectedScreenshot.severity === 'critical' 
                    ? 'bg-destructive/20 text-destructive' 
                    : selectedScreenshot.severity === 'warning'
                    ? 'bg-warning/20 text-warning'
                    : 'bg-primary/20 text-primary'
                }>
                  {selectedScreenshot.severity.toUpperCase()}
                </Badge>
              </div>
              <DialogDescription className="text-sm text-muted-foreground">
                AI-captured screenshot from {selectedScreenshot.camera}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 mt-4">
              {/* Screenshot Image */}
              <div className="aspect-video rounded-lg overflow-hidden border-2 border-primary/20">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-background flex items-center justify-center">
                  <Camera className="w-24 h-24 text-primary opacity-30" />
                </div>
              </div>

              {/* Details */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-muted-foreground">Camera</label>
                  <p className="text-foreground">{selectedScreenshot.camera}</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Vessel</label>
                  <p className="text-foreground">{selectedScreenshot.vessel}</p>
                </div>
                <div className="col-span-2">
                  <label className="text-sm text-muted-foreground">Timestamp</label>
                  <p className="text-foreground">{selectedScreenshot.timestamp}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button className="flex-1 bg-primary/20 hover:bg-primary/30 text-primary border border-primary/50">
                  <Download className="w-4 h-4 mr-2" />
                  Download Screenshot
                </Button>
                <Button 
                  className="flex-1 bg-muted/30 hover:bg-muted/50 text-foreground border border-primary/20"
                  onClick={() => onNavigate('alerts')}
                >
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  View Related Alert
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
