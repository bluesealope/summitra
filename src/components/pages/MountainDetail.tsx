import React, { useState, useEffect } from 'react';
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
  Building,
  Heart,
  MessageSquare,
  Star,
  Lightbulb,
  Droplets,
  X,
  Users,
  Image as ImageIcon
} from 'lucide-react';
import { INDONESIA_MOUNTAINS } from '../../data/mountains';
import { usePlanner } from '../../context/PlannerContext';
import { useAuth } from '../../context/AuthContext';
import { fetchLiveBMKGWeather, MountainWeatherData, BMKG_MOUNTAIN_LOCATIONS } from '../../data/mountainWeatherBMKG';
import { formatRupiah } from '../../utils/formatters';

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
  const { profile } = useAuth();
  const { 
    addPassportStamp, 
    communityPosts, 
    addCommunityPost, 
    likeCommunityPost, 
    addCommentToPost 
  } = usePlanner();

  const [showPassportModal, setShowPassportModal] = useState(false);
  const [hikeDate, setHikeDate] = useState(new Date().toISOString().split('T')[0]);
  const [routeTaken, setRouteTaken] = useState('');
  const [stampSuccess, setStampSuccess] = useState(false);

  const mountain = INDONESIA_MOUNTAINS.find(m => m.id === mountainId) || INDONESIA_MOUNTAINS[0];
  const primaryRoute = mountain.routes[0];

  // Mountain Experience Story State
  const [showStoryModal, setShowStoryModal] = useState(false);
  const [storyTitle, setStoryTitle] = useState('');
  const [storyContent, setStoryContent] = useState('');
  const [storyRoute, setStoryRoute] = useState(mountain.routes[0]?.name || '');
  const [storyHikeDate, setStoryHikeDate] = useState('Agustus 2026');
  const [storyDuration, setStoryDuration] = useState('2 Hari 1 Malam');
  const [storyIsSummit, setStoryIsSummit] = useState(true);
  const [storyRating, setStoryRating] = useState(5);
  const [storyDifficulty, setStoryDifficulty] = useState<'Mudah' | 'Sedang' | 'Menantang' | 'Ekstrem'>('Sedang');
  const [storyWater, setStoryWater] = useState('');
  const [storyTips, setStoryTips] = useState('');
  const [storyImage, setStoryImage] = useState('');
  const [commentInputs, setCommentInputs] = useState<{ [key: string]: string }>({});
  const [bmkgWeather, setBmkgWeather] = useState<MountainWeatherData | null>(null);

  useEffect(() => {
    fetchLiveBMKGWeather(mountain.id).then(setBmkgWeather);
  }, [mountain.id]);

  const mountainStories = communityPosts.filter(
    p => p.mountainId === mountain.id || p.mountainTagged?.toLowerCase().includes(mountain.name.toLowerCase())
  );

  const handleCreateStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storyTitle.trim() || !storyContent.trim()) return;

    addCommunityPost({
      userId: profile?.id || 'user-me',
      userName: profile?.fullName || 'Arya Bramantyo',
      userBadge: profile?.stats?.totalSummits ? `${profile.stats.totalSummits} Puncak Terjamah` : 'Summit Explorer',
      userAvatar: profile?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      mountainId: mountain.id,
      mountainTagged: mountain.name,
      routeTaken: storyRoute.trim() || undefined,
      hikeDate: storyHikeDate.trim() || undefined,
      duration: storyDuration,
      rating: storyRating,
      difficultyFelt: storyDifficulty,
      isSummitSuccess: storyIsSummit,
      waterSourceCondition: storyWater.trim() || undefined,
      tips: storyTips.trim() || undefined,
      title: storyTitle.trim(),
      content: storyContent.trim(),
      imageUrl: storyImage.trim() || undefined
    });

    setStoryTitle('');
    setStoryContent('');
    setStoryWater('');
    setStoryTips('');
    setStoryImage('');
    setShowStoryModal(false);
  };

  const handleSendComment = (postId: string) => {
    const text = commentInputs[postId];
    if (!text || !text.trim()) return;
    addCommentToPost(postId, text);
    setCommentInputs(prev => ({ ...prev, [postId]: '' }));
  };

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
                  {mountain.simaksiFee > 0 ? formatRupiah(mountain.simaksiFee) : 'Gratis'}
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

            {/* Live BMKG Weather Mini Widget */}
            <div className="p-4 rounded-2xl bg-forest/5 dark:bg-summitDark-light border border-sage-200/60 dark:border-summitDark-border space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-wider text-forest dark:text-sage">
                    Live Cuaca BMKG
                  </span>
                </div>
                <span className="text-[9px] text-summitDark/50 dark:text-cream/50 font-mono">
                  {bmkgWeather?.locationInfo.adm4 || 'BMKG API'}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-white dark:bg-summitDark-card border border-sage-200/50 dark:border-summitDark-border flex items-center justify-center p-1 shrink-0">
                    {bmkgWeather?.current.iconUrl ? (
                      <img 
                        src={bmkgWeather.current.iconUrl} 
                        alt={bmkgWeather.current.weatherDesc} 
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    ) : (
                      <CloudSun className="w-5 h-5 text-amber-500" />
                    )}
                  </div>
                  <div>
                    <h5 className="font-display font-bold text-xs text-forest dark:text-cream">
                      {bmkgWeather?.current.weatherDesc || 'Memuat Cuaca...'}
                    </h5>
                    <p className="text-[10px] text-summitDark/60 dark:text-cream/60">
                      Angin {bmkgWeather?.current.windSpeed ?? '--'} km/h • Lembab {bmkgWeather?.current.humidity ?? '--'}%
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="flex items-baseline justify-end gap-0.5">
                    <span className="font-display text-lg font-black text-forest dark:text-cream">
                      {bmkgWeather?.current.tempSummit ?? '--'}°
                    </span>
                    <span className="text-xs font-bold text-sage">C</span>
                  </div>
                  <span className="text-[9px] text-summitDark/50 dark:text-cream/50 block">
                    Puncak (Base {bmkgWeather?.current.tempBase ?? '--'}°)
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedMountainId(mountain.id);
                  setActivePage('weather');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full py-2.5 rounded-xl bg-forest text-cream hover:bg-forest-800 dark:bg-sage dark:text-summitDark dark:hover:bg-sage-400 font-bold text-[10px] uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <CloudSun className="w-3.5 h-3.5" />
                <span>Prakiraan 3 Hari Penuh BMKG</span>
              </button>
            </div>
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

      {/* ======================================================== */}
      {/* SECTION: CERITA & PENGALAMAN PENDAKI DI GUNUNG INI      */}
      {/* ======================================================== */}
      <section className="space-y-6 pt-10 border-t border-sage-200/60 dark:border-summitDark-border">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-black tracking-widest text-sage uppercase">
              <Users className="w-4 h-4" />
              <span>Catatan Lapangan & Suara Pendaki</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-forest dark:text-cream">
              Cerita & Pengalaman di {mountain.name}
            </h3>
            <p className="text-xs text-summitDark/70 dark:text-cream/70">
              Kisah nyata, tips sumber air, suka-duka di trek, dan dokumentasi langsung dari mereka yang pernah menjejakkan kaki di sini.
            </p>
          </div>

          <button
            onClick={() => setShowStoryModal(true)}
            className="px-5 py-3 rounded-2xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:bg-forest-600 transition-colors self-start sm:self-auto shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Bagikan Pengalamanmu</span>
          </button>
        </div>

        {/* Stories List / Empty State */}
        {mountainStories.length === 0 ? (
          <div className="p-10 text-center rounded-3xl bg-white dark:bg-summitDark-card border border-dashed border-sage-300 dark:border-summitDark-border space-y-3">
            <Users className="w-10 h-10 text-sage mx-auto opacity-50" />
            <h4 className="font-display font-bold text-base text-forest dark:text-cream">
              Belum ada cerita pengalaman untuk {mountain.name}
            </h4>
            <p className="text-xs text-summitDark/60 dark:text-cream/60 max-w-md mx-auto">
              Pernah mendaki gunung ini? Jadilah orang pertama yang menceritakan perjuangan dan keindahan rute ini untuk menginspirasi pendaki lain!
            </p>
            <button
              onClick={() => setShowStoryModal(true)}
              className="px-5 py-2.5 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold text-xs uppercase"
            >
              + Tulis Cerita Pertama
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {mountainStories.map((post) => (
              <article
                key={post.id}
                className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-5"
              >
                {/* Author Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <img 
                      src={post.userAvatar} 
                      alt={post.userName}
                      className="w-11 h-11 rounded-2xl object-cover border border-sage/40"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-display font-bold text-sm text-forest dark:text-cream">
                          {post.userName}
                        </h4>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sage/20 text-forest dark:text-sage-300">
                          {post.userBadge}
                        </span>
                      </div>
                      <p className="text-[11px] text-summitDark/50 dark:text-cream/50 mt-0.5">
                        {post.createdAt}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {post.isSummitSuccess && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-[11px] font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Berhasil Summit</span>
                      </span>
                    )}
                    {post.rating && (
                      <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-[11px] font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        <span>{post.rating}.0 / 5.0</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Badges / Meta */}
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {post.routeTaken && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-cream dark:bg-summitDark-light text-summitDark dark:text-cream border border-sage-200 dark:border-summitDark-border font-medium">
                      <MapPin className="w-3 h-3 text-sage" />
                      <span>{post.routeTaken}</span>
                    </span>
                  )}
                  {post.hikeDate && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-cream dark:bg-summitDark-light text-summitDark/70 dark:text-cream/70 text-[11px]">
                      <Calendar className="w-3 h-3 text-sage" />
                      <span>{post.hikeDate}</span>
                    </span>
                  )}
                  {post.duration && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-cream dark:bg-summitDark-light text-summitDark/70 dark:text-cream/70 text-[11px]">
                      <Clock className="w-3 h-3 text-sage" />
                      <span>{post.duration}</span>
                    </span>
                  )}
                  {post.difficultyFelt && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-cream dark:bg-summitDark-light text-summitDark/70 dark:text-cream/70 text-[11px]">
                      <Flame className="w-3 h-3 text-amber-500" />
                      <span>Medan: {post.difficultyFelt}</span>
                    </span>
                  )}
                </div>

                {/* Title & Content */}
                <div className="space-y-2">
                  <h4 className="font-display text-lg font-bold text-forest dark:text-cream">
                    {post.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-summitDark/80 dark:text-cream/80 leading-relaxed whitespace-pre-line">
                    {post.content}
                  </p>
                </div>

                {/* Tips & Water Source */}
                {(post.tips || post.waterSourceCondition) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {post.tips && (
                      <div className="p-3.5 rounded-2xl bg-amber-500/10 dark:bg-amber-500/5 border border-amber-500/20 text-xs space-y-1">
                        <div className="flex items-center gap-1.5 font-bold text-amber-700 dark:text-amber-400">
                          <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                          <span>Tips untuk Pendaki Lain:</span>
                        </div>
                        <p className="text-[11px] text-summitDark/80 dark:text-cream/80 leading-relaxed">
                          {post.tips}
                        </p>
                      </div>
                    )}

                    {post.waterSourceCondition && (
                      <div className="p-3.5 rounded-2xl bg-sky-500/10 dark:bg-sky-500/5 border border-sky-500/20 text-xs space-y-1">
                        <div className="flex items-center gap-1.5 font-bold text-sky-700 dark:text-sky-400">
                          <Droplets className="w-3.5 h-3.5 shrink-0" />
                          <span>Kondisi Sumber Air:</span>
                        </div>
                        <p className="text-[11px] text-summitDark/80 dark:text-cream/80 leading-relaxed">
                          {post.waterSourceCondition}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Image */}
                {post.imageUrl && (
                  <div className="rounded-2xl overflow-hidden max-h-[380px] border border-sage-200 dark:border-summitDark-border shadow-sm">
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Actions: Like & Comments */}
                <div className="flex items-center gap-6 pt-3 border-t border-sage-100 dark:border-summitDark-border text-xs">
                  <button
                    onClick={() => likeCommunityPost(post.id)}
                    className={`flex items-center gap-1.5 font-bold transition-colors ${
                      post.isLiked ? 'text-rose-600' : 'text-summitDark/60 dark:text-cream/60 hover:text-rose-600'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-rose-600 text-rose-600' : ''}`} />
                    <span>{post.likes} Respek</span>
                  </button>

                  <div className="flex items-center gap-1.5 text-summitDark/60 dark:text-cream/60 font-medium">
                    <MessageSquare className="w-4 h-4 text-sage" />
                    <span>{post.comments.length} Komentar & Tanya Jawab</span>
                  </div>
                </div>

                {/* Comments List */}
                {post.comments.length > 0 && (
                  <div className="space-y-3 pt-3 border-t border-sage-100 dark:border-summitDark-border">
                    {post.comments.map((comment) => (
                      <div
                        key={comment.id}
                        className="p-3.5 rounded-2xl bg-cream/40 dark:bg-summitDark-light text-xs space-y-1"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-forest dark:text-cream">{comment.userName}</span>
                          <span className="text-[10px] text-summitDark/40 dark:text-cream/40">{comment.createdAt}</span>
                        </div>
                        <p className="text-summitDark/80 dark:text-cream/80 leading-relaxed">
                          {comment.content}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add Comment Input */}
                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="text"
                    placeholder="Tanyakan detail jalur atau berikan tanggapan..."
                    value={commentInputs[post.id] || ''}
                    onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSendComment(post.id);
                    }}
                    className="flex-1 px-4 py-2 rounded-xl bg-cream/30 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-xs text-forest dark:text-cream placeholder-summitDark/40 dark:placeholder-cream/40 focus:outline-none focus:ring-1 focus:ring-sage"
                  />
                  <button
                    onClick={() => handleSendComment(post.id)}
                    className="px-4 py-2 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold text-xs uppercase"
                  >
                    Kirim
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

      </section>

      {/* Modal Tulis Cerita di Gunung Ini */}
      {showStoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-xl bg-white dark:bg-summitDark-card rounded-3xl border border-sage-200 dark:border-summitDark-border p-6 sm:p-8 space-y-5 shadow-2xl my-8 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between pb-3 border-b border-sage-200/60 dark:border-summitDark-border">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-black uppercase text-forest dark:text-cream">
                  Cerita Pengalaman di {mountain.name}
                </h3>
                <p className="text-xs text-summitDark/60 dark:text-cream/60">
                  Bagikan kisah, waktu tempuh, kondisi mata air, dan foto pendakianmu.
                </p>
              </div>
              <button
                onClick={() => setShowStoryModal(false)}
                className="p-2 rounded-xl text-summitDark/60 dark:text-cream/60 hover:bg-cream dark:hover:bg-summitDark-light"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateStory} className="space-y-4 text-xs">
              
              {/* Jalur & Waktu */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-summitDark dark:text-cream mb-1">
                    Jalur yang Ditempuh
                  </label>
                  <select
                    value={storyRoute}
                    onChange={(e) => setStoryRoute(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-bold"
                  >
                    {mountain.routes.map((r, i) => (
                      <option key={i} value={r.name}>{r.name} ({r.basecamp})</option>
                    ))}
                    <option value="Jalur Lainnya / Ekspedisi Khusus">Jalur Lainnya</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-summitDark dark:text-cream mb-1">
                    Waktu / Bulan Pendakian
                  </label>
                  <input
                    type="text"
                    placeholder="Misal: September 2026"
                    value={storyHikeDate}
                    onChange={(e) => setStoryHikeDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                  />
                </div>
              </div>

              {/* Durasi & Medan */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-summitDark dark:text-cream mb-1">
                    Durasi Ekspedisi
                  </label>
                  <select
                    value={storyDuration}
                    onChange={(e) => setStoryDuration(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-bold"
                  >
                    <option value="1 Hari (Tektok)">1 Hari (Tektok)</option>
                    <option value="2 Hari 1 Malam">2 Hari 1 Malam</option>
                    <option value="3 Hari 2 Malam">3 Hari 2 Malam</option>
                    <option value="4 Hari 3 Malam">4 Hari 3 Malam</option>
                    <option value="5+ Hari">5+ Hari</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-summitDark dark:text-cream mb-1">
                    Tingkat Kesulitan Medan
                  </label>
                  <select
                    value={storyDifficulty}
                    onChange={(e) => setStoryDifficulty(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-bold"
                  >
                    <option value="Mudah">Mudah</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Menantang">Menantang</option>
                    <option value="Ekstrem">Ekstrem</option>
                  </select>
                </div>
              </div>

              {/* Summit Status & Rating */}
              <div className="p-3.5 rounded-2xl bg-cream/50 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <label className="flex items-center gap-2 cursor-pointer font-bold text-forest dark:text-cream">
                  <input
                    type="checkbox"
                    checked={storyIsSummit}
                    onChange={(e) => setStoryIsSummit(e.target.checked)}
                    className="w-4 h-4 text-forest rounded focus:ring-sage"
                  />
                  <span>🚩 Berhasil Sampai Puncak</span>
                </label>

                <div className="flex items-center gap-2">
                  <span className="font-bold text-summitDark/70 dark:text-cream/70">Rating:</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setStoryRating(star)}
                        className="p-0.5 hover:scale-125 transition-transform"
                      >
                        <Star className={`w-4 h-4 ${star <= storyRating ? 'fill-amber-500 text-amber-500' : 'text-summitDark/30'}`} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Judul Cerita */}
              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Judul Cerita <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder={`Contoh: Pengalaman Summit Attack ${mountain.name}`}
                  value={storyTitle}
                  onChange={(e) => setStoryTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-bold"
                />
              </div>

              {/* Isi Cerita */}
              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Cerita Pengalaman Lengkap <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder={`Ceritakan kisahmu di ${mountain.name}, rintangan trek, suasana tenda, atau pemandangan yang tak terlupakan...`}
                  value={storyContent}
                  onChange={(e) => setStoryContent(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream leading-relaxed"
                />
              </div>

              {/* Tips & Air */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-amber-700 dark:text-amber-400 mb-1 flex items-center gap-1">
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>Tips Jalur</span>
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Saran penting untuk pendaki berikutnya..."
                    value={storyTips}
                    onChange={(e) => setStoryTips(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                  />
                </div>

                <div>
                  <label className="block font-bold text-sky-700 dark:text-sky-400 mb-1 flex items-center gap-1">
                    <Droplets className="w-3.5 h-3.5" />
                    <span>Kondisi Sumber Air</span>
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Ketersediaan air di pos..."
                    value={storyWater}
                    onChange={(e) => setStoryWater(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                  />
                </div>
              </div>

              {/* Foto */}
              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1 flex items-center gap-1">
                  <ImageIcon className="w-3.5 h-3.5 text-sage" />
                  <span>Foto Dokumentasi (URL)</span>
                </label>
                <input
                  type="url"
                  placeholder="https://... (URL foto pemandangan / summit)"
                  value={storyImage}
                  onChange={(e) => setStoryImage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-3 flex items-center justify-end gap-3 border-t border-sage-200/60 dark:border-summitDark-border">
                <button
                  type="button"
                  onClick={() => setShowStoryModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-sage-200 dark:border-summitDark-border text-summitDark dark:text-cream font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold uppercase tracking-wider shadow-md hover:bg-forest-600 transition-colors"
                >
                  Publikasikan Cerita
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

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
