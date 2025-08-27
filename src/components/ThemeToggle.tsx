import React from 'react';
import { Moon, Sun, Zap } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle: React.FC = () => {
  const { theme, nextTheme } = useTheme();

  const getIcon = () => {
    switch (theme) {
      case 'dark':
        return <Moon className="w-5 h-5" />;
      case 'light':
        return <Sun className="w-5 h-5" />;
      case 'neon':
        return <Zap className="w-5 h-5" />;
    }
  };

  const getColors = () => {
    switch (theme) {
      case 'dark':
        return 'text-violet-400 bg-slate-800/50 border-violet-500/30 hover:bg-violet-500/10 hover:border-violet-400/50';
      case 'light':
        return 'text-indigo-600 bg-white/50 border-indigo-300/50 hover:bg-indigo-50 hover:border-indigo-400/70';
      case 'neon':
        return 'text-emerald-400 bg-black/50 border-emerald-400/40 hover:bg-emerald-500/10 hover:border-emerald-400/60';
    }
  };

  const getLabel = () => {
    switch (theme) {
      case 'dark':
        return 'Dark Mode';
      case 'light':
        return 'Light Mode';
      case 'neon':
        return 'Neon Mode';
    }
  };

  return (
    <button
      onClick={nextTheme}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-sm transition-all duration-300 hover:scale-105 ${getColors()}`}
      aria-label="Toggle theme"
    >
      {getIcon()}
      <span className="font-medium">{getLabel()}</span>
    </button>
  );
};

export default ThemeToggle;