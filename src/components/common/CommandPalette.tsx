import React, { useState, useEffect } from 'react';
import { Search, Mountain, Compass, BookOpen, Calendar, ShieldAlert, Sparkles, X, ArrowRight } from 'lucide-react';
import { INDONESIA_MOUNTAINS } from '../../data/mountains';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  setActivePage: (page: string) => void;
  setSelectedMountainId: (id: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  setActivePage,
  setSelectedMountainId
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const quickPages = [
    { id: 'explore', label: 'Explore Mountains (Katalog)', icon: Compass },
    { id: 'passport', label: 'Mountain Passport Digital', icon: BookOpen },
    { id: 'planner', label: 'Hiking Budget Calculator', icon: Calendar },
    { id: 'emergency', label: 'Emergency & Safety (SAR 115)', icon: ShieldAlert },
    { id: 'ai-assistant', label: 'SUMMITRA AI Hiking Assistant', icon: Sparkles },
  ];

  const filteredMountains = query.trim()
    ? INDONESIA_MOUNTAINS.filter(m => 
        m.name.toLowerCase().includes(query.toLowerCase()) ||
        m.province.toLowerCase().includes(query.toLowerCase()) ||
        m.island.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
    : [];

  const handleSelectPage = (pageId: string) => {
    setActivePage(pageId);
    onClose();
  };

  const handleSelectMountain = (id: string) => {
    setSelectedMountainId(id);
    setActivePage('mountain-detail');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative w-full max-w-xl bg-white dark:bg-summitDark-card border border-sage-300 dark:border-summitDark-border rounded-3xl shadow-2xl overflow-hidden z-10 animate-scaleUp">
        
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-sage-200 dark:border-summitDark-border gap-3">
          <Search className="w-5 h-5 text-sage" />
          <input
            autoFocus
            type="text"
            placeholder="Cari gunung, jalur, atau navigasi modul... (tekan ESC untuk menutup)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm text-forest dark:text-cream placeholder-summitDark/40 dark:placeholder-cream/40 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-summitDark/40 hover:text-summitDark dark:text-cream/40"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-4 space-y-4 text-xs">
          {/* Mountain Results */}
          {filteredMountains.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-sage uppercase tracking-wider block px-2">
                Gunung Terkait ({filteredMountains.length})
              </span>
              {filteredMountains.map((m) => (
                <button
                  key={m.id}
                  onClick={() => handleSelectMountain(m.id)}
                  className="w-full text-left p-3 rounded-2xl hover:bg-cream dark:hover:bg-summitDark-light flex items-center justify-between transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Mountain className="w-4 h-4 text-forest dark:text-sage" />
                    <div>
                      <p className="font-bold text-forest dark:text-cream">{m.name}</p>
                      <p className="text-[10px] text-sage">{m.heightMdpl} MDPL • {m.province}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-sage" />
                </button>
              ))}
            </div>
          )}

          {/* Quick Page Actions */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold text-sage uppercase tracking-wider block px-2">
              Navigasi Halaman Cepat
            </span>
            {quickPages.map((qp) => {
              const Icon = qp.icon;
              return (
                <button
                  key={qp.id}
                  onClick={() => handleSelectPage(qp.id)}
                  className="w-full text-left p-2.5 rounded-2xl hover:bg-cream dark:hover:bg-summitDark-light flex items-center gap-3 transition-colors"
                >
                  <Icon className="w-4 h-4 text-sage" />
                  <span className="font-bold text-forest dark:text-cream">{qp.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer Shortcut hint */}
        <div className="px-4 py-2.5 bg-cream/50 dark:bg-summitDark-light border-t border-sage-200 dark:border-summitDark-border flex items-center justify-between text-[10px] text-summitDark/60 dark:text-cream/60">
          <span>Gunakan <strong>↑↓</strong> untuk navigasi, <strong>Enter</strong> untuk memilih</span>
          <span>Shortcut: <kbd className="font-mono bg-white dark:bg-summitDark px-1.5 py-0.5 rounded border border-sage/30">Ctrl + K</kbd></span>
        </div>
      </div>
    </div>
  );
};
