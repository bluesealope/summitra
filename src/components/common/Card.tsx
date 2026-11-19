import React from 'react';

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  hoverable = false
}) => {
  return (
    <div
      onClick={onClick}
      className={`rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft ${
        hoverable ? 'hover:border-forest dark:hover:border-sage hover:shadow-lg transition-all duration-300 cursor-pointer' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};
