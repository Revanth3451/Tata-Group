import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface AnimatedIconProps {
  Icon: LucideIcon;
  size?: number;
  className?: string;
  animation?: 'float' | 'pulse' | 'rotate' | 'bounce';
  glowing?: boolean;
}

const AnimatedIcon: React.FC<AnimatedIconProps> = ({ 
  Icon, 
  size = 24, 
  className = '',
  animation = 'float',
  glowing = false
}) => {
  const animationClasses = {
    float: 'animate-float-gentle',
    pulse: 'animate-pulse-slow',
    rotate: 'animate-rotate-slow',
    bounce: 'animate-bounce-gentle'
  };

  return (
    <div 
      className={`relative inline-block ${animationClasses[animation]}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* 3D Icon Container */}
      <div 
        className="relative"
        style={{
          transform: 'rotateX(10deg) rotateY(-10deg)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Main Icon with 3D effect */}
        <div 
          className={`
            relative p-2 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 shadow-2xl
            ${glowing ? 'shadow-blue-500/50' : ''}
          `}
          style={{
            transform: 'translateZ(8px)',
            boxShadow: '0 15px 35px rgba(59, 130, 246, 0.4), 0 5px 15px rgba(0, 0, 0, 0.1)',
          }}
        >
          <Icon 
            size={size} 
            className={`text-white drop-shadow-lg ${className}`}
            style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}
          />
        </div>

        {/* 3D Depth Layers */}
        <div 
          className="absolute inset-0 p-2 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800"
          style={{
            transform: 'translateZ(4px)',
            zIndex: -1,
          }}
        />
        <div 
          className="absolute inset-0 p-2 rounded-xl bg-gradient-to-br from-blue-700 to-blue-900"
          style={{
            transform: 'translateZ(0px)',
            zIndex: -2,
          }}
        />

        {/* Glow effect */}
        {glowing && (
          <div 
            className="absolute -inset-2 bg-blue-400/30 rounded-2xl blur-lg animate-pulse-glow"
            style={{ transform: 'translateZ(-5px)' }}
          />
        )}
      </div>
    </div>
  );
};

export default AnimatedIcon;