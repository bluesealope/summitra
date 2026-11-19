import React from 'react';
import { 
  Award, 
  Crown, 
  Compass, 
  Flame, 
  CheckCircle2, 
  Lock, 
  Sparkles, 
  Mountain,
  Trophy
} from 'lucide-react';
import { usePlanner } from '../../context/PlannerContext';

export const Achievements: React.FC = () => {
  const { achievements, unlockAchievement } = usePlanner();

  const totalPoints = achievements
    .filter(a => a.isUnlocked)
    .reduce((acc, curr) => acc + curr.points, 0);

  const unlockedCount = achievements.filter(a => a.isUnlocked).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Header */}
      <div className="space-y-3">
        <span className="text-xs font-black tracking-widest text-sage uppercase">
          Sistem Penghargaan & Prestasi Pendaki
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-black text-forest dark:text-cream uppercase">
          Summit Achievements
        </h1>
        <p className="text-sm text-summitDark/70 dark:text-cream/70 max-w-2xl leading-relaxed">
          Raih lencana eksklusif berdasarkan pencapaian ketinggian kumulatif, penaklukan Seven Summits nusantara, dan ekspedisi jalur terjal.
        </p>
      </div>

      {/* Points & Level Banner */}
      <div className="rounded-3xl bg-forest dark:bg-summitDark-card border border-forest-600 dark:border-summitDark-border p-8 text-cream shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-400/30 flex items-center justify-center shrink-0">
            <Trophy className="w-10 h-10" />
          </div>
          <div>
            <span className="text-[10px] text-sage-300 uppercase tracking-widest font-bold block">
              Poin Prestasi Pendaki
            </span>
            <p className="font-display text-3xl sm:text-4xl font-black text-white mt-0.5">
              {totalPoints.toLocaleString('id-ID')} <span className="text-xs text-sage-300 font-normal">EXP</span>
            </p>
            <p className="text-xs text-cream/70 mt-1">
              {unlockedCount} dari {achievements.length} Lencana Berhasil Ditaklukkan
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="px-5 py-3 rounded-2xl bg-forest-900/80 dark:bg-summitDark-light border border-sage/30 text-center">
            <span className="text-[10px] text-sage-300 uppercase block font-bold">Gelar Pendaki</span>
            <span className="font-display text-base font-bold text-amber-300">High Altitude Master</span>
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((badge) => (
          <div
            key={badge.id}
            className={`p-6 rounded-3xl border transition-all flex flex-col justify-between space-y-4 ${
              badge.isUnlocked
                ? 'bg-white dark:bg-summitDark-card border-sage-300 dark:border-summitDark-border shadow-soft'
                : 'bg-cream/40 dark:bg-summitDark-light/40 border-sage-200/50 dark:border-summitDark-border opacity-70'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-md bg-gradient-to-br ${badge.badgeColor} text-white`}>
                  {badge.icon === 'Crown' ? <Crown className="w-7 h-7" /> :
                   badge.icon === 'Compass' ? <Compass className="w-7 h-7" /> :
                   badge.icon === 'Flame' ? <Flame className="w-7 h-7" /> :
                   badge.icon === 'Mountain' ? <Mountain className="w-7 h-7" /> :
                   <Award className="w-7 h-7" />}
                </div>

                {badge.isUnlocked ? (
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Terbuka
                  </span>
                ) : (
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-summitDark/10 dark:bg-cream/10 text-summitDark/60 dark:text-cream/60 flex items-center gap-1">
                    <Lock className="w-3.5 h-3.5" /> Terkunci
                  </span>
                )}
              </div>

              <div>
                <span className="text-[10px] font-mono font-bold text-sage-600 dark:text-sage-400 block uppercase">
                  {badge.points} EXP • {badge.criteria}
                </span>
                <h3 className="font-display text-xl font-black text-forest dark:text-cream mt-0.5">
                  {badge.title}
                </h3>
                <p className="text-xs font-semibold text-sage-700 dark:text-sage-300 mt-0.5">
                  "{badge.tagline}"
                </p>
                <p className="text-xs text-summitDark/70 dark:text-cream/70 mt-2 leading-relaxed">
                  {badge.description}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-sage-100 dark:border-summitDark-border flex items-center justify-between text-xs">
              {badge.isUnlocked ? (
                <span className="text-[11px] text-summitDark/50 dark:text-cream/50 font-mono">
                  Terbuka pada {badge.unlockedAt || '2026'}
                </span>
              ) : (
                <button
                  onClick={() => unlockAchievement(badge.id)}
                  className="w-full py-2 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold text-xs uppercase tracking-wider hover:bg-forest-600 transition-colors"
                >
                  Klaim Lencana
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
