import React, { useState } from 'react';
import { 
  Mountain, 
  Compass, 
  ShieldCheck, 
  Award, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  MapPin, 
  CloudSun, 
  BookOpen,
  ChevronRight,
  TrendingUp,
  Star,
  Quote,
  Flame,
  Users,
  Layers
} from 'lucide-react';
import { INDONESIA_MOUNTAINS } from '../../data/mountains';

interface LandingPageProps {
  setActivePage: (page: string) => void;
  setSelectedMountainId: (id: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ setActivePage, setSelectedMountainId }) => {
  const [activeElevationTab, setActiveElevationTab] = useState<'all' | 'seven' | 'java'>('seven');
  const sevenSummits = INDONESIA_MOUNTAINS.filter(m => m.isSevenSummits);

  const handleSelectMountain = (id: string) => {
    setSelectedMountainId(id);
    setActivePage('mountain-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const expeditionTestimonials = [
    {
      name: 'Bramantyo Wicaksono',
      role: 'Seven Summits Indonesia Finisher',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      quote: 'SUMMITRA mengubah cara saya merencanakan ekspedisi. Dari cek sumber air terakhir di Kerinci hingga menghitung logistik porter di Bukit Raya, semuanya akurat dan terpercaya.',
      summit: '7/7 Puncak Tertinggi RI'
    },
    {
      name: 'Clara Anindita',
      role: 'High Altitude Mountaineer',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      quote: 'Mountain Passport digitalnya keren banget! Stempel verifikasinya rapi dan membuat setiap puncak yang didaki terasa seperti pencapaian resmi yang membanggakan.',
      summit: 'Rinjani & Semeru Finisher'
    },
    {
      name: 'Rizky Pratama',
      role: 'Relawan SAR & Wilderness Guide',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      quote: 'Protokol darurat hipotermia dan nomor kontak SAR 115 di SUMMITRA adalah standar wajib yang harus dimiliki setiap pendaki sebelum melangkah ke gunung.',
      summit: '14 Gunung Nusantara'
    }
  ];

  return (
    <div className="space-y-28">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden rounded-3xl mx-2 sm:mx-6 mt-4">
        {/* Background Image with Dark & Forest Gradient Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=85')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-summitDark via-forest-900/85 to-forest-950/75 dark:from-summitDark dark:via-summitDark/90 dark:to-summitDark/75" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center py-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-forest-600/70 dark:bg-summitDark-card/90 border border-sage/40 backdrop-blur-md text-sage-200 text-xs font-bold tracking-widest uppercase mb-8 shadow-glow">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Platform Digital Pendaki Gunung Indonesia Terlengkap</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight uppercase leading-[1.1]">
            RISE ABOVE <span className="text-sage-300 underline decoration-sage/50 underline-offset-8">LIMITS.</span>
          </h1>

          <p className="mt-6 text-base sm:text-xl text-cream/90 max-w-2xl mx-auto font-normal leading-relaxed">
            Menembus batas dingin dan terjalnya puncak nusantara. Platform all-in-one untuk informasi gunung se-Indonesia, paspor pendakian digital, navigasi jalur, smart gear checklist, dan tanggap darurat keselamatan.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setActivePage('explore')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-forest-500 hover:bg-forest-400 text-cream font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-3 transition-all duration-200 shadow-xl shadow-forest-900/40 hover:scale-105"
            >
              <Compass className="w-5 h-5 text-sage-300" />
              <span>Eksplorasi Gunung Indonesia</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setActivePage('passport')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-cream/15 hover:bg-cream/25 border border-cream/30 text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-3 backdrop-blur-md transition-all duration-200 hover:scale-105"
            >
              <BookOpen className="w-5 h-5 text-sage-300" />
              <span>Buka Mountain Passport</span>
            </button>
          </div>

          {/* Quick Stats Banner */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto pt-8 border-t border-cream/15">
            <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/5">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-white">{INDONESIA_MOUNTAINS.length}</p>
              <p className="text-xs text-sage-300 font-medium uppercase mt-1">Gunung Terdata</p>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/5">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-white">7/7</p>
              <p className="text-xs text-sage-300 font-medium uppercase mt-1">Seven Summits RI</p>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/5">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-white">100%</p>
              <p className="text-xs text-sage-300 font-medium uppercase mt-1">SOP Keselamatan</p>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/5">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-white">AI</p>
              <p className="text-xs text-sage-300 font-medium uppercase mt-1">Hiking Assistant</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Elevation Comparison Bar (Fitur Visual Spesial) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-black tracking-widest text-sage uppercase block">
                Visualisasi Ketinggian Puncak
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-black text-forest dark:text-cream uppercase mt-1">
                Atap Tertinggi Nusantara (MDPL)
              </h2>
              <p className="text-xs sm:text-sm text-summitDark/70 dark:text-cream/70 mt-1">
                Bandingkan elevasi puncak-puncak paling menantang di Indonesia.
              </p>
            </div>
          </div>

          {/* Elevation Bar Charts */}
          <div className="space-y-4 pt-2">
            {[
              { name: 'Puncak Jaya (Carstensz Pyramid)', mdpl: 4884, island: 'Papua (World Seven Summits)', percent: 100, color: 'from-blue-600 to-indigo-600' },
              { name: 'Gunung Kerinci', mdpl: 3805, island: 'Sumatera (Atap Tertinggi Sumatera)', percent: 78, color: 'from-emerald-700 to-forest' },
              { name: 'Gunung Rinjani', mdpl: 3726, island: 'Lombok, NTB', percent: 76, color: 'from-sage-600 to-emerald-600' },
              { name: 'Gunung Semeru (Mahameru)', mdpl: 3676, island: 'Jawa Timur (Atap Tertinggi Jawa)', percent: 75, color: 'from-amber-600 to-yellow-600' },
              { name: 'Gunung Latimojong (Rante Mario)', mdpl: 3478, island: 'Sulawesi Selatan', percent: 71, color: 'from-teal-600 to-cyan-700' },
              { name: 'Gunung Slamet', mdpl: 3428, island: 'Jawa Tengah (Atap Tertinggi Jateng)', percent: 70, color: 'from-rose-600 to-amber-600' },
              { name: 'Gunung Binaiya', mdpl: 3027, island: 'Pulau Seram, Maluku', percent: 62, color: 'from-purple-700 to-indigo-700' },
            ].map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-forest dark:text-cream flex items-center gap-2">
                    <Mountain className="w-4 h-4 text-sage" />
                    {item.name} <span className="text-[10px] text-summitDark/50 dark:text-cream/50 font-normal">({item.island})</span>
                  </span>
                  <span className="font-mono text-forest dark:text-sage font-black text-sm">
                    {item.mdpl.toLocaleString('id-ID')} MDPL
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-cream-200/60 dark:bg-summitDark-light overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${item.color} transition-all duration-700`}
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Seven Summits Indonesia Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-black tracking-widest text-sage uppercase block">
              Mahkota Kepulauan Nusantara
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-forest dark:text-cream uppercase mt-1">
              The Seven Summits of Indonesia
            </h2>
            <p className="text-sm text-summitDark/70 dark:text-cream/70 mt-2 max-w-xl">
              Tujuh titik tertinggi yang mewakili kemegahan bentang alam tujuh pulau dan kepulauan terbesar di Indonesia.
            </p>
          </div>
          <button
            onClick={() => setActivePage('explore')}
            className="inline-flex items-center gap-2 text-sm font-bold text-forest dark:text-sage hover:underline"
          >
            <span>Lihat Semua Gunung Se-Indonesia</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sevenSummits.slice(0, 6).map((mountain) => (
            <div
              key={mountain.id}
              onClick={() => handleSelectMountain(mountain.id)}
              className="group cursor-pointer rounded-3xl overflow-hidden border border-sage-200/60 dark:border-summitDark-border bg-white dark:bg-summitDark-card shadow-soft hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={mountain.thumbnail}
                  alt={mountain.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-summitDark/95 via-summitDark/25 to-transparent" />
                <div className="absolute top-4 left-4 bg-forest-600/90 backdrop-blur-md text-cream text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                  {mountain.island}
                </div>
                <div className="absolute top-4 right-4 bg-amber-500 text-summitDark text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider shadow-md">
                  7 Summits
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-sage-300 transition-colors">
                    {mountain.name}
                  </h3>
                  <p className="text-xs font-semibold text-sage-200">
                    {mountain.heightMdpl.toLocaleString('id-ID')} MDPL • {mountain.province}
                  </p>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-xs text-summitDark/70 dark:text-cream/70 line-clamp-2 leading-relaxed">
                  {mountain.description}
                </p>
                <div className="pt-3 border-t border-sage-100 dark:border-summitDark-border flex items-center justify-between text-xs">
                  <span className="font-bold text-forest dark:text-cream">
                    Kesulitan: <span className="text-sage-600 dark:text-sage-300 font-extrabold">{mountain.difficulty}</span>
                  </span>
                  <span className="text-sage font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Detail Jalur <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Interactive Mountain Passport Preview (Embossed Passport Book) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-forest-900 dark:bg-summitDark-card border-2 border-sage/30 p-8 sm:p-14 text-cream shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="max-w-xl space-y-5 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sage/20 border border-sage/40 text-sage-300 text-xs font-bold uppercase tracking-widest">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Mountain Passport Verification System</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-tight">
              Kumpulkan Stempel Paspor Setiap Puncak yang Anda Daki
            </h2>
            <p className="text-xs sm:text-sm text-cream/80 leading-relaxed">
              Tiap gunung memiliki cap stempel resmi digital tersendiri. Rekam ketinggian MDPL, tanggal pendakian, nama basecamp, dan foto kenangan abadi di puncak.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={() => setActivePage('passport')}
                className="px-6 py-3.5 rounded-xl bg-sage-500 hover:bg-sage-400 text-summitDark font-bold text-xs uppercase tracking-wider shadow-lg flex items-center gap-2 transition-transform hover:scale-105"
              >
                <BookOpen className="w-4 h-4" />
                <span>Buka Paspor Digital Saya</span>
              </button>
            </div>
          </div>

          {/* Interactive Passport Visual Card */}
          <div className="w-full lg:max-w-md bg-cream/10 dark:bg-summitDark-light backdrop-blur-md rounded-3xl p-6 border-2 border-sage/30 shadow-xl space-y-4 font-mono text-xs text-cream">
            <div className="flex items-center justify-between border-b border-sage/20 pb-3">
              <span className="font-bold text-sage-300">REPUBLIK INDONESIA</span>
              <span className="text-[10px] text-amber-300 bg-amber-400/20 px-2 py-0.5 rounded">VERIFIED STAMP</span>
            </div>
            <div className="space-y-1.5">
              <p className="text-sm font-bold font-display text-white">GUNUNG RINJANI (3.726 MDPL)</p>
              <p className="text-[11px] text-sage-200">Rute: Jalur Sembalun - Plawangan - Puncak</p>
              <p className="text-[11px] text-cream/70">Tanggal: 17 Agustus 2026 • 05:45 WITA</p>
            </div>
            <div className="p-3 rounded-xl bg-black/30 border border-white/10 text-[11px] italic text-cream/80">
              "Kibaran merah putih di Puncak Dewi Anjani saat HUT RI. Sunrise spektakuler dengan siluet Gunung Agung Bali di kejauhan."
            </div>
            <div className="pt-2 flex items-center justify-between text-[10px] text-sage-300">
              <span>STATUS: OFFICIALLY STAMPED</span>
              <span className="text-amber-400 font-bold">★★★★★</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Mountaineer Expedition Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="text-xs font-black tracking-widest text-sage uppercase block">
            Suara Para Penjelajah
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-forest dark:text-cream uppercase">
            Cerita dari Garis Batas Ketinggian
          </h2>
          <p className="text-xs sm:text-sm text-summitDark/70 dark:text-cream/70">
            Pengalaman nyata para pendaki, relawan SAR, dan penjelajah Seven Summits yang mengandalkan SUMMITRA.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {expeditionTestimonials.map((t, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <Quote className="w-8 h-8 text-sage/40" />
                <p className="text-xs sm:text-sm text-summitDark/80 dark:text-cream/80 leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-4 border-t border-sage-100 dark:border-summitDark-border">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-2xl object-cover border border-sage/40"
                />
                <div>
                  <h4 className="font-display font-bold text-sm text-forest dark:text-cream">
                    {t.name}
                  </h4>
                  <p className="text-[10px] text-sage font-medium">{t.role}</p>
                  <span className="text-[9px] text-amber-600 dark:text-amber-400 font-bold block mt-0.5">
                    {t.summit}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Call to Action (CTA) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-forest dark:bg-summitDark-card border border-forest-600 dark:border-summitDark-border p-8 sm:p-14 text-center text-cream shadow-xl space-y-6">
          <span className="text-xs font-black tracking-widest text-sage-300 uppercase block">
            Mulai Ekspedisi Anda Sekarang
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-black uppercase text-white max-w-2xl mx-auto leading-tight">
            Puncak-Puncak Tertinggi Nusantara Menanti Anda
          </h2>
          <p className="text-xs sm:text-sm text-cream/80 max-w-xl mx-auto leading-relaxed">
            Dari puncak bersalju abadi Carstensz Pyramid hingga hangatnya kawah aktif Semeru dan Rinjani. Persiapkan pendakian terbaik Anda bersama SUMMITRA.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setActivePage('dashboard')}
              className="px-8 py-4 rounded-xl bg-sage-500 hover:bg-sage-400 text-summitDark font-bold text-xs uppercase tracking-wider shadow-lg transition-transform hover:scale-105"
            >
              Buka Master Dashboard
            </button>
            <button
              onClick={() => setActivePage('explore')}
              className="px-8 py-4 rounded-xl border border-cream/30 hover:bg-cream/10 text-white font-bold text-xs uppercase tracking-wider transition-colors"
            >
              Lihat Katalog {INDONESIA_MOUNTAINS.length} Gunung
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
