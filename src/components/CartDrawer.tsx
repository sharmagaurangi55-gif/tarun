import React, { useState } from 'react';
import { 
  X, 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  Tag, 
  Heart,
  Check
} from 'lucide-react';
import { CartItem, Product } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onMoveToWishlist: (product: Product) => void;
  onProceedToCheckout: (appliedDiscount: number, couponCode: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onMoveToWishlist,
  onProceedToCheckout,
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState('');

  if (!isOpen) return null;

  const FREE_SHIPPING_THRESHOLD = 799;

  const subtotal = items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const discountAmount = appliedCoupon === 'GVEFIRST10' ? Math.round(subtotal * 0.1) : 0;
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0;
  const shippingCharge = isFreeShipping ? 0 : 60;
  const finalTotal = Math.max(0, subtotal - discountAmount + shippingCharge);
  const amountNeededForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    if (couponCode.trim().toUpperCase() === 'GVEFIRST10') {
      setAppliedCoupon('GVEFIRST10');
      setCouponCode('');
    } else {
      setCouponError('Invalid coupon. Use code GVEFIRST10 for 10% off!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity cursor-pointer"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FFFDF9] border-l border-[#EDE4DA] shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="px-6 py-4 border-b border-[#EFE7DE] flex items-center justify-between bg-[#FAF6F0]">
            <div className="flex items-center gap-2">
              <ShoppingBag size={18} className="text-[#7E192B]" />
              <h2 className="text-base font-serif font-bold text-[#53101B]">
                Shopping Bag ({items.reduce((sum, item) => sum + item.quantity, 0)})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-[#8C6D62] hover:bg-[#EFE6DF] hover:text-[#53101B] transition cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="px-6 py-3 bg-[#FAF1E4] border-b border-[#E5C9A3]/60 text-xs">
            {subtotal >= FREE_SHIPPING_THRESHOLD ? (
              <div className="flex items-center gap-1.5 text-emerald-800 font-semibold">
                <Check size={14} className="text-emerald-600" />
                <span>🎉 You have qualified for FREE Express Delivery across India!</span>
              </div>
            ) : (
              <div>
                <p className="text-[#7E192B] font-medium mb-1.5">
                  Add <strong className="font-bold">₹{amountNeededForFreeShipping}</strong> more for FREE Shipping!
                </p>
                <div className="w-full h-1.5 bg-[#E8DDD1] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#7E192B] rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[#FAF1E4] flex items-center justify-center text-[#7E192B] mx-auto mb-4">
                  <ShoppingBag size={28} />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#4A0D17] mb-1">
                  Your bag is empty
                </h3>
                <p className="text-xs text-[#8C6D62] max-w-xs mx-auto mb-6">
                  Discover our anti-tarnish jewellery with 18K gold PVD plating.
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-[#6B1724] hover:bg-[#851C2D] text-white rounded-xl text-xs font-semibold transition cursor-pointer"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedColor || 'default'}`}
                  className="flex gap-3 p-3 bg-white rounded-2xl border border-[#EDE4DA] shadow-2xs"
                >
                  <img
                    src={item.product.images.front}
                    alt={item.product.name}
                    className="w-18 h-18 object-cover rounded-xl shrink-0"
                  />

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="text-xs font-semibold text-[#2D1A1E] line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="text-[#9F8C84] hover:text-[#7E192B] transition p-1 cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 text-[11px] text-[#8C6D62] mt-0.5">
                        <span>Tone: {item.selectedColor || item.product.metalColour}</span>
                        <span>•</span>
                        <span className="text-[#7E192B] font-medium">18K PVD</span>
                      </div>

                      <p className="text-xs font-bold text-[#53101B] mt-1">
                        ₹{item.product.price.toLocaleString('en-IN')}{' '}
                        <span className="text-[10px] text-[#9F8C84] line-through font-normal">
                          ₹{item.product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#F2EAE1] mt-2">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-[#EDE4DA] rounded-lg bg-[#FAF7F2] overflow-hidden text-xs">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1.5 hover:bg-[#F0E8DF] text-[#53101B] transition cursor-pointer"
                        >
                          <Minus size={11} />
                        </button>
                        <span className="px-2 font-bold text-[#53101B]">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1.5 hover:bg-[#F0E8DF] text-[#53101B] transition cursor-pointer"
                        >
                          <Plus size={11} />
                        </button>
                      </div>

                      {/* Save for later / Move to Wishlist */}
                      <button
                        onClick={() => {
                          onMoveToWishlist(item.product);
                          onRemoveItem(item.product.id);
                        }}
                        className="text-[11px] text-[#8C6D62] hover:text-[#7E192B] flex items-center gap-1 cursor-pointer"
                      >
                        <Heart size={12} />
                        <span>Save for Later</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Summary */}
          {items.length > 0 && (
            <div className="p-6 border-t border-[#EDE4DA] bg-[#FAF6F0] space-y-4">
              {/* Coupon Form */}
              <div>
                {appliedCoupon ? (
                  <div className="flex items-center justify-between p-2.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs">
                    <span className="font-semibold flex items-center gap-1.5">
                      <Tag size={13} /> {appliedCoupon} applied (10% OFF)
                    </span>
                    <button
                      onClick={() => setAppliedCoupon(null)}
                      className="text-xs font-bold hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8C6D62]" />
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="Discount code (try GVEFIRST10)"
                        className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-[#E8DDCF] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20 uppercase"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#FAF1E4] hover:bg-[#F3E5D0] text-[#7E192B] border border-[#DFC4A0] rounded-xl text-xs font-bold transition cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponError && (
                  <p className="text-[11px] text-red-600 mt-1">{couponError}</p>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-[#5C453C]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Discount (10%)</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Shipping (India)</span>
                  <span>
                    {isFreeShipping ? (
                      <strong className="text-emerald-700 font-semibold">FREE</strong>
                    ) : (
                      '₹60'
                    )}
                  </span>
                </div>

                <div className="flex justify-between text-sm font-bold text-[#4A0D17] pt-2 border-t border-[#E8DDD1]">
                  <span>Total Payable</span>
                  <span className="text-base font-serif">₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={() => onProceedToCheckout(discountAmount, appliedCoupon || '')}
                className="w-full py-3.5 bg-[#6B1724] hover:bg-[#851C2D] text-white rounded-2xl font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={15} />
              </button>

              <div className="flex items-center justify-center gap-3 text-[10px] text-[#8C6D62]">
                <span className="flex items-center gap-1">
                  <ShieldCheck size={12} className="text-emerald-600" /> UPI / Cards / COD
                </span>
                <span>•</span>
                <span>Anti-Tarnish Guarantee</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
