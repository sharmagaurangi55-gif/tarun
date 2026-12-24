import React, { useState } from 'react';
import { 
  X, 
  User, 
  Package, 
  Heart, 
  MapPin, 
  Bell, 
  ShoppingBag, 
  Trash2, 
  CheckCircle2, 
  Clock, 
  Truck, 
  Check, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { Order, Product, CartItem } from '../types';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  wishlistProducts: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onMoveToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  onClose,
  orders,
  wishlistProducts,
  onRemoveFromWishlist,
  onMoveToCart,
  onQuickView,
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'wishlist' | 'addresses' | 'notifications'>('orders');

  const [userName, setUserName] = useState('Gaurangi Sharma');
  const [userEmail, setUserEmail] = useState('gaurangisharmaa4@gmail.com');
  const [userPhone, setUserPhone] = useState('+91 98210 44520');
  const [isSaved, setIsSaved] = useState(false);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const trackingSteps = ['Pending', 'Confirmed', 'Packed', 'Shipped', 'Delivered'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-3 sm:p-5 overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#FFFDF9] rounded-3xl shadow-2xl border border-[#EDE4DA] overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#EFE7DE] flex items-center justify-between bg-[#FAF6F0]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#53101B] text-[#E5B869] flex items-center justify-center font-bold text-sm">
              GS
            </div>
            <div>
              <h2 className="text-base font-serif font-bold text-[#53101B]">
                Customer Account Studio
              </h2>
              <p className="text-xs text-[#8C6D62]">
                Welcome back, {userName}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#8C6D62] hover:bg-[#EFE6DF] hover:text-[#53101B] transition cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex overflow-x-auto border-b border-[#EDE4DA] px-6 bg-white gap-6 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('orders')}
            className={`py-3.5 transition flex items-center gap-1.5 cursor-pointer relative ${
              activeTab === 'orders' ? 'text-[#7E192B] font-bold' : 'text-[#8C6D62]'
            }`}
          >
            <Package size={15} />
            <span>My Orders ({orders.length})</span>
            {activeTab === 'orders' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#7E192B]" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('wishlist')}
            className={`py-3.5 transition flex items-center gap-1.5 cursor-pointer relative ${
              activeTab === 'wishlist' ? 'text-[#7E192B] font-bold' : 'text-[#8C6D62]'
            }`}
          >
            <Heart size={15} />
            <span>Saved Wishlist ({wishlistProducts.length})</span>
            {activeTab === 'wishlist' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#7E192B]" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`py-3.5 transition flex items-center gap-1.5 cursor-pointer relative ${
              activeTab === 'profile' ? 'text-[#7E192B] font-bold' : 'text-[#8C6D62]'
            }`}
          >
            <User size={15} />
            <span>My Profile</span>
            {activeTab === 'profile' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#7E192B]" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`py-3.5 transition flex items-center gap-1.5 cursor-pointer relative ${
              activeTab === 'addresses' ? 'text-[#7E192B] font-bold' : 'text-[#8C6D62]'
            }`}
          >
            <MapPin size={15} />
            <span>Saved Addresses</span>
            {activeTab === 'addresses' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#7E192B]" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('notifications')}
            className={`py-3.5 transition flex items-center gap-1.5 cursor-pointer relative ${
              activeTab === 'notifications' ? 'text-[#7E192B] font-bold' : 'text-[#8C6D62]'
            }`}
          >
            <Bell size={15} />
            <span>Offers & Alerts</span>
            {activeTab === 'notifications' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#7E192B]" />
            )}
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto flex-1">
          {/* ORDERS TAB */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-[#FAF1E4] text-[#7E192B] flex items-center justify-center mx-auto mb-3">
                    <Package size={24} />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#4A0D17]">No orders yet</h3>
                  <p className="text-xs text-[#8C6D62] mt-1">
                    When you purchase our anti-tarnish jewellery, you can track delivery here.
                  </p>
                </div>
              ) : (
                orders.map((order) => {
                  const currentStepIdx = trackingSteps.indexOf(order.status);

                  return (
                    <div
                      key={order.id}
                      className="p-5 bg-white rounded-2xl border border-[#EDE4DA] shadow-2xs space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F0E8DF] text-xs">
                        <div>
                          <span className="font-bold text-[#53101B]">Order #{order.orderNumber}</span>
                          <span className="text-[#8C6D62] ml-2">• Placed on {order.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FAF1E4] text-[#7E192B] border border-[#E5C9A3]">
                            {order.status}
                          </span>
                          <span className="font-bold text-[#53101B] font-serif text-sm">
                            ₹{order.total.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      {/* Dynamic Tracking Stepper */}
                      <div className="py-2">
                        <div className="flex items-center justify-between text-[11px] font-semibold text-[#8C6D62] mb-2">
                          <span>Tracking: {order.status}</span>
                          <span className="text-emerald-700">Est. Arrival: {order.estimatedDelivery}</span>
                        </div>
                        <div className="grid grid-cols-5 gap-1 text-center text-[10px]">
                          {trackingSteps.map((stepName, i) => {
                            const isDone = i <= currentStepIdx;
                            const isCurrent = i === currentStepIdx;

                            return (
                              <div key={stepName} className="flex flex-col items-center">
                                <div
                                  className={`w-6 h-6 rounded-full flex items-center justify-center mb-1 transition-all ${
                                    isDone
                                      ? 'bg-emerald-600 text-white font-bold'
                                      : 'bg-[#EFE6DF] text-[#8C6D62]'
                                  } ${isCurrent ? 'ring-2 ring-emerald-400 ring-offset-1' : ''}`}
                                >
                                  {isDone ? '✓' : i + 1}
                                </div>
                                <span className={isDone ? 'text-[#53101B] font-semibold' : 'text-[#8C6D62]'}>
                                  {stepName}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Order Items */}
                      <div className="space-y-2 pt-2 border-t border-[#F0E8DF]">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-3 text-xs">
                            <img
                              src={item.product.images.front}
                              alt={item.product.name}
                              className="w-10 h-10 object-cover rounded-lg"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-[#2D1A1E] truncate">{item.product.name}</p>
                              <p className="text-[11px] text-[#8C6D62]">
                                Qty: {item.quantity} • {item.selectedColor || item.product.metalColour}
                              </p>
                            </div>
                            <span className="font-bold text-[#53101B]">
                              ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="text-[11px] text-[#8C6D62] pt-2 border-t border-[#F0E8DF] flex justify-between">
                        <span>Paid via {order.paymentMethod}</span>
                        <span>Delivering to {order.customer.city}, {order.customer.pincode}</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* WISHLIST TAB */}
          {activeTab === 'wishlist' && (
            <div>
              {wishlistProducts.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-[#FAF1E4] text-[#7E192B] flex items-center justify-center mx-auto mb-3">
                    <Heart size={24} />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#4A0D17]">Your wishlist is empty</h3>
                  <p className="text-xs text-[#8C6D62] mt-1">
                    Tap the heart icon on any product to save it here for later.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {wishlistProducts.map((p) => (
                    <div
                      key={p.id}
                      className="flex gap-3 p-3 bg-white rounded-2xl border border-[#EDE4DA] shadow-2xs"
                    >
                      <img
                        src={p.images.front}
                        alt={p.name}
                        onClick={() => onQuickView(p)}
                        className="w-20 h-20 object-cover rounded-xl shrink-0 cursor-pointer"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between">
                            <h4
                              onClick={() => onQuickView(p)}
                              className="text-xs font-semibold text-[#2D1A1E] truncate hover:text-[#7E192B] cursor-pointer"
                            >
                              {p.name}
                            </h4>
                            <button
                              onClick={() => onRemoveFromWishlist(p)}
                              className="text-[#9F8C84] hover:text-[#7E192B] p-1 cursor-pointer"
                              title="Remove"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                          <p className="text-xs font-bold text-[#53101B] mt-0.5">
                            ₹{p.price.toLocaleString('en-IN')}{' '}
                            <span className="text-[10px] text-[#9F8C84] line-through font-normal">
                              ₹{p.originalPrice}
                            </span>
                          </p>
                        </div>

                        <div className="flex gap-2 mt-2">
                          <button
                            onClick={() => onMoveToCart(p)}
                            className="flex-1 py-1.5 px-2.5 bg-[#53101B] hover:bg-[#6E1625] text-white text-[11px] font-medium rounded-lg transition flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <ShoppingBag size={12} />
                            <span>Move to Bag</span>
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
              )}
            </div>
          )}

          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <form onSubmit={handleUpdateProfile} className="max-w-lg mx-auto space-y-4 text-xs">
              {isSaved && (
                <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl flex items-center gap-2 font-semibold">
                  <Check size={14} /> Profile details successfully updated!
                </div>
              )}

              <div>
                <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">Full Name</label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full px-3 py-2.5 bg-white border border-[#EDE4DA] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">Email</label>
                <input
                  type="email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  className="w-full px-3 py-2.5 bg-white border border-[#EDE4DA] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">Mobile</label>
                <input
                  type="tel"
                  value={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                  className="w-full px-3 py-2.5 bg-white border border-[#EDE4DA] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#6B1724] hover:bg-[#851C2D] text-white rounded-xl font-bold uppercase tracking-wider transition cursor-pointer"
              >
                Save Changes
              </button>
            </form>
          )}

          {/* ADDRESSES TAB */}
          {activeTab === 'addresses' && (
            <div className="space-y-4">
              <div className="p-4 bg-white rounded-2xl border-2 border-[#7E192B] shadow-2xs relative">
                <span className="absolute top-3 right-3 text-[10px] font-bold bg-[#FAF1E4] text-[#7E192B] px-2 py-0.5 rounded-full border border-[#E5C9A3]">
                  Default Shipping Address
                </span>
                <p className="text-xs font-bold text-[#2D1A1E]">Home</p>
                <p className="text-xs text-[#5C453C] mt-1">Flat 402, Lotus Residency, MG Road</p>
                <p className="text-xs text-[#8C6D62]">Bengaluru, Karnataka - 560001</p>
                <p className="text-xs text-[#8C6D62] mt-1">Phone: +91 98210 44520</p>
              </div>

              <button
                onClick={() => alert('New address addition is simulated. You can edit the shipping address during checkout!')}
                className="w-full py-3 border border-dashed border-[#DFC4A0] rounded-2xl text-xs font-semibold text-[#7E192B] hover:bg-[#FAF1E4] transition cursor-pointer"
              >
                + Add New Delivery Address
              </button>
            </div>
          )}

          {/* NOTIFICATIONS TAB */}
          {activeTab === 'notifications' && (
            <div className="space-y-3 text-xs">
              <div className="p-3.5 bg-white rounded-2xl border border-[#EDE4DA] flex items-start gap-3">
                <div className="p-2 rounded-full bg-[#FAF1E4] text-[#7E192B] shrink-0">
                  <Bell size={16} />
                </div>
                <div>
                  <h4 className="font-bold text-[#2D1A1E]">Welcome to GVE Jewells Studio!</h4>
                  <p className="text-[#5C453C] mt-0.5">
                    Your exclusive 10% coupon <strong className="text-[#7E192B]">GVEFIRST10</strong> is active for your first anti-tarnish order.
                  </p>
                  <span className="text-[10px] text-[#8C6D62] mt-1 block">Active Offer</span>
                </div>
              </div>

              <div className="p-3.5 bg-white rounded-2xl border border-[#EDE4DA] flex items-start gap-3">
                <div className="p-2 rounded-full bg-[#FAF1E4] text-[#7E192B] shrink-0">
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <h4 className="font-bold text-[#2D1A1E]">Anti-Tarnish Care Reminder</h4>
                  <p className="text-[#5C453C] mt-0.5">
                    Remember: You can wear your 18K PVD pieces in the shower without worrying about fading or skin greening!
                  </p>
                  <span className="text-[10px] text-[#8C6D62] mt-1 block">Jewellery Studio Tip</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
