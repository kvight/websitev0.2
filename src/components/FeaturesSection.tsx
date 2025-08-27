import React from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Database, Calendar, ArrowRight } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import FeatureModal from './FeatureModal';

const FeaturesSection: React.FC = () => {
  const { theme } = useTheme();
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const getThemeColors = () => {
    switch (theme) {
      case 'dark':
        return {
          text: 'text-white',
          accent: 'text-violet-400',
          card: 'bg-slate-900/60 border-violet-500/20',
          icon: 'text-violet-400',
          button: 'bg-violet-600 hover:bg-violet-500 text-white'
        };
      case 'light':
        return {
          text: 'text-slate-900',
          accent: 'text-indigo-600',
          card: 'bg-white/80 border-indigo-200/50',
          icon: 'text-indigo-600',
          button: 'bg-indigo-600 hover:bg-indigo-500 text-white'
        };
      case 'neon':
        return {
          text: 'text-white',
          accent: 'text-emerald-400',
          card: 'bg-black/70 border-emerald-400/30',
          icon: 'text-emerald-400',
          button: 'bg-emerald-500 hover:bg-emerald-400 text-black'
        };
    }
  };

  const colors = getThemeColors();

  const modalContent = {
    'customer-support': {
      title: 'Customer Support Automation',
      content: 'Deliver exceptional customer support 24/7 without adding staff. Our AI chatbots respond instantly to FAQs, resolve common issues, and escalate complex queries when needed. By automating support, your team saves up to 80% of response time, increasing satisfaction and loyalty. Happy customers mean repeat business and stronger brand reputation — all while freeing your staff to focus on high-impact tasks.'
    },
    'crm-integrations': {
      title: 'CRM Integration Automation',
      content: 'Connect all your business tools seamlessly with Mach Solutions\' AI-driven CRM integrations. No more manual data entry or scattered information — everything flows into one unified system. On average, teams save 15+ hours per week, reduce errors, and gain clear insights into performance. Efficient workflows lead to faster decision-making, more conversions, and measurable growth.'
    },
    'smart-appointment': {
      title: 'Appointment Setting Automation',
      content: 'Never miss a meeting or sales opportunity again. Our smart appointment scheduling automates confirmations, reminders, and reschedules, cutting no-shows by up to 35%. Clients enjoy a seamless booking experience, and your team maximizes productive time. By turning every appointment into a reliable opportunity, your business grows faster and operates smoother.'
    }
  };

  const features = [
    {
      id: 'customer-support',
      icon: <MessageSquare className="w-20 h-20" />,
      title: "Customer Support Automation",
      description: "AI-powered chatbots provide instant, intelligent responses 24/7 with human-like accuracy.",
      result: "Reduce response time by up to 80%",
      savings: "Handle 5x more inquiries with same team"
    },
    {
      id: 'crm-integrations',
      icon: <Database className="w-20 h-20" />,
      title: "CRM Integration Automation",
      description: "Seamlessly connect all your tools and data sources for unified customer view.",
      result: "Save 15+ hours per week",
      savings: "Eliminate manual data entry errors"
    },
    {
      id: 'smart-appointment',
      icon: <Calendar className="w-20 h-20" />,
      title: "Appointment Setting Automation",
      description: "Intelligent scheduling prevents conflicts, sends reminders, and optimizes your calendar.",
      result: "Cut no-shows by 35%",
      savings: "Maximize revenue per time slot"
    }
  ];

  const openModal = (featureId: string) => {
    setActiveModal(featureId);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  return (
    <>
      <section id="services" className="relative py-24 px-4 z-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-6xl font-bold ${colors.text} mb-6`}>
            The{' '}
            <span className={`${colors.accent} glow-text`}>AI Solution</span>{' '}
            Your Business Needs
          </h2>
          <p className={`text-xl md:text-2xl ${colors.text} opacity-90 max-w-4xl mx-auto leading-relaxed`}>
            Transform your operations with intelligent automation that works 24/7, scales infinitely, and delivers measurable results.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`p-8 rounded-2xl border backdrop-blur-sm ${colors.card} hover:scale-105 transition-all duration-300 text-center group flex flex-col h-full`}
            >
              <div className={`${colors.icon} mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              
              <h3 className={`text-2xl font-bold ${colors.text} mb-4`}>
                {feature.title}
              </h3>
              
              <p className={`${colors.text} opacity-90 mb-6 leading-relaxed`}>
                {feature.description}
              </p>
              
              <div className={`text-2xl font-bold ${colors.accent} mb-2 flex-grow`}>
                {feature.result}
              </div>
              <div className={`text-sm ${colors.text} opacity-70 mb-6`}>
                {feature.savings}
              </div>
              
              <button 
                onClick={() => openModal(feature.id)}
                className={`px-6 py-3 rounded-lg font-semibold ${colors.button} transition-all duration-300 hover:scale-105 flex items-center gap-2 mx-auto group mt-auto`}
              >
                Learn More
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
      </section>

      {/* Modals */}
      {activeModal && modalContent[activeModal as keyof typeof modalContent] && (
        <FeatureModal
          isOpen={true}
          onClose={closeModal}
          title={modalContent[activeModal as keyof typeof modalContent].title}
          content={modalContent[activeModal as keyof typeof modalContent].content}
        />
      )}
    </>
  );
};

export default FeaturesSection;