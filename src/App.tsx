import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import HomePage from './pages/HomePage';
import ConsultationPage from './pages/ConsultationPage';

const AppContent: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/consultation" element={<ConsultationPage />} />
    </Routes>
  );
};

function App() {
  // Enhanced loading screen removal with error handling
  React.useEffect(() => {
    const removeLoadingScreens = () => {
      try {
        const loadingElements = document.querySelectorAll('.loading');
        loadingElements.forEach(el => {
          if (el && el.parentNode) {
            el.parentNode.removeChild(el);
          }
        });
        
        // Also remove any loading-related classes from body
        document.body.classList.remove('loading');
        
        // Ensure the app is visible
        const appElement = document.getElementById('root');
        if (appElement) {
          appElement.style.visibility = 'visible';
          appElement.style.opacity = '1';
        }
      } catch (error) {
        console.warn('Error removing loading screen:', error);
      }
    };

    // Remove immediately
    removeLoadingScreens();
    
    // Additional cleanup after a short delay
    const timeoutId = setTimeout(removeLoadingScreens, 500);
    
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;