import React from 'react';
import TataLogo from '../components/TataLogo';
import GlassmorphicCard from '../components/GlassmorphicCard';
import AnimatedIcon from '../components/AnimatedIcon';
import { Factory, Car, Globe, Lightbulb, Zap, Users } from 'lucide-react';

interface AboutPageProps {
  setCurrentPage: (page: string) => void;
}

const milestones = [
  { year: '1868', title: 'Foundation', description: 'Jamsetji Tata founded the group', icon: Factory },
  { year: '1907', title: 'Tata Steel', description: 'First steel plant established', icon: Factory },
  { year: '1945', title: 'Tata Motors', description: 'Automotive journey begins', icon: Car },
  { year: '1968', title: 'TCS', description: 'Technology consulting services', icon: Lightbulb },
  { year: '2000', title: 'Global Expansion', description: 'International acquisitions', icon: Globe },
  { year: '2025', title: 'Digital Future', description: 'Leading digital transformation', icon: Zap },
];

const AboutPage: React.FC<AboutPageProps> = ({ setCurrentPage }) => {
  return (
    <div className="min-h-screen px-8 py-16">
      {/* Header */}
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <TataLogo size="lg" animated glowing />
          <h1 className="text-5xl md:text-6xl font-bold text-white mt-8 mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Legacy Meets
            </span>
            <br />
            <span className="text-white">the Future.</span>
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Tata Group is a global leader across industries—dedicated to sustainable, innovative growth. 
            Our mission: improve lives everywhere through pioneering solutions and unwavering commitment to excellence.
          </p>
        </div>

        {/* Mission Statement */}
        <GlassmorphicCard className="p-8 mb-16 text-center">
          <div className="flex items-center justify-center mb-6">
            <AnimatedIcon Icon={Users} size={48} glowing animation="pulse" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Our Purpose</h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            To improve the quality of life of the communities we serve globally, 
            through long-term stakeholder value creation based on Leadership with Trust.
          </p>
        </GlassmorphicCard>

        {/* Timeline */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Our Journey Through Time</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {milestones.map((milestone, index) => (
              <GlassmorphicCard 
                key={index} 
                className="p-6 hover:scale-105 transition-transform duration-500"
                glow
              >
                <div className="text-center">
                  <div className="mb-4">
                    <AnimatedIcon 
                      Icon={milestone.icon} 
                      size={32} 
                      glowing 
                      animation="float"
                    />
                  </div>
                  <div className="text-2xl font-bold text-blue-400 mb-2">
                    {milestone.year}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-white/70 text-sm">
                    {milestone.description}
                  </p>
                </div>
              </GlassmorphicCard>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-center gap-4">
          <button 
            onClick={() => setCurrentPage('home')}
            className="px-6 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300"
          >
            ← Home
          </button>
          <button 
            onClick={() => setCurrentPage('divisions')}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300"
          >
            Explore Divisions →
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;