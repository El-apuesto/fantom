import { useState, useRef } from 'react';
import { ArrowRight, ArrowLeft, Sparkles, BookOpen, User, AlertTriangle, Settings } from 'lucide-react';

interface StoryData {
  concept: string;
  genre: string;
  tone: string;
  protagonist: string;
  conflict: string;
  length: 'short' | 'medium' | 'long';
}

const StoryGenerator = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [storyData, setStoryData] = useState<StoryData>({
    concept: '',
    genre: '',
    tone: '',
    protagonist: '',
    conflict: '',
    length: 'medium',
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const steps = [
    {
      id: 'concept',
      title: 'WHAT DO YOU WANT TO WRITE?',
      subtitle: 'Start with a spark—an idea, a scene, or a question.',
      placeholder: 'A noir detective novel set in a flooded city...',
      icon: Sparkles,
      bg: '/backgrounds/hero_night_road.jpg',
    },
    {
      id: 'genre',
      title: 'PICK A WORLD',
      subtitle: 'Cyberpunk, gothic, contemporary, or something stranger—set the stage.',
      placeholder: 'Cyber-noir metropolis, 2089...',
      icon: BookOpen,
      bg: '/backgrounds/neon_city_street.jpg',
    },
    {
      id: 'tone',
      title: 'SET THE MOOD',
      subtitle: 'Whimsical, tense, romantic, or melancholic—choose the emotional weather.',
      placeholder: 'Tense, with moments of strange beauty...',
      icon: Settings,
      bg: '/backgrounds/mist_forest_path.jpg',
    },
    {
      id: 'protagonist',
      title: 'MEET YOUR PROTAGONIST',
      subtitle: 'Give them a name, a flaw, a secret—or let the AI invent one.',
      placeholder: 'A retired forger who only lies on Tuesdays...',
      icon: User,
      bg: '/backgrounds/desert_road_haze.jpg',
    },
    {
      id: 'conflict',
      title: 'WHAT GOES WRONG?',
      subtitle: 'A mystery, a chase, a betrayal—add the engine that drives the plot.',
      placeholder: 'A package arrives with no return address...',
      icon: AlertTriangle,
      bg: '/backgrounds/rain_car_windshield.jpg',
    },
    {
      id: 'length',
      title: 'CHOOSE A LENGTH',
      subtitle: 'Short prototype or long-form manuscript—export when you\'re ready.',
      placeholder: '',
      icon: Sparkles,
      bg: '/backgrounds/moon_road_trees.jpg',
    },
  ];

  const lengthOptions = [
    { value: 'short' as const, label: 'Short', description: '~2,000 words', credits: 2 },
    { value: 'medium' as const, label: 'Medium', description: '~8,000 words', credits: 5 },
    { value: 'long' as const, label: 'Long', description: '~20,000 words', credits: 10 },
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleGenerate();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate generation
    setTimeout(() => {
      setIsGenerating(false);
      alert('Story generation started! In the full app, this would create your story.');
    }, 2000);
  };

  const updateStoryData = (field: keyof StoryData, value: string) => {
    setStoryData(prev => ({ ...prev, [field]: value }));
  };

  const currentStepData = steps[currentStep];
  const Icon = currentStepData.icon;

  return (
    <section 
      ref={sectionRef}
      id="generator"
      className="phantom-section pinned-section relative flex items-center justify-center"
    >
      {/* Dynamic Background */}
      <div className="absolute inset-0 transition-all duration-700">
        {steps.map((step, index) => (
          <div 
            key={step.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === currentStep ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img src={step.bg} alt="" className="section-bg" />
            <div className="lavender-tint" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#07070A]/70 via-[#07070A]/40 to-[#07070A]/80" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-24">
        <div className="max-w-3xl mx-auto text-center">
          {/* Progress Indicator */}
          <div className="flex justify-center gap-2 mb-8">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`h-1 rounded-full transition-all duration-300 ${
                  index <= currentStep 
                    ? 'w-8 bg-[#B6A6FF]' 
                    : 'w-4 bg-[rgba(244,242,255,0.2)]'
                }`}
              />
            ))}
          </div>

          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[rgba(182,166,255,0.15)] border border-[rgba(182,166,255,0.3)] mb-6">
            <Icon className="w-8 h-8 text-[#B6A6FF]" />
          </div>

          {/* Title */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F4F2FF] mb-4">
            {currentStepData.title}
          </h2>

          {/* Subtitle */}
          <p className="text-base md:text-lg text-[#A7A2B6] mb-8 max-w-xl mx-auto">
            {currentStepData.subtitle}
          </p>

          {/* Input or Options */}
          {currentStepData.id === 'length' ? (
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              {lengthOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => updateStoryData('length', option.value)}
                  className={`phantom-card p-6 text-left transition-all duration-300 hover:scale-105 ${
                    storyData.length === option.value 
                      ? 'border-[#B6A6FF] bg-[rgba(182,166,255,0.1)]' 
                      : ''
                  }`}
                >
                  <div className="text-lg font-semibold text-[#F4F2FF]">{option.label}</div>
                  <div className="text-sm text-[#A7A2B6]">{option.description}</div>
                  <div className="mt-2 text-xs text-[#B6A6FF] font-mono">{option.credits} credits</div>
                </button>
              ))}
            </div>
          ) : (
            <div className="max-w-xl mx-auto mb-8">
              <input
                type="text"
                value={storyData[currentStepData.id as keyof StoryData] as string}
                onChange={(e) => updateStoryData(currentStepData.id as keyof StoryData, e.target.value)}
                placeholder={currentStepData.placeholder}
                className="phantom-input w-full text-center"
                onKeyDown={(e) => e.key === 'Enter' && handleNext()}
              />
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4">
            {currentStep > 0 && (
              <button
                onClick={handleBack}
                className="phantom-btn-ghost flex items-center gap-2"
              >
                <ArrowLeft className="w-5 h-5" />
                Back
              </button>
            )}
            <button
              onClick={handleNext}
              disabled={currentStepData.id !== 'length' && !storyData[currentStepData.id as keyof StoryData]}
              className="phantom-btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentStep === steps.length - 1 ? (
                isGenerating ? (
                  <>
                    <div className="w-5 h-5 border-2 border-[#07070A] border-t-transparent rounded-full animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Generate Story
                  </>
                )
              ) : (
                <>
                  Next
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoryGenerator;