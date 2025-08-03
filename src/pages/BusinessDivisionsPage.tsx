import React, { useState } from 'react';
import GlassmorphicCard from '../components/GlassmorphicCard';
import AnimatedIcon from '../components/AnimatedIcon';
import { Car, Cpu, Wrench, Zap, Smartphone, Coffee, Beaker, ArrowRight } from 'lucide-react';

interface BusinessDivisionsPageProps {
  setCurrentPage: (page: string) => void;
}

const divisions = [
  {
    name: 'Tata Motors',
    icon: Car,
    summary: 'Leading automotive manufacturer',
    description: 'Pioneer in electric vehicles and sustainable mobility solutions',
    preview: 'Revolutionary EVs transforming transportation'
  },
  {
    name: 'Tata Consultancy Services',
    icon: Cpu,
    summary: 'Global IT services and consulting',
    description: 'Digital transformation leader serving Fortune 500 companies',
    preview: 'AI-powered solutions driving business growth'
  },
  {
    name: 'Tata Steel',
    icon: Wrench,
    summary: 'Integrated steel producer',
    description: 'Sustainable steel manufacturing with innovative processes',
    preview: 'Smart factories powered by Industry 4.0'
  },
  {
    name: 'Tata Power',
    icon: Zap,
    summary: 'Renewable energy solutions',
    description: 'Leading India\'s clean energy transition',
    preview: 'Solar and wind farms powering the future'
  },
  {
    name: 'Tata Digital',
    icon: Smartphone,
    summary: 'Digital ecosystem platform',
    description: 'Super-app connecting consumers with services',
    preview: 'Unified digital experience across verticals'
  },
  {
    name: 'Tata Consumer Products',
    icon: Coffee,
    summary: 'Food and beverage brands',
    description: 'Beloved brands bringing joy to households',
    preview: 'Sustainable sourcing and premium quality'
  },
  {
    name: 'Tata Chemicals',
    icon: Beaker,
    summary: 'Chemical manufacturing',
    description: 'Specialty chemicals and sustainable solutions',
    preview: 'Green chemistry innovations'
  }
];

const BusinessDivisionsPage: React.FC<BusinessDivisionsPageProps> = ({ setCurrentPage }) => {
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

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
            <span className="text-white">Divisions</span>
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Explore our diverse portfolio of industry-leading businesses driving innovation across sectors.
          </p>
        </div>

        {/* Divisions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {divisions.map((division, index) => (
            <div
              key={index}
              className="relative h-80"
              onMouseEnter={() => setFlippedCard(index)}
              onMouseLeave={() => setFlippedCard(null)}
            >
              <div 
                className={`
                  absolute inset-0 transition-transform duration-700 preserve-3d
                  ${flippedCard === index ? 'rotate-y-180' : ''}
                `}
              >
                {/* Front of card */}
                <GlassmorphicCard className="absolute inset-0 p-8 flex flex-col items-center justify-center text-center backface-hidden">
                  <div className="mb-6">
                    <AnimatedIcon 
                      Icon={division.icon} 
                      size={48} 
                      glowing 
                      animation="float"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {division.name}
                  </h3>
                  <p className="text-white/80 mb-6">
                    {division.summary}
                  </p>
                  <div className="flex items-center text-blue-400 text-sm">
                    <span>Hover to explore</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </GlassmorphicCard>

                {/* Back of card */}
                <GlassmorphicCard className="absolute inset-0 p-8 flex flex-col justify-center text-center backface-hidden rotate-y-180 bg-gradient-to-br from-blue-500/20 to-cyan-500/20">
                  <div className="mb-4">
                    <AnimatedIcon 
                      Icon={division.icon} 
                      size={32} 
                      glowing 
                      animation="pulse"
                      className="text-cyan-400"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {division.name}
                  </h3>
                  <p className="text-white/90 mb-4 text-sm">
                    {division.description}
                  </p>
                  <div className="bg-black/20 rounded-lg p-3 mb-4">
                    <p className="text-cyan-300 text-xs font-medium">
                      {division.preview}
                    </p>
                  </div>
                  <button className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-semibold hover:bg-blue-600 transition-colors">
                    Learn More
                  </button>
                </GlassmorphicCard>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex justify-center gap-4">
          <button 
            onClick={() => setCurrentPage('about')}
            className="px-6 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300"
          >
            ← About
          </button>
          <button 
            onClick={() => setCurrentPage('verticals')}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300"
          >
            Business Verticals →
          </button>
        </div>
      </div>
    </div>
  );
};

export default BusinessDivisionsPage;