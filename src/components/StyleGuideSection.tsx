import React, { useState } from 'react';
import { Sparkles, ArrowRight, Check } from 'lucide-react';
import { STYLE_LOOKS } from '../data/styleAndCare';
import { Product } from '../types';

interface StyleGuideSectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const StyleGuideSection: React.FC<StyleGuideSectionProps> = ({
  products,
  onSelectProduct,
}) => {
  const [selectedLookId, setSelectedLookId] = useState(STYLE_LOOKS[0].id);
  const activeLook = STYLE_LOOKS.find((l) => l.id === selectedLookId) || STYLE_LOOKS[0];

  const featuredProducts = products.filter((p) =>
    activeLook.featuredProductIds.includes(p.id)
  );

  return (
    <section id="style-section" className="py-16 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FAF1E4] border border-[#E5C9A3] text-[#7E192B] text-xs font-semibold tracking-wider uppercase mb-3">
            <Sparkles size={13} className="text-[#C59B27]" />
            <span>Curated Style Dossier</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#4A0D17] tracking-tight">
            How to Style GVE Anti-Tarnish Jewellery
          </h2>
          <p className="text-sm text-[#5C453C] mt-2">
            Elevate your everyday wardrobe — from classic denim to handwoven sarees.
          </p>
        </div>

        {/* Look Tabs */}
        <div className="flex overflow-x-auto gap-2.5 pb-2 mb-8 justify-start sm:justify-center">
          {STYLE_LOOKS.map((look) => (
            <button
              key={look.id}
              onClick={() => setSelectedLookId(look.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer shrink-0 ${
                selectedLookId === look.id
                  ? 'bg-[#6B1724] text-white shadow-xs'
                  : 'bg-white border border-[#EDE4DA] text-[#53101B] hover:bg-[#FAF1E4]'
              }`}
            >
              {look.title.split('&')[0]}
            </button>
          ))}
        </div>

        {/* Active Style Feature */}
        <div className="bg-white rounded-3xl border border-[#EDE4DA] overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
          {/* Image */}
          <div className="lg:col-span-5 relative aspect-[4/5] sm:aspect-square lg:aspect-auto overflow-hidden bg-[#F5EFEB]">
            <img
              src={activeLook.image}
              alt={activeLook.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-bold text-[#7E192B] border border-[#EFE7DE]">
              {activeLook.outfitTag}
            </div>
          </div>

          {/* Style Editorial Details */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-bold text-[#8C6D62] uppercase tracking-widest block mb-1">
                {activeLook.subtitle}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A0D17] mb-3">
                {activeLook.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#5C453C] leading-relaxed mb-6">
                {activeLook.description}
              </p>

              {/* Styling Tips */}
              <div className="space-y-2.5 mb-6">
                <h4 className="text-xs font-bold text-[#53101B] uppercase tracking-wider">
                  Stylist's Layering Rules
                </h4>
                {activeLook.tips.map((tip, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-[#5C453C]">
                    <div className="w-4 h-4 rounded-full bg-[#FAF1E4] text-[#7E192B] flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">
                      ✓
                    </div>
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Pieces in this Look */}
            <div className="pt-6 border-t border-[#EDE4DA]">
              <h4 className="text-xs font-bold text-[#53101B] uppercase tracking-wider mb-3">
                Shop Pieces in this Look
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {featuredProducts.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => onSelectProduct(p)}
                    className="flex items-center gap-2.5 p-2 bg-[#FAF6F0] rounded-xl border border-[#EDE4DA] hover:border-[#7E192B] transition text-left cursor-pointer group"
                  >
                    <img src={p.images.front} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#2D1A1E] truncate group-hover:text-[#7E192B]">
                        {p.name}
                      </p>
                      <p className="text-[11px] font-bold text-[#7E192B]">₹{p.price}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
