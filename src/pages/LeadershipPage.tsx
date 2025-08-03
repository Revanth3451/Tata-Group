import React from 'react';
import GlassmorphicCard from '../components/GlassmorphicCard';
import AnimatedIcon from '../components/AnimatedIcon';
import { Crown, Users, TrendingUp, Globe } from 'lucide-react';

interface LeadershipPageProps {
  setCurrentPage: (page: string) => void;
}

const leaders = [
  {
    name: 'Ratan Tata',
    title: 'Chairman Emeritus',
    focus: 'Visionary leadership and global expansion',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
    icon: Crown
  },
  {
    name: 'Natarajan Chandrasekaran',
    title: 'Chairman, Tata Sons',
    focus: 'Digital transformation and strategic growth',
    image: 'https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&w=400',
    icon: TrendingUp
  },
  {
    name: 'Rajesh Gopinathan',
    title: 'CEO, TCS',
    focus: 'Technology innovation and client success',
    image: 'https://images.pexels.com/photos/2182973/pexels-photo-2182973.jpeg?auto=compress&cs=tinysrgb&w=400',
    icon: Users
  },
  {
    name: 'T V Narendran',
    title: 'CEO, Tata Steel',
    focus: 'Sustainable manufacturing and operational excellence',
    image: 'https://images.pexels.com/photos/2381114/pexels-photo-2381114.jpeg?auto=compress&cs=tinysrgb&w=400',
    icon: Globe
  }
];

const LeadershipPage: React.FC<LeadershipPageProps> = ({ setCurrentPage }) => {
  return (
    <div className="min-h-screen px-8 py-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            <span className="text-white">Our</span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent relative">
              Visionaries
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full animate-expand-width" />
            </span>
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Meet the exceptional leaders driving Tata Group's vision of sustainable growth and innovation.
          </p>
        </div>

        {/* Leadership Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {leaders.map((leader, index) => (
            <GlassmorphicCard 
              key={index}
              className="group p-8 hover:scale-105 transition-all duration-500"
              glow
            >
              <div className="flex items-start gap-6">
                {/* Avatar with 3D effect */}
                <div className="relative">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-400 to-blue-600 p-1">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-full h-full object-cover rounded-xl group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  {/* Icon overlay */}
                  <div className="absolute -bottom-2 -right-2 p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg">
                    <AnimatedIcon 
                      Icon={leader.icon} 
                      size={16} 
                      className="text-white"
                      animation="pulse"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors duration-300">
                    {leader.name}
                  </h3>
                  <p className="text-blue-400 font-semibold mb-3">
                    {leader.title}
                  </p>
                  <p className="text-white/80 text-sm leading-relaxed">
                    {leader.focus}
                  </p>
                </div>
              </div>

              {/* Animated bottom border */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-b-2xl scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </GlassmorphicCard>
          ))}
        </div>

        {/* Leadership Philosophy */}
        <GlassmorphicCard className="p-8 text-center mb-16">
          <div className="mb-6">
            <AnimatedIcon Icon={Crown} size={48} glowing animation="float" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Leadership with Trust
            </span>
          </h2>
          <p className="text-lg text-white/90 max-w-3xl mx-auto leading-relaxed">
            Our leaders embody the Tata values of integrity, understanding, excellence, unity, and responsibility. 
            They drive innovation while staying true to our commitment of improving the quality of life for communities worldwide.
          </p>
        </GlassmorphicCard>

        {/* Navigation */}
        <div className="flex justify-center gap-4">
          <button 
            onClick={() => setCurrentPage('verticals')}
            className="px-6 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300"
          >
            ← Verticals
          </button>
          <button 
            onClick={() => setCurrentPage('contact')}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300"
          >
            Contact →
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeadershipPage;