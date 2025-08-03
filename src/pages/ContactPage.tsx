import React, { useState } from 'react';
import TataLogo from '../components/TataLogo';
import GlassmorphicCard from '../components/GlassmorphicCard';
import AnimatedIcon from '../components/AnimatedIcon';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

interface ContactPageProps {
  setCurrentPage: (page: string) => void;
}

const ContactPage: React.FC<ContactPageProps> = ({ setCurrentPage }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen px-8 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <TataLogo size="lg" animated glowing />
          <h1 className="text-5xl md:text-6xl font-bold text-white mt-8 mb-6">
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Contact Information */}
          <div className="space-y-6">
            <GlassmorphicCard className="p-6 group hover:scale-105 transition-all duration-300">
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

            <GlassmorphicCard className="p-6 group hover:scale-105 transition-all duration-300">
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

            <GlassmorphicCard className="p-6 group hover:scale-105 transition-all duration-300">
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

          {/* Contact Form */}
          <GlassmorphicCard className="p-8">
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
                className="group w-full px-6 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Send Message</span>
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </form>
          </GlassmorphicCard>
        </div>

        {/* Navigation */}
        <div className="flex justify-center gap-4">
          <button 
            onClick={() => setCurrentPage('leadership')}
            className="px-6 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300"
          >
            ← Leadership
          </button>
          <button 
            onClick={() => setCurrentPage('links')}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300"
          >
            Quick Links →
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;