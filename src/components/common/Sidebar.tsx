import React from 'react';
import { 
  Home, 
  LayoutDashboard, 
  Compass, 
  BookOpen, 
  Calendar, 
  CheckSquare, 
  MapPin, 
  CloudSun, 
  ShieldAlert, 
  Sparkles, 
  Users, 
  Camera, 
  Award, 
  User, 
  Settings as SettingsIcon,
  X,
  Mountain
} from 'lucide-react';

interface SidebarItem {
  id: string;
  label: string;
  icon: any;
  alert?: boolean;
  highlight?: boolean;
}

interface SidebarGroup {
  group: string;
  items: SidebarItem[];
}

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activePage: string;
  setActivePage: (page: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  activePage,
  setActivePage
}) => {
  if (!isOpen) return null;

  const navigationGroups: SidebarGroup[] = [
    {
      group: 'Utama & Penjelajahan',
      items: [
        { id: 'landing', label: 'Landing Page', icon: Home },
        { id: 'dashboard', label: 'Master Dashboard', icon: LayoutDashboard },
        { id: 'explore', label: 'Explore Mountains', icon: Compass },
        { id: 'passport', label: 'Mountain Passport', icon: BookOpen },
      ]
    },
    {
      group: 'Persiapan & Logistik',
      items: [
        { id: 'planner', label: 'Hiking Budget & Planner', icon: Calendar },
        { id: 'gear', label: 'Smart Gear Checklist', icon: CheckSquare },
        { id: 'navigator', label: 'Trail Navigator Peta', icon: MapPin },
        { id: 'weather', label: 'Weather Information', icon: CloudSun },
      ]
    },
    {
      group: 'Keselamatan & Kecerdasan',
      items: [
        { id: 'emergency', label: 'Emergency & Safety (SOS)', icon: ShieldAlert, alert: true },
        { id: 'ai-assistant', label: 'AI Hiking Assistant', icon: Sparkles, highlight: true },
      ]
    },
    {
      group: 'Komunitas & Prestasi',
      items: [
        { id: 'community', label: 'Cerita & Pengalaman Pendaki', icon: Users },
        { id: 'moments', label: 'Summit Moments Galeri', icon: Camera },
        { id: 'achievements', label: 'Summit Badges', icon: Award },
        { id: 'profile', label: 'Profil Pendaki', icon: User },
        { id: 'settings', label: 'Pengaturan Sistem', icon: SettingsIcon },
      ]
    }
  ];

  const handleItemClick = (id: string) => {
    setActivePage(id);
    onClose();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Sidebar Panel */}
      <div className="relative w-80 max-w-[85vw] h-full bg-cream dark:bg-summitDark-card border-r border-sage-200 dark:border-summitDark-border p-6 flex flex-col justify-between shadow-2xl z-10 overflow-y-auto">
        <div className="space-y-6">
          
          {/* Logo & Close Button */}
          <div className="flex items-center justify-between pb-4 border-b border-sage-200 dark:border-summitDark-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-forest dark:bg-forest-600 flex items-center justify-center text-cream">
                <Mountain className="w-5 h-5 text-sage-300" />
              </div>
              <div>
                <span className="font-display font-black text-lg tracking-wider text-forest dark:text-cream block">
                  SUMMITRA
                </span>
                <span className="text-[9px] tracking-[0.2em] font-bold text-sage block">
                  16 CORE MODULES
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-summitDark/50 dark:text-cream/50 hover:bg-forest/5 dark:hover:bg-summitDark-light"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Groups */}
          <div className="space-y-6">
            {navigationGroups.map((grp, i) => (
              <div key={i} className="space-y-1.5">
                <span className="text-[10px] font-black uppercase tracking-wider text-sage block px-3">
                  {grp.group}
                </span>
                <div className="space-y-1">
                  {grp.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activePage === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleItemClick(item.id)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                          item.alert
                            ? 'text-rose-600 dark:text-rose-400 bg-rose-500/10 hover:bg-rose-500/20'
                            : item.highlight
                            ? 'text-forest dark:text-sage-300 bg-sage/20 font-extrabold'
                            : isActive
                            ? 'bg-forest text-cream dark:bg-sage dark:text-summitDark shadow-sm'
                            : 'text-summitDark/80 dark:text-cream/80 hover:bg-forest/5 dark:hover:bg-summitDark-light'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className="w-4 h-4 shrink-0" />
                          <span>{item.label}</span>
                        </div>
                        {isActive && <span className="text-[10px]">●</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Tagline in Sidebar */}
        <div className="pt-6 border-t border-sage-200 dark:border-summitDark-border text-center">
          <p className="font-display font-black text-xs text-forest dark:text-cream tracking-widest uppercase">
            RISE ABOVE LIMITS.
          </p>
          <p className="text-[10px] text-sage mt-0.5">SUMMITRA Mountaineering System</p>
        </div>
      </div>
    </div>
  );
};
