import React from 'react';
import { X, ShoppingBag, Trash2, Minus, Plus, CreditCard } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQty, onRemove, onCheckout }) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const delivery = subtotal > 999 || subtotal === 0 ? 0 : 99;
  const total = subtotal + delivery;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        {/* Sliding Panel */}
        <div className="w-screen max-w-md bg-white dark:bg-slate-900 shadow-2xl flex flex-col border-l border-slate-100 dark:border-slate-800 animate-fade-in">
          {/* Header */}
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-primary-500" />
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">Shopping Cart</h2>
              {cartItems.length > 0 && (
                <span className="bg-primary-100 dark:bg-primary-950/60 text-primary-600 dark:text-primary-400 font-bold px-2 py-0.5 rounded-full text-xs">
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              )}
            </div>
            <button 
              onClick={onClose}
              className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-full transition-colors cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          {/* Cart Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
                <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-full border border-slate-100 dark:border-slate-800">
                  <ShoppingBag className="h-10 w-10 text-red-500" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-white text-lg">Your cart is empty</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                    Add items from the store to see them here!
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl text-sm transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  Shop Now
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div 
                  key={item.id}
                  className="flex gap-4 p-4 bg-slate-50 dark:bg-slate-950/30 border border-slate-100 dark:border-slate-800/80 rounded-2xl transition-all"
                >
                  {/* Thumb */}
                  <div className="w-20 h-20 bg-slate-100 dark:bg-slate-900 rounded-xl overflow-hidden shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>

                  {/* Title & Qty */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-white text-sm line-clamp-1">
                        {item.name}
                      </h4>
                      <p className="text-slate-405 text-xs font-semibold uppercase mt-0.5">{item.category}</p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      {/* Qty edit */}
                      <div className="flex items-center border border-slate-200 dark:border-slate-850 rounded-xl p-0.5 bg-white dark:bg-slate-900">
                        <button 
                          onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-lg transition-colors cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-slate-800 dark:text-white">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-lg transition-colors cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      {/* Delete icon */}
                      <button
                        onClick={() => onRemove(item.id)}
                        className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg transition-colors cursor-pointer"
                        title="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-right flex flex-col justify-between">
                    <span className="font-extrabold text-sm text-slate-800 dark:text-white">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-slate-400 font-semibold">₹{item.price.toLocaleString('en-IN')} ea</span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Pricing & Checkout Panel */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/30 space-y-4">
              <div className="space-y-2.5">
                <div className="flex justify-between text-sm text-slate-600 dark:text-slate-450">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-600 dark:text-slate-450">
                  <span>Delivery Fee</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {delivery === 0 ? <span className="text-secondary-500 font-bold">FREE</span> : `₹${delivery.toLocaleString('en-IN')}`}
                  </span>
                </div>
                {delivery > 0 && (
                  <p className="text-[10px] text-slate-400 text-right">
                    Spend <span className="font-bold text-primary-500">₹{(999 - subtotal).toLocaleString('en-IN')}</span> more for FREE delivery!
                  </p>
                )}
                <div className="border-t border-slate-100 dark:border-slate-800 pt-2.5 flex justify-between text-base font-bold text-slate-800 dark:text-white">
                  <span>Estimated Total</span>
                  <span className="text-lg text-primary-600 dark:text-primary-400">₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button
                onClick={onCheckout}
                className="w-full bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 text-white font-semibold py-3.5 px-4 rounded-2xl shadow-lg shadow-primary-500/25 transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
              >
                <CreditCard className="h-4.5 w-4.5" />
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
