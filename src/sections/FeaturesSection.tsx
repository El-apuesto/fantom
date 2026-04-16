import { useEffect, useRef, useState } from 'react';
import { 
  Sparkles, 
  BookOpen, 
  Users, 
  Zap, 
  Download, 
  Shield,
  Clock,
  Globe
} from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'AI-Powered Creativity',
    description: 'Advanced language models that understand narrative structure, character development, and emotional arcs.',
  },
  {
    icon: BookOpen,
    title: 'Multi-Chapter Stories',
    description: 'Generate coherent long-form narratives with consistent characters and plot progression across chapters.',
  },
  {
    icon: Users,
    title: 'Character Development',
    description: 'Create complex characters with backstories, motivations, and realistic dialogue patterns.',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Generate thousands of words in minutes, not hours. Perfect for tight deadlines.',
  },
  {
    icon: Download,
    title: 'Multiple Formats',
    description: 'Export your stories as TXT, PDF, or DOCX. Ready for editing or publishing.',
  },
  {
    icon: Shield,
    title: 'You Own Everything',
    description: 'Full commercial rights to all generated content. Your stories, your intellectual property.',
  },
  {
    icon: Clock,
    title: '24/7 Availability',
    description: 'Write whenever inspiration strikes. Our AI never sleeps.',
  },
  {
    icon: Globe,
    title: 'Multiple Genres',
    description: 'From sci-fi to romance, horror to comedy—explore any genre you can imagine.',
  },
];

const FeaturesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = parseInt(entry.target.getAttribute('data-index') || '0');
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );

    const items = sectionRef.current?.querySelectorAll('.feature-card');
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="about"
      className="phantom-section relative py-24 md:py-32"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#07070A]">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(182,166,255,0.03)] to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 md:px-12 lg:px-24">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 md:mb-20">
            <span className="phantom-label block mb-4">FEATURES</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F4F2FF] mb-6">
              Everything You Need to
              <br />
              <span className="text-[#B6A6FF]">Tell Your Story</span>
            </h2>
            <p className="text-base md:text-lg text-[#A7A2B6] max-w-2xl mx-auto">
              Fantom.ink combines cutting-edge AI with intuitive design to help writers 
              of all levels create compelling narratives.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isVisible = visibleItems.has(index);
              
              return (
                <div
                  key={feature.title}
                  data-index={index}
                  className={`feature-card phantom-card group hover:border-[rgba(182,166,255,0.3)] transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-[rgba(182,166,255,0.1)] border border-[rgba(182,166,255,0.2)] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6 text-[#B6A6FF]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#F4F2FF] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[#A7A2B6] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;