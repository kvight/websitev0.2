import React from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface FeatureModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: string;
}

const FeatureModal: React.FC<FeatureModalProps> = ({ isOpen, onClose, title, content }) => {
  const { theme } = useTheme();

  if (!isOpen) return null;

  const getThemeColors = () => {
    switch (theme) {
      case 'dark':
        return {
          overlay: 'bg-black/80',
          modal: 'bg-slate-900/95 border-violet-500/30',
          text: 'text-white',
          accent: 'text-violet-400',
          button: 'bg-violet-600 hover:bg-violet-500 text-white',
          closeButton: 'text-violet-400 hover:text-violet-300 hover:bg-violet-500/20'
        };
      case 'light':
        return {
          overlay: 'bg-black/60',
          modal: 'bg-white/95 border-indigo-200/50',
          text: 'text-slate-900',
          accent: 'text-indigo-600',
          button: 'bg-indigo-600 hover:bg-indigo-500 text-white',
          closeButton: 'text-indigo-600 hover:text-indigo-700 hover:bg-indigo-100'
        };
      case 'neon':
        return {
          overlay: 'bg-black/85',
          modal: 'bg-black/95 border-emerald-400/40',
          text: 'text-white',
          accent: 'text-emerald-400',
          button: 'bg-emerald-500 hover:bg-emerald-400 text-black',
          closeButton: 'text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/20'
        };
    }
  };

  const colors = getThemeColors();

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${colors.overlay} backdrop-blur-sm`}
      onClick={handleOverlayClick}
    >
      <div className={`relative max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl border backdrop-blur-sm ${colors.modal} shadow-2xl animate-in fade-in-0 zoom-in-95 duration-300`}>
        {/* Close button */}
        <button
          onClick={onClose}
          className={`absolute top-6 right-6 p-2 rounded-full transition-all duration-200 ${colors.closeButton} z-10`}
          aria-label="Close modal"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Modal content */}
        <div className="p-8 pt-16">
          <h2 className={`text-3xl md:text-4xl font-bold ${colors.text} mb-6 pr-12`}>
            {title}
          </h2>
          
          <div className={`${colors.text} opacity-90 text-lg leading-relaxed mb-8 space-y-4`}>
            {content.split('. ').map((sentence, index, array) => (
              <p key={index} className="text-lg leading-relaxed">
                {sentence}{index < array.length - 1 ? '.' : ''}
              </p>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/consultation"
              className={`px-8 py-4 rounded-xl font-semibold text-lg ${colors.button} transition-all duration-300 hover:scale-105 shadow-lg`}
            >
              Get Started Today
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureModal;