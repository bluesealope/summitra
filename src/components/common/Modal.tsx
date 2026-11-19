import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'md'
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const maxWidthClass = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-2xl',
  }[maxWidth];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div 
        className="fixed inset-0" 
        onClick={onClose}
        aria-hidden="true" 
      />
      <div className={`relative w-full ${maxWidthClass} rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200 dark:border-summitDark-border p-6 sm:p-8 shadow-2xl my-8 z-10 animate-scaleUp`}>
        <button
          onClick={onClose}
          aria-label="Tutup modal"
          className="absolute top-5 right-5 p-2 rounded-xl text-summitDark/40 dark:text-cream/40 hover:text-summitDark dark:hover:text-cream hover:bg-forest/5 dark:hover:bg-summitDark-light transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {(title || subtitle) && (
          <div className="mb-5 space-y-1 pr-8">
            {subtitle && (
              <span className="text-[10px] font-bold text-sage uppercase tracking-wider block">
                {subtitle}
              </span>
            )}
            {title && (
              <h3 className="font-display text-xl sm:text-2xl font-black uppercase text-forest dark:text-cream">
                {title}
              </h3>
            )}
          </div>
        )}

        <div>{children}</div>
      </div>
    </div>
  );
};
