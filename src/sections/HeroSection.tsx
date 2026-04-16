import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    // Trigger entrance animation after mount
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleStart = () => {
    const generatorSection = document.querySelector('#generator');
    if (generatorSection) {
      generatorSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={sectionRef}
      className="phantom-section pinned-section relative flex items-center justify-center"
      id="hero"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/backgrounds/hero_night_road.jpg" 
          alt="" 
          className="section-bg"
        />
        <div className="lavender-tint" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07070A]/60 via-transparent to-[#07070A]/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-24">
        <div className="max-w-6xl mx-auto">
          {/* Headline */}
          <div 
            className={`perspective-1000 transition-all duration-1000 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-[#F4F2FF] leading-[0.95] tracking-tight max-w-4xl">
              WRITE THE STORY
              <br />
              <span className="text-[#B6A6FF]">ONLY YOU</span> CAN TELL
            </h1>
          </div>

          {/* Subheadline */}
          <p 
            className={`mt-6 md:mt-8 text-base md:text-lg lg:text-xl text-[#A7A2B6] max-w-xl transition-all duration-1000 delay-200 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            An AI-powered engine that turns a single line into a world—
            chapters, characters, and momentum.
          </p>

          {/* Input Section */}
          <div 
            className={`mt-12 md:mt-16 transition-all duration-1000 delay-400 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="phantom-label block mb-4 text-center md:text-left">
              WHAT DO YOU WANT TO WRITE?
            </span>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-2xl">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="A noir detective novel set in a flooded city..."
                  className="phantom-input w-full pr-4"
                  onKeyDown={(e) => e.key === 'Enter' && handleStart()}
                />
              </div>
              <button 
                onClick={handleStart}
                className="phantom-btn-primary flex items-center justify-center gap-2 whitespace-nowrap"
              >
                Start
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Stats or Trust Indicators */}
          <div 
            className={`mt-12 md:mt-16 flex flex-wrap gap-8 md:gap-12 transition-all duration-1000 delay-600 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div>
              <div className="text-2xl md:text-3xl font-bold text-[#B6A6FF]">10K+</div>
              <div className="text-sm text-[#A7A2B6]">Stories Generated</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-[#B6A6FF]">50M+</div>
              <div className="text-sm text-[#A7A2B6]">Words Written</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold text-[#B6A6FF]">4.9</div>
              <div className="text-sm text-[#A7A2B6]">User Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-700 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-[#A7A2B6] font-mono uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-[#B6A6FF] to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;