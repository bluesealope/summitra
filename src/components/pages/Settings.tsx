import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Sun, 
  Moon, 
  Database, 
  Download, 
  RotateCcw, 
  ShieldCheck, 
  Sparkles,
  Info,
  CheckCircle2
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { isSupabaseConfigured } from '../../lib/supabase';
import { usePlanner } from '../../context/PlannerContext';

export const Settings: React.FC = () => {
  const { theme, toggleTheme, setTheme } = useTheme();
  const { passportStamps, gearList, budget, achievements } = usePlanner();
  const [copied, setCopied] = useState(false);

  const supabaseActive = isSupabaseConfigured();

  const handleExportData = () => {
    const dataToExport = {
      appName: 'SUMMITRA',
      version: '1.0.0',
      exportedAt: new Date().toISOString(),
      passportStamps,
      gearList,
      budget,
      achievements
    };

    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `summitra_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleClearCache = () => {
    if (window.confirm('Apakah Anda yakin ingin mereset cache lokal aplikasi ke default?')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Header */}
      <div className="space-y-2">
        <span className="text-xs font-black tracking-widest text-sage uppercase">
          Preferensi & Konfigurasi Sistem
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-black text-forest dark:text-cream uppercase">
          Pengaturan Aplikasi
        </h1>
        <p className="text-xs text-summitDark/70 dark:text-cream/70">
          Kelola tema tampilan, integrasi database Supabase, dan cadangkan data paspor pendakian Anda.
        </p>
      </div>

      <div className="space-y-6">
        
        {/* 1. Theme Configuration */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-5">
          <h2 className="font-display text-lg font-bold uppercase text-forest dark:text-cream flex items-center gap-2">
            <Sun className="w-5 h-5 text-amber-500" />
            <span>Tema & Tampilan Antarmuka</span>
          </h2>
          <p className="text-xs text-summitDark/70 dark:text-cream/70 leading-relaxed">
            Pilih antara Night Expedition (Dark Mode) untuk kenyamanan mata di malam hari atau Daylight Summit (Light Mode).
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <button
              onClick={() => setTheme('dark')}
              className={`p-4 rounded-2xl border flex items-center justify-between text-xs font-bold transition-all ${
                theme === 'dark'
                  ? 'bg-summitDark text-cream border-sage shadow-md ring-2 ring-sage'
                  : 'bg-cream/40 dark:bg-summitDark-light text-summitDark/70 dark:text-cream/70 border-sage-200 dark:border-summitDark-border'
              }`}
            >
              <div className="flex items-center gap-3">
                <Moon className="w-5 h-5 text-sage" />
                <div className="text-left">
                  <span className="block text-sm">Night Expedition</span>
                  <span className="text-[10px] text-sage font-normal">Dark Mode (Rekomendasi)</span>
                </div>
              </div>
              {theme === 'dark' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
            </button>

            <button
              onClick={() => setTheme('light')}
              className={`p-4 rounded-2xl border flex items-center justify-between text-xs font-bold transition-all ${
                theme === 'light'
                  ? 'bg-white text-forest border-forest shadow-md ring-2 ring-forest'
                  : 'bg-cream/40 dark:bg-summitDark-light text-summitDark/70 dark:text-cream/70 border-sage-200 dark:border-summitDark-border'
              }`}
            >
              <div className="flex items-center gap-3">
                <Sun className="w-5 h-5 text-amber-500" />
                <div className="text-left">
                  <span className="block text-sm">Daylight Summit</span>
                  <span className="text-[10px] text-sage-600 font-normal">Light Mode</span>
                </div>
              </div>
              {theme === 'light' && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
            </button>
          </div>
        </div>

        {/* 2. Supabase Integration Status */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold uppercase text-forest dark:text-cream flex items-center gap-2">
              <Database className="w-5 h-5 text-emerald-500" />
              <span>Koneksi Supabase Cloud Database</span>
            </h2>
            <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold ${
              supabaseActive 
                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' 
                : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
            }`}>
              {supabaseActive ? 'Terhubung (Cloud Active)' : 'Mode Lokal / Offline Cache'}
            </span>
          </div>

          <p className="text-xs text-summitDark/70 dark:text-cream/70 leading-relaxed">
            Aplikasi secara otomatis menyimpan data di memori browser lokal (*Offline-First*). Untuk menghubungkan ke database PostgreSQL dan autentikasi Supabase cloud Anda sendiri:
          </p>

          <div className="p-4 rounded-2xl bg-cream/40 dark:bg-summitDark-light border border-sage-200/50 dark:border-summitDark-border font-mono text-[11px] text-summitDark/90 dark:text-cream/90 space-y-1">
            <p className="font-bold text-forest dark:text-sage">Langkah konfigurasi file .env:</p>
            <p>1. Copy file <strong className="text-forest dark:text-cream">.env.example</strong> menjadi <strong className="text-forest dark:text-cream">.env</strong></p>
            <p>2. Masukkan <strong className="text-forest dark:text-cream">VITE_SUPABASE_URL</strong> dan <strong className="text-forest dark:text-cream">VITE_SUPABASE_ANON_KEY</strong> dari dashboard project Supabase Anda.</p>
          </div>
        </div>

        {/* 3. Backup & Storage */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-5">
          <h2 className="font-display text-lg font-bold uppercase text-forest dark:text-cream flex items-center gap-2">
            <Download className="w-5 h-5 text-forest dark:text-sage" />
            <span>Cadangan Data (Backup & Export)</span>
          </h2>
          <p className="text-xs text-summitDark/70 dark:text-cream/70 leading-relaxed">
            Ekspor seluruh catatan stempel Mountain Passport, checklist perlengkapan, dan hitungan anggaran ke dalam file JSON yang dapat disimpan secara aman di komputer Anda.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={handleExportData}
              className="px-5 py-2.5 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-sm hover:bg-forest-600 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download Backup Paspor (.JSON)</span>
            </button>

            <button
              onClick={handleClearCache}
              className="px-4 py-2.5 rounded-xl border border-rose-300 dark:border-rose-900/50 text-rose-600 dark:text-rose-400 font-bold text-xs uppercase flex items-center gap-2 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Data Lokal</span>
            </button>
          </div>
        </div>

        {/* 4. About Brand */}
        <div className="p-6 sm:p-8 rounded-3xl bg-forest-900 text-cream border border-sage/20 space-y-3">
          <div className="flex items-center gap-2 text-sage-300 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-4 h-4" />
            <span>Tentang Aplikasi</span>
          </div>
          <h3 className="font-display text-2xl font-black text-white">
            SUMMITRA — Version 1.0.0
          </h3>
          <p className="text-xs text-cream/70 font-display font-bold uppercase tracking-widest text-sage-400">
            "RISE ABOVE LIMITS."
          </p>
          <p className="text-xs text-cream/80 leading-relaxed max-w-2xl pt-2 border-t border-forest-700">
            Platform penjelajah gunung digital Indonesia terlengkap yang dibangun untuk mendukung persiapan, navigasi, pencatatan paspor puncak, dan keselamatan petualangan alam terbuka.
          </p>
        </div>

      </div>

    </div>
  );
};
