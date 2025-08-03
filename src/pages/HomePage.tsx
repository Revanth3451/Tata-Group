import React, { useState } from 'react';
import TataLogo from '../components/TataLogo';
import GlassmorphicCard from '../components/GlassmorphicCard';
import AnimatedIcon from '../components/AnimatedIcon';
import { 
  Mail, Twitter, Linkedin, ArrowRight, Factory, Car, Globe, Lightbulb, Zap, Users,
  Cpu, Wrench, Smartphone, Coffee, Beaker, CreditCard, Leaf, UtensilsCrossed, 
  Cloud, Heart, Crown, TrendingUp, Phone, MapPin, Send
} from 'lucide-react';

const HomePage: React.FC = () => {
  const [flippedCard, setFlippedCard] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const milestones = [
    { year: '1868', title: 'Foundation', description: 'Jamsetji Tata founded the group', icon: Factory },
    { year: '1907', title: 'Tata Steel', description: 'First steel plant established', icon: Factory },
    { year: '1945', title: 'Tata Motors', description: 'Automotive journey begins', icon: Car },
    { year: '1968', title: 'TCS', description: 'Technology consulting services', icon: Lightbulb },
    { year: '2000', title: 'Global Expansion', description: 'International acquisitions', icon: Globe },
    { year: '2025', title: 'Digital Future', description: 'Leading digital transformation', icon: Zap },
  ];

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

  const leaders = [
    {
      name: 'Natarajan Chandrasekaran',
      title: 'Chairman, Tata Sons',
      focus: 'Digital transformation and strategic growth',
      image: 'https://tse1.mm.bing.net/th/id/OIP.IecgRVDCr38opJbQ_Yf1jQAAAA?pid=Api&P=0&h=180',
      icon: TrendingUp
    },
    {
      name: 'K. Krithivasan',
      title: 'CEO & Managing Director, TCS',
      focus: 'Digital transformation and building an AI‑ready workforce',
      image: 'https://tse3.mm.bing.net/th/id/OIP.BveM8gCghTD1ISTKpsDpkAHaG8?pid=Api&P=0&h=180',
      icon: Users
    },
    {
      name: 'T V Narendran',
      title: 'CEO, Tata Steel',
      focus: 'Sustainable manufacturing and operational excellence',
      image: 'https://tse1.mm.bing.net/th/id/OIP.C54Wx2jAhhG4vUgEN3dgswHaFK?pid=Api&P=0&h=180',
      icon: Globe
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-between px-8 py-16">
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="mb-8">
            <img
        src="https://tse4.mm.bing.net/th/id/OIP.HVo7wWAhwVhAyKtOFQ_-pQHaFj?pid=Api&P=0&h=180"
        alt="TATA Logo"
        className="h-[150px] w-auto mx-auto"
      />
            <div className="mt-6">
              <h2 className="text-4xl font-bold text-white tracking-wider">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  TATA GROUP
                </span>
              </h2>
            </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-blue-400 via-white to-cyan-400 bg-clip-text text-transparent animate-text-shimmer">
              Building the Future.
            </span>
            <br />
            <span className="text-white/90">Together.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-2xl leading-relaxed">
            Leading innovation across industries with trust, sustainability, and excellence.
          </p>
          
          <div className="flex gap-4">
            <button 
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 flex items-center gap-2 btn-3d hover-lift"
            >
              Discover Our Legacy
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <button 
              onClick={() => document.getElementById('divisions')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold border border-white/20 hover:bg-white/20 hover:border-white/30 transition-all duration-300 btn-3d hover-lift"
            >
              Explore Business
            </button>
          </div>
        </div>

        <div className="flex justify-center gap-6 mt-16 transform-3d">
          <button className="group p-4 rounded-xl bg-white/10 hover:bg-blue-500/20 transition-all duration-300 hover-lift">
            <AnimatedIcon Icon={Mail} glowing className="group-hover:text-blue-300" />
          </button>
          <button className="group p-4 rounded-xl bg-white/10 hover:bg-blue-500/20 transition-all duration-300 hover-lift">
            <AnimatedIcon Icon={Twitter} glowing className="group-hover:text-blue-300" />
          </button>
          <button className="group p-4 rounded-xl bg-white/10 hover:bg-blue-500/20 transition-all duration-300 hover-lift">
            <AnimatedIcon Icon={Linkedin} glowing className="group-hover:text-blue-300" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen px-8 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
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

          <GlassmorphicCard className="p-8 mb-16 text-center hover-lift">
            <div className="flex items-center justify-center mb-6">
              <AnimatedIcon Icon={Users} size={48} glowing animation="pulse" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Our Purpose</h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              To improve the quality of life of the communities we serve globally, 
              through long-term stakeholder value creation based on Leadership with Trust.
            </p>
          </GlassmorphicCard>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-white text-center mb-12">Our Journey Through Time</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transform-3d">
              {milestones.map((milestone, index) => (
                <GlassmorphicCard 
                  key={index} 
                  className="p-6 hover:scale-105 transition-transform duration-500 hover-lift"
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
        </div>
      </section>

      {/* Business Divisions Section */}
      <section id="divisions" className="min-h-screen px-8 py-16">
        <div className="max-w-7xl mx-auto">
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 transform-3d">
            {divisions.map((division, index) => (
              <div
              key={index}
              className="relative h-80 transform transition-transform duration-300 hover:scale-105"
            >

                <div 
                  className={`
                    absolute inset-0 transition-transform duration-700 preserve-3d
                    ${flippedCard === index ? 'rotate-y-180' : ''}
                  `}
                >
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
                    <button className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-semibold hover:bg-blue-600 transition-colors btn-3d">
                      Learn More
                    </button>
                  </GlassmorphicCard>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Verticals Section */}
      <section id="verticals" className="min-h-screen px-8 py-16">
        <div className="max-w-7xl mx-auto">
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 transform-3d">
            {verticals.map((vertical, index) => (
              <GlassmorphicCard 
                key={index} 
                className="group p-8 relative overflow-hidden hover:scale-105 transition-all duration-500 hover-lift"
                glow
              >
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${vertical.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} 
                />
                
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
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </GlassmorphicCard>
            ))}
          </div>

          <GlassmorphicCard className="p-8 text-center mb-16 hover-lift">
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
        </div>
      </section>

      {/* Leadership Section */}
      <section id="leadership" className="min-h-screen px-8 py-16">
        <div className="max-w-7xl mx-auto">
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 transform-3d">
            {leaders.map((leader, index) => (
              <GlassmorphicCard 
                key={index}
                className="group p-8 hover:scale-105 transition-all duration-500 hover-lift"
                glow
              >
                <div className="flex items-start gap-6">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-400 to-blue-600 p-1 transform-3d rotate-3d">
                      <img
                        src={leader.image}
                        alt={leader.name}
                        className="w-full h-full object-cover rounded-xl group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2 p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg">
                      <AnimatedIcon 
                        Icon={leader.icon} 
                        size={16} 
                        className="text-white"
                        animation="pulse"
                      />
                    </div>
                  </div>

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

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-b-2xl scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </GlassmorphicCard>
            ))}
          </div>

          <GlassmorphicCard className="p-8 text-center mb-16 hover-lift">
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
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Let's
              </span>
              <br />
              <span className="text-white">Connect</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Ready to explore opportunities with Tata Group? We'd love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 transform-3d">
            <div className="space-y-6">
              <GlassmorphicCard className="p-6 group hover:scale-105 transition-all duration-300 hover-lift">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl">
                    <AnimatedIcon 
                      Icon={Mail} 
                      size={24} 
                      className="text-white"
                      animation="float"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Email</h3>
                    <p className="text-white/70">contact@tata.com</p>
                  </div>
                </div>
              </GlassmorphicCard>

              <GlassmorphicCard className="p-6 group hover:scale-105 transition-all duration-300 hover-lift">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl">
                    <AnimatedIcon 
                      Icon={Phone} 
                      size={24} 
                      className="text-white"
                      animation="bounce"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Phone</h3>
                    <p className="text-white/70">+91 22 6665 8282</p>
                  </div>
                </div>
              </GlassmorphicCard>

              <GlassmorphicCard className="p-6 group hover:scale-105 transition-all duration-300 hover-lift">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-xl">
                    <AnimatedIcon 
                      Icon={MapPin} 
                      size={24} 
                      className="text-white"
                      animation="pulse"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Headquarters</h3>
                    <p className="text-white/70">Mumbai, India</p>
                  </div>
                </div>
              </GlassmorphicCard>
            </div>

            <GlassmorphicCard className="p-8 hover-lift">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-white/80 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Tell us about your inquiry..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="group w-full px-6 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 flex items-center justify-center gap-2 btn-3d hover-lift"
                >
                  <span>Send Message</span>
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </form>
            </GlassmorphicCard>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;