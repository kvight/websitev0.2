import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Settings, Rocket, ArrowRight, CheckCircle } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const StepsSection: React.FC = () => {
  const { theme } = useTheme();

  const getThemeColors = () => {
    switch (theme) {
      case 'dark':
        return {
          text: 'text-white',
          accent: 'text-violet-400',
          card: 'bg-slate-900/60 border-violet-500/20',
          button: 'bg-violet-600 hover:bg-violet-500 text-white',
          step: 'bg-violet-500/20 border-violet-400 text-violet-400'
        };
      case 'light':
        return {
          text: 'text-slate-900',
          accent: 'text-indigo-600',
          card: 'bg-white/80 border-indigo-200/50',
          button: 'bg-indigo-600 hover:bg-indigo-500 text-white',
          step: 'bg-indigo-100 border-indigo-600 text-indigo-600'
        };
      case 'neon':
        return {
          text: 'text-white',
          accent: 'text-emerald-400',
          card: 'bg-black/70 border-emerald-400/30',
          button: 'bg-emerald-500 hover:bg-emerald-400 text-black',
          step: 'bg-emerald-500/20 border-emerald-400 text-emerald-400'
        };
    }
  };

  const colors = getThemeColors();

  const steps = [
    {
      number: "01",
      icon: <Calendar className="w-16 h-16" />,
      title: "Book a Free Consultation",
      description: "Schedule a 30-minute strategy session where we analyze your processes and identify automation opportunities.",
      cta: "Book Now - Free",
      benefits: ["Free process audit", "Custom automation roadmap", "ROI projections", "No-obligation consultation"]
    },
    {
      number: "02",
      icon: <Settings className="w-16 h-16" />,
      title: "We Build & Integrate",
      description: "Our team implements your AI automation systems with minimal disruption to current operations.",
      cta: "See Our Process",
      benefits: ["Seamless integration", "Team training included", "24/7 support", "Phased rollout"]
    },
    {
      number: "03",
      icon: <Rocket className="w-16 h-16" />,
      title: "Watch Your Business Scale",
      description: "Experience immediate efficiency gains as AI handles routine tasks, freeing your team for growth.",
      cta: "View Success Stories",
      benefits: ["Instant efficiency gains", "Scalable solutions", "Continuous optimization", "Measurable ROI"]
    }
  ];

  return (
    <section className="relative py-24 px-4 z-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-6xl font-bold ${colors.text} mb-6`}>
            Your Path to{' '}
            <span className={`${colors.accent} glow-text`}>AI Automation</span>
          </h2>
          <p className={`text-xl md:text-2xl ${colors.text} opacity-90 max-w-4xl mx-auto leading-relaxed`}>
            Getting started is simple. We handle the complexity so you can focus on growing your business.
          </p>
        </div>

        <div className="relative">
          {/* Connection lines for desktop */}
          <div className="hidden lg:block absolute top-32 left-1/2 transform -translate-x-1/2 w-full max-w-5xl">
            <div className={`h-1 ${colors.accent} opacity-30 rounded-full`}></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Step number badge */}
                <div className={`absolute -top-6 left-1/2 lg:left-16 transform -translate-x-1/2 lg:translate-x-0 w-16 h-16 rounded-full border-2 ${colors.step} flex items-center justify-center font-bold text-2xl z-10 backdrop-blur-sm`}>
                  {step.number}
                </div>

                <div className={`p-8 pt-16 rounded-2xl border backdrop-blur-sm ${colors.card} hover:scale-105 transition-all duration-300 text-center lg:text-left h-full`}>
                  <div className={`${colors.accent} mb-6 flex justify-center lg:justify-start`}>
                    {step.icon}
                  </div>
                  
                  <h3 className={`text-2xl md:text-3xl font-bold ${colors.text} mb-4`}>
                    {step.title}
                  </h3>
                  
                  <p className={`${colors.text} opacity-90 mb-6 leading-relaxed text-lg`}>
                    {step.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {step.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className={`flex items-center ${colors.text} opacity-80 justify-center lg:justify-start`}>
                        <CheckCircle className={`w-5 h-5 ${colors.accent} mr-3 flex-shrink-0`} />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  
                  <Link 
                    to="/consultation"
                    className={`px-8 py-4 rounded-xl font-semibold text-lg ${colors.button} transition-all duration-300 hover:scale-105 flex items-center gap-3 mx-auto lg:mx-0 group`}
                  >
                    {step.cta}
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Arrow for mobile */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center mt-8 mb-4">
                    <ArrowRight className={`w-10 h-10 ${colors.accent} opacity-50 rotate-90`} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <p className={`text-xl ${colors.text} opacity-90 mb-8`}>
            Most clients see measurable results within the first 30 days
          </p>
          <Link 
            to="/consultation"
            className={`px-12 py-6 rounded-xl font-semibold text-xl ${colors.button} transition-all duration-300 hover:scale-105 shadow-2xl`}
          >
            Start Your Automation Journey Today
          </Link>
        </div>
      </div>
    </section>
  );
};

export default StepsSection;