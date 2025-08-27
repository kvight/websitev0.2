import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Footer: React.FC = () => {
  const { theme } = useTheme();

  const getThemeColors = () => {
    switch (theme) {
      case 'dark':
        return {
          text: 'text-white',
          accent: 'text-violet-400',
          muted: 'text-slate-400',
          bg: 'bg-slate-900/80 backdrop-blur-sm border-violet-500/20'
        };
      case 'light':
        return {
          text: 'text-slate-900',
          accent: 'text-indigo-600',
          muted: 'text-slate-600',
          bg: 'bg-white/90 backdrop-blur-sm border-indigo-200/30'
        };
      case 'neon':
        return {
          text: 'text-white',
          accent: 'text-emerald-400',
          muted: 'text-slate-300',
          bg: 'bg-black/90 backdrop-blur-sm border-emerald-400/30'
        };
    }
  };

  const colors = getThemeColors();

  return (
    <footer className={`relative ${colors.bg} border-t z-20`}>
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-3">
            <h3 className={`text-3xl font-bold ${colors.text} mb-4`}>
              Machow <span className={colors.accent}>Solutions</span>
            </h3>
            <p className={`${colors.muted} mb-6 text-lg leading-relaxed max-w-md`}>
              AI Automation Agency helping businesses scale with intelligent automation for customer support, CRM integration, and appointment scheduling.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className={`text-xl font-semibold ${colors.text} mb-4`}>Contact</h4>
            <div className="space-y-3">
              <a href="mailto:machowsolutions@gmail.com" className={`flex items-center ${colors.muted} hover:${colors.accent} transition-colors duration-300`}>
                <Mail className="w-5 h-5 mr-3" />
                machowsolutions@gmail.com
              </a>
              <a href="tel:+13474854984" className={`flex items-center ${colors.muted} hover:${colors.accent} transition-colors duration-300`}>
                <Phone className="w-5 h-5 mr-3" />
                (347) 485-4984
              </a>
              <div className={`flex items-center ${colors.muted}`}>
                <MapPin className="w-5 h-5 mr-3" />
                Queens, NY
              </div>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-200/20 mt-4 pt-4 flex flex-col md:flex-row justify-between items-center">
          <p className={`${colors.muted} text-sm`}>
            © 2025 Machow Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;