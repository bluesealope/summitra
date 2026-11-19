import React, { useState } from 'react';
import { 
  Mountain, 
  MapPin, 
  ArrowLeft, 
  Clock, 
  Droplet, 
  ShieldAlert, 
  Compass, 
  CloudSun, 
  Plus, 
  Calendar, 
  Share2,
  CheckCircle2,
  Crown,
  Flame,
  PhoneCall,
  ExternalLink,
  Check,
  XCircle,
  AlertTriangle,
  Building
} from 'lucide-react';
import { INDONESIA_MOUNTAINS } from '../../data/mountains';
import { usePlanner } from '../../context/PlannerContext';

interface MountainDetailProps {
  mountainId: string;
  setActivePage: (page: string) => void;
  setSelectedMountainId: (id: string) => void;
}

export const MountainDetail: React.FC<MountainDetailProps> = ({ 
  mountainId, 
  setActivePage,
  setSelectedMountainId
}) => {
  const { addPassportStamp } = usePlanner();
  const [showPassportModal, setShowPassportModal] = useState(false);
  const [hikeDate, setHikeDate] = useState(new Date().toISOString().split('T')[0]);
  const [routeTaken, setRouteTaken] = useState('');
  const [stampSuccess, setStampSuccess] = useState(false);

  const mountain = INDONESIA_MOUNTAINS.find(m => m.id === mountainId) || INDONESIA_MOUNTAINS[0];
  const primaryRoute = mountain.routes[0];

  const handleAddToPassport = (e: React.FormEvent) => {
    e.preventDefault();
    addPassportStamp({
      mountainId: mountain.id,
      mountainName: mountain.name,
      heightMdpl: mountain.heightMdpl,
      hikeDate: hikeDate || '2026-11-19',
      routeTaken: routeTaken || mountain.routes[0]?.name || 'Jalur Resmi',
      summitTime: '05:30 WIB',
      photoUrl: mountain.thumbnail,
      notes: `Pendakian sukses ke ${mountain.name} (${mountain.heightMdpl} MDPL). RISE ABOVE LIMITS.`,
      rating: 5,
      status: 'Verified'
    });
    setStampSuccess(true);
    setTimeout(() => {
      setShowPassportModal(false);
      setStampSuccess(false);
      setActivePage('passport');
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Back Button */}
      <button
        onClick={() => setActivePage('explore')}
        className="inline-flex items-center gap-2 text-xs font-bold text-forest dark:text-cream hover:text-sage transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali ke Katalog Gunung</span>
      </button>

      {/* Hero Banner with Cover Photo */}
      <div className="relative rounded-3xl overflow-hidden min-h-[440px] flex items-end p-6 sm:p-10 border border-sage-200/50 dark:border-summitDark-border shadow-xl">
        <img
          src={mountain.coverImage}
          alt={mountain.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-summitDark via-summitDark/60 to-transparent" />

        <div className="relative z-10 space-y-4 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-forest-600/90 backdrop-blur-md text-cream text-xs font-bold px-3 py-1 rounded-md uppercase">
              {mountain.region}
            </span>
            {mountain.isSevenSummits && (
              <span className="bg-amber-500 text-summitDark text-xs font-black px-3 py-1 rounded-md uppercase flex items-center gap-1.5 shadow-md">
                <Crown className="w-3.5 h-3.5" /> Seven Summits Indonesia
              </span>
            )}
            {mountain.isActiveVolcano && (
              <span className="bg-rose-600 text-white text-xs font-bold px-3 py-1 rounded-md uppercase flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5" /> Gunung Api Aktif
              </span>
            )}
            {/* Status Akses Badge */}
            {mountain.trailStatus === 'Open' ? (
              <span className="bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-md uppercase flex items-center gap-1.5 shadow-md">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" /> Jalur Buka
              </span>
            ) : mountain.trailStatus === 'Closed' ? (
              <span className="bg-rose-600 text-white text-xs font-bold px-3 py-1 rounded-md uppercase flex items-center gap-1.5 shadow-md">
                <XCircle className="w-4 h-4" /> Akses Ditutup
              </span>
            ) : (
              <span className="bg-amber-500 text-summitDark text-xs font-black px-3 py-1 rounded-md uppercase flex items-center gap-1.5 shadow-md">
                <AlertTriangle className="w-4 h-4" /> Waspada
              </span>
            )}
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
            {mountain.name}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-xs text-cream/90 font-medium">
            <span className="flex items-center gap-1.5 text-sage-200 text-sm font-bold">
              <Mountain className="w-4 h-4" />
              {mountain.heightMdpl.toLocaleString('id-ID')} MDPL
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-sage" />
              {mountain.province} ({mountain.island})
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-sage" />
              Estimasi: {mountain.estimatedDays}
            </span>
          </div>
        </div>

        {/* Action Button on Hero */}
        <div className="absolute top-6 right-6 hidden sm:flex items-center gap-3">
          <button
            onClick={() => setShowPassportModal(true)}
            className="px-5 py-3 rounded-xl bg-forest-500 hover:bg-forest-400 text-cream font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg backdrop-blur-md transition-all hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            <span>Klaim Stempel Paspor</span>
          </button>
        </div>
      </div>

      {/* Status Notice Banner if Closed or Warning */}
      {mountain.trailStatus !== 'Open' && (
        <div className={`p-5 rounded-2xl border flex items-start gap-4 ${
          mountain.trailStatus === 'Closed'
            ? 'bg-rose-500/10 border-rose-500/30 text-rose-800 dark:text-rose-300'
            : 'bg-amber-500/10 border-amber-500/30 text-amber-800 dark:text-amber-300'
        }`}>
          {mountain.trailStatus === 'Closed' ? (
            <XCircle className="w-6 h-6 shrink-0 mt-0.5 text-rose-600" />
          ) : (
            <AlertTriangle className="w-6 h-6 shrink-0 mt-0.5 text-amber-600" />
          )}
          <div>
            <h4 className="font-display font-bold text-sm uppercase">
              Informasi Status Operasional Jalur:
            </h4>
            <p className="text-xs mt-1 leading-relaxed">
              {mountain.statusReason || 'Harap periksa kondisi cuaca dan arahan resmi pengelola basecamp sebelum melakukan pendakian.'}
            </p>
          </div>
        </div>
      )}

      {/* Main Grid: Details & Side Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (2 Cols): Description, Routes, Rules */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Deskripsi */}
          <div className="p-8 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-4">
            <h2 className="font-display text-xl font-bold uppercase text-forest dark:text-cream">
              Tentang Gunung Ini
            </h2>
            <p className="text-sm text-summitDark/80 dark:text-cream/80 leading-relaxed">
              {mountain.description}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-sage-100 dark:border-summitDark-border text-xs">
              <div>
                <span className="text-summitDark/50 dark:text-cream/50 block">Musim Terbaik</span>
                <span className="font-bold text-forest dark:text-cream">{mountain.bestSeason}</span>
              </div>
              <div>
                <span className="text-summitDark/50 dark:text-cream/50 block">Tiket Simaksi</span>
                <span className="font-bold text-forest dark:text-cream">
                  {mountain.simaksiFee > 0 ? `Rp ${mountain.simaksiFee.toLocaleString('id-ID')}` : 'Gratis'}
                </span>
              </div>
              <div>
                <span className="text-summitDark/50 dark:text-cream/50 block">Tingkat Kesulitan</span>
                <span className="font-bold text-sage-600 dark:text-sage-400">{mountain.difficulty}</span>
              </div>
            </div>
          </div>

          {/* Direktori Basecamp & Fasilitas Lapangan (Fitur DataGunung) */}
          <div className="p-8 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="font-display text-xl font-bold uppercase text-forest dark:text-cream flex items-center gap-2">
                <Building className="w-5 h-5 text-forest dark:text-sage" />
                <span>Informasi Basecamp & Fasilitas</span>
              </h2>
              {mountain.basecampPhone && (
                <a
                  href={`tel:${mountain.basecampPhone}`}
                  className="px-3.5 py-1.5 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold text-xs flex items-center gap-2 w-fit shadow-sm"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Call Basecamp: {mountain.basecampPhone}</span>
                </a>
              )}
            </div>

            <div className="space-y-3">
              <p className="text-xs text-summitDark/70 dark:text-cream/70">
                Fasilitas yang disediakan oleh pengelola basecamp untuk menunjang kenyamanan para pendaki:
              </p>
              <div className="flex flex-wrap gap-2">
                {(mountain.basecampFacilities || [
                  'Toilet & Kamar Mandi',
                  'Warung Makan 24 Jam',
                  'Mushola Nyaman',
                  'Tempat Parkir Aman',
                  'Penyewaan Alat Outdoor',
                  'Jasa Ojek Basecamp'
                ]).map((facility, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-xl bg-cream/60 dark:bg-summitDark-light text-forest dark:text-cream text-xs font-bold border border-sage-200 dark:border-summitDark-border flex items-center gap-1.5"
                  >
                    <Check className="w-3.5 h-3.5 text-sage" />
                    <span>{facility}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Jalur Pendakian Resmi & Pos-ke-Pos */}
          <div className="p-8 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-6">
            <h2 className="font-display text-xl font-bold uppercase text-forest dark:text-cream flex items-center justify-between">
              <span>Jalur Pendakian Resmi & Rute</span>
              <span className="text-xs font-normal text-sage">{mountain.routes.length} Jalur Terdata</span>
            </h2>

            <div className="space-y-6">
              {mountain.routes.map((route, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-cream/40 dark:bg-summitDark-light border border-sage-200/60 dark:border-summitDark-border space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-bold text-forest dark:text-cream">
                        {route.name}
                      </h3>
                      <p className="text-xs text-sage-700 dark:text-sage-400 font-medium">
                        Basecamp: {route.basecamp}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 self-start sm:self-auto">
                      {route.distanceKm && (
                        <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-white dark:bg-summitDark text-forest dark:text-cream border border-sage-200 dark:border-summitDark-border">
                          {route.distanceKm} km
                        </span>
                      )}
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-forest/10 dark:bg-sage/20 text-forest dark:text-sage">
                        Durasi: ~{route.durationHours} Jam
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-summitDark/70 dark:text-cream/70 leading-relaxed">
                    {route.description}
                  </p>

                  {/* Pos-to-Pos Checkpoints (Fitur Khas DataGunung) */}
                  {route.checkpoints && route.checkpoints.length > 0 && (
                    <div className="pt-3 border-t border-sage-200/50 dark:border-summitDark-border space-y-2">
                      <span className="text-[10px] font-bold text-sage uppercase tracking-wider block">
                        Rincian Pos-ke-Pos:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {route.checkpoints.map((cp, cIdx) => (
                          <div
                            key={cIdx}
                            className="p-2.5 rounded-xl bg-white dark:bg-summitDark-card border border-sage-100 dark:border-summitDark-border flex items-center justify-between"
                          >
                            <div>
                              <p className="font-bold text-forest dark:text-cream">{cp.name}</p>
                              <p className="text-[10px] text-sage">{cp.terrain}</p>
                            </div>
                            <span className="font-mono text-[11px] font-bold text-forest dark:text-sage">
                              {cp.elevation}m
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-2 border-t border-sage-200/40 dark:border-summitDark-border flex items-center gap-2 text-xs">
                    <Droplet className="w-4 h-4 text-blue-500 shrink-0" />
                    <span className="font-semibold text-summitDark/60 dark:text-cream/60">Sumber Air:</span>
                    <span className="font-bold text-forest dark:text-cream">
                      {route.waterSources.join(', ')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SOP Aturan & Konservasi */}
          <div className="p-8 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-4">
            <h2 className="font-display text-xl font-bold uppercase text-forest dark:text-cream flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-500" />
              <span>Aturan Khusus & Konservasi</span>
            </h2>
            <ul className="space-y-2.5 text-xs text-summitDark/80 dark:text-cream/80">
              {mountain.rules.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sage mt-0.5 shrink-0" />
                  <span>{rule}</span>
                </li>
              ))}
              <li className="flex items-start gap-2.5 text-rose-600 dark:text-rose-400 font-bold">
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Prinsip Zero Waste: Seluruh sampah wajib dibawa turun kembali hingga basecamp pendaftaran.</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Right Column (1 Col): Interactive Action Cards */}
        <div className="space-y-6">
          
          {/* Quick Action Box */}
          <div className="p-6 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-forest dark:text-cream">
              Persiapkan Ekspedisi
            </h3>
            
            <button
              onClick={() => setShowPassportModal(true)}
              className="w-full py-3 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-forest-600 transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Klaim Stempel Paspor</span>
            </button>

            {mountain.simaksiBookingUrl && (
              <a
                href={mountain.simaksiBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Booking Simaksi Resmi Online</span>
              </a>
            )}

            <button
              onClick={() => {
                setActivePage('planner');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full py-3 rounded-xl border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-forest/5 dark:hover:bg-summitDark-light transition-colors"
            >
              <Calendar className="w-4 h-4 text-sage" />
              <span>Hitung Anggaran Pendakian</span>
            </button>

            <button
              onClick={() => {
                setActivePage('navigator');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full py-3 rounded-xl border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-forest/5 dark:hover:bg-summitDark-light transition-colors"
            >
              <Compass className="w-4 h-4 text-sage" />
              <span>Buka Trail Navigator Peta</span>
            </button>

            <button
              onClick={() => {
                setActivePage('weather');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full py-3 rounded-xl border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-forest/5 dark:hover:bg-summitDark-light transition-colors"
            >
              <CloudSun className="w-4 h-4 text-amber-500" />
              <span>Cek Prakiraan Cuaca</span>
            </button>
          </div>

          {/* Quick AI Consultation Banner */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-forest-800 to-forest-950 text-cream space-y-3 shadow-lg">
            <span className="text-[10px] font-bold text-sage-300 uppercase tracking-widest block">
              Tanya AI Assistant
            </span>
            <h4 className="font-display text-base font-bold text-white">
              Butuh panduan khusus untuk {mountain.name}?
            </h4>
            <p className="text-xs text-cream/75 leading-relaxed">
              Dapatkan rekomendasi logistik makanan, jadwal jam summit attack ideal, dan perkiraan cuaca lokal dari AI Assistant.
            </p>
            <button
              onClick={() => setActivePage('ai-assistant')}
              className="w-full py-2.5 rounded-xl bg-sage hover:bg-sage-400 text-summitDark font-bold text-xs uppercase tracking-wider transition-colors"
            >
              Konsultasi Sekarang
            </button>
          </div>

        </div>

      </div>

      {/* Modal Klaim Stempel Paspor */}
      {showPassportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-white dark:bg-summitDark-card rounded-3xl border border-sage-200 dark:border-summitDark-border p-6 sm:p-8 space-y-5 shadow-2xl animate-scaleUp">
            <div className="text-center space-y-1">
              <span className="text-xs font-bold text-sage uppercase tracking-wider">Mountain Passport Verification</span>
              <h3 className="font-display text-xl font-black uppercase text-forest dark:text-cream">
                Klaim Stempel Puncak
              </h3>
              <p className="text-xs text-summitDark/70 dark:text-cream/70">
                {mountain.name} ({mountain.heightMdpl} MDPL)
              </p>
            </div>

            {stampSuccess ? (
              <div className="py-8 text-center space-y-2">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
                <h4 className="font-display text-base font-bold text-forest dark:text-cream">
                  Stempel Berhasil Diverifikasi!
                </h4>
                <p className="text-xs text-sage">Menuju paspor digital Anda...</p>
              </div>
            ) : (
              <form onSubmit={handleAddToPassport} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-summitDark dark:text-cream mb-1">
                    Tanggal Summit
                  </label>
                  <input
                    type="date"
                    required
                    value={hikeDate}
                    onChange={(e) => setHikeDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream focus:ring-2 focus:ring-sage"
                  />
                </div>

                <div>
                  <label className="block font-bold text-summitDark dark:text-cream mb-1">
                    Jalur yang Ditempuh
                  </label>
                  <select
                    value={routeTaken}
                    onChange={(e) => setRouteTaken(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream focus:ring-2 focus:ring-sage font-bold"
                  >
                    <option value="">Pilih Jalur</option>
                    {mountain.routes.map((r, i) => (
                      <option key={i} value={r.name}>{r.name} ({r.basecamp})</option>
                    ))}
                  </select>
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowPassportModal(false)}
                    className="px-4 py-2.5 rounded-xl border border-sage-200 dark:border-summitDark-border text-summitDark dark:text-cream font-bold"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold uppercase tracking-wider"
                  >
                    Verifikasi Stempel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
