import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Clock, Users, DollarSign, Zap } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ResultsSection: React.FC = () => {
  const { theme } = useTheme();
  const [hasAnimated, setHasAnimated] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setIsVisible(true);
          setHasAnimated(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const getThemeColors = () => {
    switch (theme) {
      case 'dark':
        return {
          text: 'text-white',
          accent: 'text-violet-400',
          card: 'bg-slate-900/60 border-violet-500/20',
          icon: 'text-violet-400',
          button: 'bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-500/25'
        };
      case 'light':
        return {
          text: 'text-slate-900',
          accent: 'text-indigo-600',
          card: 'bg-white/80 border-indigo-200/50',
          icon: 'text-indigo-600',
          button: 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25'
        };
      case 'neon':
        return {
          text: 'text-white',
          accent: 'text-emerald-400',
          card: 'bg-black/70 border-emerald-400/30',
          icon: 'text-emerald-400',
          button: 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-lg shadow-emerald-500/50'
        };
    }
  };

  const colors = getThemeColors();

  const AnimatedNumber: React.FC<{ end: number; suffix?: string; duration?: number }> = ({ 
    end, 
    suffix = '', 
    duration = 2000 
  }) => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
      if (!isVisible) return;

      let startTime: number;
      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        setCurrent(Math.floor(end * easeOutQuart));
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      
      requestAnimationFrame(animate);
    }, [isVisible, end, duration]);

    return <span>{current}{suffix}</span>;
  };

  const results = [
    {
      icon: <Clock className="w-16 h-16" />,
      value: 80,
      suffix: "%",
      label: "Faster Response Times",
      description: "Average customer support response improved from hours to minutes"
    },
    {
      icon: <DollarSign className="w-16 h-16" />,
      value: 35,
      suffix: "%",
      label: "Fewer Missed Appointments",
      description: "Smart scheduling and automated reminders reduce no-shows"
    },
    {
      icon: <Users className="w-16 h-16" />,
      value: 15,
      suffix: " hrs",
      label: "Saved Per Employee Weekly",
      description: "Automation eliminates manual tasks and streamlines workflows"
    },
    {
      icon: <TrendingUp className="w-16 h-16" />,
      value: 40,
      suffix: "%",
      label: "Average ROI Increase",
      description: "Measurable business growth within the first 6 months"
    }
  ];

  return (
    <section ref={sectionRef} className="relative py-24 px-4 z-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-6xl font-bold ${colors.text} mb-6`}>
            Proven{' '}
            <span className={`${colors.accent} glow-text`}>Results</span>{' '}
            That Scale
          </h2>
          <p className={`text-xl md:text-2xl ${colors.text} opacity-90 max-w-4xl mx-auto leading-relaxed`}>
            Our clients don't just get automation—they get measurable business transformation with quantifiable ROI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {results.map((result, index) => (
            <div 
              key={index}
              className={`p-8 rounded-2xl border backdrop-blur-sm ${colors.card} hover:scale-105 transition-all duration-300 text-center group`}
            >
              <div className={`${colors.icon} mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300`}>
                {result.icon}
              </div>
              
              <div className={`text-5xl md:text-6xl font-bold ${colors.accent} mb-4`}>
                <AnimatedNumber end={result.value} suffix={result.suffix} />
              </div>
              
              <h3 className={`text-xl font-semibold ${colors.text} mb-4`}>
                {result.label}
              </h3>
              
              <p className={`${colors.text} opacity-80 text-sm leading-relaxed`}>
                {result.description}
              </p>
            </div>
          ))}
        </div>

        <div className={`text-center p-12 rounded-2xl border backdrop-blur-sm ${colors.card}`}>
          <Zap className={`w-16 h-16 ${colors.icon} mx-auto mb-6`} />
          <h3 className={`text-3xl md:text-4xl font-bold ${colors.text} mb-6`}>
            Ready to See These Results in{' '}
            <span className={colors.accent}>Your Business?</span>
          </h3>
          <Link 
            to="/consultation"
            className={`px-10 py-5 rounded-xl font-semibold text-xl ${colors.button} transition-all duration-300 hover:scale-105`}
          >
            Schedule Your Free Assessment
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;