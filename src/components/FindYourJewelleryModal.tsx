import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  RotateCcw, 
  Check, 
  ShoppingBag, 
  Heart,
  Bot,
  Send,
  Loader2
} from 'lucide-react';
import { Product, OccasionType, JewelleryStyle } from '../types';

interface FindYourJewelleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistProductIds: string[];
  onQuickView: (product: Product) => void;
}

export const FindYourJewelleryModal: React.FC<FindYourJewelleryModalProps> = ({
  isOpen,
  onClose,
  products,
  onAddToCart,
  onToggleWishlist,
  wishlistProductIds,
  onQuickView,
}) => {
  const [activeTab, setActiveTab] = useState<'quiz' | 'ai-advisor'>('quiz');
  
  // Quiz Steps State
  const [step, setStep] = useState<number>(1);
  const [selectedOccasion, setSelectedOccasion] = useState<OccasionType | ''>('');
  const [selectedStyle, setSelectedStyle] = useState<JewelleryStyle | ''>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedBudget, setSelectedBudget] = useState<string>('');

  // AI Advisor State
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiMessages, setAiMessages] = useState<Array<{ sender: 'user' | 'assistant'; text: string; recommendedIds?: string[] }>>([
    {
      sender: 'assistant',
      text: 'Hello! I am your GVE Digital Jewellery Stylist. Tell me what outfit or occasion you are planning for (e.g. "I am wearing an oversized white linen shirt with high-waist jeans" or "Need minimal earrings for an 8-hour college day"), and I will curate your anti-tarnish stack!'
    }
  ]);
  const [isAiLoading, setIsAiLoading] = useState(false);

  if (!isOpen) return null;

  const occasions: { id: OccasionType; label: string; icon: string; desc: string }[] = [
    { id: 'Everyday', label: 'Everyday Casual', icon: '☕', desc: 'Lightweight & comfortable for daily wear' },
    { id: 'College', label: 'College & Campus', icon: '🎒', desc: 'Trendy, budget-friendly & durable' },
    { id: 'Office', label: 'Workplace & Office', icon: '💼', desc: 'Sleek, noise-free & boardroom-ready' },
    { id: 'Date Night', label: 'Romantic Date Night', icon: '🍷', desc: 'Sensual sparkle & delicate shimmer' },
    { id: 'Party', label: 'Cocktail & Party', icon: '🪩', desc: 'Statement links & light-catching facets' },
    { id: 'Wedding', label: 'Wedding Celebrations', icon: '✨', desc: 'Rich festive gold & kundan accents' },
    { id: 'Traditional', label: 'Traditional Festive', icon: '🪔', desc: 'Pooja & family festival elegance' },
    { id: 'Gifting', label: 'Special Gift', icon: '🎁', desc: 'Thoughtful symbols & velvet boxed pieces' },
  ];

  const styles: { id: JewelleryStyle; label: string; icon: string; desc: string }[] = [
    { id: 'Minimal', label: 'Minimal', icon: '◽', desc: 'Clean lines, understated and timeless' },
    { id: 'Elegant', label: 'Elegant', icon: '💎', desc: 'Sophisticated silhouettes & lustrous pearls' },
    { id: 'Trendy', label: 'Trendy', icon: '⚡', desc: 'Viral Instagram chains, croissants & spinners' },
    { id: 'Traditional', label: 'Traditional', icon: '👑', desc: 'Temple-inspired motifs & heritage charm' },
    { id: 'Statement', label: 'Statement', icon: '🔥', desc: 'Bold links, eye-catching focal points' },
    { id: 'Cute', label: 'Cute & Dainty', icon: '🌸', desc: 'Clovers, lucky amulets & whimsical charms' },
  ];

  const categories = [
    { id: 'Any', label: 'Any Jewellery', icon: '✨' },
    { id: 'Earrings', label: 'Earrings', icon: '👂' },
    { id: 'Necklaces', label: 'Necklaces', icon: '📿' },
    { id: 'Rings', label: 'Rings', icon: '💍' },
    { id: 'Bracelets', label: 'Bracelets & Bangles', icon: '💫' },
    { id: 'Chains', label: 'Chains & Chokers', icon: '⛓️' },
    { id: 'Sets', label: 'Jewellery Sets', icon: '📦' },
  ];

  const budgets = [
    { id: 'under-500', label: 'Under ₹500', desc: 'Pocket-friendly student favorites' },
    { id: '500-1000', label: '₹500 – ₹1,000', desc: 'Our most popular everyday pieces' },
    { id: '1000-1500', label: '₹1,000 – ₹1,500', desc: 'Elevated luxury PVD statement pieces' },
    { id: '1500-plus', label: '₹1,500+', desc: 'Complete sets & heirloom gifts' },
  ];

  // Filtering recommendation logic
  const getFilteredRecommendations = () => {
    let matches = products.filter(p => {
      // Occasion matching
      const matchOccasion = !selectedOccasion || p.occasions.includes(selectedOccasion as OccasionType);
      
      // Style matching
      const matchStyle = !selectedStyle || p.style === selectedStyle;

      // Category matching
      const matchCategory = !selectedCategory || selectedCategory === 'Any' || p.category === selectedCategory;

      // Budget matching
      let matchBudget = true;
      if (selectedBudget === 'under-500') matchBudget = p.price < 500;
      else if (selectedBudget === '500-1000') matchBudget = p.price >= 500 && p.price <= 1000;
      else if (selectedBudget === '1000-1500') matchBudget = p.price > 1000 && p.price <= 1500;
      else if (selectedBudget === '1500-plus') matchBudget = p.price > 1500;

      return matchOccasion && matchStyle && matchCategory && matchBudget;
    });

    // Fallback if super narrow filter returns 0 products
    if (matches.length === 0) {
      matches = products.filter(p => {
        const matchOccasion = !selectedOccasion || p.occasions.includes(selectedOccasion as OccasionType);
        const matchStyle = !selectedStyle || p.style === selectedStyle;
        return matchOccasion || matchStyle;
      });
    }

    return matches.slice(0, 4);
  };

  const resetQuiz = () => {
    setStep(1);
    setSelectedOccasion('');
    setSelectedStyle('');
    setSelectedCategory('');
    setSelectedBudget('');
  };

  // Simulated smart styling advisor response
  const handleAskAdvisor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuestion.trim() || isAiLoading) return;

    const userText = aiQuestion.trim();
    setAiMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setAiQuestion('');
    setIsAiLoading(true);

    setTimeout(() => {
      let reply = '';
      let recommendedIds: string[] = [];

      const lower = userText.toLowerCase();
      if (lower.includes('saree') || lower.includes('traditional') || lower.includes('wedding') || lower.includes('lehenga')) {
        reply = 'For traditional Indian sarees and festive wear, high-contrast gold creates an ethereal glow. Pair our Maya Temple Kundan Set if you want a complete neck-and-ear balance, or the Vesper Starburst Drop Earrings if you prefer an unencumbered neckline with glowing candlelight facets!';
        recommendedIds = ['gve-p6', 'gve-p9'];
      } else if (lower.includes('office') || lower.includes('work') || lower.includes('shirt') || lower.includes('formal')) {
        reply = 'For office wear, understated sophistication is key. The Sleek Zenith Roman Bangle sits flush on your wrist without clacking on keyboards, and our Aurelia Herringbone Chain peeks cleanly through tailored blazer collars!';
        recommendedIds = ['gve-p7', 'gve-p1'];
      } else if (lower.includes('college') || lower.includes('jeans') || lower.includes('casual') || lower.includes('daily')) {
        reply = 'For everyday college wear, you want 100% waterproof pieces that survive sudden rain and gym sessions. The Amara Dainty Evil Eye Pendant provides good luck protection, paired with our Celeste Roman Spinner Ring!';
        recommendedIds = ['gve-p10', 'gve-p3', 'gve-p8'];
      } else {
        reply = 'To achieve a modern anti-tarnish look, combine a flat 3mm herringbone chain with a sculptural statement like the Paperclip toggle or Croissant dome ring. Both are 18K gold PVD coated so you never have to remove them!';
        recommendedIds = ['gve-p1', 'gve-p4', 'gve-p8'];
      }

      setAiMessages(prev => [...prev, { sender: 'assistant', text: reply, recommendedIds }]);
      setIsAiLoading(false);
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#FFFDF9] rounded-3xl shadow-2xl border border-[#EDE4DA] overflow-hidden my-auto flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#EFE7DE] flex items-center justify-between bg-[#FAF6F0]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#FAF1E4] border border-[#E5C9A3] flex items-center justify-center text-[#7E192B]">
              <Sparkles size={16} />
            </div>
            <div>
              <h2 className="text-base font-serif font-bold text-[#53101B]">
                Find Your Jewellery Studio
              </h2>
              <p className="text-[11px] text-[#8C6D62]">
                Personalized anti-tarnish recommendation engine
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex bg-[#EFE6DF] p-1 rounded-full text-xs font-semibold">
              <button
                onClick={() => setActiveTab('quiz')}
                className={`px-3 py-1 rounded-full transition cursor-pointer ${
                  activeTab === 'quiz' ? 'bg-[#53101B] text-white shadow-xs' : 'text-[#6C4A3E]'
                }`}
              >
                4-Step Quiz
              </button>
              <button
                onClick={() => setActiveTab('ai-advisor')}
                className={`px-3 py-1 rounded-full transition cursor-pointer flex items-center gap-1 ${
                  activeTab === 'ai-advisor' ? 'bg-[#53101B] text-white shadow-xs' : 'text-[#6C4A3E]'
                }`}
              >
                <Bot size={13} />
                <span>Styling Assistant</span>
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-[#8C6D62] hover:bg-[#EFE6DF] hover:text-[#53101B] transition cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto flex-1">
          {activeTab === 'quiz' ? (
            <div>
              {/* Progress Indicator */}
              {step <= 4 && (
                <div className="mb-6">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#8C6D62] mb-2">
                    <span>Step {step} of 4</span>
                    <span>
                      {step === 1 && 'Choose Your Occasion'}
                      {step === 2 && 'Choose Your Style'}
                      {step === 3 && 'Choose Jewellery Type'}
                      {step === 4 && 'Choose Your Budget'}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-[#EFE6DF] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#7E192B] transition-all duration-300 rounded-full"
                      style={{ width: `${(step / 4) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              {/* STEP 1: Occasion */}
              {step === 1 && (
                <div>
                  <h3 className="text-xl font-serif font-bold text-[#4A0D17] mb-2">
                    Where will you be wearing your jewellery?
                  </h3>
                  <p className="text-xs text-[#7A6158] mb-5">
                    Select your primary occasion to filter durability and aesthetic tone.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {occasions.map((occ) => (
                      <button
                        key={occ.id}
                        onClick={() => {
                          setSelectedOccasion(occ.id);
                          setStep(2);
                        }}
                        className={`p-4 rounded-2xl border text-left transition flex items-start gap-3 cursor-pointer ${
                          selectedOccasion === occ.id
                            ? 'border-[#7E192B] bg-[#FAF1E4] shadow-xs'
                            : 'border-[#EDE4DA] bg-white hover:border-[#DFC4A0] hover:bg-[#FAF7F2]'
                        }`}
                      >
                        <span className="text-2xl">{occ.icon}</span>
                        <div>
                          <p className="text-sm font-bold text-[#2D1A1E]">{occ.label}</p>
                          <p className="text-xs text-[#8C6D62]">{occ.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 2: Style */}
              {step === 2 && (
                <div>
                  <h3 className="text-xl font-serif font-bold text-[#4A0D17] mb-2">
                    Which aesthetic best describes your vibe?
                  </h3>
                  <p className="text-xs text-[#7A6158] mb-5">
                    Choose a design language that matches your personal wardrobe.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {styles.map((st) => (
                      <button
                        key={st.id}
                        onClick={() => {
                          setSelectedStyle(st.id);
                          setStep(3);
                        }}
                        className={`p-4 rounded-2xl border text-left transition flex items-start gap-3 cursor-pointer ${
                          selectedStyle === st.id
                            ? 'border-[#7E192B] bg-[#FAF1E4] shadow-xs'
                            : 'border-[#EDE4DA] bg-white hover:border-[#DFC4A0] hover:bg-[#FAF7F2]'
                        }`}
                      >
                        <span className="text-2xl">{st.icon}</span>
                        <div>
                          <p className="text-sm font-bold text-[#2D1A1E]">{st.label}</p>
                          <p className="text-xs text-[#8C6D62]">{st.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 3: Jewellery Type */}
              {step === 3 && (
                <div>
                  <h3 className="text-xl font-serif font-bold text-[#4A0D17] mb-2">
                    What type of piece are you shopping for?
                  </h3>
                  <p className="text-xs text-[#7A6158] mb-5">
                    Pick a specific category or explore any recommended style.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setSelectedCategory(cat.id);
                          setStep(4);
                        }}
                        className={`p-4 rounded-2xl border text-center transition flex flex-col items-center gap-2 cursor-pointer ${
                          selectedCategory === cat.id
                            ? 'border-[#7E192B] bg-[#FAF1E4] shadow-xs'
                            : 'border-[#EDE4DA] bg-white hover:border-[#DFC4A0] hover:bg-[#FAF7F2]'
                        }`}
                      >
                        <span className="text-3xl">{cat.icon}</span>
                        <p className="text-xs font-bold text-[#2D1A1E]">{cat.label}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 4: Budget */}
              {step === 4 && (
                <div>
                  <h3 className="text-xl font-serif font-bold text-[#4A0D17] mb-2">
                    What is your target budget?
                  </h3>
                  <p className="text-xs text-[#7A6158] mb-5">
                    Affordable everyday luxury for every student and professional.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {budgets.map((b) => (
                      <button
                        key={b.id}
                        onClick={() => {
                          setSelectedBudget(b.id);
                          setStep(5);
                        }}
                        className={`p-4 rounded-2xl border text-left transition cursor-pointer ${
                          selectedBudget === b.id
                            ? 'border-[#7E192B] bg-[#FAF1E4] shadow-xs'
                            : 'border-[#EDE4DA] bg-white hover:border-[#DFC4A0] hover:bg-[#FAF7F2]'
                        }`}
                      >
                        <p className="text-sm font-bold text-[#53101B]">{b.label}</p>
                        <p className="text-xs text-[#8C6D62]">{b.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 5: RESULTS */}
              {step === 5 && (
                <div>
                  <div className="text-center pb-6 border-b border-[#EFE7DE] mb-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF1E4] text-[#7E192B] text-xs font-semibold mb-2">
                      <Sparkles size={13} className="text-[#C59B27]" /> Studio Recommendation Result
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-[#4A0D17]">
                      Your GVE Style: {selectedStyle || 'Minimal'} {selectedOccasion || 'Everyday'}
                    </h3>
                    <p className="text-xs text-[#7A6158] mt-1 max-w-md mx-auto">
                      We found these anti-tarnish pieces handcrafted with 18K vacuum PVD plating, guaranteed never to fade or discolour.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    {getFilteredRecommendations().map((p) => (
                      <div
                        key={p.id}
                        className="flex gap-3 p-3 bg-white rounded-2xl border border-[#EDE4DA] shadow-2xs hover:shadow-md transition"
                      >
                        <img
                          src={p.images.front}
                          alt={p.name}
                          className="w-20 h-20 object-cover rounded-xl shrink-0 cursor-pointer"
                          onClick={() => onQuickView(p)}
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-semibold text-[#7E192B] uppercase">
                                {p.category}
                              </span>
                              <button
                                onClick={() => onToggleWishlist(p)}
                                className="text-[#7E192B] p-1 cursor-pointer"
                                title="Wishlist"
                              >
                                <Heart
                                  size={14}
                                  className={wishlistProductIds.includes(p.id) ? 'fill-current' : ''}
                                />
                              </button>
                            </div>
                            <h4
                              onClick={() => onQuickView(p)}
                              className="text-xs font-semibold text-[#2D1A1E] truncate hover:text-[#7E192B] cursor-pointer"
                            >
                              {p.name}
                            </h4>
                            <p className="text-xs font-bold text-[#53101B] mt-0.5">
                              ₹{p.price}{' '}
                              <span className="text-[10px] text-[#9F8C84] line-through font-normal">
                                ₹{p.originalPrice}
                              </span>
                            </p>
                          </div>

                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() => onAddToCart(p)}
                              className="flex-1 py-1.5 px-2.5 bg-[#53101B] hover:bg-[#6E1625] text-white text-[11px] font-medium rounded-lg transition flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <ShoppingBag size={12} />
                              <span>Add to Bag</span>
                            </button>
                            <button
                              onClick={() => onQuickView(p)}
                              className="py-1.5 px-2 bg-[#F5EFEB] hover:bg-[#EAE1D7] text-[#53101B] text-[11px] font-medium rounded-lg transition cursor-pointer"
                            >
                              View
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-center gap-3">
                    <button
                      onClick={resetQuiz}
                      className="px-4 py-2 border border-[#DFC4A0] rounded-xl text-xs font-semibold text-[#53101B] hover:bg-[#FAF1E4] transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw size={13} />
                      <span>Retake Quiz</span>
                    </button>
                    <button
                      onClick={onClose}
                      className="px-5 py-2 bg-[#6B1724] hover:bg-[#851C2D] text-white rounded-xl text-xs font-semibold transition cursor-pointer"
                    >
                      Explore All Pieces
                    </button>
                  </div>
                </div>
              )}

              {/* Navigation buttons during quiz */}
              {step > 1 && step <= 4 && (
                <div className="flex items-center justify-between pt-4 border-t border-[#EFE7DE] mt-6">
                  <button
                    onClick={() => setStep(step - 1)}
                    className="flex items-center gap-1 text-xs font-semibold text-[#8C6D62] hover:text-[#53101B] cursor-pointer"
                  >
                    <ArrowLeft size={14} /> Back
                  </button>
                  <button
                    onClick={resetQuiz}
                    className="text-xs text-[#8C6D62] hover:underline cursor-pointer"
                  >
                    Start over
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* AI Styling Advisor */
            <div className="flex flex-col h-[400px]">
              <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                {aiMessages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex flex-col ${
                      msg.sender === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl p-3.5 text-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-[#53101B] text-white rounded-br-none'
                          : 'bg-[#FAF6F0] text-[#2D1A1E] border border-[#EDE4DA] rounded-bl-none shadow-2xs'
                      }`}
                    >
                      {msg.sender === 'assistant' && (
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#7E192B] mb-1">
                          <Sparkles size={12} className="text-[#C59B27]" />
                          <span>GVE Stylist</span>
                        </div>
                      )}
                      <p>{msg.text}</p>
                    </div>

                    {msg.recommendedIds && msg.recommendedIds.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {msg.recommendedIds.map((id) => {
                          const p = products.find((prod) => prod.id === id);
                          if (!p) return null;
                          return (
                            <button
                              key={p.id}
                              onClick={() => onQuickView(p)}
                              className="flex items-center gap-2 p-1.5 pr-3 bg-white border border-[#E5C9A3] rounded-full text-[11px] hover:bg-[#FAF1E4] transition shadow-2xs cursor-pointer"
                            >
                              <img src={p.images.front} alt={p.name} className="w-5 h-5 rounded-full object-cover" />
                              <span className="font-semibold text-[#53101B]">{p.name}</span>
                              <span className="text-[#7E192B]">₹{p.price}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}
                {isAiLoading && (
                  <div className="flex items-center gap-2 text-xs text-[#8C6D62] p-2">
                    <Loader2 size={16} className="animate-spin text-[#7E192B]" />
                    <span>Curating your anti-tarnish stack...</span>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <form onSubmit={handleAskAdvisor} className="mt-3 pt-3 border-t border-[#EFE7DE] flex gap-2">
                <input
                  type="text"
                  value={aiQuestion}
                  onChange={(e) => setAiQuestion(e.target.value)}
                  placeholder="e.g. Styling a black silk saree for farewell / college daily wear..."
                  className="flex-1 px-4 py-2.5 text-xs bg-[#FAF6F0] border border-[#EDE4DA] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20"
                />
                <button
                  type="submit"
                  disabled={!aiQuestion.trim() || isAiLoading}
                  className="px-4 py-2.5 bg-[#53101B] hover:bg-[#6E1625] text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition disabled:opacity-50 cursor-pointer"
                >
                  <Send size={14} />
                  <span>Ask</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
