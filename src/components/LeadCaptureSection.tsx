import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Clock, Users } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const LeadCaptureSection: React.FC = () => {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    business: ''
  });

  const getThemeColors = () => {
    switch (theme) {
      case 'dark':
        return {
          text: 'text-white',
          accent: 'text-violet-400',
          card: 'bg-slate-900/70 border-violet-500/30',
          button: 'bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-500/50',
          input: 'bg-slate-800/50 border-violet-400/40 text-white placeholder-violet-300/70 focus:border-violet-400 backdrop-blur-sm',
          urgency: 'text-red-400'
        };
      case 'light':
        return {
          text: 'text-slate-900',
          accent: 'text-indigo-600',
          card: 'bg-white/90 border-indigo-200/50',
          button: 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/50',
          input: 'bg-white/70 border-indigo-300/50 text-slate-900 placeholder-slate-500 focus:border-indigo-500 backdrop-blur-sm',
          urgency: 'text-red-600'
        };
      case 'neon':
        return {
          text: 'text-white',
          accent: 'text-emerald-400',
          card: 'bg-black/80 border-emerald-400/40',
          button: 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-lg shadow-emerald-500/60 hover:shadow-emerald-400/70',
          input: 'bg-black/50 border-emerald-400/50 text-white placeholder-emerald-300/70 focus:border-emerald-400 backdrop-blur-sm',
          urgency: 'text-red-400'
        };
    }
  };

  const colors = getThemeColors();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  const benefits = [
    "Free 30-minute strategy session",
    "Custom automation roadmap",
    "ROI projections and timeline",
    "No-obligation consultation"
  ];

  return (
    <section className="relative py-8 px-4 z-20">
      <div className="max-w-4xl mx-auto">
        <div className={`p-6 rounded-2xl border backdrop-blur-sm ${colors.card}`}>
          <div className="text-center mb-8">
            <h2 className={`text-4xl md:text-6xl font-bold ${colors.text} mb-6`}>
              Let's{' '}
              <span className={`${colors.accent} glow-text`}>Automate Your Growth</span>
            </h2>
            
            <p className={`text-xl md:text-2xl ${colors.text} opacity-90 mb-8 leading-relaxed`}>
              Ready to transform your business with AI automation? Book your free consultation now.
            </p>

            {/* Urgency indicator */}
            <div className={`inline-flex items-center gap-3 px-6 py-3 rounded-full bg-red-500/20 border border-red-400/30 ${colors.urgency} mb-8`}>
              <Clock className="w-5 h-5" />
              <span className="font-semibold">Only 10 free consultation slots available this month</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Benefits */}
            <div>
              <h3 className={`text-2xl font-bold ${colors.text} mb-6`}>
                What You'll Get:
              </h3>
              <ul className="space-y-4 mb-8">
                {benefits.map((benefit, index) => (
                  <li key={index} className={`flex items-center ${colors.text} text-lg`}>
                    <CheckCircle className={`w-6 h-6 ${colors.accent} mr-4 flex-shrink-0`} />
                    {benefit}
                  </li>
                ))}
              </ul>
              
              <div className={`flex items-center gap-3 ${colors.text} opacity-80`}>
                <Users className="w-5 h-5" />
                <span>Ready to transform your business?</span>
              </div>
            </div>

            {/* Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full px-6 py-4 rounded-xl border backdrop-blur-sm ${colors.input} focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all duration-300 text-lg`}
                  placeholder="Your Full Name"
                />

                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full px-6 py-4 rounded-xl border backdrop-blur-sm ${colors.input} focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all duration-300 text-lg`}
                  placeholder="your@email.com"
                />

                <input
                  type="text"
                  name="business"
                  required
                  value={formData.business}
                  onChange={handleInputChange}
                  className={`w-full px-6 py-4 rounded-xl border backdrop-blur-sm ${colors.input} focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-all duration-300 text-lg`}
                  placeholder="Company Name"
                />

                <Link
                  to="/consultation"
                  className={`w-full px-8 py-5 rounded-xl font-semibold text-xl ${colors.button} transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 group`}
                >
                  Get Started Today
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </Link>
              </form>

              <p className={`text-sm ${colors.text} opacity-70 text-center mt-4`}>
                No spam. Unsubscribe anytime. Your data is secure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadCaptureSection;