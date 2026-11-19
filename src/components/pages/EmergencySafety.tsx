import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldAlert, 
  PhoneCall, 
  Volume2, 
  VolumeX, 
  AlertTriangle, 
  HelpCircle, 
  HeartHandshake, 
  Compass, 
  CloudLightning,
  CheckCircle2,
  Bell,
  Sparkles
} from 'lucide-react';
import { EMERGENCY_CONTACTS, EMERGENCY_GUIDES } from '../../data/emergencyData';

export const EmergencySafety: React.FC = () => {
  const [activeGuideId, setActiveGuideId] = useState<string>(EMERGENCY_GUIDES[0].id);
  const [sosActive, setSosActive] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<number | null>(null);

  const activeGuide = EMERGENCY_GUIDES.find(g => g.id === activeGuideId) || EMERGENCY_GUIDES[0];

  // Web Audio API Whistle Beep Sound generator (High frequency 1200Hz outdoor whistle tone)
  const playWhistleBeep = (durationMs = 300) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(1400, ctx.currentTime); // 1.4 kHz piercing whistle

      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + durationMs / 1000);
    } catch (e) {
      console.log('AudioContext not available');
    }
  };

  const toggleSosSound = () => {
    if (sosActive) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setSosActive(false);
    } else {
      setSosActive(true);
      // Play 3 short beeps immediately
      playWhistleBeep(350);
      let count = 0;
      intervalRef.current = window.setInterval(() => {
        playWhistleBeep(350);
        count++;
        if (count >= 6) {
          // Pause 1 minute per international mountain standard
          count = 0;
        }
      }, 1000);
    }
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close().catch(() => {});
    };
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Top Warning SOS Banner */}
      <div className={`rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden transition-all duration-300 ${
        sosActive 
          ? 'bg-gradient-to-r from-rose-700 via-rose-600 to-amber-600 ring-4 ring-amber-400 animate-pulse text-white' 
          : 'bg-rose-600 text-white'
      }`}>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest">
              <ShieldAlert className="w-4 h-4 animate-bounce" />
              <span>Pusat Tanggap Darurat & Keselamatan Gunung</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight">
              Emergency & Safety
            </h1>
            <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-medium">
              Akses cepat nomor darurat SAR nasional, panduan medis darurat hipotermia, penanganan tersesat di rimba, dan sinyal bantuan suara & udara.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <a
              href="tel:115"
              className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white text-rose-600 font-display font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl hover:scale-105 transition-transform"
            >
              <PhoneCall className="w-5 h-5 text-rose-600 animate-pulse" />
              <span>Panggil BASARNAS (115)</span>
            </a>

            <button
              onClick={toggleSosSound}
              className={`w-full sm:w-auto px-5 py-4 rounded-2xl border font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md ${
                sosActive 
                  ? 'bg-amber-400 text-summitDark border-amber-300 font-black' 
                  : 'bg-white/10 hover:bg-white/20 border-white/30 text-white'
              }`}
            >
              {sosActive ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{sosActive ? 'Matikan Bunyi Peluit SOS' : 'Nyalakan Peluit SOS (1.4kHz)'}</span>
            </button>
          </div>
        </div>

        {sosActive && (
          <div className="mt-4 pt-3 border-t border-white/20 text-xs text-amber-200 font-mono flex items-center gap-2 animate-bounce">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>SIAGA AKTIF: Menghasilkan kode tiupan peluit 6x/menit standar SAR Internasional.</span>
          </div>
        )}
      </div>

      {/* Quick Emergency Hotline Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold uppercase text-forest dark:text-cream">
            Kontak Cepat Tim SAR & Medis
          </h2>
          <span className="text-xs text-rose-600 dark:text-rose-400 font-bold">Siaga 24 Jam Bebas Pulsa</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {EMERGENCY_CONTACTS.map((contact, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft flex items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  contact.category === 'SAR' ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400' :
                  contact.category === 'Kepolisian' ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400' :
                  'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                }`}>
                  {contact.category}
                </span>
                <h3 className="font-display font-bold text-sm text-forest dark:text-cream leading-tight">
                  {contact.name}
                </h3>
                <p className="text-[11px] text-summitDark/50 dark:text-cream/50">
                  {contact.location}
                </p>
              </div>

              <a
                href={`tel:${contact.phone}`}
                className="px-3.5 py-2 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-mono font-bold text-xs flex items-center gap-1.5 shrink-0 hover:bg-forest-600 transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{contact.phone}</span>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Structured Guides: Tabs & Instructions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
        
        {/* Left Column (1 Col): Guide Tabs */}
        <div className="space-y-3">
          <span className="text-xs font-bold text-summitDark/60 dark:text-cream/60 uppercase block">
            Pilih Panduan Darurat
          </span>
          {EMERGENCY_GUIDES.map((guide) => (
            <button
              key={guide.id}
              onClick={() => setActiveGuideId(guide.id)}
              className={`w-full text-left p-4 rounded-2xl border transition-all text-xs font-bold flex items-center justify-between ${
                activeGuideId === guide.id
                  ? 'bg-forest text-cream dark:bg-sage dark:text-summitDark border-forest dark:border-sage shadow-md'
                  : 'bg-white dark:bg-summitDark-card border-sage-200/60 dark:border-summitDark-border text-summitDark dark:text-cream hover:bg-cream dark:hover:bg-summitDark-light'
              }`}
            >
              <span>{guide.title}</span>
              <span className="font-mono text-xs">→</span>
            </button>
          ))}
        </div>

        {/* Right Column (2 Cols): Selected Guide Steps */}
        <div className="lg:col-span-2 p-8 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-6">
          <div className="space-y-2">
            <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 uppercase tracking-wider">
              {activeGuide.category} PROTOCOL
            </span>
            <h3 className="font-display text-2xl font-black text-forest dark:text-cream">
              {activeGuide.title}
            </h3>
            <p className="text-xs text-summitDark/70 dark:text-cream/70 leading-relaxed">
              {activeGuide.summary}
            </p>
          </div>

          <div className="space-y-4 pt-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-forest dark:text-sage font-display">
              Langkah Penanganan Tindakan:
            </h4>
            <div className="space-y-3">
              {activeGuide.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-cream/40 dark:bg-summitDark-light border border-sage-200/50 dark:border-summitDark-border flex items-start gap-3.5 text-xs text-summitDark/90 dark:text-cream/90"
                >
                  <div className="w-6 h-6 rounded-lg bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <p className="leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>

          {activeGuide.warningNote && (
            <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-3 text-xs text-rose-700 dark:text-rose-300">
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-rose-600" />
              <div>
                <p className="font-bold">Peringatan Kritis:</p>
                <p className="mt-0.5 text-[11px] leading-relaxed">{activeGuide.warningNote}</p>
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
