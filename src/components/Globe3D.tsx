import { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Html, Sphere, Line } from '@react-three/drei';
import * as THREE from 'three';
import { Ship } from 'lucide-react';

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
  origin?: { lat: number; lng: number; name: string };
  destination?: { lat: number; lng: number; name: string };
}

interface Globe3DProps {
  vessels: Vessel[];
  onVesselClick: (vessel: Vessel) => void;
  selectedVesselId: string | null;
  mapType: 'map' | 'satellite';
}

// Convert lat/lng to 3D sphere coordinates
function latLngToVector3(lat: number, lng: number, radius: number = 2): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  
  return new THREE.Vector3(x, y, z);
}

// Create curved route path between two points on sphere
function createCurvedPath(start: THREE.Vector3, end: THREE.Vector3, segments: number = 50): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const point = new THREE.Vector3().lerpVectors(start, end, t);
    // Push outward to create arc
    point.normalize().multiplyScalar(2.05 + Math.sin(t * Math.PI) * 0.1);
    points.push(point);
  }
  return points;
}

function VesselMarker({ 
  vessel, 
  onClick, 
  isSelected 
}: { 
  vessel: Vessel; 
  onClick: () => void; 
  isSelected: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const position = useMemo(() => latLngToVector3(vessel.lat, vessel.lng, 2.08), [vessel.lat, vessel.lng]);
  
  const statusColors = {
    normal: '#00e676',
    warning: '#ffd740',
    critical: '#ff7043',
  };

  return (
    <group position={position}>
      {/* Glow Sphere */}
      <Sphere args={[0.04, 16, 16]}>
        <meshBasicMaterial 
          color={statusColors[vessel.status]} 
          transparent 
          opacity={isSelected || hovered ? 0.8 : 0.6}
        />
      </Sphere>
      
      {/* Outer Ring - Pulse effect for critical */}
      {vessel.status === 'critical' && (
        <Sphere args={[0.08, 16, 16]}>
          <meshBasicMaterial 
            color={statusColors.critical} 
            transparent 
            opacity={0.3}
            side={THREE.BackSide}
          />
        </Sphere>
      )}
      
      {/* Selection Ring */}
      {isSelected && (
        <Sphere args={[0.1, 16, 16]}>
          <meshBasicMaterial 
            color="#00b8d4" 
            transparent 
            opacity={0.3}
            wireframe
          />
        </Sphere>
      )}
      
      {/* Interactive Hitbox */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
      
      {/* Tooltip */}
      {(hovered || isSelected) && (
        <Html distanceFactor={8} center>
          <div className="pointer-events-none animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="px-4 py-3 rounded-xl glassmorphism border-2 border-primary/30 min-w-[220px] shadow-2xl backdrop-blur-xl">
              <div className="flex items-center gap-2 mb-2">
                <Ship className="w-4 h-4 text-primary" />
                <span className="text-foreground text-sm">{vessel.name}</span>
              </div>
              
              <div className="flex items-center gap-2 mb-2">
                <div 
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: statusColors[vessel.status] }}
                />
                <span className="text-xs text-muted-foreground capitalize">{vessel.status}</span>
              </div>

              <div className="space-y-1 text-xs border-t border-primary/20 pt-2">
                {vessel.location && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Location</span>
                    <span className="text-foreground">{vessel.location}</span>
                  </div>
                )}
                {vessel.connectivity && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Signal</span>
                    <span className={
                      vessel.connectivity === 'Strong' ? 'text-success' :
                      vessel.connectivity === 'Moderate' ? 'text-warning' :
                      'text-destructive'
                    }>
                      {vessel.connectivity}
                    </span>
                  </div>
                )}
              </div>
              
              <div className="mt-2 pt-2 border-t border-primary/20 text-center">
                <span className="text-xs text-primary">Click to view details →</span>
              </div>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

function RouteVisualization({ vessel }: { vessel: Vessel }) {
  if (!vessel.origin || !vessel.destination) return null;

  const startPos = useMemo(() => latLngToVector3(vessel.origin!.lat, vessel.origin!.lng, 2.05), [vessel.origin]);
  const endPos = useMemo(() => latLngToVector3(vessel.destination!.lat, vessel.destination!.lng, 2.05), [vessel.destination]);
  const routePath = useMemo(() => createCurvedPath(startPos, endPos), [startPos, endPos]);

  return (
    <>
      {/* Route Line */}
      <Line
        points={routePath}
        color="#00b8d4"
        lineWidth={2}
        transparent
        opacity={0.6}
      />
      
      {/* Origin Marker */}
      <group position={startPos}>
        <Sphere args={[0.03, 16, 16]}>
          <meshBasicMaterial color="#00e676" />
        </Sphere>
      </group>
      
      {/* Destination Marker */}
      <group position={endPos}>
        <Sphere args={[0.03, 16, 16]}>
          <meshBasicMaterial color="#00b8d4" />
        </Sphere>
      </group>
    </>
  );
}

function Earth({ mapType }: { mapType: 'map' | 'satellite' }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Slow auto-rotation when idle
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.05;
    }
  });

  const earthTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d')!;
    
    if (mapType === 'satellite') {
      // Satellite view - realistic earth colors
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#1a4d6d');
      gradient.addColorStop(0.5, '#0a3a5c');
      gradient.addColorStop(1, '#1a4d6d');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Add continents (simplified)
      ctx.fillStyle = '#2d5a3d';
      // North America
      ctx.fillRect(200, 300, 400, 300);
      // South America
      ctx.fillRect(300, 600, 250, 400);
      // Europe/Africa
      ctx.fillRect(900, 250, 500, 600);
      // Asia
      ctx.fillRect(1300, 200, 600, 500);
      // Australia
      ctx.fillRect(1600, 650, 250, 200);
    } else {
      // Map view - stylized blue theme
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#0a2c5f');
      gradient.addColorStop(0.5, '#071c3f');
      gradient.addColorStop(1, '#0a2c5f');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Continents with blue tint
      ctx.fillStyle = '#1e3a5f';
      // North America
      ctx.fillRect(200, 300, 400, 300);
      // South America  
      ctx.fillRect(300, 600, 250, 400);
      // Europe/Africa
      ctx.fillRect(900, 250, 500, 600);
      // Asia
      ctx.fillRect(1300, 200, 600, 500);
      // Australia
      ctx.fillRect(1600, 650, 250, 200);
      
      // Grid overlay
      ctx.strokeStyle = 'rgba(0, 184, 212, 0.15)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 18; i++) {
        const y = (canvas.height / 18) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
      for (let i = 0; i < 36; i++) {
        const x = (canvas.width / 36) * i;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
    }
    
    return new THREE.CanvasTexture(canvas);
  }, [mapType]);

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[2, 64, 64]} />
      <meshPhongMaterial 
        map={earthTexture}
        emissive="#001122"
        emissiveIntensity={0.2}
        shininess={10}
      />
    </mesh>
  );
}

