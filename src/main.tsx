import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';

// Enhanced loading screen removal with multiple fallbacks
const removeLoadingScreen = () => {
  const loadingElements = document.querySelectorAll('.loading');
  loadingElements.forEach(el => {
    if (el && el.parentNode) {
      el.parentNode.removeChild(el);
    }
  });
};

// Remove immediately
removeLoadingScreen();

// Fallback removal after DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', removeLoadingScreen);
} else {
  removeLoadingScreen();
}

// Final fallback
setTimeout(removeLoadingScreen, 100);

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  );
} else {
  console.error('Root element not found');
}