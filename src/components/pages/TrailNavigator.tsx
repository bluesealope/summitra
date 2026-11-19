import React, { useState, useEffect, useRef } from 'react';
import { 
  Compass, 
  MapPin, 
  Navigation, 
  Mountain, 
  Droplet, 
  Clock, 
  ExternalLink,
  Layers,
  Flag,
  Map as MapIcon,
  Activity,
  Download,
  CheckCircle2
} from 'lucide-react';
import L from 'leaflet';
import { INDONESIA_MOUNTAINS } from '../../data/mountains';

export const TrailNavigator: React.FC = () => {
  const [selectedMountainId, setSelectedMountainId] = useState<string>(INDONESIA_MOUNTAINS[0].id);
  const [viewMode, setViewMode] = useState<'map' | 'topo'>('map');
  const [gpxDownloaded, setGpxDownloaded] = useState<boolean>(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  const mountain = INDONESIA_MOUNTAINS.find(m => m.id === selectedMountainId) || INDONESIA_MOUNTAINS[0];
  const activeRoute = mountain.routes[0];

  const checkpoints = [
    { name: `Basecamp (${activeRoute.basecamp})`, elevation: Math.round(mountain.heightMdpl * 0.4), type: 'Start', desc: 'Registrasi simaksi & pemeriksaan gear' },
    { name: 'Pos 1 (Batas Rimba Hutan Tropis)', elevation: Math.round(mountain.heightMdpl * 0.55), type: 'Shelter', desc: 'Shelter kayu dan area istirahat' },
    { name: 'Pos 2 (Mata Air / Camp Area)', elevation: Math.round(mountain.heightMdpl * 0.7), type: 'Water', desc: 'Sumber air bersih terakhir' },
    { name: 'Pos 3 / Plawangan / Kalimati', elevation: Math.round(mountain.heightMdpl * 0.85), type: 'Camp', desc: 'Area mendirikan tenda sebelum summit' },
    { name: `Puncak Tertinggi (${mountain.name})`, elevation: mountain.heightMdpl, type: 'Summit', desc: 'Batas vegetasi batu & kawah puncak' },
  ];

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
  }, [selectedMountainId, viewMode]);

  const handleDownloadGpx = () => {
    const gpxContent = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="SUMMITRA — RISE ABOVE LIMITS" xmlns="http://www.topografix.com/GPX/1/1">
  <metadata>
    <name>Jalur ${mountain.name} (${activeRoute.name})</name>
    <desc>Koordinat resmi rute pendakian SUMMITRA</desc>
  </metadata>
  <wpt lat="${mountain.coordinates.lat}" lon="${mountain.coordinates.lng}">
    <ele>${mountain.heightMdpl}</ele>
    <name>${mountain.name} Summit</name>
    <desc>Puncak tertinggi ${mountain.heightMdpl} MDPL</desc>
  </wpt>
</gpx>`;

    const blob = new Blob([gpxContent], { type: 'application/gpx+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SUMMITRA_${mountain.slug}_trail.gpx`;
    a.click();
    URL.revokeObjectURL(url);

    setGpxDownloaded(true);
    setTimeout(() => setGpxDownloaded(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Header */}
      <div className="space-y-3">
        <span className="text-xs font-black tracking-widest text-sage uppercase">
          Topografi & Panduan Rute Jalur
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-black text-forest dark:text-cream uppercase">
          Trail Navigator
        </h1>
        <p className="text-sm text-summitDark/70 dark:text-cream/70 max-w-2xl leading-relaxed">
          Eksplorasi peta satelit interaktif, profil ketinggian elevasi pos, titik sumber air krusial, dan unduh titik koordinat GPX offline.
        </p>
      </div>

      {/* Mountain Selector & Controls Bar */}
      <div className="p-6 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft flex flex-col lg:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full lg:w-auto">
          <Compass className="w-6 h-6 text-forest dark:text-sage shrink-0" />
          <div className="w-full">
            <span className="text-[10px] text-summitDark/50 dark:text-cream/50 uppercase font-bold block">Pilih Jalur Gunung</span>
            <select
              value={selectedMountainId}
              onChange={(e) => setSelectedMountainId(e.target.value)}
              className="w-full sm:w-80 px-3.5 py-2 rounded-xl bg-cream/50 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border font-display font-bold text-sm text-forest dark:text-cream focus:ring-2 focus:ring-sage"
            >
              {INDONESIA_MOUNTAINS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.heightMdpl} MDPL)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* View Switcher & GPX Download */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto justify-end">
          <div className="p-1 rounded-xl bg-cream/80 dark:bg-summitDark-light flex items-center text-xs font-bold">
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
            className="px-4 py-2 rounded-xl border border-sage-300 dark:border-summitDark-border text-forest dark:text-cream font-bold text-xs uppercase flex items-center gap-2 hover:bg-forest/5 dark:hover:bg-summitDark-light shadow-sm"
          >
            {gpxDownloaded ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Download className="w-3.5 h-3.5" />}
            <span>{gpxDownloaded ? 'GPX Terunduh!' : 'Download GPX'}</span>
          </button>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${mountain.coordinates.lat},${mountain.coordinates.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold text-xs uppercase flex items-center gap-2 hover:bg-forest-600 transition-colors shadow-sm"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Google Maps</span>
          </a>
        </div>
      </div>

      {/* Main Grid: Interactive Map Visual & Checkpoints */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (2 Cols): Live Leaflet Map / Topographic View */}
        <div className="lg:col-span-2 space-y-6">
          <div className="relative rounded-3xl overflow-hidden border border-sage-200/60 dark:border-summitDark-border min-h-[480px] bg-slate-900 shadow-xl flex flex-col">
            
            {viewMode === 'map' ? (
              /* Live Leaflet Map Container */
              <div 
                ref={mapContainerRef} 
                className="w-full h-[480px] z-0"
                style={{ minHeight: '480px' }}
              />
            ) : (
              /* Topographic Altitude Elevation Cross-Section Chart */
              <div className="p-8 flex-1 flex flex-col justify-between bg-gradient-to-br from-summitDark via-forest-950 to-summitDark text-cream space-y-6">
                <div>
                  <span className="text-[10px] text-sage-300 font-bold uppercase tracking-wider block">
                    Grafik Elevasi Profil Rute: {activeRoute.name}
                  </span>
                  <h3 className="font-display text-xl font-black text-white">
                    {mountain.name} ({mountain.heightMdpl} MDPL)
                  </h3>
                </div>

                {/* SVG Mountain Altitude Profile Curve */}
                <div className="relative h-48 w-full pt-4">
                  <svg viewBox="0 0 500 150" className="w-full h-full overflow-visible">
                    <defs>
                      <linearGradient id="elevationGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#82977B" stopOpacity="0.8"/>
                        <stop offset="100%" stopColor="#183D32" stopOpacity="0.05"/>
                      </linearGradient>
                    </defs>
                    {/* Slope Fill */}
                    <path
                      d="M 20 130 Q 120 115 220 85 T 400 45 L 480 20 L 480 140 L 20 140 Z"
                      fill="url(#elevationGrad)"
                    />
                    {/* Slope Line */}
                    <path
                      d="M 20 130 Q 120 115 220 85 T 400 45 L 480 20"
                      fill="none"
                      stroke="#82977B"
                      strokeWidth="3"
                    />
                    {/* Dots on Trail */}
                    <circle cx="20" cy="130" r="5" fill="#F4F1E8" stroke="#183D32" strokeWidth="2" />
                    <circle cx="150" cy="105" r="5" fill="#F4F1E8" stroke="#183D32" strokeWidth="2" />
                    <circle cx="260" cy="75" r="5" fill="#38BDF8" stroke="#183D32" strokeWidth="2" />
                    <circle cx="390" cy="45" r="5" fill="#F4F1E8" stroke="#183D32" strokeWidth="2" />
                    <circle cx="480" cy="20" r="7" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
                  </svg>
                  <div className="flex justify-between text-[10px] text-cream/70 font-mono pt-2">
                    <span>Basecamp (~{Math.round(mountain.heightMdpl * 0.4)}m)</span>
                    <span>Pos 2 Sumber Air (~{Math.round(mountain.heightMdpl * 0.7)}m)</span>
                    <span className="text-amber-300 font-bold">Puncak ({mountain.heightMdpl}m)</span>
                  </div>
                </div>

                <div className="text-xs text-cream/75 bg-black/40 p-3 rounded-2xl border border-white/10 flex items-center justify-between">
                  <span>Gradien Rata-rata: <strong>18.5%</strong></span>
                  <span>Total Kenaikan Elevasi: <strong>+{Math.round(mountain.heightMdpl * 0.6)} m</strong></span>
                </div>
              </div>
            )}

            {/* Bottom Coordinates & Water Source Summary */}
            <div className="bg-summitDark/90 backdrop-blur-md p-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream">
              <div className="flex items-center gap-2">
                <Droplet className="w-4 h-4 text-blue-400" />
                <span>Sumber Air: <strong className="text-white">{activeRoute.waterSources.join(', ')}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-sage-300" />
                <span>Estimasi Tempuh: <strong className="text-white">~{activeRoute.durationHours} Jam</strong></span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (1 Col): Checkpoints Timeline */}
        <div className="p-8 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-6">
          <h3 className="font-display text-lg font-bold uppercase text-forest dark:text-cream flex items-center justify-between">
            <span>Struktur Pos & Elevasi</span>
            <span className="text-xs text-sage font-mono">5 Titik Jalur</span>
          </h3>

          <div className="space-y-6 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-sage-200 dark:before:bg-summitDark-border">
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
                <div>
                  <h4 className="font-display font-bold text-xs text-forest dark:text-cream">
                    {cp.name}
                  </h4>
                  <p className="text-[11px] font-mono font-semibold text-sage-600 dark:text-sage-400 mt-0.5">
                    ± {cp.elevation.toLocaleString('id-ID')} MDPL
                  </p>
                  <p className="text-[10px] text-summitDark/60 dark:text-cream/60 mt-0.5">
                    {cp.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-sage-100 dark:border-summitDark-border text-[11px] text-summitDark/70 dark:text-cream/70 leading-relaxed">
            *Pastikan selalu merekam koordinat basecamp sebelum melakukan pendakian agar mudah dilacak saat kondisi darurat.
          </div>
        </div>

      </div>

    </div>
  );
};