function Clouds() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.03;
    }
  });

  const cloudTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext('2d')!;
    
    // Create cloud pattern
    for (let i = 0; i < 50; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const radius = Math.random() * 40 + 20;
      
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    }
    
    return new THREE.CanvasTexture(canvas);
  }, []);

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[2.02, 64, 64]} />
      <meshPhongMaterial 
        map={cloudTexture}
        transparent
        opacity={0.4}
        depthWrite={false}
      />
    </mesh>
  );
}

function Stars() {
  const starsRef = useRef<THREE.Points>(null);
  
  const starGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const vertices = [];
    
    for (let i = 0; i < 2000; i++) {
      const x = (Math.random() - 0.5) * 100;
      const y = (Math.random() - 0.5) * 100;
      const z = (Math.random() - 0.5) * 100;
      vertices.push(x, y, z);
    }
    
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    return geometry;
  }, []);

  return (
    <points ref={starsRef} geometry={starGeometry}>
      <pointsMaterial 
        color="#ffffff" 
        size={0.05} 
        transparent 
        opacity={0.6}
        sizeAttenuation={true}
      />
    </points>
  );
}

function Scene({ vessels, onVesselClick, selectedVesselId, mapType }: Globe3DProps) {
  const { camera } = useThree();

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 3, 5]} intensity={1} />
      <pointLight position={[-5, -3, -5]} intensity={0.3} />

      {/* Stars Background */}
      <Stars />

      {/* Earth */}
      <Earth mapType={mapType} />

      {/* Cloud Layer */}
      <Clouds />

      {/* Vessels and Routes */}
      {vessels.map((vessel) => (
        <group key={vessel.id}>
          <VesselMarker 
            vessel={vessel}
            onClick={() => onVesselClick(vessel)}
            isSelected={selectedVesselId === vessel.id}
          />
          {selectedVesselId === vessel.id && <RouteVisualization vessel={vessel} />}
        </group>
      ))}

      {/* Controls */}
      <OrbitControls 
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.5}
        zoomSpeed={0.8}
        minDistance={3}
        maxDistance={10}
        enablePan={false}
      />
    </>
  );
}

export function Globe3D({ vessels, onVesselClick, selectedVesselId, mapType }: Globe3DProps) {
  return (
    <div className="w-full h-full">
      <Canvas 
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: 'high-performance'
        }}
      >
        <Scene 
          vessels={vessels}
          onVesselClick={onVesselClick}
          selectedVesselId={selectedVesselId}
          mapType={mapType}
        />
      </Canvas>
    </div>
  );
}
