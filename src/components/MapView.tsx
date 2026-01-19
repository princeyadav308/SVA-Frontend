import { Search, Layers, ZoomIn, ZoomOut, Navigation, Maximize2, Map as MapIcon, Globe } from 'lucide-react';
import { useState, useRef } from 'react';

interface Vessel {
  id: string;
  name: string;
  lat: number;
  lng: number;
  status: 'normal' | 'warning' | 'critical';
  imo?: string;
  location?: string;
  connectivity?: string;
  lastSync?: string;
  crew?: number;
  origin?: { lat: number; lng: number; name: string; code: string };
  destination?: { lat: number; lng: number; name: string; code: string };
  heading?: number; // Direction in degrees (0-360)
  speed?: number; // Speed in knots
  course?: number; // Course in degrees
  draught?: number; // Draught in meters
  atd?: string; // Actual Time of Departure
  eta?: string; // Estimated Time of Arrival
  progress?: number; // Journey progress percentage
}

interface MapViewProps {
  vessels: Vessel[];
  onVesselClick: (vessel: Vessel) => void;
  onShowPreview: () => void;
}

export function MapView({ vessels, onVesselClick, onShowPreview }: MapViewProps) {
  const [mapType, setMapType] = useState<'satellite' | 'map'>('map');
  const [zoom, setZoom] = useState(2);
  const [center, setCenter] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [selectedVessel, setSelectedVessel] = useState<Vessel | null>(null);
  const [hoveredVessel, setHoveredVessel] = useState<Vessel | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showPastTrack, setShowPastTrack] = useState(false);
  const [showRouteForecast, setShowRouteForecast] = useState(true);
  const mapRef = useRef<HTMLDivElement>(null);

  const statusColors = {
    normal: '#22c55e',
    warning: '#f59e0b',
    critical: '#ef4444',
  };

  // Convert lat/lng to pixel positions
  const projectToPixels = (lat: number, lng: number) => {
    const x = ((lng / 100) * 100) + center.x;
    const y = ((lat / 100) * 100) + center.y;
    return { x, y };
  };

  // Handle mouse interactions - Removed dragging functionality
  const handleMouseDown = (e: React.MouseEvent) => {
    // Dragging disabled
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    // Dragging disabled
  };

  const handleMouseUp = () => {
    // Dragging disabled
  };

  // Zoom controls
  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.5, 6));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.5, 1));
  const handleResetView = () => {
    setZoom(2);
    setCenter({ x: 0, y: 0 });
  };

  // Handle vessel click
  const handleVesselClick = (vessel: Vessel, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedVessel(vessel);
    onVesselClick(vessel);
  };

  // Generate route path
  const generateRoutePath = (vessel: Vessel) => {
    if (!vessel.origin || !vessel.destination) return null;
    
    const origin = projectToPixels(vessel.origin.lat, vessel.origin.lng);
    const current = projectToPixels(vessel.lat, vessel.lng);
    const destination = projectToPixels(vessel.destination.lat, vessel.destination.lng);
    
    // Past track (completed journey)
    const pastPath = `M ${origin.x},${origin.y} L ${current.x},${current.y}`;
    
    // Route forecast (remaining journey)
    const forecastPath = `M ${current.x},${current.y} L ${destination.x},${destination.y}`;
    
    return { pastPath, forecastPath, origin, current, destination };
  };

  return (
    <div className="relative h-full rounded-xl overflow-hidden glassmorphism">
      {/* Search Bar */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 w-96">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search Marine Traffic"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg glassmorphism text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
      </div>

      {/* Map Container */}
      <div 
        ref={mapRef}
        className="absolute inset-0"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* Map Layer */}
        <div 
          className="absolute inset-0 transition-transform duration-300"
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'center center',
          }}
        >
          {/* Realistic Map Background */}
          {mapType === 'map' ? (
            <div 
              className="absolute inset-0"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2000)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'grayscale(0.3) brightness(0.95)',
              }}
            >
              {/* Light overlay for better contrast */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-100/80 via-slate-200/70 to-slate-300/80" />
            </div>
          ) : (
            <div 
              className="absolute inset-0"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'brightness(0.7)',
              }}
            />
          )}

          {/* Grid Lines */}
          <svg className="absolute inset-0 w-full h-full opacity-10">
            {[...Array(10)].map((_, i) => (
              <g key={i}>
                <line
                  x1="0"
                  y1={`${i * 10}%`}
                  x2="100%"
                  y2={`${i * 10}%`}
                  stroke="#94a3b8"
                  strokeWidth="0.5"
                />
                <line
                  x1={`${i * 10}%`}
                  y1="0"
                  x2={`${i * 10}%`}
                  y2="100%"
                  stroke="#94a3b8"
                  strokeWidth="0.5"
                />
              </g>
            ))}
          </svg>

          {/* Route Paths Layer */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
            {vessels.map((vessel) => {
              const routeData = generateRoutePath(vessel);
              if (!routeData) return null;
              
              const { pastPath, forecastPath } = routeData;
              const isSelected = selectedVessel?.id === vessel.id;
              
              return (
                <g key={`route-${vessel.id}`}>
                  {/* Past Track */}
                  {showPastTrack && (
                    <path
                      d={pastPath}
                      fill="none"
                      stroke={statusColors[vessel.status]}
                      strokeWidth={isSelected ? "3" : "2"}
                      opacity={isSelected ? "0.7" : "0.3"}
                      strokeDasharray="5 3"
                    />
                  )}
                  
                  {/* Route Forecast */}
                  {showRouteForecast && (
                    <path
                      d={forecastPath}
                      fill="none"
                      stroke={statusColors[vessel.status]}
                      strokeWidth={isSelected ? "2.5" : "1.5"}
                      opacity={isSelected ? "0.5" : "0.2"}
                      strokeDasharray="8 6"
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Vessel Markers Layer */}
          <div className="absolute inset-0">
            {vessels.map((vessel) => {
              const pos = projectToPixels(vessel.lat, vessel.lng);
              const heading = vessel.heading || 0;
              const isSelected = selectedVessel?.id === vessel.id;
              const isHovered = hoveredVessel?.id === vessel.id;
              
              return (
                <div
                  key={vessel.id}
                  className="absolute vessel-marker"
                  style={{
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <button
                    onClick={(e) => handleVesselClick(vessel, e)}
                    onMouseEnter={() => setHoveredVessel(vessel)}
                    onMouseLeave={() => setHoveredVessel(null)}
                    className="relative group"
                  >
                    {/* Triangular Ship Icon */}
                    <svg
                      width={isSelected ? "28" : "20"}
                      height={isSelected ? "28" : "20"}
                      viewBox="0 0 24 24"
                      className="transition-all duration-200"
                      style={{
                        transform: `rotate(${heading}deg)`,
                        filter: isSelected ? `drop-shadow(0 0 8px ${statusColors[vessel.status]})` : 'none',
                      }}
                    >
                      <path
                        d="M12 2 L20 20 L12 16 L4 20 Z"
                        fill={statusColors[vessel.status]}
                        stroke={isSelected ? '#fff' : statusColors[vessel.status]}
                        strokeWidth={isSelected ? "2" : "1"}
                      />
                    </svg>

                    {/* Hover Tooltip */}
                    {isHovered && !isSelected && (
                      <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-lg glassmorphism whitespace-nowrap text-xs z-50 animate-in fade-in duration-200">
                        <div className="text-foreground">{vessel.name}</div>
                        {vessel.speed && (
                          <div className="text-muted-foreground">
                            {vessel.speed}kn • {vessel.course}°
                          </div>
                        )}
                      </div>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Vessel Detail Card - Left Side */}
      {selectedVessel && (
        <div className="absolute top-20 left-4 w-80 z-30 animate-in slide-in-from-left duration-300">
          <div className="glassmorphism rounded-xl border border-primary/20 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-primary/20 to-primary/10 px-4 py-3 border-b border-primary/20">
              <div className="flex items-center justify-between">
                <button className="px-3 py-1.5 rounded-md bg-background/80 text-xs hover:bg-background transition-colors">
                  Add to fleet
                </button>
                <button 
                  onClick={() => onShowPreview()}
                  className="px-3 py-1.5 rounded-md bg-primary text-primary-foreground text-xs hover:bg-primary/90 transition-colors"
                >
                  Vessel details
                </button>
              </div>
            </div>

            {/* Vessel Codes */}
            <div className="px-4 py-3 border-b border-primary/10">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-2xl text-foreground">
                    {selectedVessel.origin?.code || 'CN LKU'}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    ATD: {selectedVessel.atd || '2025-11-24 08:51'}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl text-foreground">
                    {selectedVessel.destination?.code || 'BR SPB'}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    Reported ETA:<br />{selectedVessel.eta || '2025-12-31 05:30'}
                  </div>
                </div>
                <button className="ml-3 w-6 h-6 rounded-full bg-foreground/10 flex items-center justify-center hover:bg-foreground/20 transition-colors">
                  <span className="text-xs">ⓘ</span>
                </button>
              </div>

              {/* Progress Bar */}
              <div className="relative">
                <div className="h-1.5 bg-muted-foreground/20 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-primary/80 rounded-full transition-all duration-500"
                    style={{ width: `${selectedVessel.progress || 65}%` }}
                  />
                </div>
                {/* Ship Icon on Progress - Arrow pointing right */}
                <div 
                  className="absolute -top-2 -translate-x-1/2"
                  style={{ left: `${selectedVessel.progress || 65}%` }}
                >
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg">
                    <svg width="16" height="16" viewBox="0 0 24 24">
                      <path
                        d="M4 12 L20 4 L16 12 L20 20 Z"
                        fill="white"
                      />
                    </svg>
                  </div>
                </div>
                {/* Start and End Dots */}
                <div className="absolute -top-0.5 left-0 w-2.5 h-2.5 bg-muted rounded-full" />
                <div className="absolute -top-0.5 right-0 w-2.5 h-2.5 bg-muted rounded-full" />
              </div>

              {/* Track Buttons */}
              <div className="flex gap-2 mt-6">
                <button
                  onClick={() => setShowPastTrack(!showPastTrack)}
                  className={`flex-1 px-4 py-2 rounded-lg text-xs transition-all ${
                    showPastTrack
                      ? 'bg-primary/20 text-primary border border-primary/30'
                      : 'bg-muted/50 text-foreground hover:bg-muted'
                  }`}
                >
                  <span className="mr-2">←</span>
                  Past track
                </button>
                <button
                  onClick={() => setShowRouteForecast(!showRouteForecast)}
                  className={`flex-1 px-4 py-2 rounded-lg text-xs transition-all ${
                    showRouteForecast
                      ? 'bg-primary/20 text-primary border border-primary/30'
                      : 'bg-muted/50 text-foreground hover:bg-muted'
                  }`}
                >
                  <span className="mr-2">⋯</span>
                  Route forecast
                </button>
              </div>
            </div>

            {/* Vessel Information */}
            <div className="px-4 py-3">
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div>
                  <div className="text-muted-foreground mb-1">Navigational status:</div>
                  <div className="text-foreground">
                    Underway Using Engine
                  </div>
                </div>
                <div>
                  <div className="text-muted-foreground mb-1">Speed/Course:</div>
                  <div className="text-foreground">
                    {selectedVessel.speed || '10.1'}kn / {selectedVessel.course || '297'}°
                  </div>
                </div>
                <div>
                  <div className="text-muted-foreground mb-1">Draught:</div>
                  <div className="text-foreground">
                    {selectedVessel.draught || '11.6'}m
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-primary/10 text-xs text-muted-foreground">
                Received: <span className="text-foreground">43 minutes ago</span> (AIS source: Roaming)
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Map Controls - Right Side */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
        <button 
          onClick={handleZoomIn}
          className="w-10 h-10 rounded-lg glassmorphism hover:bg-primary/20 transition-all flex items-center justify-center group"
          title="Zoom In"
        >
          <ZoomIn className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
        </button>
        <button 
          onClick={handleZoomOut}
          className="w-10 h-10 rounded-lg glassmorphism hover:bg-primary/20 transition-all flex items-center justify-center group"
          title="Zoom Out"
        >
          <ZoomOut className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
        </button>
        <button 
          onClick={handleResetView}
          className="w-10 h-10 rounded-lg glassmorphism hover:bg-primary/20 transition-all flex items-center justify-center group"
          title="Reset View"
        >
          <Navigation className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
        </button>
        <div className="h-px bg-primary/20 my-1" />
        <button 
          onClick={() => setMapType(mapType === 'map' ? 'satellite' : 'map')}
          className="w-10 h-10 rounded-lg glassmorphism hover:bg-primary/20 transition-all flex items-center justify-center group"
          title="Toggle Map Type"
        >
          {mapType === 'map' ? (
            <Globe className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
          ) : (
            <MapIcon className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
          )}
        </button>
        <button 
          className="w-10 h-10 rounded-lg glassmorphism hover:bg-primary/20 transition-all flex items-center justify-center group"
          title="Layers"
        >
          <Layers className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
        </button>
        <button 
          className="w-10 h-10 rounded-lg glassmorphism hover:bg-primary/20 transition-all flex items-center justify-center group"
          title="Fullscreen"
        >
          <Maximize2 className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
        </button>
      </div>

      {/* Scale Indicator - Bottom Left */}
      <div className="absolute bottom-4 left-4 z-20">
        <div className="glassmorphism px-3 py-2 rounded-lg">
          <div className="flex items-center gap-2 text-xs text-foreground">
            <div className="w-20 h-0.5 bg-foreground relative">
              <div className="absolute -left-0.5 -top-1 w-0.5 h-3 bg-foreground" />
              <div className="absolute -right-0.5 -top-1 w-0.5 h-3 bg-foreground" />
            </div>
            <span>200 km</span>
          </div>
        </div>
      </div>

      {/* Legend - Bottom Center */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20">
        <div className="glassmorphism px-4 py-2 rounded-lg flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path d="M12 2 L20 20 L12 16 L4 20 Z" fill={statusColors.normal} />
            </svg>
            <span className="text-foreground">Normal</span>
          </div>
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path d="M12 2 L20 20 L12 16 L4 20 Z" fill={statusColors.warning} />
            </svg>
            <span className="text-foreground">Warning</span>
          </div>
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path d="M12 2 L20 20 L12 16 L4 20 Z" fill={statusColors.critical} />
            </svg>
            <span className="text-foreground">Critical</span>
          </div>
        </div>
      </div>
    </div>
  );
}