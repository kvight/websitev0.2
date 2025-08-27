import React from 'react';
import { AlertTriangle, Clock, DollarSign, TrendingDown } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ProblemSection: React.FC = () => {
  const { theme } = useTheme();

  const getThemeColors = () => {
    switch (theme) {
      case 'dark':
        return {
          text: 'text-white',
          accent: 'text-violet-400',
          card: 'bg-slate-900/60 border-violet-500/20',
          icon: 'text-red-400',
          stat: 'text-red-300'
        };
      case 'light':
        return {
          text: 'text-slate-900',
          accent: 'text-indigo-600',
          card: 'bg-white/80 border-indigo-200/50',
          icon: 'text-red-500',
          stat: 'text-red-600'
        };
      case 'neon':
        return {
          text: 'text-white',
          accent: 'text-emerald-400',
          card: 'bg-black/70 border-emerald-400/30',
          icon: 'text-red-400',
          stat: 'text-red-300'
        };
    }
  };

  const colors = getThemeColors();

  const problems = [
    {
      icon: <Clock className="w-16 h-16" />,
      title: "Customers Waiting Too Long",
      description: "Slow response times frustrate customers and drive them to competitors.",
      stat: "30% of potential sales lost",
      impact: "due to poor customer support"
    },
    {
      icon: <AlertTriangle className="w-16 h-16" />,
      title: "Messy, Disconnected CRMs",
      description: "Manual data entry and system disconnects waste valuable time and create errors.",
      stat: "15+ hours wasted weekly",
      impact: "on manual CRM tasks and errors"
    },
    {
      icon: <DollarSign className="w-16 h-16" />,
      title: "Missed Appointments",
      description: "Poor scheduling and no-shows directly impact your bottom line revenue.",
      stat: "10-15% monthly revenue lost",
      impact: "from missed appointments"
    }
  ];

  return (
    <section className="relative py-24 px-4 z-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-6xl font-bold ${colors.text} mb-6`}>
            Your Business is{' '}
            <span className={`${colors.icon}`}>Bleeding Money</span>
          </h2>
          <p className={`text-xl md:text-2xl ${colors.text} opacity-90 max-w-4xl mx-auto leading-relaxed`}>
            Every minute your systems aren't automated, you're losing customers, revenue, and competitive advantage.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className={`p-8 rounded-2xl border backdrop-blur-sm ${colors.card} hover:scale-105 transition-all duration-300 text-center group`}
            >
              <div className={`${colors.icon} mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300`}>
                {problem.icon}
              </div>
              
              <h3 className={`text-2xl font-bold ${colors.text} mb-4`}>
                {problem.title}
              </h3>
              
              <p className={`${colors.text} opacity-90 mb-6 leading-relaxed`}>
                {problem.description}
              </p>
              
              <div className={`text-3xl font-bold ${colors.stat} mb-2`}>
                {problem.stat}
              </div>
              <div className={`text-sm ${colors.text} opacity-70`}>
                {problem.impact}
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center p-12 rounded-2xl border backdrop-blur-sm ${colors.card}`}>
          <TrendingDown className={`w-16 h-16 ${colors.icon} mx-auto mb-6`} />
          <h3 className={`text-3xl md:text-4xl font-bold ${colors.text} mb-6`}>
            The Cost of Inaction is{' '}
            <span className={colors.accent}>Growing Daily</span>
          </h3>
          <p className={`text-xl ${colors.text} opacity-90 max-w-4xl mx-auto leading-relaxed`}>
            While you're manually handling these tasks, your competitors are scaling with AI automation. 
            Every day you wait is another day of lost revenue and missed opportunities.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;