import React from 'react';
import { Star, ShoppingCart, Eye } from 'lucide-react';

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

export default function ProductCard({ product, onOpenModal, onAddToCart }) {
  const { name, category, price, rating, image, inStock } = product;

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />);
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(
          <div key={i} className="relative">
            <Star className="h-3.5 w-3.5 text-slate-300 dark:text-slate-600" />
            <div className="absolute top-0 left-0 w-1/2 overflow-hidden">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            </div>
          </div>
        );
      } else {
        stars.push(<Star key={i} className="h-3.5 w-3.5 text-slate-300 dark:text-slate-600" />);
      }
    }
    return stars;
  };

  const formatCategory = (cat) => {
    return categoryNames[cat] || cat;
  };

  return (
    <div className="group relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800/80 shadow-sm hover:shadow-xl dark:hover:shadow-primary-950/20 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full active:scale-[0.99]">
      {/* Product Image Panel */}
      <div className="relative overflow-hidden aspect-[4/3] bg-slate-100 dark:bg-slate-950">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Out of Stock Label & Category Badge */}
        <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
          <span className="px-2.5 py-1 text-[10px] font-bold text-primary-600 dark:text-primary-300 bg-white/90 dark:bg-slate-900/90 rounded-full border border-primary-100/60 dark:border-primary-800/60 backdrop-blur-sm uppercase tracking-wider">
            {formatCategory(category)}
          </span>
          {!inStock && (
            <span className="px-2.5 py-1 text-[10px] font-bold text-red-600 dark:text-red-300 bg-white/90 dark:bg-slate-900/90 rounded-full border border-red-100/60 dark:border-red-900/60 backdrop-blur-sm uppercase tracking-wider">
              Out of stock
            </span>
          )}
        </div>

        {/* Hover Action Overlays */}
        <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={() => onOpenModal(product)}
            className="p-3 bg-white dark:bg-slate-800 text-slate-800 dark:text-white rounded-full hover:bg-primary-500 hover:text-white dark:hover:bg-primary-500 transition-all duration-205 shadow-md hover:scale-110 active:scale-90 cursor-pointer"
            title="Quick View"
          >
            <Eye className="h-5 w-5" />
          </button>
          {inStock && (
            <button
              onClick={() => onAddToCart(product)}
              className="p-3 bg-white dark:bg-slate-800 text-slate-800 dark:text-white rounded-full hover:bg-secondary-500 hover:text-white dark:hover:bg-secondary-500 transition-all duration-205 shadow-md hover:scale-110 active:scale-90 cursor-pointer"
              title="Add to Cart"
            >
              <ShoppingCart className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {/* Info Content */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-2">
          <div className="flex">{renderStars(rating)}</div>
          <span className="text-[11px] text-slate-455 font-semibold mt-0.5">({rating})</span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-slate-800 dark:text-white text-base leading-tight mb-2 group-hover:text-primary-500 transition-colors line-clamp-1">
          {name}
        </h3>

        {/* Price & Cart Trigger */}
        <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
          <span className="text-lg font-extrabold text-slate-900 dark:text-white">
            ₹{price.toLocaleString('en-IN')}
          </span>
          
          {inStock ? (
            <button
              onClick={() => onAddToCart(product)}
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 border border-primary-100/60 dark:border-primary-900/40 rounded-xl hover:bg-primary-500 hover:text-white dark:hover:bg-primary-500 transition-all active:scale-[0.95] cursor-pointer"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              Add
            </button>
          ) : (
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 px-3 py-2 rounded-xl">
              Unavailable
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
