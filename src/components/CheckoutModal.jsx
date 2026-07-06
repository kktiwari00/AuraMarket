import React, { useState, useEffect } from 'react';
import { X, MapPin, CreditCard, ChevronRight, CheckCircle2, Loader2, ArrowLeft } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CheckoutModal({ isOpen, onClose, cartItems, address, onClearCart, user }) {
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Processing, 4: Success
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    shippingAddress: address || '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    upiId: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (address) {
      setFormData(prev => ({ ...prev, shippingAddress: address }));
    }
  }, [address]);

  // Pre-fill user name if logged in
  useEffect(() => {
    if (user) {
      setFormData(prev => ({ ...prev, fullName: user.name }));
    }
  }, [user]);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const delivery = subtotal > 999 ? 0 : 99;
  const total = subtotal + delivery;

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleNextStep = () => {
    const newErrors = {};

    if (step === 1) {
      if (!formData.fullName) newErrors.fullName = "Name is required";
      if (!formData.phone) newErrors.phone = "Phone number is required";
      if (!formData.shippingAddress) newErrors.shippingAddress = "Delivery address is required";

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (paymentMethod === 'card') {
        if (!formData.cardNumber) newErrors.cardNumber = "Card number is required";
        else if (formData.cardNumber.replace(/\s/g, '').length !== 16) newErrors.cardNumber = "Invalid card number (must be 16 digits)";

        if (!formData.cardExpiry) newErrors.cardExpiry = "Expiry is required";
        else if (!/^\d{2}\/\d{2}$/.test(formData.cardExpiry)) newErrors.cardExpiry = "Format must be MM/YY";

        if (!formData.cardCvv) newErrors.cardCvv = "CVV is required";
        else if (formData.cardCvv.length !== 3) newErrors.cardCvv = "CVV must be 3 digits";
      } else if (paymentMethod === 'upi') {
        if (!formData.upiId) newErrors.upiId = "UPI ID is required";
        else if (!formData.upiId.includes('@')) newErrors.upiId = "Invalid UPI ID (e.g. name@bank)";
      }

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
      
      setStep(3);
      simulatePayment();
    }
  };

  const simulatePayment = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(4);
      onClearCart();
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
    }, 3000);
  };

  const resetAndClose = () => {
    setStep(1);
    setPaymentMethod('card');
    setFormData({
      fullName: user ? user.name : '',
      phone: '',
      shippingAddress: address || '',
      cardNumber: '',
      cardExpiry: '',
      cardCvv: '',
      upiId: ''
    });
    setErrors({});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={step === 4 ? resetAndClose : undefined}
      />

      {/* Modal Box */}
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 z-10 animate-scale-in max-h-[90vh] flex flex-col">
        
        {/* Header */}
        {step < 4 && (
          <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {step > 1 && (
                <button 
                  onClick={() => setStep(step - 1)} 
                  className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 rounded-lg mr-1 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
              )}
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">
                {step === 1 && "Shipping Details"}
                {step === 2 && "Payment Method"}
                {step === 3 && "Processing Order"}
              </h2>
            </div>
            <button 
              onClick={resetAndClose}
              className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-full transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Scrollable Form Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          
          {/* STEP 1: SHIPPING DETAILS */}
          {step === 1 && (
            <div className="space-y-4">
              {/* Full Name */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Enter recipient's name"
                  className={`w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border outline-none text-sm transition-all focus:bg-white dark:focus:bg-slate-900 ${
                    errors.fullName ? 'border-red-400 focus:border-red-500' : 'border-slate-200 dark:border-slate-700/60 focus:border-primary-500'
                  }`}
                />
                {errors.fullName && <p className="text-[10px] text-red-500 font-medium">{errors.fullName}</p>}
              </div>

              {/* Phone */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+91 XXXXX XXXXX"
                  className={`w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border outline-none text-sm transition-all focus:bg-white dark:focus:bg-slate-900 ${
                    errors.phone ? 'border-red-400 focus:border-red-500' : 'border-slate-200 dark:border-slate-700/60 focus:border-primary-500'
                  }`}
                />
                {errors.phone && <p className="text-[10px] text-red-500 font-medium">{errors.phone}</p>}
              </div>

              {/* Address */}
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Delivery Address</label>
                  {address && (
                    <span className="text-[10px] text-secondary-600 dark:text-secondary-400 font-bold flex items-center gap-0.5 animate-pulse">
                      <MapPin className="h-3 w-3" /> Exact GPS Verified
                    </span>
                  )}
                </div>
                <textarea
                  name="shippingAddress"
                  value={formData.shippingAddress}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Enter house details, building, area and landmark..."
                  className={`w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border outline-none text-sm transition-all resize-none focus:bg-white dark:focus:bg-slate-900 ${
                    errors.shippingAddress ? 'border-red-400 focus:border-red-500' : 'border-slate-200 dark:border-slate-700/60 focus:border-primary-500'
                  }`}
                />
                {errors.shippingAddress && <p className="text-[10px] text-red-500 font-medium">{errors.shippingAddress}</p>}
              </div>

              {/* Order Summary Panel */}
              <div className="bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl mt-4">
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider block mb-2">Checkout Summary</span>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Items subtotal</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm border-b border-slate-100 dark:border-slate-800 pb-2 mt-1">
                  <span className="text-slate-500">Delivery charge</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {delivery === 0 ? "FREE" : `₹${delivery.toLocaleString('en-IN')}`}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-slate-800 dark:text-white pt-2.5">
                  <span>Grand Total</span>
                  <span className="text-primary-500">₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: PAYMENT METHOD */}
          {step === 2 && (
            <div className="space-y-5">
              {/* Payment selector pills */}
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'card', name: 'Card', icon: CreditCard },
                  { id: 'upi', name: 'UPI', icon: MapPin },
                  { id: 'cod', name: 'COD', icon: CheckCircle2 }
                ].map(method => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => { setPaymentMethod(method.id); setErrors({}); }}
                    className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all cursor-pointer ${
                      paymentMethod === method.id 
                        ? 'border-primary-500 bg-primary-50/40 dark:bg-primary-950/20 text-primary-500 font-bold' 
                        : 'border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-950/40 hover:bg-slate-50 dark:hover:bg-slate-900'
                    }`}
                  >
                    <method.icon className="h-5 w-5 mb-1.5" />
                    <span className="text-xs">{method.name}</span>
                  </button>
                ))}
              </div>

              {/* CARD DETAILS FORM */}
              {paymentMethod === 'card' && (
                <div className="space-y-4 animate-slide-up">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Cardholder Number</label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, '').slice(0, 16);
                        const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
                        handleInputChange({ target: { name: 'cardNumber', value: formatted } });
                      }}
                      placeholder="4000 1234 5678 9010"
                      className={`w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border outline-none text-sm transition-all focus:bg-white dark:focus:bg-slate-900 ${
                        errors.cardNumber ? 'border-red-400 focus:border-red-500' : 'border-slate-200 dark:border-slate-700/60 focus:border-primary-500'
                      }`}
                    />
                    {errors.cardNumber && <p className="text-[10px] text-red-500 font-medium">{errors.cardNumber}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Expiry (MM/YY)</label>
                      <input
                        type="text"
                        name="cardExpiry"
                        value={formData.cardExpiry}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, '').slice(0, 4);
                          const formatted = val.length >= 3 ? `${val.slice(0, 2)}/${val.slice(2)}` : val;
                          handleInputChange({ target: { name: 'cardExpiry', value: formatted } });
                        }}
                        placeholder="12/28"
                        className={`w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border outline-none text-sm transition-all focus:bg-white dark:focus:bg-slate-900 ${
                          errors.cardExpiry ? 'border-red-400 focus:border-red-500' : 'border-slate-200 dark:border-slate-700/60 focus:border-primary-500'
                        }`}
                      />
                      {errors.cardExpiry && <p className="text-[10px] text-red-500 font-medium">{errors.cardExpiry}</p>}
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">CVV</label>
                      <input
                        type="password"
                        name="cardCvv"
                        value={formData.cardCvv}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, '').slice(0, 3);
                          handleInputChange({ target: { name: 'cardCvv', value: val } });
                        }}
                        placeholder="•••"
                        className={`w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border outline-none text-sm transition-all focus:bg-white dark:focus:bg-slate-900 ${
                          errors.cardCvv ? 'border-red-400 focus:border-red-500' : 'border-slate-200 dark:border-slate-700/60 focus:border-primary-500'
                        }`}
                      />
                      {errors.cardCvv && <p className="text-[10px] text-red-500 font-medium">{errors.cardCvv}</p>}
                    </div>
                  </div>
                </div>
              )}

              {/* UPI DETAILS FORM */}
              {paymentMethod === 'upi' && (
                <div className="space-y-4 animate-slide-up">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">UPI ID / VPA</label>
                    <input
                      type="text"
                      name="upiId"
                      value={formData.upiId}
                      onChange={handleInputChange}
                      placeholder="e.g. name@upi"
                      className={`w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border outline-none text-sm transition-all focus:bg-white dark:focus:bg-slate-900 ${
                        errors.upiId ? 'border-red-400 focus:border-red-500' : 'border-slate-200 dark:border-slate-700/60 focus:border-primary-500'
                      }`}
                    />
                    {errors.upiId && <p className="text-[10px] text-red-500 font-medium">{errors.upiId}</p>}
                  </div>
                </div>
              )}

              {/* CASH ON DELIVERY DETAILS */}
              {paymentMethod === 'cod' && (
                <div className="p-4 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/60 rounded-2xl text-slate-600 dark:text-slate-350 text-sm leading-relaxed animate-slide-up">
                  <p className="font-semibold text-emerald-800 dark:text-emerald-400 mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0" /> Pay with cash on arrival
                  </p>
                  No card details or pre-payments required. You will be able to verify your items and hand over the cash directly to the delivery partner.
                </div>
              )}
            </div>
          )}

          {/* STEP 3: PROCESSING ORDER */}
          {step === 3 && (
            <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
              <Loader2 className="h-12 w-12 text-primary-500 animate-spin" />
              <div>
                <h3 className="font-bold text-lg text-slate-800 dark:text-white">Simulating Secure Payment</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                  Connecting to payment gateway... Do not close or refresh this tab.
                </p>
              </div>
            </div>
          )}

          {/* STEP 4: SUCCESS VIEW */}
          {step === 4 && (
            <div className="flex flex-col items-center justify-center text-center py-8 space-y-5 animate-scale-in">
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950 rounded-full border border-emerald-150 dark:border-emerald-900">
                <CheckCircle2 className="h-14 w-14 text-emerald-500" />
              </div>
              
              <div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">Order Confirmed!</h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1.5">
                  Thank you, <span className="font-bold text-slate-800 dark:text-slate-200">{formData.fullName}</span>! Your payment of <span className="font-extrabold text-primary-500">₹{total.toLocaleString('en-IN')}</span> was successful.
                </p>
                {user && (
                  <p className="text-xs text-slate-400 mt-2 font-medium">
                    A real invoice receipt has been sent to your registered email: <span className="text-primary-500 font-bold">{user.email}</span>.
                  </p>
                )}
              </div>

              {/* Details table summary */}
              <div className="w-full bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800 rounded-2xl p-4 text-left text-xs space-y-2">
                <div className="flex justify-between pb-1 border-b border-slate-100 dark:border-slate-800">
                  <span className="font-semibold text-slate-400">Order ID</span>
                  <span className="font-bold text-slate-700 dark:text-slate-200">#AM-{Math.floor(100000 + Math.random() * 900000)}</span>
                </div>
                <div className="flex justify-between pb-1 border-b border-slate-100 dark:border-slate-800">
                  <span className="font-semibold text-slate-400">Delivery Address</span>
                  <span className="font-bold text-slate-700 dark:text-slate-200 truncate max-w-[200px]">{formData.shippingAddress}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-400">Estimated Delivery</span>
                  <span className="font-bold text-secondary-500">Tomorrow, by 12:00 PM</span>
                </div>
              </div>

              <button
                onClick={resetAndClose}
                className="w-full bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 text-white font-semibold py-3.5 rounded-2xl shadow-lg transition-all active:scale-[0.98] cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          )}

        </div>

        {/* Footer actions for step 1 & 2 */}
        {step < 3 && (
          <div className="p-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end bg-slate-50/30 dark:bg-slate-950/20">
            <button
              onClick={handleNextStep}
              className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-2xl flex items-center gap-1.5 transition-all shadow-md active:scale-97 cursor-pointer"
            >
              {step === 1 ? "Next: Payment" : `Pay ₹${total.toLocaleString('en-IN')}`}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
