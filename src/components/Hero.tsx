import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Droplets, HeartHandshake, Truck } from 'lucide-react';

interface HeroProps {
  onShopNow: () => void;
  onExploreQuiz: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopNow, onExploreQuiz }) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#FAF7F2] to-[#F5EFEB] pt-4 pb-12 lg:pt-8 lg:pb-16 border-b border-[#EFE7DE]">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/4 w-96 h-96 bg-[#DFB945]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4 w-96 h-96 bg-[#7E192B]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF1E4] border border-[#E5C9A3] text-[#7E192B] text-xs font-semibold tracking-wider uppercase mb-5 shadow-2xs">
              <Sparkles size={13} className="text-[#C59B27]" />
              <span>Anti-Tarnish Everyday Fashion Jewellery</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#4A0D17] leading-[1.15] mb-4">
              Shine Longer. <br />
              <span className="italic font-normal text-[#7E192B]">Worry Less.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#5C453C] max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8">
              Discover stylish anti-tarnish jewellery engineered for your daily showers, rush hours, and festive celebrations. Crafted in surgical steel with 18K gold PVD finish.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-10">
              <button
                onClick={onShopNow}
                className="w-full sm:w-auto px-8 py-3.5 bg-[#6B1724] hover:bg-[#851C2D] text-white rounded-full font-medium text-sm tracking-wide shadow-md transition flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Shop Best Sellers</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreQuiz}
                className="w-full sm:w-auto px-7 py-3.5 bg-[#FAF1E4] hover:bg-[#F3E5D0] text-[#6B1724] border border-[#DFC4A0] rounded-full font-medium text-sm tracking-wide transition flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
              >
                <Sparkles size={16} className="text-[#C59B27]" />
                <span>Find Your Jewellery Quiz</span>
              </button>
            </div>

            {/* Micro Trust Proof */}
            <div className="pt-6 border-t border-[#E8DDD1] grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#FAF1E4] flex items-center justify-center text-[#7E192B] shrink-0">
                  <Droplets size={16} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#2D1A1E]">100% Waterproof</h4>
                  <p className="text-[11px] text-[#8C6D62]">Wear in shower & gym</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#FAF1E4] flex items-center justify-center text-[#7E192B] shrink-0">
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#2D1A1E]">Zero Green Skin</h4>
                  <p className="text-[11px] text-[#8C6D62]">Nickel-free & safe</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#FAF1E4] flex items-center justify-center text-[#7E192B] shrink-0">
                  <HeartHandshake size={16} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#2D1A1E]">18K PVD Plating</h4>
                  <p className="text-[11px] text-[#8C6D62]">10x longer lasting</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#FAF1E4] flex items-center justify-center text-[#7E192B] shrink-0">
                  <Truck size={16} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#2D1A1E]">Free Shipping</h4>
                  <p className="text-[11px] text-[#8C6D62]">Orders above ₹799</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative Frame */}
              <div className="absolute inset-0 border-2 border-[#C59B27]/40 rounded-3xl translate-x-3 translate-y-3 -z-0" />
              
              <div className="relative z-10 overflow-hidden rounded-3xl shadow-2xl aspect-[4/5] bg-[#E8DDD1]">
                <img
                  src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85"
                  alt="GVE Jewells 18K Anti-tarnish Gold Herringbone Chain"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />

                {/* Floating Tag 1: Anti-Tarnish Guarantee */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-2 rounded-2xl shadow-lg border border-[#EFE7DE] flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-[#6B1724] text-[#E5B869] flex items-center justify-center font-bold text-xs">
                    18K
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#8C6D62] font-semibold">PVD Vacuum Bonded</p>
                    <p className="text-xs font-bold text-[#2D1A1E]">Lifetime Color Lock</p>
                  </div>
                </div>

                {/* Floating Tag 2: Best Seller Spotlight */}
                <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-lg border border-[#EFE7DE] max-w-[210px]">
                  <div className="flex items-center gap-1 text-[#C59B27] text-xs mb-0.5">
                    ★★★★★ <span className="text-[10px] text-[#8C6D62]">(4.9/5)</span>
                  </div>
                  <p className="text-xs font-bold text-[#2D1A1E] truncate">Aurelia Herringbone Chain</p>
                  <p className="text-xs font-semibold text-[#7E192B]">₹799 <span className="text-[11px] line-through text-[#9F8C84] font-normal">₹1,299</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
