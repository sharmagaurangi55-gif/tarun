import React from 'react';
import { Heart, Eye, ShoppingBag, Sparkles, Check } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
}) => {
  const discountPercent = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div className="group relative bg-[#FFFDFB] rounded-2xl border border-[#EDE4DA] overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col">
      {/* Top Image Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#F4EFEA]">
        <img
          src={product.images.front}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
        />

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 items-start z-10">
          {product.isBestSeller && (
            <span className="bg-[#6B1724] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-xs flex items-center gap-1">
              <Sparkles size={10} className="text-[#E5B869]" /> Best Seller
            </span>
          )}
          {product.isNewArrival && !product.isBestSeller && (
            <span className="bg-[#53101B] text-[#FAF1E4] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-xs">
              New
            </span>
          )}
          {discountPercent > 0 && (
            <span className="bg-[#FAF1E4] text-[#7E192B] border border-[#E5C9A3] text-[10px] font-bold px-2 py-0.5 rounded-md shadow-2xs">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-2.5 right-2.5 p-2 rounded-full transition-all duration-200 z-10 cursor-pointer ${
            isWishlisted
              ? 'bg-[#7E192B] text-white shadow-md'
              : 'bg-white/85 backdrop-blur-xs text-[#53101B] hover:bg-white hover:text-[#7E192B] shadow-2xs'
          }`}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          title="Save to Wishlist"
        >
          <Heart size={16} className={isWishlisted ? 'fill-current' : ''} />
        </button>

        {/* Quick View Button overlay */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 flex gap-2">
          <button
            onClick={() => onQuickView(product)}
            className="flex-1 bg-white/95 backdrop-blur-xs hover:bg-white text-[#53101B] text-xs font-semibold py-2.5 px-3 rounded-xl shadow-md transition flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Eye size={14} />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-[11px] text-[#8C6D62] mb-1.5">
            <span className="uppercase tracking-wider font-semibold text-[#7E192B]">
              {product.category}
            </span>
            <div className="flex items-center gap-1">
              <span className="text-[#C59B27] font-semibold">★ {product.rating}</span>
              <span className="text-[#A5928A]">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Product Name */}
          <h3 
            onClick={() => onQuickView(product)}
            className="text-sm font-semibold text-[#2D1A1E] group-hover:text-[#7E192B] transition-colors cursor-pointer line-clamp-1 mb-1.5"
            title={product.name}
          >
            {product.name}
          </h3>

          {/* Micro Anti-Tarnish Feature */}
          <div className="flex items-center gap-1.5 text-[11px] text-[#5C453C] mb-3">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span className="truncate">18K Gold PVD • Waterproof</span>
          </div>
        </div>

        {/* Price & Add to Bag */}
        <div className="pt-3 border-t border-[#F2EAE1] flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-bold text-[#53101B]">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-[#9F8C84] line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>
            {product.stockQuantity <= 5 && product.stockQuantity > 0 && (
              <p className="text-[10px] text-amber-700 font-medium">
                Only {product.stockQuantity} left in stock!
              </p>
            )}
          </div>

          <button
            onClick={() => onAddToCart(product)}
            disabled={!product.inStock}
            className={`p-2.5 rounded-xl transition-all flex items-center justify-center cursor-pointer ${
              product.inStock
                ? 'bg-[#FAF1E4] hover:bg-[#6B1724] text-[#6B1724] hover:text-white border border-[#E5C9A3] hover:border-transparent'
                : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
            }`}
            aria-label="Add to cart"
            title="Add to Shopping Bag"
          >
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
