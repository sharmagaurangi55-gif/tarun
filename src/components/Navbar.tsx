import React, { useState } from 'react';
import { 
  Sparkles, 
  ShoppingBag, 
  Heart, 
  User, 
  Search, 
  Menu, 
  X, 
  ShieldCheck, 
  Compass, 
  BookOpen, 
  HelpCircle,
  Phone,
  SlidersHorizontal,
  Copy,
  Check
} from 'lucide-react';
import { Product } from '../types';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
  onOpenQuiz: () => void;
  onOpenAdmin: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  activeTab,
  setActiveTab,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  onOpenQuiz,
  onOpenAdmin,
  searchQuery,
  setSearchQuery,
  products,
  onSelectProduct,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [copiedCoupon, setCopiedCoupon] = useState(false);

  const searchResults = searchQuery.trim() === '' ? [] : products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
  ).slice(0, 5);

  const copyCoupon = () => {
    navigator.clipboard.writeText('GVEFIRST10');
    setCopiedCoupon(true);
    setTimeout(() => setCopiedCoupon(false), 2000);
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop All' },
    { id: 'collections', label: 'Collections' },
    { id: 'quiz', label: 'Find Your Jewellery', highlight: true },
    { id: 'care', label: 'Jewellery Care' },
    { id: 'style', label: 'Style Guide' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF9]/95 backdrop-blur-md border-b border-[#EFE7DE] shadow-xs">
      {/* Top Announcement Bar */}
      <div className="bg-[#6B1724] text-[#F9F5F0] text-xs font-medium py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center justify-center gap-2 mx-auto sm:mx-0">
            <span className="inline-block w-2 h-2 rounded-full bg-[#E5B869] animate-pulse" />
            <span>
              Use code <strong className="font-bold text-[#E5B869] tracking-wide">GVEFIRST10</strong> for 10% OFF your first order
            </span>
            <button 
              onClick={copyCoupon}
              className="ml-1 text-[11px] bg-white/10 hover:bg-white/20 px-2 py-0.5 rounded cursor-pointer transition inline-flex items-center gap-1"
              title="Copy coupon"
            >
              {copiedCoupon ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
              <span>{copiedCoupon ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="hidden md:flex items-center gap-4 text-[11px] text-[#E7D6CB]">
            <span className="flex items-center gap-1">
              <ShieldCheck size={13} className="text-[#E5B869]" /> 18K Gold Anti-Tarnish Guaranteed
            </span>
            <span className="text-white/30">•</span>
            <span>Free Shipping Above ₹799</span>
            <span className="text-white/30">•</span>
            <button 
              onClick={onOpenAdmin}
              className="text-[#E5B869] hover:underline flex items-center gap-1 cursor-pointer font-semibold"
            >
              <SlidersHorizontal size={12} /> Admin Portal
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[#53101B] hover:bg-[#F5EFEB] rounded-lg transition cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 ml-1 text-[#53101B] hover:bg-[#F5EFEB] rounded-lg transition cursor-pointer"
              aria-label="Search"
            >
              <Search size={20} />
            </button>
          </div>

          {/* Brand Logo */}
          <div className="flex flex-col items-center sm:items-start cursor-pointer select-none" onClick={() => setActiveTab('home')}>
            <div className="flex items-center gap-1.5">
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-[0.18em] text-[#53101B] uppercase">
                GVE Jewells
              </span>
              <span className="text-[#C59B27] text-xs">✨</span>
            </div>
            <span className="text-[10px] tracking-[0.25em] text-[#8C6D62] uppercase font-medium -mt-1 hidden sm:block">
              Anti-Tarnish Jewellery Studio
            </span>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden lg:flex items-center relative w-80">
            <div className="relative w-full">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C6D62]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search earrings, chains, rings..."
                className="w-full pl-9 pr-4 py-2 text-sm bg-[#F7F2EB] border border-[#E8DDCF] rounded-full focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20 focus:border-[#7E192B] transition placeholder:text-[#9F8C84]"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8C6D62] hover:text-[#53101B]"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Instant Search Dropdown */}
            {searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-[#EFE7DE] p-2 z-50">
                <div className="text-[11px] font-semibold text-[#8C6D62] px-3 py-1 uppercase tracking-wider">
                  Matching Products
                </div>
                {searchResults.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSelectProduct(item);
                      setSearchQuery('');
                    }}
                    className="w-full flex items-center gap-3 p-2 hover:bg-[#FBF8F5] rounded-lg transition text-left cursor-pointer"
                  >
                    <img src={item.images.front} alt={item.name} className="w-10 h-10 object-cover rounded-md" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[#2D1A1E] truncate">{item.name}</p>
                      <p className="text-[11px] text-[#7E192B] font-semibold">₹{item.price}</p>
                    </div>
                  </button>
                ))}
                <button
                  onClick={() => {
                    setActiveTab('shop');
                  }}
                  className="w-full text-center text-xs font-medium text-[#7E192B] py-2 hover:underline border-t border-[#F0E8DF] mt-1"
                >
                  View all results for "{searchQuery}"
                </button>
              </div>
            )}
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Find Jewellery Quiz CTA pill */}
            <button
              onClick={onOpenQuiz}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF1E4] hover:bg-[#F5E6D0] text-[#7E192B] border border-[#E5C9A3] text-xs font-semibold tracking-wide transition cursor-pointer shadow-2xs"
            >
              <Sparkles size={14} className="text-[#C59B27]" />
              <span>Studio Quiz</span>
            </button>

            {/* Wishlist */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2.5 text-[#53101B] hover:bg-[#F5EFEB] rounded-full transition cursor-pointer"
              aria-label="Wishlist"
              title="Saved Items"
            >
              <Heart size={20} className={wishlistCount > 0 ? "fill-[#7E192B] text-[#7E192B]" : ""} />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#7E192B] text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Account */}
            <button
              onClick={onOpenAccount}
              className="p-2.5 text-[#53101B] hover:bg-[#F5EFEB] rounded-full transition cursor-pointer"
              aria-label="Account"
              title="My Account & Orders"
            >
              <User size={20} />
            </button>

            {/* Cart */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 p-2 sm:px-3.5 sm:py-2 bg-[#53101B] hover:bg-[#6E1625] text-white rounded-full transition shadow-xs cursor-pointer"
              aria-label="Shopping Cart"
            >
              <ShoppingBag size={18} />
              <span className="hidden sm:inline text-xs font-medium">Bag</span>
              {cartCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-[#E5B869] text-[#53101B] text-[11px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar Expandable */}
        {isSearchOpen && (
          <div className="lg:hidden pb-3 pt-1">
            <div className="relative">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C6D62]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search anti-tarnish jewellery..."
                className="w-full pl-9 pr-4 py-2 text-sm bg-[#F7F2EB] border border-[#E8DDCF] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20"
                autoFocus
              />
            </div>
            {searchResults.length > 0 && (
              <div className="mt-2 bg-white rounded-lg shadow-lg border border-[#EFE7DE] p-2">
                {searchResults.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSelectProduct(item);
                      setSearchQuery('');
                      setIsSearchOpen(false);
                    }}
                    className="w-full flex items-center gap-3 p-2 hover:bg-[#FBF8F5] rounded-md transition text-left cursor-pointer"
                  >
                    <img src={item.images.front} alt={item.name} className="w-9 h-9 object-cover rounded" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[#2D1A1E] truncate">{item.name}</p>
                      <p className="text-[11px] text-[#7E192B] font-semibold">₹{item.price}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center justify-center gap-8 py-2.5 border-t border-[#EFE7DE]/70 text-xs font-medium tracking-wider uppercase text-[#53101B]">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'quiz') {
                  onOpenQuiz();
                } else {
                  setActiveTab(item.id);
                }
              }}
              className={`transition-colors relative py-1 cursor-pointer flex items-center gap-1.5 ${
                activeTab === item.id 
                  ? 'text-[#7E192B] font-bold' 
                  : 'text-[#53101B]/80 hover:text-[#7E192B]'
              } ${item.highlight ? 'text-[#8C4E1E] font-semibold' : ''}`}
            >
              {item.highlight && <Sparkles size={12} className="text-[#C59B27]" />}
              <span>{item.label}</span>
              {activeTab === item.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#7E192B] rounded-full" />
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-full bg-[#FFFDF9] border-b border-[#EFE7DE] shadow-xl px-4 py-5 flex flex-col gap-3 z-50">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-[#EFE7DE]">
            <button
              onClick={() => {
                onOpenQuiz();
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 p-3 bg-[#FAF1E4] text-[#7E192B] rounded-lg text-xs font-semibold border border-[#E5C9A3]"
            >
              <Sparkles size={16} className="text-[#C59B27]" />
              <span>Find Your Jewellery</span>
            </button>
            <button
              onClick={() => {
                onOpenAdmin();
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 p-3 bg-[#53101B] text-white rounded-lg text-xs font-semibold"
            >
              <SlidersHorizontal size={15} />
              <span>Admin Panel</span>
            </button>
          </div>

          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'quiz') {
                    onOpenQuiz();
                  } else {
                    setActiveTab(item.id);
                  }
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition text-left ${
                  activeTab === item.id
                    ? 'bg-[#F5EFEB] text-[#7E192B] font-bold'
                    : 'text-[#2D1A1E] hover:bg-[#F8F4F0]'
                }`}
              >
                <span>{item.label}</span>
                {item.highlight && (
                  <span className="text-[10px] bg-[#FAF1E4] text-[#7E192B] px-2 py-0.5 rounded-full border border-[#E5C9A3]">
                    Interactive Quiz
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-[#EFE7DE] flex items-center justify-between text-xs text-[#8C6D62]">
            <span>Helpline: +91 98210 44520</span>
            <span>support@gvejewells.com</span>
          </div>
        </div>
      )}
    </header>
  );
};
