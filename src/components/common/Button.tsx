import React from 'react';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost' | 'cream';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-bold tracking-wider uppercase transition-all duration-200 select-none disabled:opacity-50 disabled:pointer-events-none rounded-xl';

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2.5 text-xs gap-2',
    lg: 'px-6 py-3.5 text-sm gap-2.5 rounded-2xl',
  };

  const variantStyles = {
    primary: 'bg-forest hover:bg-forest-600 text-cream shadow-sm hover:shadow-md active:scale-95 dark:bg-forest-600 dark:hover:bg-forest-500',
    secondary: 'bg-sage hover:bg-sage-600 text-summitDark hover:text-white shadow-sm active:scale-95 dark:bg-sage-500 dark:hover:bg-sage-400',
    outline: 'border border-sage-300 dark:border-summitDark-border text-forest dark:text-cream hover:bg-forest/5 dark:hover:bg-summitDark-light active:scale-95',
    danger: 'bg-rose-600 hover:bg-rose-500 text-white shadow-sm active:scale-95',
    ghost: 'text-summitDark/80 dark:text-cream/80 hover:bg-forest/5 dark:hover:bg-summitDark-light active:scale-95',
    cream: 'bg-cream text-forest hover:bg-cream-200 shadow-sm active:scale-95'
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        leftIcon && <span className="shrink-0">{leftIcon}</span>
      )}
      <span>{children}</span>
      {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
};
