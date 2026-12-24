import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  ShieldCheck, 
  Truck, 
  CreditCard, 
  QrCode, 
  Banknote, 
  Building2, 
  ArrowRight,
  PackageCheck,
  ShoppingBag,
  Sparkles
} from 'lucide-react';
import { CartItem, Order } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  appliedDiscount: number;
  couponCode: string;
  onOrderPlaced: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  appliedDiscount,
  couponCode,
  onOrderPlaced,
}) => {
  if (!isOpen) return null;

  // Checkout Step: 1 = Details & Payment, 2 = Confirmed
  const [step, setStep] = useState<'form' | 'confirmed'>('form');

  // Customer Form State
  const [name, setName] = useState('Gaurangi Sharma');
  const [mobile, setMobile] = useState('9821044520');
  const [email, setEmail] = useState('gaurangisharmaa4@gmail.com');
  const [address, setAddress] = useState('Flat 402, Lotus Residency, MG Road');
  const [city, setCity] = useState('Bengaluru');
  const [state, setState] = useState('Karnataka');
  const [pincode, setPincode] = useState('560001');

  // Payment Method State
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Credit/Debit Card' | 'Net Banking' | 'Cash on Delivery'>('UPI');
  const [upiOption, setUpiOption] = useState<'gpay' | 'phonepe' | 'paytm' | 'custom'>('gpay');
  const [upiId, setUpiId] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  const isFreeShipping = subtotal >= 799 || subtotal === 0;
  const shippingCharge = isFreeShipping ? 0 : 60;
  const totalAmount = Math.max(0, subtotal - appliedDiscount + shippingCharge);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      const orderNumber = `GVE-${Math.floor(10000 + Math.random() * 90000)}`;
      const now = new Date();
      const dateStr = now.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

      const newOrder: Order = {
        id: `ord-${Date.now()}`,
        orderNumber,
        date: dateStr,
        items: [...items],
        subtotal,
        discount: appliedDiscount,
        shipping: shippingCharge,
        total: totalAmount,
        status: 'Confirmed',
        paymentMethod,
        customer: {
          name,
          email,
          phone: mobile,
          address,
          city,
          state,
          pincode,
        },
        trackingStep: 2,
        estimatedDelivery: '3–5 Business Days',
      };

      setConfirmedOrder(newOrder);
      onOrderPlaced(newOrder);
      setIsProcessing(false);
      setStep('confirmed');
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-3 sm:p-5 overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#FFFDF9] rounded-3xl shadow-2xl border border-[#EDE4DA] overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#EFE7DE] flex items-center justify-between bg-[#FAF6F0]">
          <div className="flex items-center gap-2">
            <span className="font-serif font-bold text-lg text-[#53101B] tracking-wide">
              GVE JEWELLS
            </span>
            <span className="text-xs text-[#8C6D62]">• Secure Checkout</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#8C6D62] hover:bg-[#EFE6DF] hover:text-[#53101B] transition cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {step === 'form' ? (
            <form onSubmit={handlePlaceOrder} className="space-y-6">
              {/* Order Items Preview Pill */}
              <div className="p-3.5 bg-[#FAF6F0] rounded-2xl border border-[#EDE4DA] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <ShoppingBag size={16} className="text-[#7E192B]" />
                  <span className="font-semibold text-[#2D1A1E]">
                    Ordering {items.reduce((s, i) => s + i.quantity, 0)} anti-tarnish pieces
                  </span>
                </div>
                <span className="font-bold text-[#53101B] font-serif text-sm">
                  ₹{totalAmount.toLocaleString('en-IN')}
                </span>
              </div>

              {/* 1. Customer & Shipping Info */}
              <div>
                <h3 className="text-sm font-bold text-[#53101B] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Truck size={16} className="text-[#7E192B]" />
                  <span>1. Delivery Address</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Gaurangi Sharma"
                      className="w-full px-3 py-2 bg-white border border-[#E8DDCF] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">
                      10-Digit Mobile (For Delivery SMS / WhatsApp) *
                    </label>
                    <input
                      type="tel"
                      required
                      pattern="[0-9]{10}"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="e.g. 9821044520"
                      className="w-full px-3 py-2 bg-white border border-[#E8DDCF] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. name@domain.com"
                      className="w-full px-3 py-2 bg-white border border-[#E8DDCF] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">
                      Street Address & Flat / House No. *
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House / Flat no., Apartment name, Street name"
                      className="w-full px-3 py-2 bg-white border border-[#E8DDCF] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Bengaluru"
                      className="w-full px-3 py-2 bg-white border border-[#E8DDCF] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">
                      State *
                    </label>
                    <input
                      type="text"
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="e.g. Karnataka"
                      className="w-full px-3 py-2 bg-white border border-[#E8DDCF] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#8C6D62] mb-1">
                      PIN Code *
                    </label>
                    <input
                      type="text"
                      required
                      pattern="[0-9]{6}"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="e.g. 560001"
                      className="w-full px-3 py-2 bg-white border border-[#E8DDCF] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7E192B]/20"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Payment Options */}
              <div className="pt-4 border-t border-[#EDE4DA]">
                <h3 className="text-sm font-bold text-[#53101B] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <CreditCard size={16} className="text-[#7E192B]" />
                  <span>2. Payment Method</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {/* UPI */}
                  <label
                    onClick={() => setPaymentMethod('UPI')}
                    className={`p-3.5 rounded-2xl border flex items-start gap-3 cursor-pointer transition ${
                      paymentMethod === 'UPI'
                        ? 'border-[#7E192B] bg-[#FAF1E4] shadow-2xs'
                        : 'border-[#EDE4DA] bg-white hover:bg-[#FAF7F2]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'UPI'}
                      onChange={() => setPaymentMethod('UPI')}
                      className="mt-0.5 text-[#7E192B] focus:ring-[#7E192B]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5 font-bold text-[#2D1A1E]">
                        <QrCode size={14} className="text-[#7E192B]" />
                        <span>Instant UPI (Fastest)</span>
                      </div>
                      <p className="text-[11px] text-[#8C6D62] mt-0.5">
                        Google Pay, PhonePe, Paytm, QR scan
                      </p>
                    </div>
                  </label>

                  {/* Card */}
                  <label
                    onClick={() => setPaymentMethod('Credit/Debit Card')}
                    className={`p-3.5 rounded-2xl border flex items-start gap-3 cursor-pointer transition ${
                      paymentMethod === 'Credit/Debit Card'
                        ? 'border-[#7E192B] bg-[#FAF1E4] shadow-2xs'
                        : 'border-[#EDE4DA] bg-white hover:bg-[#FAF7F2]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'Credit/Debit Card'}
                      onChange={() => setPaymentMethod('Credit/Debit Card')}
                      className="mt-0.5 text-[#7E192B] focus:ring-[#7E192B]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5 font-bold text-[#2D1A1E]">
                        <CreditCard size={14} className="text-[#7E192B]" />
                        <span>Credit / Debit Card</span>
                      </div>
                      <p className="text-[11px] text-[#8C6D62] mt-0.5">
                        Visa, Mastercard, RuPay, Amex
                      </p>
                    </div>
                  </label>

                  {/* Net Banking */}
                  <label
                    onClick={() => setPaymentMethod('Net Banking')}
                    className={`p-3.5 rounded-2xl border flex items-start gap-3 cursor-pointer transition ${
                      paymentMethod === 'Net Banking'
                        ? 'border-[#7E192B] bg-[#FAF1E4] shadow-2xs'
                        : 'border-[#EDE4DA] bg-white hover:bg-[#FAF7F2]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'Net Banking'}
                      onChange={() => setPaymentMethod('Net Banking')}
                      className="mt-0.5 text-[#7E192B] focus:ring-[#7E192B]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5 font-bold text-[#2D1A1E]">
                        <Building2 size={14} className="text-[#7E192B]" />
                        <span>Net Banking</span>
                      </div>
                      <p className="text-[11px] text-[#8C6D62] mt-0.5">
                        HDFC, ICICI, SBI, Axis & all major banks
                      </p>
                    </div>
                  </label>

                  {/* COD */}
                  <label
                    onClick={() => setPaymentMethod('Cash on Delivery')}
                    className={`p-3.5 rounded-2xl border flex items-start gap-3 cursor-pointer transition ${
                      paymentMethod === 'Cash on Delivery'
                        ? 'border-[#7E192B] bg-[#FAF1E4] shadow-2xs'
                        : 'border-[#EDE4DA] bg-white hover:bg-[#FAF7F2]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'Cash on Delivery'}
                      onChange={() => setPaymentMethod('Cash on Delivery')}
                      className="mt-0.5 text-[#7E192B] focus:ring-[#7E192B]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5 font-bold text-[#2D1A1E]">
                        <Banknote size={14} className="text-[#7E192B]" />
                        <span>Cash on Delivery</span>
                      </div>
                      <p className="text-[11px] text-[#8C6D62] mt-0.5">
                        Pay cash or scan QR upon delivery
                      </p>
                    </div>
                  </label>
                </div>

                {/* Sub-options for UPI */}
                {paymentMethod === 'UPI' && (
                  <div className="mt-3 p-3.5 bg-[#FAF6F0] rounded-xl border border-[#EDE4DA] text-xs">
                    <p className="font-semibold text-[#53101B] mb-2">Select your UPI App:</p>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setUpiOption('gpay')}
                        className={`py-2 px-3 rounded-lg border text-center font-medium cursor-pointer ${
                          upiOption === 'gpay'
                            ? 'border-[#7E192B] bg-white text-[#7E192B] font-bold shadow-2xs'
                            : 'border-[#E8DDCF] bg-white/60 text-[#5C453C]'
                        }`}
                      >
                        Google Pay
                      </button>
                      <button
                        type="button"
                        onClick={() => setUpiOption('phonepe')}
                        className={`py-2 px-3 rounded-lg border text-center font-medium cursor-pointer ${
                          upiOption === 'phonepe'
                            ? 'border-[#7E192B] bg-white text-[#7E192B] font-bold shadow-2xs'
                            : 'border-[#E8DDCF] bg-white/60 text-[#5C453C]'
                        }`}
                      >
                        PhonePe
                      </button>
                      <button
                        type="button"
                        onClick={() => setUpiOption('paytm')}
                        className={`py-2 px-3 rounded-lg border text-center font-medium cursor-pointer ${
                          upiOption === 'paytm'
                            ? 'border-[#7E192B] bg-white text-[#7E192B] font-bold shadow-2xs'
                            : 'border-[#E8DDCF] bg-white/60 text-[#5C453C]'
                        }`}
                      >
                        Paytm UPI
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-4 border-t border-[#EDE4DA]">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-4 bg-[#6B1724] hover:bg-[#851C2D] text-white rounded-2xl font-bold text-sm tracking-wide uppercase transition flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 cursor-pointer"
                >
                  {isProcessing ? (
                    <span>Securing Order...</span>
                  ) : (
                    <>
                      <span>Place Order • ₹{totalAmount.toLocaleString('en-IN')}</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>

                <p className="text-center text-[11px] text-[#8C6D62] mt-2.5 flex items-center justify-center gap-1">
                  <ShieldCheck size={13} className="text-emerald-600" />
                  <span>256-bit Encrypted Payment • 7-Day Doorstep Returns</span>
                </p>
              </div>
            </form>
          ) : (
            /* Order Confirmation Step */
            confirmedOrder && (
              <div className="py-6 text-center space-y-6">
                <div className="w-18 h-18 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-xs">
                  <CheckCircle2 size={36} />
                </div>

                <div>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FAF1E4] text-[#7E192B] text-xs font-semibold mb-2">
                    <Sparkles size={13} className="text-[#C59B27]" /> Order Confirmed
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A0D17]">
                    Your GVE Jewells order has been placed! ✨
                  </h2>
                  <p className="text-xs text-[#5C453C] mt-1">
                    Thank you, {confirmedOrder.customer.name}! Order ID:{' '}
                    <strong className="text-[#7E192B] font-mono">{confirmedOrder.orderNumber}</strong>
                  </p>
                  <p className="text-[11px] text-[#8C6D62] mt-0.5">
                    Order confirmation & dispatch tracking sent to {confirmedOrder.customer.email}
                  </p>
                </div>

                {/* Tracking Progress */}
                <div className="p-4 bg-[#FAF6F0] rounded-2xl border border-[#EDE4DA] max-w-lg mx-auto text-left">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#53101B] mb-3">
                    <span className="flex items-center gap-1.5">
                      <PackageCheck size={16} className="text-emerald-600" />
                      Status: Confirmed & Dispatched Soon
                    </span>
                    <span className="text-[#8C6D62]">{confirmedOrder.estimatedDelivery}</span>
                  </div>

                  {/* Steps visual */}
                  <div className="grid grid-cols-4 gap-1 text-center text-[10px] font-semibold text-[#8C6D62]">
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px]">
                        ✓
                      </div>
                      <span className="text-[#53101B]">Confirmed</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-6 h-6 rounded-full bg-[#E5B869] text-[#53101B] flex items-center justify-center text-[10px] font-bold">
                        2
                      </div>
                      <span>Packed</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-6 h-6 rounded-full bg-[#EFE6DF] text-[#8C6D62] flex items-center justify-center text-[10px]">
                        3
                      </div>
                      <span>Shipped</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-6 h-6 rounded-full bg-[#EFE6DF] text-[#8C6D62] flex items-center justify-center text-[10px]">
                        4
                      </div>
                      <span>Delivered</span>
                    </div>
                  </div>
                </div>

                {/* Items and Address Summary */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-lg mx-auto text-xs">
                  <div className="p-3 bg-white rounded-xl border border-[#EDE4DA]">
                    <h4 className="font-bold text-[#53101B] mb-1">Delivering To:</h4>
                    <p className="text-[#5C453C]">{confirmedOrder.customer.name}</p>
                    <p className="text-[#8C6D62]">{confirmedOrder.customer.address}</p>
                    <p className="text-[#8C6D62]">
                      {confirmedOrder.customer.city}, {confirmedOrder.customer.state} - {confirmedOrder.customer.pincode}
                    </p>
                    <p className="text-[#8C6D62] mt-1">Mobile: {confirmedOrder.customer.phone}</p>
                  </div>

                  <div className="p-3 bg-white rounded-xl border border-[#EDE4DA]">
                    <h4 className="font-bold text-[#53101B] mb-1">Payment Summary:</h4>
                    <p className="text-[#5C453C]">Method: {confirmedOrder.paymentMethod}</p>
                    <p className="text-[#5C453C]">Subtotal: ₹{confirmedOrder.subtotal}</p>
                    {confirmedOrder.discount > 0 && (
                      <p className="text-emerald-700">Discount: -₹{confirmedOrder.discount}</p>
                    )}
                    <p className="font-bold text-[#53101B] pt-1 mt-1 border-t border-[#F0E8DF]">
                      Total Paid: ₹{confirmedOrder.total}
                    </p>
                  </div>
                </div>

                <div className="flex justify-center gap-3 pt-4">
                  <button
                    onClick={onClose}
                    className="px-6 py-2.5 bg-[#6B1724] hover:bg-[#851C2D] text-white rounded-xl text-xs font-semibold transition cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};
