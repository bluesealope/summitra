import React, { useState } from 'react';
import { 
  Mountain, 
  Award, 
  MapPin, 
  CheckCircle2, 
  TrendingUp, 
  Calendar, 
  DollarSign, 
  Compass, 
  Sparkles, 
  ArrowUpRight,
  ShieldCheck,
  Plus,
  Clock,
  Wind,
  CloudSun,
  Flame,
  CheckSquare,
  Square,
  Camera
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { usePlanner } from '../../context/PlannerContext';
import { INDONESIA_MOUNTAINS } from '../../data/mountains';
import { formatRupiah } from '../../utils/formatters';

interface DashboardProps {
  setActivePage: (page: string) => void;
  setSelectedMountainId: (id: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ setActivePage, setSelectedMountainId }) => {
  const { profile } = useAuth();
  const { passportStamps, achievements, gearList, toggleGearItem, totalBudget, budget } = usePlanner();

  const totalElevation = passportStamps.reduce((acc, s) => acc + s.heightMdpl, 0);
  const checkedGearCount = gearList.filter(g => g.isChecked).length;
  const gearProgressPercent = Math.round((checkedGearCount / gearList.length) * 100);
  const unlockedBadges = achievements.filter(a => a.isUnlocked).length;

  const quickWeatherPeaks = [
    { id: 'semeru', name: 'Semeru', height: '3.676 MDPL', temp: '7°C', wind: '22 km/h', status: 'Hujan Sedang (BMKG)' },
    { id: 'rinjani', name: 'Rinjani', height: '3.726 MDPL', temp: '11°C', wind: '14 km/h', status: 'Cerah Berawan (BMKG)' },
    { id: 'kerinci', name: 'Kerinci', height: '3.805 MDPL', temp: '6°C', wind: '26 km/h', status: 'Waspada Angin (BMKG)' },
    { id: 'merbabu', name: 'Merbabu', height: '3.145 MDPL', temp: '10°C', wind: '11 km/h', status: 'Cerah Berawan (BMKG)' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* 1. Top Welcome Banner */}
      <div className="rounded-3xl bg-forest dark:bg-summitDark-card border border-forest-600 dark:border-summitDark-border p-6 sm:p-8 text-cream flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="flex items-center gap-5">
          <div 
            onClick={() => setActivePage('profile')}
            title="Klik untuk mengganti foto profil dengan wajah Anda"
            className="relative group cursor-pointer shrink-0"
          >
            <img 
              src={profile?.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"}
              alt="Profile Avatar"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-sage-400 shadow-md transition-transform group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/50 rounded-2xl opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-opacity text-white text-[9px] font-bold gap-0.5">
              <Camera className="w-4 h-4" />
              <span>Ganti Foto</span>
            </div>
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-sage/20 text-sage-300 text-[10px] font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-3 h-3 text-amber-300" />
              <span>Seven Summits Challenger</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-black uppercase text-white">
              {profile?.fullName}
            </h1>
            <p className="text-xs text-cream/75 max-w-md mt-1">
              {profile?.bio}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <button
            onClick={() => setActivePage('passport')}
            className="flex-1 md:flex-none px-4 py-2.5 rounded-xl bg-sage-500 hover:bg-sage-400 text-summitDark font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Klaim Stempel Paspor</span>
          </button>
          <button
            onClick={() => setActivePage('profile')}
            className="px-4 py-2.5 rounded-xl border border-cream/30 hover:bg-cream/10 text-white font-bold text-xs uppercase tracking-wider transition-colors"
          >
            Edit Profil
          </button>
        </div>
      </div>

      {/* 2. Live Weather Ticker Top Peaks (BMKG Live) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {quickWeatherPeaks.map((peak, idx) => (
          <div
            key={idx}
            onClick={() => setActivePage('weather')}
            className="p-4 rounded-2xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft flex items-center justify-between cursor-pointer hover:border-sage transition-all hover:shadow-md"
          >
            <div className="space-y-0.5">
              <span className="text-[10px] text-summitDark/50 dark:text-cream/50 uppercase font-mono">{peak.height}</span>
              <h3 className="font-display font-bold text-sm text-forest dark:text-cream">G. {peak.name}</h3>
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">{peak.status}</p>
            </div>
            <div className="text-right">
              <span className="font-display text-lg font-black text-forest dark:text-cream">{peak.temp}</span>
              <span className="text-[10px] text-summitDark/50 dark:text-cream/50 block font-mono">{peak.wind}</span>
            </div>
          </div>
        ))}
      </div>

      {/* 3. 4 Core Statistics Cards (Progress Tracker) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-5 rounded-2xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-forest-50 dark:bg-forest-900/40 text-forest dark:text-sage flex items-center justify-center">
            <Mountain className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-summitDark/60 dark:text-cream/60 uppercase">Puncak Tertaklukkan</p>
            <p className="font-display text-2xl font-black text-forest dark:text-cream mt-0.5">
              {passportStamps.length} <span className="text-xs font-normal text-sage">Gunung</span>
            </p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-summitDark/60 dark:text-cream/60 uppercase">Total Elevasi Kumulatif</p>
            <p className="font-display text-2xl font-black text-forest dark:text-cream mt-0.5">
              {totalElevation.toLocaleString('id-ID')} <span className="text-xs font-normal text-sage">MDPL</span>
            </p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-summitDark/60 dark:text-cream/60 uppercase">Summit Badges</p>
            <p className="font-display text-2xl font-black text-forest dark:text-cream mt-0.5">
              {unlockedBadges} / {achievements.length} <span className="text-xs font-normal text-sage">Terbuka</span>
            </p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-summitDark/60 dark:text-cream/60 uppercase">Kesiapan Gear</p>
            <p className="font-display text-2xl font-black text-forest dark:text-cream mt-0.5">
              {gearProgressPercent}% <span className="text-xs font-normal text-sage">Siap</span>
            </p>
          </div>
        </div>
      </div>

      {/* 4. Active Target Expedition Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-forest-900 dark:bg-summitDark-card border-2 border-sage/30 text-cream shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-[10px] font-bold text-amber-300 uppercase tracking-widest block flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            Target Ekspedisi Aktif Selanjutnya
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-black uppercase text-white">
            Gunung Slamet (3.428 MDPL)
          </h2>
          <p className="text-xs text-cream/70 max-w-xl">
            Atap tertinggi Jawa Tengah via Jalur Bambangan Purbalingga. Estimasi pendakian 2 hari 1 malam.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => {
              setSelectedMountainId('slamet');
              setActivePage('mountain-detail');
            }}
            className="px-5 py-2.5 rounded-xl bg-sage hover:bg-sage-400 text-summitDark font-bold text-xs uppercase"
          >
            Lihat Jalur Slamet
          </button>
          <button
            onClick={() => setActivePage('planner')}
            className="px-5 py-2.5 rounded-xl border border-cream/30 hover:bg-cream/10 text-white font-bold text-xs uppercase"
          >
            Rencanakan Budget
          </button>
        </div>
      </div>

      {/* 5. Main Grid: Passport Log & Quick Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (2 Cols): Mountain Passport Recent Stamps */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-xl font-extrabold text-forest dark:text-cream uppercase">
                Mountain Passport Terbaru
              </h2>
              <p className="text-xs text-summitDark/70 dark:text-cream/70">
                Stempel verifikasi ekspedisi pendakian yang telah Anda catat.
              </p>
            </div>
            <button
              onClick={() => setActivePage('passport')}
              className="text-xs font-bold text-forest dark:text-sage hover:underline flex items-center gap-1"
            >
              <span>Semua Paspor ({passportStamps.length})</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-4">
            {passportStamps.slice(0, 3).map((stamp) => (
              <div
                key={stamp.id}
                className="p-5 rounded-2xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  {stamp.photoUrl ? (
                    <img 
                      src={stamp.photoUrl} 
                      alt={stamp.mountainName}
                      className="w-16 h-16 rounded-xl object-cover border border-sage/30 shadow-sm"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-xl bg-forest text-cream flex items-center justify-center">
                      <Mountain className="w-8 h-8 text-sage" />
                    </div>
                  )}
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display font-bold text-base text-forest dark:text-cream">
                        {stamp.mountainName}
                      </h3>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        {stamp.status}
                      </span>
                    </div>
                    <p className="text-xs text-summitDark/70 dark:text-cream/70 mt-0.5">
                      {stamp.routeTaken}
                    </p>
                    <p className="text-[11px] font-medium text-sage-600 dark:text-sage-400 mt-1">
                      Waktu Summit: {stamp.summitTime || 'Subuh'} • Tanggal: {stamp.hikeDate}
                    </p>
                  </div>
                </div>

                <div className="text-right self-end sm:self-center">
                  <div className="text-amber-500 text-xs font-bold">
                    {'★'.repeat(stamp.rating)}
                  </div>
                  <span className="text-[10px] text-summitDark/50 dark:text-cream/50 block mt-1">
                    Verified Stamp
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Gear Checklist Widget */}
          <div className="p-6 rounded-2xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-forest dark:text-cream">
                  Checklist Barang Prioritas Wajib
                </h3>
                <p className="text-xs text-summitDark/60 dark:text-cream/60">Tandai barang yang sudah masuk ke ransel</p>
              </div>
              <button
                onClick={() => setActivePage('gear')}
                className="text-xs font-bold text-sage hover:underline"
              >
                Semua Gear ({gearList.length})
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {gearList.filter(g => g.priority === 'Wajib').slice(0, 6).map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleGearItem(item.id)}
                  className="p-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light flex items-center justify-between gap-2 cursor-pointer hover:bg-cream"
                >
                  <div className="flex items-center gap-2">
                    {item.isChecked ? (
                      <CheckSquare className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Square className="w-4 h-4 text-summitDark/40 dark:text-cream/40" />
                    )}
                    <span className={`text-[11px] font-medium ${item.isChecked ? 'line-through opacity-50' : ''}`}>
                      {item.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (1 Col): Quick Tools & Budget Preview */}
        <div className="space-y-6">
          
          {/* Active Budget Widget */}
          <div className="p-6 rounded-2xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-forest dark:text-cream flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-emerald-500" />
                <span>Hiking Budget Active</span>
              </h3>
              <button 
                onClick={() => setActivePage('planner')}
                className="text-[11px] font-bold text-sage hover:underline"
              >
                Atur
              </button>
            </div>
            <div>
              <p className="text-xs text-summitDark/60 dark:text-cream/60">Estimasi Total Anggaran</p>
              <p className="font-display text-2xl font-black text-forest dark:text-cream">
                {formatRupiah(totalBudget)}
              </p>
            </div>
            <div className="space-y-2 text-xs border-t border-sage-100 dark:border-summitDark-border pt-3">
              <div className="flex justify-between text-summitDark/70 dark:text-cream/70">
                <span>Transportasi</span>
                <span className="font-mono font-bold">{formatRupiah(budget.transportation)}</span>
              </div>
              <div className="flex justify-between text-summitDark/70 dark:text-cream/70">
                <span>Simaksi & Logistik</span>
                <span className="font-mono font-bold">{formatRupiah(budget.simaksiTicket + budget.logistics)}</span>
              </div>
              <div className="flex justify-between text-summitDark/70 dark:text-cream/70">
                <span>Guide & Porter</span>
                <span className="font-mono font-bold">{formatRupiah(budget.guideOrPorter)}</span>
              </div>
            </div>
            <button
              onClick={() => setActivePage('planner')}
              className="w-full py-2.5 rounded-xl bg-forest dark:bg-forest-600 text-cream text-xs font-bold uppercase tracking-wider hover:bg-forest-600 transition-colors"
            >
              Buka Kalkulator Lengkap
            </button>
          </div>

          {/* Quick AI Assistant Card */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-forest-800 to-forest-950 text-cream space-y-3 shadow-lg">
            <div className="flex items-center gap-2 text-sage-300 text-xs font-bold uppercase">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>SUMMITRA AI</span>
            </div>
            <h3 className="font-display text-base font-bold text-white">
              Butuh Rekomendasi Jalur & Logistik?
            </h3>
            <p className="text-xs text-cream/80 leading-relaxed">
              Tanyakan langsung ke asisten cerdas mengenai kondisi trek terkini, titik sumber air, atau hitungan kalori.
            </p>
            <button
              onClick={() => setActivePage('ai-assistant')}
              className="w-full py-2.5 rounded-xl bg-sage hover:bg-sage-400 text-summitDark font-bold text-xs uppercase tracking-wider transition-colors"
            >
              Mulai Konsultasi AI
            </button>
          </div>

          {/* Emergency SOS Shortcut */}
          <div className="p-5 rounded-2xl bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-rose-600 dark:text-rose-400" />
              <div>
                <p className="text-xs font-bold text-rose-800 dark:text-rose-300">Pusat Darurat SAR</p>
                <p className="text-[11px] text-rose-600 dark:text-rose-400 font-mono">BASARNAS: 115</p>
              </div>
            </div>
            <button
              onClick={() => setActivePage('emergency')}
              className="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-bold text-xs hover:bg-rose-500"
            >
              Buka SOP
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
