import React, { useState } from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  Heart, 
  MessageCircle, 
  Mail, 
  Phone, 
  Clock, 
  Check, 
  ChevronDown, 
  ChevronUp,
  RotateCcw,
  Truck,
  Send
} from 'lucide-react';
import { FAQS } from '../data/styleAndCare';

export const AboutAndContact: React.FC = () => {
  // Contact Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [orderNumber, setOrderNumber] = useState('');
  const [message, setMessage] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [faqCategory, setFaqCategory] = useState<'Anti-Tarnish' | 'Orders & Shipping' | 'Care & Longevity'>('Anti-Tarnish');

  const filteredFaqs = FAQS.filter(f => f.category === faqCategory);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSentSuccess(true);
    setName('');
    setEmail('');
    setPhone('');
    setOrderNumber('');
    setMessage('');
    setTimeout(() => setSentSuccess(false), 4000);
  };

  return (
    <div className="space-y-16">
      {/* 1. ABOUT US SECTION */}
      <section id="about-section" className="py-16 bg-[#FFFDF9] border-t border-[#EDE4DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Visual Brand Collage */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-lg border border-[#EDE4DA]">
                <img
                  src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80"
                  alt="GVE Jewells Brand Story"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="font-serif text-2xl font-bold">GVE Jewells</p>
                  <p className="text-xs text-[#FAF1E4]/90 mt-1">
                    Fine anti-tarnish aesthetics engineered for every moment of life.
                  </p>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-2xl border border-[#EDE4DA] shadow-md max-w-xs text-xs">
                <div className="flex items-center gap-2 text-[#7E192B] font-bold mb-1">
                  <ShieldCheck size={16} className="text-[#C59B27]" />
                  <span>The GVE Zero-Tarnish Pledge</span>
                </div>
                <p className="text-[#5C453C] text-[11px] leading-snug">
                  Wear in the shower, the gym, or swimming pool. Zero green discolouration, guaranteed.
                </p>
              </div>
            </div>

            {/* Brand Narrative */}
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF1E4] border border-[#E5C9A3] text-[#7E192B] text-xs font-semibold tracking-wider uppercase">
                <Sparkles size={13} className="text-[#C59B27]" />
                <span>Our Story & Philosophy</span>
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#4A0D17] leading-tight">
                Designed to be loved, worn daily, and never put in a locker.
              </h2>

              <p className="text-xs sm:text-sm text-[#5C453C] leading-relaxed">
                For too long, jewellery lovers were caught between two extremes: expensive solid gold that stays locked in safe boxes, or fast-fashion brass jewellery that turns fingers green and loses its luster after three days.
              </p>

              <p className="text-xs sm:text-sm text-[#5C453C] leading-relaxed">
                <strong>GVE Jewells</strong> was born in India with a clear mission: to bring hypoallergenic, waterproof, premium 18K gold physical vapor deposition (PVD) finishes to college students, young professionals, and modern women at honest, accessible prices.
              </p>

              {/* Core Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
                <div className="p-3.5 bg-[#FAF6F0] rounded-xl border border-[#EDE4DA]">
                  <h4 className="font-serif font-bold text-[#53101B] text-sm mb-1">Anti-Tarnish</h4>
                  <p className="text-[11px] text-[#8C6D62] leading-relaxed">
                    Vacuum PVD plating bonds 18K gold at molecular density to surgical stainless steel.
                  </p>
                </div>

                <div className="p-3.5 bg-[#FAF6F0] rounded-xl border border-[#EDE4DA]">
                  <h4 className="font-serif font-bold text-[#53101B] text-sm mb-1">Skin-First</h4>
                  <p className="text-[11px] text-[#8C6D62] leading-relaxed">
                    100% lead, cadmium, and nickel-free. Sensitive skin friendly for 24/7 wear.
                  </p>
                </div>

                <div className="p-3.5 bg-[#FAF6F0] rounded-xl border border-[#EDE4DA]">
                  <h4 className="font-serif font-bold text-[#53101B] text-sm mb-1">Everyday Luxury</h4>
                  <p className="text-[11px] text-[#8C6D62] leading-relaxed">
                    Minimalist chains, ear stacks, and statement rings curated for modern Indian lifestyles.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FAQ & POLICIES ACCORDION */}
      <section id="faq-section" className="py-16 bg-[#F8F4EE] border-t border-b border-[#EFE7DE]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#7E192B] block mb-2">
              Common Inquiries
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#4A0D17]">
              Frequently Asked Questions
            </h2>
          </div>

          {/* Category Filter Chips */}
          <div className="flex justify-center gap-2 mb-8 flex-wrap">
            {(['Anti-Tarnish', 'Orders & Shipping', 'Care & Longevity'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setFaqCategory(cat);
                  setOpenFaqIndex(0);
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                  faqCategory === cat
                    ? 'bg-[#6B1724] text-white shadow-2xs'
                    : 'bg-white border border-[#EDE4DA] text-[#53101B] hover:bg-[#FAF1E4]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Accordion List */}
          <div className="space-y-3">
            {filteredFaqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl border border-[#EDE4DA] overflow-hidden transition"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full p-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-bold text-[#53101B]">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp size={16} className="text-[#7E192B] shrink-0" />
                    ) : (
                      <ChevronDown size={16} className="text-[#8C6D62] shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 text-xs text-[#5C453C] leading-relaxed border-t border-[#F5EFEB]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CONTACT US SECTION */}
      <section id="contact-section" className="py-16 bg-[#FFFDF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Contact Details & Direct Channels */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#7E192B] block mb-2">
                  Customer Happiness Desk
                </span>
                <h2 className="font-serif text-3xl font-bold text-[#4A0D17]">
                  We're here to help you shine.
                </h2>
                <p className="text-xs sm:text-sm text-[#5C453C] mt-2 leading-relaxed">
                  Have a styling inquiry, sizing question, or need assistance with your order? Our Indian support team responds within 24 hours.
                </p>
              </div>

              <div className="space-y-3 text-xs">
                {/* Email */}
                <a
                  href="mailto:gaurangisharmaa4@gmail.com"
                  className="flex items-center gap-3 p-3.5 bg-[#FAF6F0] rounded-2xl border border-[#EDE4DA] hover:border-[#7E192B] transition"
                >
                  <div className="p-2.5 rounded-xl bg-white text-[#7E192B] shadow-2xs">
                    <Mail size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] text-[#8C6D62] font-semibold uppercase">Email Concierge</p>
                    <p className="font-bold text-[#53101B]">gaurangisharmaa4@gmail.com</p>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/919821044520?text=Hello%20GVE%20Jewells%2C%20I%20have%20an%20inquiry%20regarding%20anti-tarnish%20jewellery"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 bg-emerald-50/70 rounded-2xl border border-emerald-200 hover:border-emerald-400 transition"
                >
                  <div className="p-2.5 rounded-xl bg-emerald-600 text-white shadow-2xs">
                    <MessageCircle size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] text-emerald-800 font-semibold uppercase">Instant WhatsApp</p>
                    <p className="font-bold text-emerald-950">+91 98210 44520 (Mon–Sat, 10am–7pm)</p>
                  </div>
                </a>

                {/* Shipping & Returns Quick Assurance */}
                <div className="p-4 bg-white rounded-2xl border border-[#EDE4DA] space-y-2 text-[11px] text-[#5C453C]">
                  <div className="flex items-center gap-2">
                    <Truck size={14} className="text-[#7E192B]" />
                    <span>Free shipping across India on all orders over ₹799.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <RotateCcw size={14} className="text-[#7E192B]" />
                    <span>7-day doorstep exchange & hassle-free return window.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7 bg-[#FAF6F0] p-6 sm:p-8 rounded-3xl border border-[#EDE4DA]">
              <h3 className="font-serif text-xl font-bold text-[#53101B] mb-1">
                Send Us a Message
              </h3>
              <p className="text-xs text-[#8C6D62] mb-6">
                Fill in the form below and we'll reply to your inbox within 24 hours.
              </p>

              {sentSuccess && (
                <div className="p-3.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-semibold flex items-center gap-2 mb-4">
                  <Check size={16} /> Thank you! Your message has been received. Our concierge will be in touch shortly.
                </div>
              )}

              <form onSubmit={handleSendMessage} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Diya Sen"
                      className="w-full px-3 py-2.5 bg-white border border-[#E8DDCF] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. diya@domain.com"
                      className="w-full px-3 py-2.5 bg-white border border-[#E8DDCF] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 98765 43210"
                      className="w-full px-3 py-2.5 bg-white border border-[#E8DDCF] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">
                      Order ID (Optional)
                    </label>
                    <input
                      type="text"
                      value={orderNumber}
                      onChange={(e) => setOrderNumber(e.target.value)}
                      placeholder="e.g. GVE-74892"
                      className="w-full px-3 py-2.5 bg-white border border-[#E8DDCF] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">
                    How can we assist you? *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you need help with..."
                    className="w-full px-3 py-2.5 bg-white border border-[#E8DDCF] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 bg-[#6B1724] hover:bg-[#851C2D] text-white rounded-xl font-bold uppercase tracking-wider text-xs transition flex items-center gap-2 cursor-pointer shadow-xs"
                >
                  <Send size={14} />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
