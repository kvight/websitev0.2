import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import Header from '../components/Header';
import MatrixBackground from '../components/MatrixBackground';
import CursorEffect from '../components/CursorEffect';
import HeroSection from '../components/HeroSection';
import ProblemSection from '../components/ProblemSection';
import FeaturesSection from '../components/FeaturesSection';
import ResultsSection from '../components/ResultsSection';
import Footer from '../components/Footer';
import ScrollIndicator from '../components/ScrollIndicator';

const HomePage: React.FC = () => {
  const { theme } = useTheme();
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const handleCursorMove = (x: number, y: number) => {
    setCursorPos({ x, y });
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Background Effects */}
      <MatrixBackground theme={theme} cursorX={cursorPos.x} cursorY={cursorPos.y} />
      <CursorEffect theme={theme} onCursorMove={handleCursorMove} />
      
      {/* Scroll Encouragement */}
      <ScrollIndicator />

      {/* Header */}
      <Header />

      {/* Main Content - Sales Funnel */}
      <main className="relative z-20">
        {/* Top of Funnel - Awareness */}
        <HeroSection />
        
        {/* Problem-Agitate-Solution */}
        <ProblemSection />
        
        {/* Solution Showcase */}
        <FeaturesSection />
        
        {/* Proof of ROI */}
        <ResultsSection />
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;