import React from 'react';
import GlassmorphicCard from '../components/GlassmorphicCard';
import AnimatedIcon from '../components/AnimatedIcon';
import { CreditCard, Car, Leaf, UtensilsCrossed, Cloud, Heart } from 'lucide-react';

interface BusinessVerticalsPageProps {
  setCurrentPage: (page: string) => void;
}

const verticals = [
  {
    name: 'Fintech',
    icon: CreditCard,
    description: 'Digital payments and financial services',
    impact: 'Democratizing financial access across India',
    color: 'from-green-400 to-emerald-500'
  },
  {
    name: 'Mobility',
    icon: Car,
    description: 'Electric vehicles and smart transportation',
    impact: 'Sustainable mobility for urban futures',
    color: 'from-blue-400 to-cyan-500'
  },
  {
    name: 'Green Tech',
    icon: Leaf,
    description: 'Renewable energy and sustainability',
    impact: 'Carbon-neutral solutions for climate action',
    color: 'from-green-500 to-lime-400'
  },
  {
    name: 'Food & Beverages',
    icon: UtensilsCrossed,
    description: 'Quality nutrition and wellness',
    impact: 'Nourishing communities worldwide',
    color: 'from-orange-400 to-red-400'
  },
  {
    name: 'Cloud & AI',
    icon: Cloud,
    description: 'Digital transformation services',
    impact: 'Empowering businesses with intelligent solutions',
    color: 'from-purple-400 to-indigo-500'
  },
  {
    name: 'Social Impact',
    icon: Heart,
    description: 'Healthcare and education initiatives',
    impact: 'Improving lives through purposeful innovation',
    color: 'from-pink-400 to-rose-500'
  }
];

const BusinessVerticalsPage: React.FC<BusinessVerticalsPageProps> = ({ setCurrentPage }) => {
  return (
    <div className="min-h-screen px-8 py-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Business
            </span>
            <br />
            <span className="text-white">Verticals</span>
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Our strategic focus areas driving transformation across industries and creating sustainable value.
          </p>
        </div>

        {/* 3D Landscape Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {verticals.map((vertical, index) => (
            <GlassmorphicCard 
              key={index} 
              className="group p-8 relative overflow-hidden hover:scale-105 transition-all duration-500"
              glow
            >
              {/* Animated background gradient */}
              <div 
                className={`absolute inset-0 bg-gradient-to-br ${vertical.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} 
              />
              
              {/* Content */}
              <div className="relative z-10 text-center">
                <div className="mb-6 transform group-hover:scale-110 transition-transform duration-500">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${vertical.color} shadow-lg`}>
                    <AnimatedIcon 
                      Icon={vertical.icon} 
                      size={32} 
                      className="text-white drop-shadow-lg"
                      animation="bounce"
                    />
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-300 transition-colors duration-300">
                  {vertical.name}
                </h3>
                
                <p className="text-white/80 mb-4 text-sm leading-relaxed">
                  {vertical.description}
                </p>
                
                <div className="bg-black/20 rounded-lg p-3 backdrop-blur-sm">
                  <p className="text-cyan-300 text-xs font-medium">
                    {vertical.impact}
                  </p>
                </div>
              </div>
              
              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </GlassmorphicCard>
          ))}
        </div>

        {/* Impact Statement */}
        <GlassmorphicCard className="p-8 text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Driving Impact
            </span>
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Through these strategic verticals, we're not just building businesses—
            we're creating sustainable solutions that address the world's most pressing challenges.
          </p>
        </GlassmorphicCard>

        {/* Navigation */}
        <div className="flex justify-center gap-4">
          <button 
            onClick={() => setCurrentPage('divisions')}
            className="px-6 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300"
          >
            ← Divisions
          </button>
          <button 
            onClick={() => setCurrentPage('leadership')}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300"
          >
            Leadership →
          </button>
        </div>
      </div>
    </div>
  );
};

export default BusinessVerticalsPage;