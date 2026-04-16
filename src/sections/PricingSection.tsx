import { useEffect, useRef, useState } from 'react';
import { Check, Sparkles, Zap, Crown } from 'lucide-react';

const pricingPlans = [
  {
    name: 'Starter',
    description: 'Perfect for trying out Fantom.ink',
    credits: 10,
    price: 10,
    icon: Sparkles,
    popular: false,
    features: [
      '10 story credits',
      '~20,000 words total',
      'All genres available',
      'TXT export',
      'Email support',
    ],
  },
  {
    name: 'Writer',
    description: 'Best for regular storytellers',
    credits: 50,
    price: 40,
    icon: Zap,
    popular: true,
    features: [
      '50 story credits',
      '~100,000 words total',
      'All genres available',
      'TXT & PDF export',
      'Priority support',
      'Character profiles',
    ],
  },
  {
    name: 'Novelist',
    description: 'For serious writers & authors',
    credits: 100,
    price: 75,
    icon: Crown,
    popular: false,
    features: [
      '100 story credits',
      '~200,000 words total',
      'All genres available',
      'All export formats',
      'Priority support',
      'Character profiles',
      'Story outlines',
      'Beta features access',
    ],
  },
];

const PricingSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="pricing"
      className="phantom-section relative py-24 md:py-32"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#07070A]">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[rgba(182,166,255,0.05)] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[rgba(182,166,255,0.03)] rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 md:px-12 lg:px-24">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 md:mb-20">
            <span className="phantom-label block mb-4">PRICING</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F4F2FF] mb-6">
              Simple, Transparent
              <br />
              <span className="text-[#B6A6FF]">Pricing</span>
            </h2>
            <p className="text-base md:text-lg text-[#A7A2B6] max-w-2xl mx-auto">
              Pay for what you use. No subscriptions, no hidden fees. 
              Each credit generates one chapter of your story.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {pricingPlans.map((plan, index) => {
              const Icon = plan.icon;
              const delay = index * 150;
              
              return (
                <div
                  key={plan.name}
                  className={`relative transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                  }`}
                  style={{ transitionDelay: `${delay}ms` }}
                >
                  {/* Popular Badge */}
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                      <span className="px-4 py-1.5 rounded-full bg-[#B6A6FF] text-[#07070A] text-xs font-bold uppercase tracking-wider">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div 
                    className={`phantom-card h-full ${
                      plan.popular 
                        ? 'border-[rgba(182,166,255,0.4)] bg-[rgba(182,166,255,0.08)]' 
                        : ''
                    }`}
                  >
                    {/* Plan Header */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        plan.popular ? 'bg-[#B6A6FF]' : 'bg-[rgba(182,166,255,0.15)]'
                      }`}>
                        <Icon className={`w-5 h-5 ${plan.popular ? 'text-[#07070A]' : 'text-[#B6A6FF]'}`} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-[#F4F2FF]">{plan.name}</h3>
                      </div>
                    </div>

                    <p className="text-sm text-[#A7A2B6] mb-6">
                      {plan.description}
                    </p>

                    {/* Price */}
                    <div className="mb-6">
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-[#F4F2FF]">${plan.price}</span>
                      </div>
                      <div className="text-sm text-[#A7A2B6]">
                        for {plan.credits} credits
                      </div>
                    </div>

                    {/* CTA Button */}
                    <button 
                      className={`w-full py-3 rounded-full font-semibold transition-all duration-300 mb-6 ${
                        plan.popular
                          ? 'bg-[#B6A6FF] text-[#07070A] hover:shadow-[0_0_30px_rgba(182,166,255,0.4)]'
                          : 'border border-[rgba(244,242,255,0.18)] text-[#F4F2FF] hover:bg-[rgba(244,242,255,0.08)]'
                      }`}
                    >
                      Get Started
                    </button>

                    {/* Features */}
                    <ul className="space-y-3">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-[#B6A6FF] flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-[#A7A2B6]">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Credit Explanation */}
          <div className="mt-16 text-center">
            <p className="text-sm text-[#A7A2B6]">
              <span className="text-[#B6A6FF] font-semibold">1 credit = 1 chapter</span> • 
              Each chapter is approximately 2,000 words • 
              Credits never expire
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;