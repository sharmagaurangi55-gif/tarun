import React, { useState, useEffect } from 'react';
import { 
  X, 
  Heart, 
  ShoppingBag, 
  ShieldCheck, 
  Droplets, 
  Sparkles, 
  RotateCcw, 
  Truck, 
  Check, 
  Star,
  Plus,
  Minus,
  MessageSquarePlus,
  Camera,
  Layers
} from 'lucide-react';
import { Product, MetalColor, Review } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, color?: MetalColor) => void;
  onBuyNow: (product: Product, quantity: number, color?: MetalColor) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  allProducts: Product[];
  onSelectProduct: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isOpen,
  onClose,
  onAddToCart,
  onBuyNow,
  isWishlisted,
  onToggleWishlist,
  allProducts,
  onSelectProduct,
}) => {
  const [selectedImage, setSelectedImage] = useState<string>(product?.images.front || '');
  const [selectedColor, setSelectedColor] = useState<MetalColor>(product?.metalColour || 'Gold');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'details' | 'anti-tarnish' | 'care' | 'reviews'>('details');

  // Review form state
  const [isWritingReview, setIsWritingReview] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewLocation, setReviewLocation] = useState('');
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewsList, setReviewsList] = useState<Review[]>(product?.reviews || []);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedImage(product.images.front);
      setSelectedColor(product.metalColour);
      setReviewsList(product.reviews);
      setQuantity(1);
    }
  }, [product]);

  if (!isOpen || !product) return null;

  const discountPercent = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const imagesList = [
    { label: 'Front', url: product.images.front },
    ...(product.images.side ? [{ label: 'Side', url: product.images.side }] : []),
    ...(product.images.closeup ? [{ label: 'Detail', url: product.images.closeup }] : []),
    ...(product.images.model ? [{ label: 'On Model', url: product.images.model }] : []),
    ...(product.images.lifestyle ? [{ label: 'Lifestyle', url: product.images.lifestyle }] : []),
    ...(product.images.packaging ? [{ label: 'Packaging', url: product.images.packaging }] : []),
  ];

  // Complementary pair recommendations
  const complementaryProducts = allProducts
    .filter(p => p.id !== product.id && (p.category !== product.category || p.style === product.style))
    .slice(0, 3);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      author: reviewAuthor.trim(),
      rating: reviewRating,
      date: 'Just now',
      title: reviewTitle.trim() || 'Wonderful piece',
      comment: reviewComment.trim(),
      verified: true,
      location: reviewLocation.trim() || 'India'
    };

    setReviewsList([newReview, ...reviewsList]);
    setIsWritingReview(false);
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-3 sm:p-5 overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#FFFDF9] rounded-3xl shadow-2xl border border-[#EDE4DA] overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 backdrop-blur-xs text-[#53101B] hover:bg-[#FAF1E4] transition shadow-xs cursor-pointer"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div className="overflow-y-auto flex-1 p-5 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Left: Images Gallery */}
            <div className="md:col-span-6 flex flex-col gap-3">
              {/* Main Image View */}
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#F5EFEB] border border-[#EFE7DE] shadow-xs group">
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />

                {discountPercent > 0 && (
                  <span className="absolute top-3 left-3 bg-[#6B1724] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-xs">
                    {discountPercent}% OFF
                  </span>
                )}

                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-full text-[11px] text-[#53101B] font-semibold flex items-center gap-1.5 shadow-2xs">
                  <ShieldCheck size={14} className="text-[#C59B27]" />
                  <span>18K PVD Anti-Tarnish</span>
                </div>
              </div>

              {/* Thumbnails list */}
              <div className="flex gap-2 overflow-x-auto pb-1">
                {imagesList.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(img.url)}
                    className={`relative w-18 h-18 rounded-xl overflow-hidden border-2 transition shrink-0 cursor-pointer ${
                      selectedImage === img.url
                        ? 'border-[#7E192B] shadow-xs'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img.url} alt={img.label} className="w-full h-full object-cover" />
                    <span className="absolute inset-x-0 bottom-0 bg-black/50 text-white text-[9px] text-center py-0.5">
                      {img.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Product Details & Purchase Form */}
            <div className="md:col-span-6 flex flex-col justify-between">
              <div>
                {/* Category & Ratings */}
                <div className="flex items-center justify-between text-xs text-[#8C6D62] mb-1">
                  <span className="uppercase tracking-widest font-semibold text-[#7E192B]">
                    {product.category} • SKU: {product.sku}
                  </span>
                  <div className="flex items-center gap-1 text-[#C59B27] font-semibold">
                    <span>★ {product.rating}</span>
                    <span className="text-[#8C6D62] font-normal">({reviewsList.length} reviews)</span>
                  </div>
                </div>

                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A0D17] leading-tight mb-2">
                  {product.name}
                </h1>

                {/* Price Display */}
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-2xl sm:text-3xl font-bold text-[#53101B]">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-sm text-[#9F8C84] line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs bg-[#FAF1E4] text-[#7E192B] font-bold px-2 py-0.5 rounded-md border border-[#E5C9A3]">
                    Save ₹{(product.originalPrice - product.price).toLocaleString('en-IN')}
                  </span>
                </div>

                {/* Anti-Tarnish Assurance Pills */}
                <div className="grid grid-cols-2 gap-2 mb-5">
                  <div className="flex items-center gap-1.5 p-2 rounded-xl bg-[#FAF6F0] border border-[#EFE7DE] text-[11px] text-[#53101B]">
                    <Droplets size={14} className="text-blue-600 shrink-0" />
                    <span className="font-medium">Waterproof & Shower-Safe</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2 rounded-xl bg-[#FAF6F0] border border-[#EFE7DE] text-[11px] text-[#53101B]">
                    <ShieldCheck size={14} className="text-emerald-700 shrink-0" />
                    <span className="font-medium">No Green Skin / Nickel-Free</span>
                  </div>
                </div>

                {/* Color Selector */}
                <div className="mb-4">
                  <label className="block text-xs font-semibold text-[#53101B] uppercase tracking-wider mb-2">
                    Metal Tone: <span className="font-bold text-[#7E192B]">{selectedColor}</span>
                  </label>
                  <div className="flex items-center gap-3">
                    {(['Gold', 'Silver', 'Rose Gold'] as MetalColor[]).map((col) => (
                      <button
                        key={col}
                        onClick={() => setSelectedColor(col)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition flex items-center gap-2 cursor-pointer ${
                          selectedColor === col
                            ? 'border-[#7E192B] bg-[#FAF1E4] text-[#7E192B] font-bold shadow-2xs'
                            : 'border-[#EDE4DA] bg-white text-[#5C453C] hover:bg-[#FAF7F2]'
                        }`}
                      >
                        <span
                          className={`w-3 h-3 rounded-full border ${
                            col === 'Gold'
                              ? 'bg-[#E5C9A3] border-[#C59B27]'
                              : col === 'Silver'
                              ? 'bg-[#E2E8F0] border-[#94A3B8]'
                              : 'bg-[#FBCFE8] border-[#F472B6]'
                          }`}
                        />
                        <span>{col}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity & Stock */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[#53101B]">Quantity:</span>
                    <div className="flex items-center border border-[#EDE4DA] rounded-xl bg-white overflow-hidden shadow-2xs">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="p-2 hover:bg-[#F5EFEB] text-[#53101B] transition cursor-pointer"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="px-3 text-xs font-bold text-[#53101B]">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="p-2 hover:bg-[#F5EFEB] text-[#53101B] transition cursor-pointer"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    {product.stockQuantity <= 5 ? (
                      <span className="text-xs text-amber-700 font-bold bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                        Low Stock: {product.stockQuantity} remaining
                      </span>
                    ) : (
                      <span className="text-xs text-emerald-700 font-medium flex items-center gap-1">
                        <Check size={14} /> In Stock (Dispatches in 24 hrs)
                      </span>
                    )}
                  </div>
                </div>

                {/* Primary Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-2.5 mb-6">
                  <button
                    onClick={() => {
                      onAddToCart(product, quantity, selectedColor);
                    }}
                    className="flex-1 py-3.5 px-4 bg-[#FAF1E4] hover:bg-[#F3E5D0] text-[#6B1724] border border-[#DFC4A0] rounded-2xl font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
                  >
                    <ShoppingBag size={16} />
                    <span>Add to Bag</span>
                  </button>

                  <button
                    onClick={() => {
                      onBuyNow(product, quantity, selectedColor);
                    }}
                    className="flex-1 py-3.5 px-4 bg-[#6B1724] hover:bg-[#851C2D] text-white rounded-2xl font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    <span>Buy Now</span>
                  </button>

                  <button
                    onClick={() => onToggleWishlist(product)}
                    className={`p-3.5 rounded-2xl border transition flex items-center justify-center cursor-pointer ${
                      isWishlisted
                        ? 'bg-[#7E192B] text-white border-transparent'
                        : 'border-[#EDE4DA] bg-white text-[#53101B] hover:bg-[#FAF7F2]'
                    }`}
                    title={isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
                  >
                    <Heart size={18} className={isWishlisted ? 'fill-current' : ''} />
                  </button>
                </div>

                {/* Delivery & Assurance Bar */}
                <div className="p-3 bg-[#FAF6F0] rounded-2xl border border-[#EDE4DA] space-y-1.5 text-xs text-[#5C453C]">
                  <div className="flex items-center gap-2">
                    <Truck size={14} className="text-[#7E192B]" />
                    <span>Free express delivery on orders over ₹799 (3-5 business days).</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <RotateCcw size={14} className="text-[#7E192B]" />
                    <span>7-day easy exchange & doorstep reverse pickup guarantee.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabbed In-Depth Information */}
          <div className="mt-8 pt-6 border-t border-[#EDE4DA]">
            <div className="flex border-b border-[#EDE4DA] gap-6 text-xs font-semibold">
              <button
                onClick={() => setActiveTab('details')}
                className={`pb-2.5 transition cursor-pointer relative ${
                  activeTab === 'details' ? 'text-[#7E192B] font-bold' : 'text-[#8C6D62]'
                }`}
              >
                Product Details
                {activeTab === 'details' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#7E192B]" />
                )}
              </button>

              <button
                onClick={() => setActiveTab('anti-tarnish')}
                className={`pb-2.5 transition cursor-pointer relative flex items-center gap-1.5 ${
                  activeTab === 'anti-tarnish' ? 'text-[#7E192B] font-bold' : 'text-[#8C6D62]'
                }`}
              >
                <ShieldCheck size={14} />
                Anti-Tarnish Technology
                {activeTab === 'anti-tarnish' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#7E192B]" />
                )}
              </button>

              <button
                onClick={() => setActiveTab('care')}
                className={`pb-2.5 transition cursor-pointer relative ${
                  activeTab === 'care' ? 'text-[#7E192B] font-bold' : 'text-[#8C6D62]'
                }`}
              >
                Care Instructions
                {activeTab === 'care' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#7E192B]" />
                )}
              </button>

              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-2.5 transition cursor-pointer relative ${
                  activeTab === 'reviews' ? 'text-[#7E192B] font-bold' : 'text-[#8C6D62]'
                }`}
              >
                Reviews ({reviewsList.length})
                {activeTab === 'reviews' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#7E192B]" />
                )}
              </button>
            </div>

            {/* Tab 1: Details */}
            {activeTab === 'details' && (
              <div className="py-4 space-y-4">
                <p className="text-xs sm:text-sm text-[#5C453C] leading-relaxed">
                  {product.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-[#FAF6F0] rounded-xl border border-[#EDE4DA]">
                    <span className="font-semibold text-[#53101B] block mb-1">Base Material</span>
                    <span className="text-[#7A6158]">{product.material}</span>
                  </div>
                  <div className="p-3 bg-[#FAF6F0] rounded-xl border border-[#EDE4DA]">
                    <span className="font-semibold text-[#53101B] block mb-1">Dimensions</span>
                    <span className="text-[#7A6158]">{product.dimensions || 'Standard ergonomic sizing'}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Anti-Tarnish */}
            {activeTab === 'anti-tarnish' && (
              <div className="py-4 space-y-3">
                <div className="bg-[#FAF1E4] p-4 rounded-2xl border border-[#E5C9A3]">
                  <h4 className="text-sm font-bold text-[#53101B] flex items-center gap-1.5 mb-1.5">
                    <Sparkles size={15} className="text-[#C59B27]" />
                    Physical Vapor Deposition (PVD) Color Lock
                  </h4>
                  <p className="text-xs text-[#5C453C] leading-relaxed">
                    Standard fashion jewellery uses flash dip plating that flakes off in weeks. GVE Jewells fuses genuine 18K gold vapor to surgical steel in a high-vacuum chamber, creating an atomic bond that resists humidity, sea water, and acidic sweat.
                  </p>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#5C453C]">
                  {product.antiTarnishFeatures.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2 p-2 rounded-lg bg-[#FAF6F0] border border-[#EFE7DE]">
                      <Check size={14} className="text-[#7E192B] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tab 3: Care */}
            {activeTab === 'care' && (
              <div className="py-4 space-y-3 text-xs text-[#5C453C]">
                <p className="leading-relaxed">{product.careInstructions}</p>
                <div className="p-3 bg-[#FAF6F0] rounded-xl border border-[#EDE4DA] space-y-1">
                  <p className="font-bold text-[#53101B]">Best Practices for Infinite Shine:</p>
                  <p>• Wipe with the included micro-fiber cloth after gym workouts.</p>
                  <p>• Spray perfumes and wait 2 minutes before wearing to prevent stone film.</p>
                  <p>• Keep inside the velvet GVE pouch when travelling.</p>
                </div>
              </div>
            )}

            {/* Tab 4: Reviews & Review Submission */}
            {activeTab === 'reviews' && (
              <div className="py-4 space-y-5">
                {reviewSuccess && (
                  <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-semibold flex items-center gap-2">
                    <Check size={15} /> Thank you! Your verified review has been posted.
                  </div>
                )}

                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-[#53101B]">
                      Customer Reviews & Experiences
                    </h3>
                    <p className="text-xs text-[#8C6D62]">
                      100% verified Indian buyers wearing GVE Jewells daily
                    </p>
                  </div>

                  <button
                    onClick={() => setIsWritingReview(!isWritingReview)}
                    className="px-3.5 py-2 bg-[#FAF1E4] hover:bg-[#F3E5D0] text-[#6B1724] border border-[#DFC4A0] rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <MessageSquarePlus size={14} />
                    <span>{isWritingReview ? 'Cancel' : 'Write a Review'}</span>
                  </button>
                </div>

                {/* Write Review Form */}
                {isWritingReview && (
                  <form onSubmit={handleAddReview} className="p-4 bg-[#FAF6F0] rounded-2xl border border-[#EDE4DA] space-y-3">
                    <h4 className="text-xs font-bold text-[#53101B] uppercase tracking-wider">
                      Share your experience
                    </h4>

                    <div>
                      <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">Rating</label>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            type="button"
                            key={star}
                            onClick={() => setReviewRating(star)}
                            className={`p-1 text-lg cursor-pointer ${
                              star <= reviewRating ? 'text-[#C59B27]' : 'text-neutral-300'
                            }`}
                          >
                            ★
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">Your Name</label>
                        <input
                          type="text"
                          required
                          value={reviewAuthor}
                          onChange={(e) => setReviewAuthor(e.target.value)}
                          placeholder="e.g. Pooja Mehra"
                          className="w-full px-3 py-2 text-xs bg-white border border-[#E8DDCF] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">City / State</label>
                        <input
                          type="text"
                          value={reviewLocation}
                          onChange={(e) => setReviewLocation(e.target.value)}
                          placeholder="e.g. Mumbai, Maharashtra"
                          className="w-full px-3 py-2 text-xs bg-white border border-[#E8DDCF] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">Review Headline</label>
                      <input
                        type="text"
                        value={reviewTitle}
                        onChange={(e) => setReviewTitle(e.target.value)}
                        placeholder="e.g. Truly waterproof & gorgeous shine!"
                        className="w-full px-3 py-2 text-xs bg-white border border-[#E8DDCF] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">Your Comments</label>
                      <textarea
                        required
                        rows={3}
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Tell others how it feels, skin comfort, packaging..."
                        className="w-full px-3 py-2 text-xs bg-white border border-[#E8DDCF] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20"
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#6B1724] hover:bg-[#851C2D] text-white text-xs font-bold rounded-xl transition cursor-pointer"
                    >
                      Submit Review
                    </button>
                  </form>
                )}

                {/* Reviews List */}
                <div className="space-y-3">
                  {reviewsList.map((rev) => (
                    <div key={rev.id} className="p-3.5 bg-[#FAF6F0] rounded-xl border border-[#EDE4DA] text-xs">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#2D1A1E]">{rev.author}</span>
                          {rev.verified && (
                            <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded flex items-center gap-0.5">
                              <Check size={10} /> Verified Buyer
                            </span>
                          )}
                        </div>
                        <span className="text-[#8C6D62] text-[10px]">{rev.date}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[#C59B27] mb-1 text-[11px]">
                        {'★'.repeat(rev.rating)}
                        {rev.location && <span className="text-[#8C6D62] text-[10px] ml-1.5">• {rev.location}</span>}
                      </div>
                      <p className="font-semibold text-[#53101B] mb-0.5">{rev.title}</p>
                      <p className="text-[#5C453C] leading-relaxed">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Complementary "Pair It With" Section */}
          <div className="mt-8 pt-6 border-t border-[#EDE4DA]">
            <h3 className="text-sm font-bold text-[#53101B] uppercase tracking-wider mb-3">
              Style It With (Complementary Stack)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {complementaryProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => onSelectProduct(p)}
                  className="flex items-center gap-3 p-2.5 bg-white border border-[#EDE4DA] rounded-xl hover:border-[#7E192B] hover:shadow-2xs transition cursor-pointer"
                >
                  <img src={p.images.front} alt={p.name} className="w-12 h-12 object-cover rounded-lg" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-[#2D1A1E] truncate">{p.name}</p>
                    <p className="text-xs font-bold text-[#7E192B]">₹{p.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
