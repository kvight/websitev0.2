import React from 'react';
import { Quote, Building2 } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const TestimonialsSection: React.FC = () => {
  const { theme } = useTheme();

  const getThemeColors = () => {
    switch (theme) {
      case 'dark':
        return {
          text: 'text-white',
          accent: 'text-violet-400',
          card: 'bg-slate-900/60 border-violet-500/20',
          logo: 'bg-violet-500/20 text-violet-400'
        };
      case 'light':
        return {
          text: 'text-slate-900',
          accent: 'text-indigo-600',
          card: 'bg-white/80 border-indigo-200/50',
          logo: 'bg-indigo-100 text-indigo-600'
        };
      case 'neon':
        return {
          text: 'text-white',
          accent: 'text-emerald-400',
          card: 'bg-black/70 border-emerald-400/30',
          logo: 'bg-emerald-500/20 text-emerald-400'
        };
    }
  };

  const colors = getThemeColors();

  const testimonials = [
    {
      name: "Sarah Chen",
      company: "TechFlow Solutions",
      role: "CEO",
      quote: "Mach Solutions reduced our customer response time from 2 hours to under 10 minutes. Our customer satisfaction scores increased by 60% in just 3 months.",
      logo: "TF",
      metric: "60% increase in satisfaction"
    },
    {
      name: "Michael Rodriguez",
      company: "GrowthLab Inc",
      role: "Operations Director",
      quote: "Our sales team saves 12 hours a week thanks to seamless CRM automations. The ROI was immediate and continues to compound monthly.",
      logo: "GL",
      metric: "12 hours saved weekly"
    },
    {
      name: "Emily Watson",
      company: "Apex Consulting",
      role: "Founder",
      quote: "Smart appointment setting eliminated our double-booking issues and reduced no-shows by 40%. Our revenue per consultant increased by 25%.",
      logo: "AC",
      metric: "25% revenue increase"
    }
  ];

  const clientLogos = [
    "TechFlow", "GrowthLab", "Apex", "DataCorp", "InnovateCo", "ScaleTech"
  ];

  return (
    <section className="relative py-24 px-4 z-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-6xl font-bold ${colors.text} mb-6`}>
            Client Success Stories
          </h2>
          <p className={`text-xl md:text-2xl ${colors.text} opacity-90 max-w-4xl mx-auto leading-relaxed mb-12`}>
            Real results from businesses that transformed their operations with AI automation.
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className={`p-8 rounded-2xl border backdrop-blur-sm ${colors.card} hover:scale-105 transition-all duration-300`}
            >
              <div className="flex items-center justify-between mb-6">
                <div className={`w-16 h-16 rounded-xl ${colors.logo} flex items-center justify-center font-bold text-xl`}>
                  {testimonial.logo}
                </div>
              </div>
              
              <Quote className={`w-10 h-10 ${colors.accent} opacity-50 mb-4`} />
              
              <p className={`${colors.text} opacity-90 mb-6 leading-relaxed text-lg`}>
                "{testimonial.quote}"
              </p>
              
              <div className="border-t border-gray-200/20 pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className={`${colors.text} font-semibold text-lg`}>
                      {testimonial.name}
                    </h4>
                    <p className={`${colors.text} opacity-70`}>
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                  <div className={`${colors.accent} font-bold text-sm`}>
                    {testimonial.metric}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;