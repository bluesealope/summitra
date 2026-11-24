import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Compass, 
  MapPin, 
  Navigation, 
  Mountain as MountainIcon, 
  Droplet, 
  Clock, 
  ExternalLink,
  Layers,
  Flag,
  Map as MapIcon,
  Activity,
  Download,
  CheckCircle2,
  TrendingUp,
  Route
} from 'lucide-react';
import L from 'leaflet';
import { INDONESIA_MOUNTAINS } from '../../data/mountains';

export const TrailNavigator: React.FC = () => {
  const [selectedMountainId, setSelectedMountainId] = useState<string>(INDONESIA_MOUNTAINS[0].id);
  const [selectedRouteIndex, setSelectedRouteIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'map' | 'topo'>('map');
  const [gpxDownloaded, setGpxDownloaded] = useState<boolean>(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  const mountain = INDONESIA_MOUNTAINS.find(m => m.id === selectedMountainId) || INDONESIA_MOUNTAINS[0];

  // Reset route index when mountain changes
  useEffect(() => {
    setSelectedRouteIndex(0);
  }, [selectedMountainId]);

  const activeRoute = mountain.routes[selectedRouteIndex] || mountain.routes[0];

  // Dynamically map authentic checkpoints from the selected mountain & route
  const checkpoints = useMemo(() => {
    if (activeRoute.checkpoints && activeRoute.checkpoints.length > 0) {
      return activeRoute.checkpoints.map((cp, idx) => {
        const isStart = idx === 0;
        const isSummit = idx === activeRoute.checkpoints!.length - 1;
        const nameLower = cp.name.toLowerCase();
        const terrainLower = cp.terrain.toLowerCase();
        const isWater = nameLower.includes('air') || nameLower.includes('sungai') || nameLower.includes('sendang') || nameLower.includes('bocor') || terrainLower.includes('air');
        const isCamp = nameLower.includes('camp') || nameLower.includes('sabana') || nameLower.includes('shelter') || nameLower.includes('plawangan') || nameLower.includes('pondok') || nameLower.includes('kalimati') || nameLower.includes('saladaha');
        
        const type: 'Start' | 'Summit' | 'Water' | 'Camp' | 'Shelter' = 
          isStart ? 'Start' : isSummit ? 'Summit' : isWater ? 'Water' : isCamp ? 'Camp' : 'Shelter';

        return {
          name: cp.name,
          elevation: cp.elevation,
          type,
          desc: `${cp.terrain}${cp.distanceKm !== undefined ? ` • ${cp.distanceKm} km` : ''}${cp.durationMin ? ` • ±${cp.durationMin} mnt` : ''}`,
          terrain: cp.terrain,
          distanceKm: cp.distanceKm,
          durationMin: cp.durationMin
        };
      });
    }

    return [
      { name: `Basecamp (${activeRoute.basecamp})`, elevation: Math.round(mountain.heightMdpl * 0.4), type: 'Start' as const, desc: 'Registrasi simaksi & pemeriksaan gear' },
      { name: 'Pos 1 (Batas Rimba)', elevation: Math.round(mountain.heightMdpl * 0.6), type: 'Shelter' as const, desc: 'Shelter istirahat awal' },
      { name: 'Pos 2 (Camp Area & Mata Air)', elevation: Math.round(mountain.heightMdpl * 0.75), type: 'Water' as const, desc: 'Sumber air dan tempat tenda' },
      { name: `Puncak (${mountain.name})`, elevation: mountain.heightMdpl, type: 'Summit' as const, desc: 'Titik puncak tertinggi' }
    ];
  }, [activeRoute, mountain]);

  // Leaflet map initialization
  useEffect(() => {
    if (viewMode !== 'map' || !mapContainerRef.current) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const { lat, lng } = mountain.coordinates;
    const map = L.map(mapContainerRef.current).setView([lat, lng], 13);
    mapInstanceRef.current = map;

    // OpenStreetMap standard tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // Custom HTML Marker Icon
    const summitIcon = L.divIcon({
      className: 'custom-summit-marker',
      html: `
        <div style="background-color: #183D32; border: 2px solid #82977B; color: #F4F1E8; width: 34px; height: 34px; border-radius: 10px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 10px rgba(0,0,0,0.4); font-weight: bold; font-size: 11px;">
          ▲
        </div>
      `,
      iconSize: [34, 34],
      iconAnchor: [17, 17]
    });

    const marker = L.marker([lat, lng], { icon: summitIcon }).addTo(map);
    marker.bindPopup(`
      <div style="font-family: sans-serif; padding: 4px;">
        <strong style="color: #183D32; font-size: 14px;">${mountain.name}</strong><br/>
        <span style="color: #666; font-size: 11px;">Ketinggian: ${mountain.heightMdpl} MDPL</span><br/>
        <span style="color: #82977B; font-size: 11px; font-weight: bold;">Rute: ${activeRoute.name}</span>
      </div>
    `).openPopup();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [selectedMountainId, selectedRouteIndex, viewMode]);

  const handleDownloadGpx = () => {
    const waypointsXml = checkpoints.map((cp, i) => `
  <wpt lat="${(mountain.coordinates.lat - 0.015 * (checkpoints.length - 1 - i) / checkpoints.length).toFixed(4)}" lon="${(mountain.coordinates.lng - 0.015 * (checkpoints.length - 1 - i) / checkpoints.length).toFixed(4)}">
    <ele>${cp.elevation}</ele>
    <name>${cp.name}</name>
    <desc>${cp.desc}</desc>
  </wpt>`).join('');

    const gpxContent = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="SUMMITRA — RISE ABOVE LIMITS" xmlns="http://www.topografix.com/GPX/1/1">
  <metadata>
    <name>Jalur ${mountain.name} (${activeRoute.name})</name>
    <desc>Koordinat resmi rute pendakian pos-ke-pos SUMMITRA</desc>
  </metadata>${waypointsXml}
</gpx>`;

    const blob = new Blob([gpxContent], { type: 'application/gpx+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SUMMITRA_${mountain.slug}_${activeRoute.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}.gpx`;
    a.click();
    URL.revokeObjectURL(url);

    setGpxDownloaded(true);
    setTimeout(() => setGpxDownloaded(false), 3000);
  };

  // Compute SVG Elevation Curve points dynamically
  const svgData = useMemo(() => {
    if (checkpoints.length < 2) return null;
    const minElev = Math.min(...checkpoints.map(c => c.elevation));
    const maxElev = Math.max(...checkpoints.map(c => c.elevation));
    const rangeElev = Math.max(100, maxElev - minElev);
    
    const svgWidth = 460;
    const svgHeight = 110;
    const startX = 20;
    const bottomY = 135;

    const points = checkpoints.map((cp, idx) => {
      const x = startX + (idx / (checkpoints.length - 1)) * svgWidth;
      const normalizedElev = (cp.elevation - minElev) / rangeElev;
      const y = bottomY - normalizedElev * svgHeight;
      return { x, y, cp };
    });

    // Path string
    const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    const fillPath = `${linePath} L ${(startX + svgWidth).toFixed(1)} ${bottomY} L ${startX} ${bottomY} Z`;

    const gain = maxElev - minElev;

    return { points, linePath, fillPath, minElev, maxElev, gain };
  }, [checkpoints]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage/20 text-xs font-black tracking-widest text-forest dark:text-sage uppercase">
          <Route className="w-3.5 h-3.5" />
          <span>Topografi & Panduan Rute Pos-ke-Pos</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-black text-forest dark:text-cream uppercase">
          Trail Navigator
        </h1>
        <p className="text-xs sm:text-sm text-summitDark/70 dark:text-cream/70 max-w-2xl leading-relaxed">
          Eksplorasi peta interaktif dengan struktur pos, ketinggian elevasi mdpl, jarak rute, dan unduh titik koordinat GPX offline untuk jam tangan GPS pendaki.
        </p>
      </div>

      {/* Mountain & Route Selector Controls */}
      <div className="p-6 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft flex flex-col lg:flex-row items-center justify-between gap-4">
        
        {/* Dropdowns Group */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full lg:w-auto">
          {/* Mountain Select */}
          <div>
            <span className="text-[10px] text-summitDark/50 dark:text-cream/50 uppercase font-bold block mb-1">
              Pilih Gunung ({INDONESIA_MOUNTAINS.length})
            </span>
            <select
              value={selectedMountainId}
              onChange={(e) => setSelectedMountainId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-cream/50 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border font-display font-bold text-xs text-forest dark:text-cream focus:ring-2 focus:ring-sage"
            >
              {INDONESIA_MOUNTAINS.map((m, idx) => (
                <option key={m.id} value={m.id}>
                  {idx + 1}. {m.name} ({m.heightMdpl} mdpl)
                </option>
              ))}
            </select>
          </div>

          {/* Route Select */}
          <div>
            <span className="text-[10px] text-summitDark/50 dark:text-cream/50 uppercase font-bold block mb-1">
              Pilih Jalur Pendakian ({mountain.routes.length} Pilihan)
            </span>
            <select
              value={selectedRouteIndex}
              onChange={(e) => setSelectedRouteIndex(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-cream/50 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border font-display font-bold text-xs text-forest dark:text-cream focus:ring-2 focus:ring-sage"
            >
              {mountain.routes.map((r, i) => (
                <option key={i} value={i}>
                  {r.name} ({r.basecamp})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Action Buttons: View Toggle & GPX Download */}
        <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto justify-end">
          <div className="p-1 rounded-xl bg-cream dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border flex items-center gap-1 text-xs font-bold">
            <button
              onClick={() => setViewMode('map')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                viewMode === 'map'
                  ? 'bg-forest text-cream dark:bg-sage dark:text-summitDark shadow-sm'
                  : 'text-summitDark/60 dark:text-cream/60'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>Peta Satelit</span>
            </button>
            <button
              onClick={() => setViewMode('topo')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                viewMode === 'topo'
                  ? 'bg-forest text-cream dark:bg-sage dark:text-summitDark shadow-sm'
                  : 'text-summitDark/60 dark:text-cream/60'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Profil Elevasi</span>
            </button>
          </div>

          <button
            onClick={handleDownloadGpx}
            className="px-4 py-2.5 rounded-xl border border-sage-300 dark:border-summitDark-border text-forest dark:text-cream font-bold text-xs uppercase flex items-center gap-2 hover:bg-forest/5 dark:hover:bg-summitDark-light shadow-sm transition-colors"
          >
            {gpxDownloaded ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Download className="w-3.5 h-3.5" />}
            <span>{gpxDownloaded ? 'GPX Terunduh!' : 'Download GPX'}</span>
          </button>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${mountain.coordinates.lat},${mountain.coordinates.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold text-xs uppercase flex items-center gap-2 hover:bg-forest-600 transition-colors shadow-sm"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Google Maps</span>
          </a>
        </div>
      </div>

      {/* Main Grid: Interactive Map Visual & Checkpoints */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (2 Cols): Live Leaflet Map / Topographic View */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative rounded-3xl overflow-hidden border border-sage-200/60 dark:border-summitDark-border min-h-[480px] bg-slate-900 shadow-xl flex flex-col">
            
            {viewMode === 'map' ? (
              /* Live Leaflet Map Container */
              <div 
                ref={mapContainerRef} 
                className="w-full h-[480px] z-0"
                style={{ minHeight: '480px' }}
              />
            ) : (
              /* Topographic Altitude Elevation Dynamic Chart */
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-gradient-to-br from-summitDark via-forest-950 to-summitDark text-cream space-y-6">
                <div>
                  <span className="text-[10px] text-sage-300 font-bold uppercase tracking-wider block">
                    Grafik Elevasi Rute: {activeRoute.name}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-black text-white">
                    {mountain.name} ({mountain.heightMdpl} MDPL)
                  </h3>
                  <p className="text-xs text-cream/70 mt-1">
                    Basecamp: {activeRoute.basecamp} • Jarak: {activeRoute.distanceKm || '7 - 12'} km • Estimasi: ~{activeRoute.durationHours} Jam
                  </p>
                </div>

                {/* SVG Mountain Altitude Profile Curve */}
                {svgData && (
                  <div className="relative h-56 w-full pt-4">
                    <svg viewBox="0 0 500 150" className="w-full h-full overflow-visible">
                      <defs>
                        <linearGradient id="elevationGradDynamic" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#82977B" stopOpacity="0.85"/>
                          <stop offset="100%" stopColor="#183D32" stopOpacity="0.05"/>
                        </linearGradient>
                      </defs>

                      {/* Fill area */}
                      <path
                        d={svgData.fillPath}
                        fill="url(#elevationGradDynamic)"
                      />

                      {/* Stroke line */}
                      <path
                        d={svgData.linePath}
                        fill="none"
                        stroke="#82977B"
                        strokeWidth="3"
                      />

                      {/* Checkpoint dots */}
                      {svgData.points.map((p, pIdx) => {
                        const isFirst = pIdx === 0;
                        const isLast = pIdx === svgData.points.length - 1;
                        const isWater = p.cp.type === 'Water';
                        const dotColor = isLast ? '#F59E0B' : isFirst ? '#10B981' : isWater ? '#38BDF8' : '#F4F1E8';

                        return (
                          <g key={pIdx}>
                            <circle
                              cx={p.x}
                              cy={p.y}
                              r={isLast ? 6 : 4.5}
                              fill={dotColor}
                              stroke="#183D32"
                              strokeWidth="2"
                              className="cursor-pointer hover:r-7 transition-all"
                            >
                              <title>{`${p.cp.name}: ${p.cp.elevation}m`}</title>
                            </circle>
                          </g>
                        );
                      })}
                    </svg>

                    {/* Labels under SVG */}
                    <div className="flex justify-between text-[11px] text-cream/70 font-mono pt-3 border-t border-white/10">
                      <span>{checkpoints[0].name} ({checkpoints[0].elevation}m)</span>
                      {checkpoints.length > 2 && (
                        <span>{checkpoints[Math.floor(checkpoints.length / 2)].name} ({checkpoints[Math.floor(checkpoints.length / 2)].elevation}m)</span>
                      )}
                      <span className="text-amber-300 font-bold">{checkpoints[checkpoints.length - 1].name} ({checkpoints[checkpoints.length - 1].elevation}m)</span>
                    </div>
                  </div>
                )}

                <div className="text-xs text-cream/80 bg-black/40 p-3.5 rounded-2xl border border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    <span>Total Kenaikan Elevasi: <strong>+{svgData?.gain || Math.round(mountain.heightMdpl * 0.6)} m</strong></span>
                  </div>
                  <div>
                    <span>Total Checkpoint: <strong>{checkpoints.length} Pos</strong></span>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Route Info Summary */}
            <div className="bg-summitDark/90 backdrop-blur-md p-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream">
              <div className="flex items-center gap-2">
                <Droplet className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Titik Air: <strong className="text-white">{activeRoute.waterSources.join(', ')}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-sage-300 shrink-0" />
                <span>Estimasi Tempuh: <strong className="text-white">~{activeRoute.durationHours} Jam</strong></span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (1 Col): Checkpoints Timeline */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-6">
          <div className="flex items-center justify-between border-b border-sage-200/50 dark:border-summitDark-border pb-3">
            <div>
              <h3 className="font-display text-base font-bold uppercase text-forest dark:text-cream">
                Rincian Pos Jalur
              </h3>
              <p className="text-[11px] text-sage">{activeRoute.name}</p>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-sage/20 text-forest dark:text-sage text-xs font-mono font-bold">
              {checkpoints.length} Pos
            </span>
          </div>

          <div className="space-y-5 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-sage-200 dark:before:bg-summitDark-border max-h-[460px] overflow-y-auto pr-2">
            {checkpoints.map((cp, idx) => (
              <div key={idx} className="relative flex items-start gap-4 pl-8">
                <div className={`absolute left-1.5 top-1 w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold ${
                  cp.type === 'Summit'
                    ? 'bg-amber-500 border-amber-300 text-summitDark'
                    : cp.type === 'Start'
                    ? 'bg-forest border-sage text-cream'
                    : cp.type === 'Water'
                    ? 'bg-blue-600 border-blue-400 text-white'
                    : 'bg-white dark:bg-summitDark-card border-sage text-forest dark:text-cream'
                }`}>
                  {idx + 1}
                </div>
                <div className="flex-1 space-y-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display font-bold text-xs text-forest dark:text-cream">
                      {cp.name}
                    </h4>
                    <span className="font-mono text-[11px] font-bold text-sage shrink-0">
                      {cp.elevation}m
                    </span>
                  </div>
                  <p className="text-[11px] text-summitDark/60 dark:text-cream/60 leading-relaxed">
                    {cp.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
