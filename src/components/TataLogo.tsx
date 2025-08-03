import React from 'react';

interface TataLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
  glowing?: boolean;
}

const TataLogo: React.FC<TataLogoProps> = ({ 
  size = 'md', 
  animated = true, 
  glowing = false 
}) => {
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32',
    xl: 'w-48 h-48'
  };

  return (
    <div className={`${sizeClasses[size]} relative flex items-center justify-center`}>
      {/* 3D Tata Group Symbol */}
      <div 
        className={`
          relative w-full h-full
          ${animated ? 'animate-float-gentle' : ''}
        `}
        style={{
          transformStyle: 'preserve-3d',
          transform: 'rotateX(15deg) rotateY(-15deg)',
        }}
      >
        {/* Main 3D Structure */}
        <div className="relative w-full h-full">
          {/* Front Face */}
          <div 
            className="absolute inset-0 bg-gradient-to-br from-blue-400 via-blue-500 to-blue-700 rounded-2xl shadow-2xl"
            style={{
              transform: 'translateZ(20px)',
              background: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 50%, #1d4ed8 100%)',
              boxShadow: '0 25px 50px -12px rgba(59, 130, 246, 0.5)',
            }}
          >
            {/* Tata Symbol - Stylized T */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {/* Horizontal bar of T */}
                <div 
                  className="w-16 h-3 bg-white rounded-full shadow-lg"
                  style={{
                    transform: 'translateZ(5px)',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
                  }}
                />
                {/* Vertical bar of T */}
                <div 
                  className="w-3 h-16 bg-white rounded-full shadow-lg absolute top-0 left-1/2 transform -translate-x-1/2"
                  style={{
                    transform: 'translateX(-50%) translateZ(5px)',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
                  }}
                />
                {/* Inner glow */}
                <div className="absolute inset-0 bg-white/20 rounded-full blur-sm" />
              </div>
            </div>
          </div>

          {/* Right Face */}
          <div 
            className="absolute inset-0 bg-gradient-to-b from-blue-600 to-blue-800 rounded-2xl"
            style={{
              transform: 'rotateY(90deg) translateZ(20px)',
              transformOrigin: 'right center',
            }}
          />

          {/* Top Face */}
          <div 
            className="absolute inset-0 bg-gradient-to-r from-blue-300 to-blue-500 rounded-2xl"
            style={{
              transform: 'rotateX(90deg) translateZ(20px)',
              transformOrigin: 'top center',
            }}
          />

          {/* Glow effect */}
          {glowing && (
            <div 
              className="absolute -inset-4 bg-blue-500/30 rounded-3xl blur-xl animate-pulse-glow"
              style={{ transform: 'translateZ(-10px)' }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default TataLogo;