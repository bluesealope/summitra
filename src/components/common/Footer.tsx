import React from 'react';
import { Mountain, Shield, Compass, Heart, PhoneCall, Sparkles } from 'lucide-react';

interface FooterProps {
  setActivePage: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActivePage }) => {
  return (
    <footer className="border-t border-sage-200/40 dark:border-summitDark-border bg-cream/90 dark:bg-summitDark-card mt-24">
      {/* Quick SOS Bar */}
      <div className="bg-forest dark:bg-forest-900 text-cream py-4 border-b border-forest-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center animate-pulse">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white tracking-wide">Pusat Bantuan & Tanggap Darurat Pendakian</p>
              <p className="text-xs text-sage-300">Siaga 24 Jam bersama BASARNAS Indonesia (Call 115) & Tim SAR Lokal</p>
            </div>
          </div>
          <button
            onClick={() => {
              setActivePage('emergency');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-lg"
          >
            Buka Protokol SOS & Medis
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Column */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-forest dark:bg-forest-600 flex items-center justify-center text-cream">
                <Mountain className="w-6 h-6 text-sage-300" />
              </div>
              <div>
                <span className="font-display font-black tracking-widest text-xl text-forest dark:text-cream">
                  SUMMITRA
                </span>
                <span className="text-[9px] tracking-[0.25em] font-bold text-sage dark:text-sage-400 block mt-0.5">
                  RISE ABOVE LIMITS.
                </span>
              </div>
            </div>
            <p className="text-xs text-summitDark/70 dark:text-cream/70 leading-relaxed">
              Platform digital navigasi, persiapan logistik, paspor pendakian, dan keselamatan petualangan alam terbuka terlengkap di Indonesia.
            </p>
            <div className="pt-2 text-xs font-medium text-sage-700 dark:text-sage-300 flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-forest dark:text-sage" />
              <span>Safety First, Summit is Bonus.</span>
            </div>
          </div>

          {/* Navigation Links 1 */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-forest dark:text-sage-400 mb-4 font-display">
              Eksplorasi & Navigasi
            </h4>
            <ul className="space-y-2.5 text-xs text-summitDark/80 dark:text-cream/80">
              <li>
                <button onClick={() => setActivePage('explore')} className="hover:text-forest dark:hover:text-white transition-colors">
                  Katalog Gunung Se-Indonesia
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('navigator')} className="hover:text-forest dark:hover:text-white transition-colors">
                  Trail Navigator & Jalur
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('weather')} className="hover:text-forest dark:hover:text-white transition-colors">
                  Prakiraan Cuaca Real-Time
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('ai-assistant')} className="hover:text-forest dark:hover:text-white transition-colors flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-sage" /> SUMMITRA AI Assistant
                </button>
              </li>
            </ul>
          </div>

          {/* Navigation Links 2 */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-forest dark:text-sage-400 mb-4 font-display">
              Persiapan & Pencapaian
            </h4>
            <ul className="space-y-2.5 text-xs text-summitDark/80 dark:text-cream/80">
              <li>
                <button onClick={() => setActivePage('passport')} className="hover:text-forest dark:hover:text-white transition-colors">
                  Mountain Passport Digital
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('planner')} className="hover:text-forest dark:hover:text-white transition-colors">
                  Hiking Budget & Estimasi Biaya
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('gear')} className="hover:text-forest dark:hover:text-white transition-colors">
                  Smart Gear Checklist
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('achievements')} className="hover:text-forest dark:hover:text-white transition-colors">
                  Summit Badges & Prestasi
                </button>
              </li>
            </ul>
          </div>

          {/* Navigation Links 3 */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-forest dark:text-sage-400 mb-4 font-display">
              Komunitas & Ekosistem
            </h4>
            <ul className="space-y-2.5 text-xs text-summitDark/80 dark:text-cream/80">
              <li>
                <button onClick={() => setActivePage('community')} className="hover:text-forest dark:hover:text-white transition-colors">
                  Forum Pendaki Indonesia
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('moments')} className="hover:text-forest dark:hover:text-white transition-colors">
                  Summit Moments (Galeri Foto)
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('emergency')} className="hover:text-rose-600 dark:hover:text-rose-400 transition-colors font-bold text-rose-700 dark:text-rose-400">
                  SOP Hipotermia & Nomor SAR
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('settings')} className="hover:text-forest dark:hover:text-white transition-colors">
                  Pengaturan & Akun
                </button>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-sage-200/50 dark:border-summitDark-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-summitDark/60 dark:text-cream/60">
          <p>© {new Date().getFullYear()} SUMMITRA. Seluruh hak cipta dilindungi undang-undang.</p>
          <p className="flex items-center gap-1.5 font-medium">
            Dibuat untuk para petualang sejati. <span className="font-bold text-forest dark:text-cream">RISE ABOVE LIMITS.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
