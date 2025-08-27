import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown, Zap, Activity } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const HeroSection: React.FC = () => {
  const { theme } = useTheme();
  const [displayedText1, setDisplayedText1] = useState('');
  const [displayedText2, setDisplayedText2] = useState('');
  const [showCursor1, setShowCursor1] = useState(true);
  const [showCursor2, setShowCursor2] = useState(false);
  const [showButtons, setShowButtons] = useState(false);

  const text1 = 'Automate Your Business.';
  const text2 = 'Amplify Your Growth.';

  useEffect(() => {
    let timeout1: NodeJS.Timeout;
    let timeout2: NodeJS.Timeout;
    let timeout3: NodeJS.Timeout;

    // Type first line
    const typeFirstLine = () => {
      let i = 0;
      const typeChar = () => {
        if (i < text1.length) {
          setDisplayedText1(text1.slice(0, i + 1));
          i++;
          timeout1 = setTimeout(typeChar, 80); // 80ms per character
        } else {
          // First line complete, hide cursor and start second line
          setTimeout(() => {
            setShowCursor1(false);
            setShowCursor2(true);
            typeSecondLine();
          }, 500);
        }
      };
      typeChar();
    };

    // Type second line
    const typeSecondLine = () => {
      let i = 0;
      const typeChar = () => {
        if (i < text2.length) {
          setDisplayedText2(text2.slice(0, i + 1));
          i++;
          timeout2 = setTimeout(typeChar, 80); // 80ms per character
        } else {
          // Second line complete, show buttons
          timeout3 = setTimeout(() => {
            setShowCursor2(false);
            setShowButtons(true);
          }, 800);
        }
      };
      typeChar();
    };

    // Start typing after a brief delay
    const startDelay = setTimeout(typeFirstLine, 1000);

    return () => {
      clearTimeout(startDelay);
      clearTimeout(timeout1);
      clearTimeout(timeout2);
      clearTimeout(timeout3);
    };
  }, []);

  const getThemeColors = () => {
    switch (theme) {
      case 'dark':
        return {
          text: 'text-white',
          accent: 'text-violet-400',
          button: 'bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-500/25',
          secondary: 'border-violet-400 text-violet-400 hover:bg-violet-400/10',
          container: 'bg-slate-900/60 border-violet-500/20'
        };
      case 'light':
        return {
          text: 'text-slate-900',
          accent: 'text-indigo-600',
          button: 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25',
          secondary: 'border-indigo-600 text-indigo-600 hover:bg-indigo-50',
          container: 'bg-white/80 border-indigo-200/50'
        };
      case 'neon':
        return {
          text: 'text-white',
          accent: 'text-emerald-400',
          button: 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-lg shadow-emerald-500/50 hover:shadow-emerald-400/60',
          secondary: 'border-emerald-400 text-emerald-400 hover:bg-emerald-400/10',
          container: 'bg-black/70 border-emerald-400/30'
        };
    }
  };

  const colors = getThemeColors();

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 z-20 pt-16">
      <div className="max-w-5xl mx-auto text-center">
        {/* AI-inspired animated icon */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            {/* Neural network nodes */}
            <div className="flex items-center justify-center space-x-8">
              <div className="relative">
                <Zap className="w-8 h-8 text-purple-400 animate-pulse" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-purple-400 rounded-full animate-ping"></div>
              </div>
              <div className="flex flex-col space-y-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-300"></div>
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-500"></div>
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-700"></div>
              </div>
              <Activity className="w-8 h-8 text-purple-400 animate-pulse delay-1000" />
              <div className="flex flex-col space-y-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-1200"></div>
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-1400"></div>
              </div>
              <ArrowRight className="w-8 h-8 text-purple-400 animate-pulse delay-1600" />
            </div>
            {/* Connecting lines */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-400 via-purple-300 to-purple-500 opacity-60 animate-pulse"></div>
          </div>
        </div>

        <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-9xl font-black text-white mb-8 md:mb-12 tracking-tight sm:tracking-wide px-2">
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: '900', letterSpacing: '-0.02em' }}>
            <span className="bg-gradient-to-r from-white via-violet-200 to-white bg-clip-text text-transparent glow-text" style={{ letterSpacing: '-0.02em', fontWeight: '900', textShadow: '0 0 20px rgba(255, 255, 255, 0.8), 0 0 40px rgba(139, 92, 246, 0.6)' }}>Intelligent Automation</span>
          </span>
        </h2>
        
        <h1 className="text-xl sm:text-2xl md:text-4xl font-bold mb-6 text-white leading-tight text-center px-2">
          <span className="block whitespace-nowrap min-h-[1.2em]">
            {displayedText1}
            {showCursor1 && <span className="animate-pulse">|</span>}
          </span>
          <span className="block text-violet-400 glow-text min-h-[1.2em]">
            {displayedText2}
            {showCursor2 && <span className="animate-pulse">|</span>}
          </span>
        </h1>
        
        <div className={`flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center transition-all duration-500 px-4 ${showButtons ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <Link 
            to="/consultation"
            className="px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 rounded-xl font-semibold text-base sm:text-lg md:text-xl bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-500/25 transition-all duration-300 hover:scale-105 flex items-center gap-2 sm:gap-3 group relative overflow-hidden animate-pulse hover:animate-none w-full sm:w-auto max-w-xs sm:max-w-none order-2 sm:order-1"
          >
            {/* Pulsing glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-purple-500 to-violet-600 opacity-75 animate-pulse"></div>
            <div className="absolute inset-0 bg-violet-600 group-hover:bg-violet-500 transition-colors duration-300"></div>
            {/* Button content */}
            <span className="relative z-10 text-center">Book a Free Consultation</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform text-white relative z-10" />
          </Link>
          
          <button 
            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
            className="px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 rounded-xl font-semibold text-base sm:text-lg md:text-xl border-2 backdrop-blur-sm border-violet-400 text-violet-400 hover:bg-violet-400/10 transition-all duration-300 hover:scale-105 flex items-center gap-2 sm:gap-3 group w-full sm:w-auto max-w-xs sm:max-w-none order-1 sm:order-2"
          >
            <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            <span className="text-center">Learn How It Works</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;