import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'forest' | 'sage' | 'cream' | 'danger' | 'warning' | 'info' | 'dark';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'sage',
  size = 'md',
  icon,
  className = ''
}) => {
  const baseStyles = 'inline-flex items-center gap-1 font-bold uppercase tracking-wider rounded-lg select-none';

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-1 text-xs',
  };

  const variantStyles = {
    forest: 'bg-forest/10 text-forest dark:bg-forest-900/60 dark:text-sage-200 border border-forest/20',
    sage: 'bg-sage/15 text-sage-800 dark:bg-sage/20 dark:text-sage-300 border border-sage/30',
    cream: 'bg-cream text-forest border border-cream-300 dark:bg-cream/10 dark:text-cream',
    danger: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20',
    warning: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30',
    info: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20',
    dark: 'bg-summitDark text-cream dark:bg-summitDark-light dark:text-white border border-summitDark-border'
  };

  return (
    <span className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}>
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
