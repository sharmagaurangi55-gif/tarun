import React, { useState, useMemo, useEffect } from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  Droplets, 
  Heart, 
  ShoppingBag, 
  RotateCcw, 
  Truck, 
  ChevronRight, 
  Star, 
  SlidersHorizontal, 
  Filter, 
  ArrowUpDown, 
  X,
  Search,
  Lock,
  Layers,
  Check
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AccountModal } from './components/AccountModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { FindYourJewelleryModal } from './components/FindYourJewelleryModal';
import { JewelleryCareSection } from './components/JewelleryCareSection';
import { StyleGuideSection } from './components/StyleGuideSection';
import { AboutAndContact } from './components/AboutAndContact';
import { Footer } from './components/Footer';

import { INITIAL_PRODUCTS } from './data/products';
import { Product, ProductCategory, MetalColor, OccasionType, CartItem, Order, OrderStatus } from './types';

export default function App() {
  // Product Catalog State
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);

  useEffect(() => {
    let cancelled = false;
    const loadCatalogOverrides = async () => {
      try {
        const res = await fetch('/api/catalog');
        if (!res.ok) return;
        const data = (await res.json()) as {
          addedProducts?: Product[];
          productOverrides?: Record<
            string,
            Partial<Pick<Product, 'price' | 'originalPrice' | 'stockQuantity' | 'inStock' | 'images'>>
          >;
        };
        if (cancelled) return;
        const added = Array.isArray(data.addedProducts) ? data.addedProducts : [];
        const overrides = data.productOverrides || {};
        const mergedBase = INITIAL_PRODUCTS.map((p) =>
          overrides[p.id] ? { ...p, ...overrides[p.id] } : p
        );
        setProducts([...added, ...mergedBase]);
      } catch {
        // Keep bundled catalog if server catalog store is unavailable
      }
    };
    void loadCatalogOverrides();
    return () => {
      cancelled = true;
    };
  }, []);

  // Cart & Wishlist State
  const [cart, setCart] = useState<CartItem[]>([
    {
      product: INITIAL_PRODUCTS[0], // Maya Textured Huggie Hoops
      quantity: 1,
      selectedColor: 'Gold',
    },
  ]);
  const [wishlist, setWishlist] = useState<string[]>([INITIAL_PRODUCTS[1].id]);

  // Orders State (initialized with sample Indian order for immediate tracking demo)
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ord-101',
      orderNumber: 'GVE-82941',
      date: '18 Sep 2026',
      items: [
        {
          product: INITIAL_PRODUCTS[1],
          quantity: 1,
          selectedColor: 'Gold',
        },
      ],
      subtotal: 799,
      discount: 80,
      shipping: 0,
      total: 719,
      status: 'Packed',
      paymentMethod: 'UPI',
      customer: {
        name: 'Gaurangi Sharma',
        email: 'gaurangisharmaa4@gmail.com',
        phone: '9821044520',
        address: 'Flat 402, Lotus Residency, MG Road',
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: '560001',
      },
      trackingStep: 2,
      estimatedDelivery: '2–3 Business Days',
    },
  ]);

  // Navigation & View State
  const [activeTab, setActiveTab] = useState<'home' | 'shop' | 'care' | 'style' | 'about' | 'contact'>('home');

  // Search & Catalog Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'All'>('All');
  const [selectedMetal, setSelectedMetal] = useState<MetalColor | 'All'>('All');
  const [selectedOccasion, setSelectedOccasion] = useState<OccasionType | 'All'>('All');
  const [maxPrice, setMaxPrice] = useState<number>(2000);
  const [under999Only, setUnder999Only] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [showFiltersMobile, setShowFiltersMobile] = useState<boolean>(false);

  // Modals Visibility
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  // Checkout discount passing
  const [checkoutDiscount, setCheckoutDiscount] = useState(0);
  const [checkoutCoupon, setCheckoutCoupon] = useState('');

  // Cart operations
  const handleAddToCart = (product: Product, quantity = 1, color?: MetalColor) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && (!color || item.selectedColor === color)
      );
      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx].quantity += quantity;
        return next;
      }
      return [...prev, { product, quantity, selectedColor: color || product.metalColour }];
    });
    setIsCartOpen(true);
  };

  const handleBuyNow = (product: Product, quantity = 1, color?: MetalColor) => {
    handleAddToCart(product, quantity, color);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    );
  };

  const handleProceedToCheckout = (appliedDiscount: number, couponCode: string) => {
    setCheckoutDiscount(appliedDiscount);
    setCheckoutCoupon(couponCode);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderPlaced = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
  };

  // Admin Dashboard operations
  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status } : ord))
    );
  };

  const handleUpdateProductStock = (productId: string, newStock: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stockQuantity: newStock, inStock: newStock > 0 } : p))
    );
  };

  const handleUpdateProductPrice = (productId: string, newPrice: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, price: newPrice } : p))
    );
  };

  const handleUpdateProductImages = (productId: string, images: Product['images']) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, images } : p))
    );
    setSelectedProduct((prev) => (prev && prev.id === productId ? { ...prev, images } : prev));
  };

  const handleAddNewProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
  };

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesName = p.name.toLowerCase().includes(q);
          const matchesCategory = p.category.toLowerCase().includes(q);
          const matchesStyle = p.style.toLowerCase().includes(q);
          const matchesTags = p.tags.some((t) => t.toLowerCase().includes(q));
          if (!matchesName && !matchesCategory && !matchesStyle && !matchesTags) {
            return false;
          }
        }

        // Category
        if (selectedCategory !== 'All' && p.category !== selectedCategory) {
          return false;
        }

        // Metal Colour
        if (selectedMetal !== 'All' && p.metalColour !== selectedMetal) {
          return false;
        }

        // Occasion
        if (selectedOccasion !== 'All' && !p.occasions.includes(selectedOccasion)) {
          return false;
        }

        // Under 999 quick filter
        if (under999Only && p.price > 999) {
          return false;
        }

        // Max price filter
        if (p.price > maxPrice) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
      });
  }, [products, searchQuery, selectedCategory, selectedMetal, selectedOccasion, maxPrice, under999Only, sortBy]);

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  // Quick navigation handlers
  const handleNavCategory = (cat: ProductCategory | 'All') => {
    setSelectedCategory(cat);
    setActiveTab('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2D1A1E] font-sans flex flex-col selection:bg-[#FAF1E4] selection:text-[#53101B]">
      {/* Top Announcement Bar */}
      <div className="bg-[#4A0D17] text-white py-2 px-4 text-center text-xs font-medium tracking-wide flex items-center justify-center gap-3 border-b border-[#C59B27]/40 shadow-xs">
        <div className="flex items-center gap-1.5">
          <Sparkles size={13} className="text-[#C59B27]" />
          <span>India's Premium Anti-Tarnish Jewellery</span>
        </div>
        <span className="hidden sm:inline opacity-40">•</span>
        <span className="hidden sm:inline">
          Free Express Delivery on orders over ₹799
        </span>
        <span className="hidden md:inline opacity-40">•</span>
        <span className="hidden md:inline text-[#E5B869] font-bold">
          Use Code GVEFIRST10 for 10% OFF
        </span>
      </div>

      {/* Main Navbar */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsAccountOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
        onOpenQuiz={() => setIsQuizOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        activeTab={activeTab}
        setActiveTab={(tab: string) => {
          setActiveTab(tab as any);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        products={products}
        onSelectProduct={setSelectedProduct}
      />

      {/* Primary Page Content */}
      <main className="flex-1">
        {/* VIEW 1: HOME VIEW */}
        {activeTab === 'home' && (
          <div>
            {/* Hero Banner Section */}
            <Hero
              onShopNow={() => {
                setActiveTab('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onExploreQuiz={() => setIsQuizOpen(true)}
            />

            {/* Anti-Tarnish Assurance Strip */}
            <section className="bg-[#FFFDF9] py-8 border-y border-[#EDE4DA]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center sm:text-left">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-[#FAF1E4] text-[#7E192B] flex items-center justify-center shrink-0 shadow-2xs border border-[#E5C9A3]/60">
                      <Droplets size={22} className="text-blue-700" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#53101B]">100% Shower-Safe</h4>
                      <p className="text-[11px] text-[#8C6D62]">Wear during workouts & baths</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-[#FAF1E4] text-[#7E192B] flex items-center justify-center shrink-0 shadow-2xs border border-[#E5C9A3]/60">
                      <ShieldCheck size={22} className="text-[#C59B27]" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#53101B]">18K Vacuum PVD Plated</h4>
                      <p className="text-[11px] text-[#8C6D62]">10x thicker than regular flash gold</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-[#FAF1E4] text-[#7E192B] flex items-center justify-center shrink-0 shadow-2xs border border-[#E5C9A3]/60">
                      <Heart size={22} className="text-[#7E192B]" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#53101B]">Zero Green Skin</h4>
                      <p className="text-[11px] text-[#8C6D62]">Hypoallergenic surgical steel base</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-[#FAF1E4] text-[#7E192B] flex items-center justify-center shrink-0 shadow-2xs border border-[#E5C9A3]/60">
                      <Truck size={22} className="text-emerald-700" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#53101B]">Free Express Delivery</h4>
                      <p className="text-[11px] text-[#8C6D62]">On all orders over ₹799 in India</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Visual Category Exploration Grid */}
            <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-end justify-between mb-8">
                <div>
                  <span className="text-xs font-bold text-[#7E192B] uppercase tracking-widest block mb-1">
                    Carefully Curated
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A0D17]">
                    Shop By Category
                  </h2>
                </div>
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setActiveTab('shop');
                  }}
                  className="text-xs font-bold text-[#7E192B] hover:text-[#53101B] flex items-center gap-1 cursor-pointer"
                >
                  <span>Explore All Pieces</span>
                  <ChevronRight size={15} />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
                {[
                  { name: 'Earrings', img: INITIAL_PRODUCTS[0].images.front, desc: 'Hoops, Studs & Huggies' },
                  { name: 'Necklaces', img: INITIAL_PRODUCTS[1].images.front, desc: 'Pendants & Snake Chains' },
                  { name: 'Rings', img: INITIAL_PRODUCTS[2].images.front, desc: 'Adjustable & Stackers' },
                  { name: 'Bracelets', img: INITIAL_PRODUCTS[3].images.front, desc: 'Tennis & Clover Bangles' },
                  { name: 'Chains', img: INITIAL_PRODUCTS[7].images.front, desc: 'Layering Paperclips' },
                  { name: 'Sets', img: INITIAL_PRODUCTS[5].images.front, desc: 'Coordinated Gift Stacks' },
                ].map((c) => (
                  <div
                    key={c.name}
                    onClick={() => handleNavCategory(c.name as ProductCategory)}
                    className="group bg-white rounded-2xl border border-[#EDE4DA] overflow-hidden p-3.5 text-center hover:border-[#7E192B] hover:shadow-md transition cursor-pointer flex flex-col items-center"
                  >
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-[#F5EFEB] mb-3 border border-[#EDE4DA]">
                      <img
                        src={c.img}
                        alt={c.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold text-[#53101B] group-hover:text-[#7E192B]">
                      {c.name}
                    </h3>
                    <p className="text-[10px] text-[#8C6D62] mt-0.5">{c.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Best Sellers Showcase Section */}
            <section className="py-12 bg-[#FFFDF9] border-t border-[#EDE4DA]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
                  <div>
                    <span className="text-xs font-bold text-[#7E192B] uppercase tracking-widest block mb-1">
                      Customer Favorites
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A0D17]">
                      Most Loved Anti-Tarnish Jewellery
                    </h2>
                  </div>

                  {/* Under ₹999 Filter Toggle */}
                  <button
                    onClick={() => setUnder999Only(!under999Only)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer flex items-center gap-1.5 ${
                      under999Only
                        ? 'bg-[#6B1724] text-white border-transparent'
                        : 'bg-white border-[#EDE4DA] text-[#53101B] hover:bg-[#FAF1E4]'
                    }`}
                  >
                    <Sparkles size={13} className={under999Only ? 'text-[#E5B869]' : 'text-[#C59B27]'} />
                    <span>Under ₹999 Affordable Luxury</span>
                  </button>
                </div>

                {/* Best Sellers Product Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  {products
                    .filter((p) => (under999Only ? p.price <= 999 : p.isBestSeller || p.rating >= 4.8))
                    .slice(0, 8)
                    .map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onQuickView={setSelectedProduct}
                        onAddToCart={(p) => handleAddToCart(p, 1)}
                        isWishlisted={wishlist.includes(product.id)}
                        onToggleWishlist={handleToggleWishlist}
                      />
                    ))}
                </div>
              </div>
            </section>

            {/* Occasion Styling Highlight Section */}
            <section className="py-14 bg-[#FAF7F2] border-t border-[#EDE4DA]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-xl mx-auto mb-10">
                  <span className="text-xs font-bold text-[#7E192B] uppercase tracking-widest block mb-1">
                    Occasion Edit
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A0D17]">
                    Jewellery for Every Moment
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5C453C] mt-1">
                    From 9-to-5 boardroom meetings to traditional festive evenings.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    {
                      occasion: 'Everyday' as OccasionType,
                      title: 'College & Casual',
                      desc: 'Sweatproof huggies & paperclip chains built for everyday hustle.',
                      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
                    },
                    {
                      occasion: 'Office' as OccasionType,
                      title: 'Office & Workwear',
                      desc: 'Sophisticated snake chains and minimal dome rings that never distract.',
                      image: 'https://images.unsplash.com/photo-1611591475817-293721389c36?auto=format&fit=crop&w=600&q=80',
                    },
                    {
                      occasion: 'Party' as OccasionType,
                      title: 'Date Night Glam',
                      desc: 'Gleaming 18K gold tennis bracelets and crystal solitaire studs.',
                      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80',
                    },
                    {
                      occasion: 'Festive' as OccasionType,
                      title: 'Festive & Sarees',
                      desc: 'Statement earrings and stacking bangles paired with ethnic silhouettes.',
                      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80',
                    },
                  ].map((card) => (
                    <div
                      key={card.title}
                      onClick={() => {
                        setSelectedOccasion(card.occasion);
                        setActiveTab('shop');
                      }}
                      className="group relative rounded-3xl overflow-hidden border border-[#EDE4DA] aspect-[3/4] cursor-pointer shadow-xs"
                    >
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#4A0D17]/90 via-[#4A0D17]/30 to-transparent" />
                      <div className="absolute bottom-5 left-5 right-5 text-white">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#E5B869] block mb-1">
                          {card.title}
                        </span>
                        <h3 className="font-serif text-lg font-bold leading-snug mb-1">
                          {card.title}
                        </h3>
                        <p className="text-[11px] text-[#EDE4DA]/90 leading-relaxed mb-3">
                          {card.desc}
                        </p>
                        <span className="text-xs font-bold text-[#E5B869] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          <span>Shop Collection</span>
                          <ChevronRight size={14} />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Embedded Style Guide & Care Guides */}
            <StyleGuideSection
              products={products}
              onSelectProduct={setSelectedProduct}
            />

            <JewelleryCareSection />

            <AboutAndContact />
          </div>
        )}

        {/* VIEW 2: SHOP ALL CATALOG VIEW */}
        {activeTab === 'shop' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Breadcrumb & Header */}
            <div className="mb-6">
              <div className="flex items-center gap-2 text-xs text-[#8C6D62] mb-1">
                <button
                  onClick={() => setActiveTab('home')}
                  className="hover:text-[#7E192B] cursor-pointer"
                >
                  Home
                </button>
                <span>/</span>
                <span className="text-[#53101B] font-semibold">
                  {selectedCategory === 'All' ? 'Shop All Jewellery' : selectedCategory}
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#4A0D17]">
                {selectedCategory === 'All' ? 'All Anti-Tarnish Jewellery' : `${selectedCategory} Collection`}
              </h1>
              <p className="text-xs sm:text-sm text-[#5C453C] mt-1">
                Hypoallergenic 316L stainless steel infused with 18K gold vacuum PVD plating. Shower-safe, sweat-safe & tarnish-free.
              </p>
            </div>

            {/* Filter Bar & Controls */}
            <div className="bg-white p-4 rounded-2xl border border-[#EDE4DA] shadow-2xs mb-8 space-y-4">
              {/* Category Pills Strip */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {(['All', 'Earrings', 'Necklaces', 'Rings', 'Bracelets', 'Chains', 'Sets'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-[#6B1724] text-white shadow-2xs'
                        : 'bg-[#FAF6F0] text-[#53101B] border border-[#EDE4DA] hover:bg-[#FAF1E4]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Secondary Filters: Metal, Occasion, Max Price, Sort */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#F0E8DF] text-xs">
                <div className="flex flex-wrap items-center gap-3">
                  {/* Metal Tone Filter */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[#8C6D62] font-medium">Metal:</span>
                    <select
                      value={selectedMetal}
                      onChange={(e) => setSelectedMetal(e.target.value as any)}
                      className="px-2.5 py-1 bg-[#FAF6F0] border border-[#EDE4DA] rounded-lg text-xs font-semibold text-[#53101B] focus:outline-none cursor-pointer"
                    >
                      <option value="All">All Tones</option>
                      <option value="Gold">18K Gold</option>
                      <option value="Silver">Silver</option>
                      <option value="Rose Gold">Rose Gold</option>
                    </select>
                  </div>

                  {/* Occasion Filter */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[#8C6D62] font-medium">Occasion:</span>
                    <select
                      value={selectedOccasion}
                      onChange={(e) => setSelectedOccasion(e.target.value as any)}
                      className="px-2.5 py-1 bg-[#FAF6F0] border border-[#EDE4DA] rounded-lg text-xs font-semibold text-[#53101B] focus:outline-none cursor-pointer"
                    >
                      <option value="All">All Occasions</option>
                      <option value="Everyday">Everyday Casual</option>
                      <option value="Office">Office / Formal</option>
                      <option value="Party">Party / Glam</option>
                      <option value="Festive">Festive / Traditional</option>
                    </select>
                  </div>

                  {/* Under 999 Toggle */}
                  <button
                    onClick={() => setUnder999Only(!under999Only)}
                    className={`px-3 py-1 rounded-lg border text-xs font-semibold transition cursor-pointer ${
                      under999Only
                        ? 'bg-[#FAF1E4] text-[#7E192B] border-[#DFC4A0]'
                        : 'bg-white text-[#5C453C] border-[#EDE4DA]'
                    }`}
                  >
                    Under ₹999
                  </button>
                </div>

                {/* Sort Order */}
                <div className="flex items-center gap-2">
                  <span className="text-[#8C6D62] font-medium">Sort By:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="px-2.5 py-1 bg-[#FAF6F0] border border-[#EDE4DA] rounded-lg text-xs font-semibold text-[#53101B] focus:outline-none cursor-pointer"
                  >
                    <option value="featured">Best Matches & Sellers</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </div>

              {/* Active Filter Tags */}
              {(selectedCategory !== 'All' || selectedMetal !== 'All' || selectedOccasion !== 'All' || under999Only || searchQuery) && (
                <div className="flex items-center gap-2 pt-2 border-t border-[#F0E8DF] flex-wrap text-[11px]">
                  <span className="text-[#8C6D62]">Active filters:</span>
                  {selectedCategory !== 'All' && (
                    <span className="px-2 py-0.5 bg-[#FAF1E4] text-[#7E192B] rounded-md font-semibold flex items-center gap-1">
                      {selectedCategory}
                      <X size={12} className="cursor-pointer" onClick={() => setSelectedCategory('All')} />
                    </span>
                  )}
                  {selectedMetal !== 'All' && (
                    <span className="px-2 py-0.5 bg-[#FAF1E4] text-[#7E192B] rounded-md font-semibold flex items-center gap-1">
                      {selectedMetal}
                      <X size={12} className="cursor-pointer" onClick={() => setSelectedMetal('All')} />
                    </span>
                  )}
                  {selectedOccasion !== 'All' && (
                    <span className="px-2 py-0.5 bg-[#FAF1E4] text-[#7E192B] rounded-md font-semibold flex items-center gap-1">
                      {selectedOccasion}
                      <X size={12} className="cursor-pointer" onClick={() => setSelectedOccasion('All')} />
                    </span>
                  )}
                  {under999Only && (
                    <span className="px-2 py-0.5 bg-[#FAF1E4] text-[#7E192B] rounded-md font-semibold flex items-center gap-1">
                      Under ₹999
                      <X size={12} className="cursor-pointer" onClick={() => setUnder999Only(false)} />
                    </span>
                  )}
                  {searchQuery && (
                    <span className="px-2 py-0.5 bg-[#FAF1E4] text-[#7E192B] rounded-md font-semibold flex items-center gap-1">
                      "{searchQuery}"
                      <X size={12} className="cursor-pointer" onClick={() => setSearchQuery('')} />
                    </span>
                  )}
                  <button
                    onClick={() => {
                      setSelectedCategory('All');
                      setSelectedMetal('All');
                      setSelectedOccasion('All');
                      setUnder999Only(false);
                      setSearchQuery('');
                    }}
                    className="text-[#7E192B] font-bold hover:underline ml-2 cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>
              )}
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-between text-xs text-[#8C6D62] mb-4">
              <span>Showing {filteredProducts.length} anti-tarnish pieces</span>
              <span className="text-emerald-700 font-medium">All items dispatched within 24 hours</span>
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="p-12 text-center bg-white rounded-3xl border border-[#EDE4DA]">
                <div className="w-16 h-16 rounded-full bg-[#FAF1E4] text-[#7E192B] flex items-center justify-center mx-auto mb-3">
                  <Search size={24} />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#4A0D17] mb-1">
                  No jewellery matching your filters
                </h3>
                <p className="text-xs text-[#8C6D62] max-w-sm mx-auto mb-4">
                  Try adjusting your selected filters or metal tone to discover more of our anti-tarnish range.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedMetal('All');
                    setSelectedOccasion('All');
                    setUnder999Only(false);
                    setSearchQuery('');
                  }}
                  className="px-5 py-2 bg-[#6B1724] text-white rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={setSelectedProduct}
                    onAddToCart={(p) => handleAddToCart(p, 1)}
                    isWishlisted={wishlist.includes(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* VIEW 3: CARE VIEW */}
        {activeTab === 'care' && (
          <div className="pt-6">
            <JewelleryCareSection />
          </div>
        )}

        {/* VIEW 4: STYLE VIEW */}
        {activeTab === 'style' && (
          <div className="pt-6">
            <StyleGuideSection
              products={products}
              onSelectProduct={setSelectedProduct}
            />
          </div>
        )}

        {/* VIEW 5 & 6: ABOUT & CONTACT */}
        {(activeTab === 'about' || activeTab === 'contact') && (
          <div className="pt-6">
            <AboutAndContact />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer
        onSelectCategory={handleNavCategory}
        onOpenCare={() => {
          setActiveTab('care');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenStyle={() => {
          setActiveTab('style');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAccount={() => setIsAccountOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenQuiz={() => setIsQuizOpen(true)}
      />

      {/* Floating Action Button for "Find Your Jewellery" AI Match Quiz */}
      <button
        onClick={() => setIsQuizOpen(true)}
        className="fixed bottom-6 right-6 z-40 px-4 py-3 bg-[#4A0D17] hover:bg-[#631220] text-[#E5B869] rounded-full shadow-2xl border-2 border-[#C59B27] text-xs font-bold flex items-center gap-2 cursor-pointer transition-transform hover:scale-105"
      >
        <Sparkles size={16} className="text-[#C59B27] animate-pulse" />
        <span className="text-white">Jewellery Match Quiz</span>
      </button>

      {/* MODALS */}
      {/* 1. Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={Boolean(selectedProduct)}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        isWishlisted={selectedProduct ? wishlist.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        allProducts={products}
        onSelectProduct={setSelectedProduct}
      />

      {/* 2. Sliding Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onMoveToWishlist={(p) => {
          if (!wishlist.includes(p.id)) {
            setWishlist([...wishlist, p.id]);
          }
        }}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* 3. Indian E-Commerce Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        appliedDiscount={checkoutDiscount}
        couponCode={checkoutCoupon}
        onOrderPlaced={handleOrderPlaced}
      />

      {/* 4. Customer Account & Orders Modal */}
      <AccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        orders={orders}
        wishlistProducts={wishlistProducts}
        onRemoveFromWishlist={handleToggleWishlist}
        onMoveToCart={(p) => {
          handleAddToCart(p, 1);
          handleToggleWishlist(p);
        }}
        onQuickView={setSelectedProduct}
      />

      {/* 5. Business Admin Dashboard Modal */}
      <AdminDashboardModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        products={products}
        orders={orders}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        onUpdateProductStock={handleUpdateProductStock}
        onUpdateProductPrice={handleUpdateProductPrice}
        onUpdateProductImages={handleUpdateProductImages}
        onAddNewProduct={handleAddNewProduct}
      />

      {/* 6. Find Your Jewellery Quiz & AI Stylist Modal */}
      <FindYourJewelleryModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        products={products}
        onAddToCart={(p) => handleAddToCart(p, 1)}
        onToggleWishlist={handleToggleWishlist}
        wishlistProductIds={wishlist}
        onQuickView={setSelectedProduct}
      />
    </div>
  );
}
