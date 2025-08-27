import React, { useEffect, useState } from 'react';
import { ChevronDown, MousePointer } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ScrollIndicator: React.FC = () => {
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(true);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      
      // Hide after scrolling 200px
      if (currentScrollY > 200) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getThemeColors = () => {
    switch (theme) {
      case 'dark':
        return {
          text: 'text-violet-300',
          accent: 'text-violet-400',
          bg: 'bg-slate-900/40 border-violet-500/30',
          glow: 'shadow-violet-500/50'
        };
      case 'light':
        return {
          text: 'text-indigo-600',
          accent: 'text-indigo-700',
          bg: 'bg-white/40 border-indigo-300/50',
          glow: 'shadow-indigo-500/30'
        };
      case 'neon':
        return {
          text: 'text-emerald-300',
          accent: 'text-emerald-400',
          bg: 'bg-black/40 border-emerald-400/40',
          glow: 'shadow-emerald-500/60'
        };
    }
  };

  const colors = getThemeColors();

  const handleClick = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-30">
      <button 
        onClick={handleClick}
        className={`backdrop-blur-sm rounded-lg px-3 py-2 border ${colors.bg} ${colors.glow} shadow-lg animate-bounce hover:scale-110 transition-transform duration-300 cursor-pointer`}
      >
        <div className="flex flex-col items-center gap-1">
          <MousePointer className={`w-4 h-4 ${colors.accent}`} />
          <div className="flex items-center gap-0.5">
            <ChevronDown className={`w-3 h-3 ${colors.accent} animate-pulse`} />
            <ChevronDown className={`w-3 h-3 ${colors.accent} animate-pulse delay-150`} />
            <ChevronDown className={`w-3 h-3 ${colors.accent} animate-pulse delay-300`} />
          </div>
        </div>
      </button>
    </div>
  );
};

export default ScrollIndicator;