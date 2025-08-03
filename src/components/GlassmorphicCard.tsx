import React, { ReactNode } from 'react';

interface GlassmorphicCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

const GlassmorphicCard: React.FC<GlassmorphicCardProps> = ({ 
  children, 
  className = '', 
  hover = true,
  glow = false 
}) => {
  return (
    <div 
      className={`
        relative backdrop-blur-xl bg-white/10 border border-white/20 
        rounded-2xl shadow-xl
        ${hover ? 'hover:bg-white/20 hover:border-white/30 hover:shadow-2xl hover:shadow-blue-500/20' : ''}
        ${glow ? 'shadow-blue-500/30' : ''}
        transition-all duration-500 ease-out
        ${className}
      `}
      style={{
        backdropFilter: 'blur(20px)',
      }}
    >
      {children}
    </div>
  );
};

export default GlassmorphicCard;