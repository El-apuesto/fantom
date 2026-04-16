import { useState } from 'react';
import { useLogoRotation } from '@/hooks/useLogoRotation';
import { 
  Send, 
  Twitter, 
  Github, 
  Mail,
  ChevronDown,
  Sparkles
} from 'lucide-react';

const faqs = [
  {
    question: 'Do I own what I generate?',
    answer: 'Absolutely. You retain full commercial rights to all content generated through Fantom.ink. Your stories are yours to publish, sell, or adapt however you wish.',
  },
  {
    question: 'Can I edit the output?',
    answer: 'Yes! All stories are exported in editable formats (TXT, PDF, DOCX). We encourage you to refine, expand, and personalize the AI-generated content.',
  },
  {
    question: 'What formats can I export?',
    answer: 'Depending on your plan, you can export as plain text (TXT), PDF document, or Microsoft Word (DOCX) format.',
  },
  {
    question: 'How long are the generated stories?',
    answer: 'Each credit generates approximately 2,000 words (one chapter). A 10-credit pack can produce around 20,000 words—roughly a novella.',
  },
];

const FooterSection = () => {
  const { currentLogo } = useLogoRotation();
  const [email, setEmail] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <footer className="phantom-section relative py-24 md:py-32 bg-[#07070A]">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[rgba(182,166,255,0.03)] rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 md:px-12 lg:px-24">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#F4F2FF] mb-4">
              Questions? We're Building in Public.
            </h2>
            <p className="text-base text-[#A7A2B6] max-w-xl mx-auto">
              Fantom.ink is an AI story engine for writers, game designers, and daydreamers. 
              Reach us at <a href="mailto:hello@fantom.ink" className="text-[#B6A6FF] hover:underline">hello@fantom.ink</a>
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="mb-16">
            <h3 className="text-sm font-mono uppercase tracking-widest text-[#A7A2B6] mb-6 text-center">
              Frequently Asked Questions
            </h3>
            <div className="space-y-0">
              {faqs.map((faq, index) => (
                <div key={index} className="faq-item">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="faq-question"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown 
                      className={`w-5 h-5 text-[#A7A2B6] transition-transform duration-300 ${
                        openFaq === index ? 'rotate-180' : ''
                      }`} 
                    />
                  </button>
                  <div 
                    className={`overflow-hidden transition-all duration-300 ${
                      openFaq === index ? 'max-h-40 opacity-100 mt-3' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-sm text-[#A7A2B6] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="phantom-card mb-16 text-center">
            <Sparkles className="w-8 h-8 text-[#B6A6FF] mx-auto mb-4" />
            <h3 className="text-xl font-bold text-[#F4F2FF] mb-2">
              Get Updates on New Features
            </h3>
            <p className="text-sm text-[#A7A2B6] mb-6">
              Be the first to know about new models, features, and writing tools.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="phantom-input flex-1 text-center sm:text-left"
                required
              />
              <button 
                type="submit"
                className="phantom-btn-primary flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Subscribe
              </button>
            </form>
            {isSubscribed && (
              <p className="mt-4 text-sm text-[#B6A6FF]">
                Thanks for subscribing! We'll be in touch.
              </p>
            )}
          </div>

          {/* Footer Bottom */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-[rgba(244,242,255,0.1)]">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10">
                <img src={currentLogo} alt="Fantom.ink" className="w-full h-full object-contain" />
              </div>
              <span className="text-lg font-bold text-[#F4F2FF]">
                Fantom<span className="text-[#B6A6FF]">.ink</span>
              </span>
            </div>

            {/* Links */}
            <div className="flex items-center gap-6 text-sm text-[#A7A2B6]">
              <a href="#" className="hover:text-[#F4F2FF] transition-colors">Privacy</a>
              <a href="#" className="hover:text-[#F4F2FF] transition-colors">Terms</a>
              <a href="#" className="hover:text-[#F4F2FF] transition-colors">Contact</a>
            </div>

            {/* Social */}
            <div className="flex items-center gap-4">
              <a 
                href="#" 
                className="w-10 h-10 rounded-full border border-[rgba(244,242,255,0.18)] flex items-center justify-center text-[#A7A2B6] hover:text-[#B6A6FF] hover:border-[#B6A6FF] transition-all"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full border border-[rgba(244,242,255,0.18)] flex items-center justify-center text-[#A7A2B6] hover:text-[#B6A6FF] hover:border-[#B6A6FF] transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a 
                href="mailto:hello@fantom.ink" 
                className="w-10 h-10 rounded-full border border-[rgba(244,242,255,0.18)] flex items-center justify-center text-[#A7A2B6] hover:text-[#B6A6FF] hover:border-[#B6A6FF] transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 text-center text-xs text-[#A7A2B6]">
            © {new Date().getFullYear()} Fantom.ink. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;