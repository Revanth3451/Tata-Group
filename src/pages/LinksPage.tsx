import React from 'react';
import GlassmorphicCard from '../components/GlassmorphicCard';
import AnimatedIcon from '../components/AnimatedIcon';
import { 
  Car, Cpu, Wrench, Zap, Smartphone, Coffee, Beaker,
  CreditCard, Leaf, UtensilsCrossed, Cloud, Heart,
  Mail, Twitter, Linkedin, Globe, ExternalLink
} from 'lucide-react';

interface LinksPageProps {
  setCurrentPage: (page: string) => void;
}

const linkCategories = [
  {
    title: 'Business Divisions',
    links: [
      { name: 'Tata Motors', icon: Car, url: '#' },
      { name: 'TCS', icon: Cpu, url: '#' },
      { name: 'Tata Steel', icon: Wrench, url: '#' },
      { name: 'Tata Power', icon: Zap, url: '#' },
      { name: 'Tata Digital', icon: Smartphone, url: '#' },
      { name: 'Tata Consumer', icon: Coffee, url: '#' },
      { name: 'Tata Chemicals', icon: Beaker, url: '#' }
    ]
  },
  {
    title: 'Business Verticals',
    links: [
      { name: 'Fintech', icon: CreditCard, url: '#' },
      { name: 'Green Tech', icon: Leaf, url: '#' },
      { name: 'Food & Beverages', icon: UtensilsCrossed, url: '#' },
      { name: 'Cloud & AI', icon: Cloud, url: '#' },
      { name: 'Social Impact', icon: Heart, url: '#' }
    ]
  },
  {
    title: 'Connect & Follow',
    links: [
      { name: 'Website', icon: Globe, url: 'https://tata.com' },
      { name: 'Email', icon: Mail, url: 'mailto:contact@tata.com' },
      { name: 'Twitter', icon: Twitter, url: 'https://twitter.com/TataCompanies' },
      { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com/company/tata-group' }
    ]
  }
];

const LinksPage: React.FC<LinksPageProps> = ({ setCurrentPage }) => {
  return (
    <div className="min-h-screen px-8 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Quick
            </span>
            <br />
            <span className="text-white">Access</span>
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Explore our ecosystem of businesses, services, and connections in one place.
          </p>
        </div>

        {/* Links Grid */}
        <div className="space-y-12 mb-16">
          {linkCategories.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <h2 className="text-2xl font-bold text-white mb-6 text-center">
                {category.title}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {category.links.map((link, linkIndex) => (
                  <GlassmorphicCard 
                    key={linkIndex}
                    className="group p-6 text-center hover:scale-105 transition-all duration-300 cursor-pointer"
                  >
                    <div className="mb-4">
                      <div className="inline-flex p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg group-hover:shadow-xl group-hover:shadow-blue-500/30 transition-all duration-300">
                        <AnimatedIcon 
                          Icon={link.icon} 
                          size={24} 
                          className="text-white group-hover:scale-110 transition-transform duration-300"
                          animation="float"
                        />
                      </div>
                    </div>
                    <h3 className="text-white font-semibold mb-2 group-hover:text-cyan-300 transition-colors duration-300">
                      {link.name}
                    </h3>
                    <div className="flex items-center justify-center text-white/60 group-hover:text-white/80 transition-colors duration-300">
                      <ExternalLink className="w-4 h-4" />
                    </div>
                  </GlassmorphicCard>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Featured Access */}
        <GlassmorphicCard className="p-8 text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Your Gateway to Innovation
            </span>
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto mb-6">
            Access our complete digital ecosystem and discover how Tata Group is shaping the future across industries.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300">
              Explore Careers
            </button>
            <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:shadow-green-500/30 transition-all duration-300">
              Investor Relations
            </button>
            <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300">
              Media Centre
            </button>
          </div>
        </GlassmorphicCard>

        {/* Navigation */}
        <div className="flex justify-center gap-4">
          <button 
            onClick={() => setCurrentPage('contact')}
            className="px-6 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300"
          >
            ← Contact
          </button>
          <button 
            onClick={() => setCurrentPage('home')}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300"
          >
            Home →
          </button>
        </div>
      </div>
    </div>
  );
};

export default LinksPage;