import React, { useState } from 'react';
import { X, Star, ShoppingCart, Minus, Plus, Heart, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

const categoryNames = {
  groceries: "Groceries",
  electronics: "Electronics",
  footwear: "Footwear",
  clothes_men: "Men's Clothing",
  clothes_women: "Women's Clothing",
  clothes_kids: "Kids' Clothing",
  beauty: "Beauty & Skincare",
  laptops: "Laptops",
  pcs: "PCs & Desktops",
  mobiles: "Mobile Phones"
};

export default function ProductModal({ product, isOpen, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  if (!isOpen || !product) return null;

  const { name, category, price, rating, reviewsCount, description, image, specs, inStock } = product;

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    setQuantity(1);
    onClose();
  };

  const incrementQty = () => setQuantity(q => q + 1);
  const decrementQty = () => setQuantity(q => q > 1 ? q - 1 : 1);

  const formatCategory = (cat) => {
    return categoryNames[cat] || cat;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Box */}
      <div className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800/80 z-10 animate-scale-in max-h-[90vh] flex flex-col">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 p-2 bg-slate-100 dark:bg-slate-850 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white rounded-full transition-colors z-20 cursor-pointer"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {/* Scrollable Container */}
        <div className="overflow-y-auto p-6 md:p-8 flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Column 1: Image & Badges */}
            <div className="relative aspect-[4/3] md:aspect-square rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800">
              <img 
                src={image} 
                alt={name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                <span className="px-3 py-1.5 text-xs font-bold text-primary-600 dark:text-primary-300 bg-white/95 dark:bg-slate-900/90 rounded-full border border-slate-200 dark:border-slate-800 backdrop-blur-sm uppercase tracking-wider">
                  {formatCategory(category)}
                </span>
              </div>
            </div>

            {/* Column 2: Details */}
            <div className="flex flex-col">
              {/* Product Info */}
              <div className="border-b border-slate-100 dark:border-slate-800 pb-5">
                <div className="flex items-center gap-2 mb-2 text-sm text-slate-500">
                  <div className="flex items-center text-amber-500">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="font-bold ml-1 text-slate-700 dark:text-slate-300">{rating}</span>
                  </div>
                  <span>•</span>
                  <span>{reviewsCount} reviews</span>
                </div>
                
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-3">
                  {name}
                </h2>
                
                <span className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white">
                  ₹{price.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Description */}
              <div className="py-5 border-b border-slate-100 dark:border-slate-800">
                <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Description</h4>
                <p className="text-slate-650 dark:text-slate-300 text-sm leading-relaxed">
                  {description}
                </p>
              </div>

              {/* Technical Specifications */}
              {specs && Object.keys(specs).length > 0 && (
                <div className="py-5 border-b border-slate-100 dark:border-slate-800">
                  <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2.5">Specifications</h4>
                  <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                    {Object.entries(specs).map(([key, val]) => (
                      <div key={key} className="text-xs border-b border-slate-50 dark:border-slate-800/40 pb-1.5">
                        <span className="font-semibold text-slate-400 dark:text-slate-500 block mb-0.5">{key}</span>
                        <span className="font-bold text-slate-700 dark:text-slate-200">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Customer Value Prop */}
              <div className="grid grid-cols-3 gap-2 py-5 border-b border-slate-100 dark:border-slate-800 text-[10px] sm:text-xs text-slate-500 dark:text-slate-400">
                <div className="flex flex-col items-center text-center p-2 rounded-xl bg-slate-50 dark:bg-slate-950/40">
                  <Truck className="h-4.5 w-4.5 text-primary-500 mb-1" />
                  <span className="font-bold">Free Delivery</span>
                </div>
                <div className="flex flex-col items-center text-center p-2 rounded-xl bg-slate-50 dark:bg-slate-950/40">
                  <RefreshCw className="h-4.5 w-4.5 text-primary-500 mb-1" />
                  <span className="font-bold">30-day Returns</span>
                </div>
                <div className="flex flex-col items-center text-center p-2 rounded-xl bg-slate-50 dark:bg-slate-950/40">
                  <ShieldCheck className="h-4.5 w-4.5 text-primary-500 mb-1" />
                  <span className="font-bold">1-Year Warranty</span>
                </div>
              </div>

              {/* Add To Cart Controls */}
              <div className="pt-6 flex flex-col sm:flex-row gap-4 items-center">
                {inStock ? (
                  <>
                    {/* Quantity selectors */}
                    <div className="flex items-center border border-slate-200 dark:border-slate-700/60 rounded-2xl p-1 bg-slate-50 dark:bg-slate-950/40 shrink-0">
                      <button 
                        onClick={decrementQty}
                        className="p-2 hover:bg-white dark:hover:bg-slate-855 text-slate-500 hover:text-slate-855 dark:hover:text-white rounded-xl transition-colors cursor-pointer"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-10 text-center font-bold text-slate-800 dark:text-white">{quantity}</span>
                      <button 
                        onClick={incrementQty}
                        className="p-2 hover:bg-white dark:hover:bg-slate-855 text-slate-500 hover:text-slate-855 dark:hover:text-white rounded-xl transition-colors cursor-pointer"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Action buttons */}
                    <div className="flex gap-2 w-full">
                      <button
                        onClick={handleAddToCart}
                        className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3.5 px-6 rounded-2xl shadow-lg shadow-primary-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                      >
                        <ShoppingCart className="h-4.5 w-4.5" />
                        Add to Cart
                      </button>
                      <button
                        onClick={() => setIsWishlisted(!isWishlisted)}
                        className={`p-3.5 border rounded-2xl transition-all cursor-pointer ${
                          isWishlisted 
                            ? 'border-red-205 dark:border-red-900 bg-red-50 dark:bg-red-950/30 text-red-500' 
                            : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="w-full text-center py-3 bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800 text-slate-400 dark:text-slate-500 rounded-2xl font-bold">
                    This item is currently unavailable
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
