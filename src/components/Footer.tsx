import React, { useState } from 'react';
import { 
  Sparkles, 
  Mail, 
  ShieldCheck, 
  Heart, 
  ArrowRight, 
  Check, 
  Lock,
  Instagram,
  Facebook,
  Share2,
  ExternalLink
} from 'lucide-react';
import { ProductCategory } from '../types';

interface FooterProps {
  onSelectCategory: (category: ProductCategory | 'All') => void;
  onOpenCare: () => void;
  onOpenStyle: () => void;
  onOpenAccount: () => void;
  onOpenAdmin: () => void;
  onOpenQuiz: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onOpenCare,
  onOpenStyle,
  onOpenAccount,
  onOpenAdmin,
  onOpenQuiz,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  const categories: (ProductCategory | 'All')[] = [
    'All',
    'Earrings',
    'Necklaces',
    'Rings',
    'Bracelets',
    'Chains',
    'Sets',
  ];

  return (
    <footer className="bg-[#4A0D17] text-[#EDE4DA] pt-16 pb-12 border-t-4 border-[#C59B27]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Banner */}
        <div className="bg-[#59101C] rounded-3xl p-6 sm:p-10 mb-14 border border-[#7E192B] shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-md text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-[#E5B869] text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles size={14} />
              <span>GVE Insiders Club</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-1">
              Enjoy 10% Off Your First Order
            </h3>
            <p className="text-xs text-[#E7D6CB] leading-relaxed">
              Subscribe to unlock drop alerts, styling secret guides, and your welcome discount voucher: <strong className="text-[#E5B869]">GVEFIRST10</strong>.
            </p>
          </div>

          <div className="w-full md:w-auto">
            {subscribed ? (
              <div className="p-3 bg-emerald-900/60 text-emerald-200 border border-emerald-500/40 rounded-2xl text-xs font-semibold flex items-center gap-2">
                <Check size={16} /> Welcome to GVE Insiders! Use code GVEFIRST10 at checkout.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2 w-full max-w-md">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="px-4 py-3 bg-white/10 border border-white/20 rounded-2xl text-xs text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#E5B869] flex-1"
                />
                <button
                  type="submit"
                  className="px-5 py-3 bg-[#C59B27] hover:bg-[#D4A936] text-[#4A0D17] font-bold text-xs uppercase tracking-wider rounded-2xl transition flex items-center gap-1.5 cursor-pointer shrink-0 shadow-sm"
                >
                  <span>Join</span>
                  <ArrowRight size={14} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Multi-Column Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-14 text-xs">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#C59B27] text-[#4A0D17] flex items-center justify-center font-bold text-xs font-serif shadow-xs">
                GVE
              </div>
              <span className="font-serif text-2xl font-bold tracking-widest text-white">
                GVE JEWELLS
              </span>
            </div>

            <p className="text-[#DAC5B8] leading-relaxed text-xs pr-4">
              India's premier everyday anti-tarnish jewellery destination. Engineered with 18K vacuum PVD plating over 316L surgical stainless steel for shower-safe, sweatproof, skin-friendly confidence.
            </p>

            <div className="space-y-1 text-[#E7D6CB]">
              <p>
                <strong>Email:</strong>{' '}
                <a href="mailto:gaurangisharmaa4@gmail.com" className="hover:text-[#E5B869] underline">
                  gaurangisharmaa4@gmail.com
                </a>
              </p>
              <p>
                <strong>WhatsApp Concierge:</strong>{' '}
                <a href="https://wa.me/919821044520" target="_blank" rel="noopener noreferrer" className="hover:text-[#E5B869] underline">
                  +91 98210 44520
                </a>
              </p>
              <p>Mon–Sat, 10:00 AM – 7:00 PM IST</p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#C59B27] hover:text-[#4A0D17] flex items-center justify-center transition"
                title="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#C59B27] hover:text-[#4A0D17] flex items-center justify-center transition"
                title="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#C59B27] hover:text-[#4A0D17] flex items-center justify-center transition"
                title="Pinterest"
              >
                <Share2 size={16} />
              </a>
            </div>
          </div>

          {/* Col 2: Shop Categories */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-white uppercase tracking-wider">
              Explore Jewellery
            </h4>
            <ul className="space-y-2 text-[#DAC5B8]">
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => onSelectCategory(cat)}
                    className="hover:text-[#E5B869] transition cursor-pointer"
                  >
                    {cat === 'All' ? 'All Jewellery' : cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Experience & Care */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-white uppercase tracking-wider">
              Style & Care
            </h4>
            <ul className="space-y-2 text-[#DAC5B8]">
              <li>
                <button onClick={onOpenQuiz} className="hover:text-[#E5B869] transition cursor-pointer flex items-center gap-1">
                  <span>Jewellery Match Quiz</span>
                  <Sparkles size={11} className="text-[#C59B27]" />
                </button>
              </li>
              <li>
                <button onClick={onOpenCare} className="hover:text-[#E5B869] transition cursor-pointer">
                  Jewellery Care Guide
                </button>
              </li>
              <li>
                <button onClick={onOpenStyle} className="hover:text-[#E5B869] transition cursor-pointer">
                  Layering & Style Guide
                </button>
              </li>
              <li>
                <a href="#faq-section" className="hover:text-[#E5B869] transition">
                  Anti-Tarnish FAQ
                </a>
              </li>
              <li>
                <button onClick={onOpenAccount} className="hover:text-[#E5B869] transition cursor-pointer">
                  Track My Order
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Trust & Portal */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-white uppercase tracking-wider">
              Assurance & Admin
            </h4>
            <ul className="space-y-2 text-[#DAC5B8]">
              <li>
                <a href="#about-section" className="hover:text-[#E5B869] transition">
                  About GVE Jewells
                </a>
              </li>
              <li>
                <a href="#contact-section" className="hover:text-[#E5B869] transition">
                  Contact Support Desk
                </a>
              </li>
              <li>
                <span className="text-[#E7D6CB]">Free Shipping over ₹799</span>
              </li>
              <li>
                <span className="text-[#E7D6CB]">7-Day Doorstep Exchange</span>
              </li>
              <li className="pt-2">
                <button
                  onClick={onOpenAdmin}
                  className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-[#C59B27] hover:text-[#4A0D17] text-white transition flex items-center gap-1.5 font-semibold text-[11px] cursor-pointer"
                >
                  <Lock size={12} />
                  <span>Admin Store Portal</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#DAC5B8]">
          <p>© {new Date().getFullYear()} GVE Jewells. All rights reserved. Made for everyday Indian elegance.</p>
          
          <div className="flex items-center gap-4 flex-wrap">
            <span>UPI • Google Pay • PhonePe</span>
            <span>•</span>
            <span>Visa • Mastercard • RuPay</span>
            <span>•</span>
            <span>Cash on Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
