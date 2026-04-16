import { useState, useEffect } from 'react';
import { useLogoRotation } from '@/hooks/useLogoRotation';
import { Menu, X, Sparkles } from 'lucide-react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { currentLogo } = useLogoRotation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Stories', href: '#stories' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'About', href: '#about' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={`phantom-nav ${isScrolled ? 'scrolled' : ''}`}>
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a 
            href="#" 
            className="flex items-center gap-3 group"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="relative w-10 h-10 md:w-12 md:h-12">
              <img 
                src={currentLogo} 
                alt="Fantom.ink" 
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#B6A6FF] rounded-full opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />
            </div>
            <span className="text-xl md:text-2xl font-bold tracking-tight text-[#F4F2FF]">
              Fantom<span className="text-[#B6A6FF]">.ink</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="nav-link text-sm font-medium"
              >
                {link.label}
              </button>
            ))}
            <button 
              className="phantom-btn-primary flex items-center gap-2 text-sm py-2.5 px-5"
              onClick={() => scrollToSection('#generator')}
            >
              <Sparkles className="w-4 h-4" />
              Start Writing
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-[#F4F2FF] hover:text-[#B6A6FF] transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-[#07070A]/95 backdrop-blur-xl"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        
        {/* Menu Content */}
        <div className="relative h-full flex flex-col items-center justify-center gap-8">
          {/* Decorative Logo */}
          <div className="absolute top-24 left-1/2 -translate-x-1/2 w-24 h-24 opacity-20">
            <img src={currentLogo} alt="" className="w-full h-full object-contain animate-float" />
          </div>
          
          {navLinks.map((link, index) => (
            <button
              key={link.label}
              onClick={() => scrollToSection(link.href)}
              className="text-3xl font-bold text-[#F4F2FF] hover:text-[#B6A6FF] transition-all duration-300"
              style={{ 
                animationDelay: `${index * 100}ms`,
                opacity: isMobileMenuOpen ? 1 : 0,
                transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.5s ease ${index * 100}ms`
              }}
            >
              {link.label}
            </button>
          ))}
          
          <button 
            className="phantom-btn-primary flex items-center gap-2 mt-4"
            onClick={() => scrollToSection('#generator')}
            style={{ 
              opacity: isMobileMenuOpen ? 1 : 0,
              transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.5s ease 300ms'
            }}
          >
            <Sparkles className="w-5 h-5" />
            Start Writing
          </button>
        </div>
      </div>
    </>
  );
};

export default Navigation;