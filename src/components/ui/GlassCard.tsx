import React from 'react';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  heavy?: boolean;
  hoverGlow?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  glow = true,
  heavy = false,
  hoverGlow = true,
  ...props
}) => {
  const baseStyle = heavy ? 'glass-panel-heavy' : 'glass-panel';
  const glowStyle = glow ? 'glow-border' : '';
  const hoverStyle = hoverGlow ? 'transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-0.5' : '';

  return (
    <div
      className={`rounded-2xl p-6 ${baseStyle} ${glowStyle} ${hoverStyle} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
