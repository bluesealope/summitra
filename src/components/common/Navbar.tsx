import React, { useState, useEffect } from 'react';
import { 
  Compass, 
  Menu, 
  X, 
  Sun, 
  Moon, 
  ShieldAlert, 
  User, 
  BookOpen, 
  MapPin, 
  CheckSquare, 
  Sparkles,
  Mountain,
  Search,
  LayoutGrid
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  onOpenSidebar: () => void;
  onOpenSearch: () => void;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  activePage, 
  setActivePage,
  onOpenSidebar,
  onOpenSearch,
  onOpenAuth
}) => {
  const { theme, toggleTheme } = useTheme();
  const { profile } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'landing', label: 'Home' },
    { id: 'explore', label: 'Gunung' },
    { id: 'passport', label: 'Passport' },
    { id: 'planner', label: 'Planner' },
    { id: 'gear', label: 'Gear' },
    { id: 'ai-assistant', label: 'AI Assistant', highlight: true },
    { id: 'community', label: 'Komunitas' },
    { id: 'emergency', label: 'SOS Darurat', alert: true },
  ];

  const handleNavClick = (pageId: string) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-colors duration-200 border-b bg-cream/90 dark:bg-summitDark/90 backdrop-blur-md border-sage-200/50 dark:border-summitDark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left: Sidebar Launcher + Logo SUMMITRA */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenSidebar}
              title="Buka Menu 16 Modul"
              className="p-2.5 rounded-xl border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream hover:bg-forest/5 dark:hover:bg-summitDark-light transition-colors"
            >
              <LayoutGrid className="w-5 h-5 text-forest dark:text-sage" />
            </button>

            <div 
              onClick={() => handleNavClick('landing')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-forest dark:bg-forest-600 border border-sage/30 flex items-center justify-center text-cream shadow-soft group-hover:scale-105 transition-transform duration-200">
                <Mountain className="w-5 h-5 text-sage-300 group-hover:text-cream transition-colors" />
              </div>
              <div>
                <span className="font-display font-black tracking-widest text-xl text-forest dark:text-cream uppercase block leading-none">
                  SUMMITRA
                </span>
                <span className="text-[9px] tracking-[0.25em] font-bold text-sage dark:text-sage-400 block mt-1 uppercase">
                  RISE ABOVE LIMITS.
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1.5">
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all duration-150 flex items-center gap-1.5 ${
                    link.alert
                      ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20'
                      : link.highlight
                      ? 'bg-sage/15 text-forest dark:text-sage-300 font-bold hover:bg-sage/25'
                      : isActive
                      ? 'bg-forest text-cream dark:bg-sage-600 dark:text-white shadow-sm'
                      : 'text-summitDark/80 dark:text-cream/80 hover:text-forest dark:hover:text-cream hover:bg-forest/5 dark:hover:bg-summitDark-light'
                  }`}
                >
                  {link.highlight && <Sparkles className="w-3.5 h-3.5 text-sage" />}
                  {link.alert && <ShieldAlert className="w-3.5 h-3.5 text-rose-500 animate-pulse" />}
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2">
            
            {/* Quick Search Ctrl+K Button */}
            <button
              onClick={onOpenSearch}
              title="Cari Gunung & Jalur (Ctrl + K)"
              className="flex items-center gap-2 px-3 py-2 rounded-xl border border-sage-200 dark:border-summitDark-border text-summitDark/70 dark:text-cream/70 hover:border-forest dark:hover:border-sage transition-all text-xs"
            >
              <Search className="w-4 h-4 text-sage" />
              <span className="hidden sm:inline font-medium">Cari...</span>
              <kbd className="hidden md:inline text-[9px] font-mono px-1.5 py-0.5 rounded bg-cream/80 dark:bg-summitDark-light border border-sage/30">
                Ctrl K
              </kbd>
            </button>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2.5 rounded-xl border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream hover:bg-forest/5 dark:hover:bg-summitDark-light transition-colors"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-forest" />
              )}
            </button>

            {/* Dashboard / Profile Shortcut */}
            <button
              onClick={() => handleNavClick('dashboard')}
              className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl border border-sage-200 dark:border-summitDark-border bg-white/60 dark:bg-summitDark-card hover:border-forest/40 dark:hover:border-sage transition-all shadow-soft"
            >
              <img 
                src={profile?.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"} 
                alt="Profile" 
                className="w-7 h-7 rounded-lg object-cover border border-sage/40"
              />
              <span className="hidden md:block text-xs font-bold text-forest dark:text-cream">
                Dashboard
              </span>
            </button>

            {/* Auth Sign In / Account Modal Trigger */}
            <button
              onClick={onOpenAuth}
              title="Akun & Supabase Auth"
              className="p-2.5 rounded-xl border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream hover:bg-forest/5 dark:hover:bg-summitDark-light transition-colors"
            >
              <User className="w-4 h-4 text-forest dark:text-sage" />
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2.5 rounded-xl border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream hover:bg-forest/5 dark:hover:bg-summitDark-light"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-b border-sage-200/50 dark:border-summitDark-border bg-cream dark:bg-summitDark px-4 pt-3 pb-6 space-y-1.5 animate-fadeIn">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`w-full text-left px-4 py-3 rounded-xl font-bold text-xs flex items-center justify-between ${
                activePage === link.id
                  ? 'bg-forest text-cream dark:bg-sage-600 dark:text-white'
                  : 'text-summitDark dark:text-cream hover:bg-forest/5 dark:hover:bg-summitDark-light'
              }`}
            >
              <span className="flex items-center gap-2">
                {link.alert && <ShieldAlert className="w-4 h-4 text-rose-500" />}
                {link.highlight && <Sparkles className="w-4 h-4 text-sage" />}
                {link.label}
              </span>
              <span className="text-xs text-sage font-mono">→</span>
            </button>
          ))}
          <div className="pt-3 border-t border-sage-200 dark:border-summitDark-border flex items-center justify-between">
            <button
              onClick={() => handleNavClick('dashboard')}
              className="w-full text-center py-2.5 bg-forest dark:bg-sage text-cream dark:text-summitDark rounded-xl font-bold text-xs"
            >
              Buka Master Dashboard
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
