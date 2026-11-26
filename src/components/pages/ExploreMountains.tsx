import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  Mountain, 
  MapPin, 
  Flame, 
  Crown, 
  ArrowRight,
  SlidersHorizontal,
  CheckCircle2,
  XCircle,
  AlertTriangle
} from 'lucide-react';
import { INDONESIA_MOUNTAINS, REGIONS_LIST } from '../../data/mountains';
import { DifficultyLevel, TrailStatus } from '../../types';
import { formatRupiah } from '../../utils/formatters';

interface ExploreMountainsProps {
  setActivePage: (page: string) => void;
  setSelectedMountainId: (id: string) => void;
}

export const ExploreMountains: React.FC<ExploreMountainsProps> = ({ setActivePage, setSelectedMountainId }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('Semua Wilayah');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('Semua');
  const [selectedStatus, setSelectedStatus] = useState<string>('Semua');
  const [onlySevenSummits, setOnlySevenSummits] = useState(false);
  const [sortBy, setSortBy] = useState<'highest' | 'lowest' | 'name'>('highest');

  const filteredMountains = useMemo(() => {
    return INDONESIA_MOUNTAINS.filter((m) => {
      const matchSearch = 
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.province.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.island.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchRegion = selectedRegion === 'Semua Wilayah' || m.region === selectedRegion;
      const matchDifficulty = selectedDifficulty === 'Semua' || m.difficulty === selectedDifficulty;
      const matchStatus = selectedStatus === 'Semua' || m.trailStatus === selectedStatus;
      const matchSevenSummits = !onlySevenSummits || m.isSevenSummits;

      return matchSearch && matchRegion && matchDifficulty && matchStatus && matchSevenSummits;
    }).sort((a, b) => {
      if (sortBy === 'highest') return b.heightMdpl - a.heightMdpl;
      if (sortBy === 'lowest') return a.heightMdpl - b.heightMdpl;
      return a.name.localeCompare(b.name);
    });
  }, [searchQuery, selectedRegion, selectedDifficulty, selectedStatus, onlySevenSummits, sortBy]);

  const handleSelectMountain = (id: string) => {
    setSelectedMountainId(id);
    setActivePage('mountain-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Header Banner */}
      <div className="space-y-3">
        <span className="text-xs font-black tracking-widest text-sage uppercase">
          Direktori & Status Jalur Se-Indonesia
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-black text-forest dark:text-cream uppercase">
          Eksplorasi Puncak Nusantara
        </h1>
        <p className="text-sm text-summitDark/70 dark:text-cream/70 max-w-2xl leading-relaxed">
          Pangkalan data pendakian gunung di Indonesia: cek status buka/tutup jalur pendakian, elevasi MDPL, kontak basecamp resmi, dan kuota Simaksi online.
        </p>
      </div>

      {/* Search and Filters Bar */}
      <div className="p-6 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-5">
        
        {/* Top Search Input */}
        <div className="relative">
          <Search className="w-5 h-5 text-sage absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama gunung, provinsi, atau pulau (contoh: Rinjani, Semeru, Kerinci, Jawa Tengah, Bali)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-cream/40 dark:bg-summitDark-light/50 border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream placeholder-summitDark/40 dark:placeholder-cream/40 text-sm focus:outline-none focus:ring-2 focus:ring-sage"
          />
        </div>

        {/* Region Pills Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {REGIONS_LIST.map((region) => (
            <button
              key={region}
              onClick={() => setSelectedRegion(region)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedRegion === region
                  ? 'bg-forest text-cream dark:bg-sage dark:text-summitDark shadow-sm'
                  : 'bg-cream/60 dark:bg-summitDark-light text-summitDark/70 dark:text-cream/70 hover:bg-cream dark:hover:bg-summitDark-light/80'
              }`}
            >
              {region}
            </button>
          ))}
        </div>

        {/* Secondary Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-sage-100 dark:border-summitDark-border text-xs">
          <div className="flex flex-wrap items-center gap-4">
            
            {/* Trail Status Filter (Fitur Khas DataGunung) */}
            <div className="flex items-center gap-2">
              <span className="font-semibold text-summitDark/60 dark:text-cream/60">Status Akses:</span>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-1.5 rounded-lg bg-cream/50 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-bold text-xs"
              >
                <option value="Semua">Semua Status</option>
                <option value="Open">🟢 Buka Normal</option>
                <option value="Closed">🔴 Ditutup Sementara</option>
                <option value="Warning">🟡 Waspada / Izin Khusus</option>
              </select>
            </div>

            {/* Difficulty Dropdown */}
            <div className="flex items-center gap-2">
              <span className="font-semibold text-summitDark/60 dark:text-cream/60">Tingkat Kesulitan:</span>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="px-3 py-1.5 rounded-lg bg-cream/50 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-bold text-xs"
              >
                <option value="Semua">Semua Tingkat</option>
                <option value="Beginner">Beginner (Ramah Pemula)</option>
                <option value="Moderate">Moderate (Menengah)</option>
                <option value="Challenging">Challenging (Menantang)</option>
                <option value="Expert">Expert (Berpengalaman)</option>
                <option value="Extreme">Extreme (Ekspedisi Khusus)</option>
              </select>
            </div>

            {/* Seven Summits Checkbox Toggle */}
            <label className="flex items-center gap-2 cursor-pointer font-bold text-forest dark:text-cream">
              <input
                type="checkbox"
                checked={onlySevenSummits}
                onChange={(e) => setOnlySevenSummits(e.target.checked)}
                className="rounded border-sage text-forest focus:ring-forest"
              />
              <span className="flex items-center gap-1">
                <Crown className="w-3.5 h-3.5 text-amber-500" />
                Hanya Seven Summits
              </span>
            </label>
          </div>

          {/* Sort By */}
          <div className="flex items-center gap-2">
            <span className="font-semibold text-summitDark/60 dark:text-cream/60">Urutkan:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-1.5 rounded-lg bg-cream/50 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-bold text-xs"
            >
              <option value="highest">Elevasi Tertinggi (MDPL)</option>
              <option value="lowest">Elevasi Terendah (MDPL)</option>
              <option value="name">Nama Alfabetis (A-Z)</option>
            </select>
          </div>
        </div>

      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs font-semibold text-summitDark/60 dark:text-cream/60">
        <span>Menampilkan <strong className="text-forest dark:text-cream font-bold">{filteredMountains.length}</strong> gunung Indonesia</span>
      </div>

      {/* Mountains Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMountains.map((mountain) => (
          <div
            key={mountain.id}
            onClick={() => handleSelectMountain(mountain.id)}
            className="group cursor-pointer rounded-3xl overflow-hidden border border-sage-200/60 dark:border-summitDark-border bg-white dark:bg-summitDark-card shadow-soft hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="relative h-60 overflow-hidden">
              <img
                src={mountain.thumbnail}
                alt={mountain.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-summitDark/90 via-summitDark/25 to-transparent" />
              
              {/* Badges Overlay */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="bg-forest-700/90 backdrop-blur-md text-cream text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                  {mountain.region.split('&')[0]}
                </span>
                {mountain.isSevenSummits && (
                  <span className="bg-amber-500 text-summitDark text-[10px] font-black px-2 py-0.5 rounded uppercase flex items-center gap-1 shadow-sm">
                    <Crown className="w-3 h-3" /> 7 Summits
                  </span>
                )}
                {mountain.isActiveVolcano && (
                  <span className="bg-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase flex items-center gap-1">
                    <Flame className="w-3 h-3" /> Aktif
                  </span>
                )}
              </div>

              {/* Status Akses Badge (Fitur Datagunung) */}
              <div className="absolute top-3 right-3">
                {mountain.trailStatus === 'Open' ? (
                  <span className="bg-emerald-600/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider flex items-center gap-1 shadow-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> Buka
                  </span>
                ) : mountain.trailStatus === 'Closed' ? (
                  <span className="bg-rose-600/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider flex items-center gap-1 shadow-md">
                    <XCircle className="w-3 h-3" /> Ditutup
                  </span>
                ) : (
                  <span className="bg-amber-500/90 text-summitDark text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider flex items-center gap-1 shadow-md">
                    <AlertTriangle className="w-3 h-3" /> Waspada
                  </span>
                )}
              </div>

              <div className="absolute bottom-3 left-3 right-3">
                <h3 className="font-display text-xl font-bold text-white group-hover:text-sage-300 transition-colors">
                  {mountain.name}
                </h3>
                <p className="text-xs text-sage-200 font-semibold flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-sage" />
                  {mountain.province} ({mountain.island})
                </p>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-2 text-xs py-1">
                <div>
                  <span className="text-summitDark/50 dark:text-cream/50 block text-[10px] uppercase">Ketinggian</span>
                  <span className="font-display font-bold text-sm text-forest dark:text-cream">
                    {mountain.heightMdpl.toLocaleString('id-ID')} MDPL
                  </span>
                </div>
                <div>
                  <span className="text-summitDark/50 dark:text-cream/50 block text-[10px] uppercase">Kesulitan</span>
                  <span className={`font-bold text-xs ${
                    mountain.difficulty === 'Beginner' ? 'text-emerald-600' :
                    mountain.difficulty === 'Moderate' ? 'text-blue-600' :
                    mountain.difficulty === 'Challenging' ? 'text-amber-600' :
                    'text-rose-600'
                  }`}>
                    {mountain.difficulty}
                  </span>
                </div>
              </div>

              {mountain.statusReason && mountain.trailStatus !== 'Open' && (
                <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-[11px] text-rose-700 dark:text-rose-300">
                  <span className="font-bold">Info:</span> {mountain.statusReason}
                </div>
              )}

              <p className="text-xs text-summitDark/70 dark:text-cream/70 line-clamp-2 leading-relaxed">
                {mountain.description}
              </p>

              <div className="pt-3 border-t border-sage-100 dark:border-summitDark-border flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-summitDark/50 dark:text-cream/50 block">Tiket Simaksi</span>
                  <span className="font-bold text-forest dark:text-cream">
                    {mountain.simaksiFee > 0 ? formatRupiah(mountain.simaksiFee) : 'Gratis'}
                  </span>
                </div>
                <button
                  className="px-3.5 py-1.5 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold text-xs flex items-center gap-1 group-hover:bg-forest-600 transition-colors shadow-sm"
                >
                  <span>Detail Jalur</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
