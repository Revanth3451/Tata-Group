import React from 'react';

const AnimatedBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800" />
      
      {/* Animated gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 via-transparent to-blue-400/10 animate-pulse-slow" />
      <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-blue-500/5 to-cyan-400/10 animate-float" />
      
      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-float-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${10 + Math.random() * 20}s`,
            }}
          />
        ))}
      </div>
      
      {/* Glassmorphic arcs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-cyan-400/10 rounded-full blur-3xl animate-rotate-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-l from-blue-400/10 to-indigo-500/10 rounded-full blur-3xl animate-rotate-reverse" />
      
      {/* Steel grid pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-blue-300 to-transparent bg-repeat-y animate-slide-vertical"
             style={{
               backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 100px, rgba(59, 130, 246, 0.1) 101px, rgba(59, 130, 246, 0.1) 102px)',
             }}
        />
        <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-transparent via-blue-300 to-transparent bg-repeat-x animate-slide-horizontal"
             style={{
               backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 100px, rgba(59, 130, 246, 0.1) 101px, rgba(59, 130, 246, 0.1) 102px)',
             }}
        />
      </div>
    </div>
  );
};

export default AnimatedBackground;