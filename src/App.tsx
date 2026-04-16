import { useEffect } from 'react';
import './App.css';

// Components
import Navigation from '@/components/Navigation';
import WatermarkLogo from '@/components/WatermarkLogo';

// Sections
import HeroSection from '@/sections/HeroSection';
import StoryGenerator from '@/sections/StoryGenerator';
import FeaturesSection from '@/sections/FeaturesSection';
import StoriesSection from '@/sections/StoriesSection';
import PricingSection from '@/sections/PricingSection';
import FooterSection from '@/sections/FooterSection';

function App() {
  useEffect(() => {
    // Smooth scroll polyfill for older browsers
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#07070A]">
      {/* Global Overlays */}
      <div className="vignette-overlay" />
      <div className="grain-overlay" />
      
      {/* Watermark Logo - Rotates on each session */}
      <WatermarkLogo />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main className="relative">
        {/* Hero Section */}
        <HeroSection />
        
        {/* Story Generator - Interactive Section */}
        <StoryGenerator />
        
        {/* Features Section */}
        <FeaturesSection />
        
        {/* Sample Stories */}
        <StoriesSection />
        
        {/* Pricing Section */}
        <PricingSection />
        
        {/* Footer */}
        <FooterSection />
      </main>
    </div>
  );
}

export default App;