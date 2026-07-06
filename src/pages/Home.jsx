import React from 'react';
import { ChevronRight, ArrowRight, Sparkles, Smartphone, Gift, ShieldAlert } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

export default function Home({ setCurrentTab, setSelectedCategory, onOpenModal, onAddToCart }) {
  // Extract 4 featured products
  const featuredProducts = products.filter(p => p.featured).slice(0, 4);

  // Map category icons to lucide icon representations or fallbacks
  const getCategoryIcon = (catId) => {
    switch (catId) {
      case 'groceries': return '🍎';
      case 'electronics': return '📺';
      case 'footwear': return '👟';
      case 'clothes_men': return '👕';
      case 'clothes_women': return '✨';
      case 'clothes_kids': return '👶';
      case 'beauty': return '🧴';
      case 'laptops': return '💻';
      case 'pcs': return '🖥️';
      case 'mobiles': return '📱';
      default: return '🛍️';
    }
  };

  const handleCategoryClick = (catId) => {
    setSelectedCategory(catId);
    setCurrentTab('shop');
  };

  return (
    <div className="space-y-16 pb-16 animate-fade-in">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white mt-6 mx-4 sm:mx-6 lg:mx-8 px-8 py-16 md:py-24 shadow-2xl">
        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-900/40 via-slate-950 to-slate-950 -z-10 opacity-90" />
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-primary-650/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-secondary-650/10 rounded-full blur-3xl" />

        <div className="max-w-3xl space-y-6 relative">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full text-xs font-bold text-primary-300 border border-white/10 backdrop-blur-md uppercase tracking-wider">
            <Sparkles className="h-3 w-3" /> Aura Premium Experience
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-[1.1] tracking-tight">
            Elevate Your <br />
            <span className="bg-gradient-to-r from-primary-400 via-violet-300 to-secondary-600 bg-clip-text text-transparent">
              Digital & Style
            </span> Lifestyle
          </h1>
          
          <p className="text-slate-350 text-base md:text-lg max-w-xl leading-relaxed">
            Discover a handpicked collection of modern laptops, high-performance PCs, fashion clothing, cosmetics, and organic groceries. All delivered to your geolocated doorstep.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => handleCategoryClick('all')}
              className="px-6 py-3.5 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 text-white font-bold rounded-2xl shadow-lg shadow-primary-500/20 transition-all flex items-center gap-1.5 group active:scale-[0.98]"
            >
              Shop Collections
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => setCurrentTab('about')}
              className="px-6 py-3.5 bg-white/10 hover:bg-white/15 text-white font-bold rounded-2xl border border-white/10 backdrop-blur-md transition-all active:scale-[0.98]"
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* 2. Horizontal Category Carousel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white">Shop by Category</h2>
            <p className="text-slate-450 dark:text-slate-500 text-sm mt-1">Explore our diverse collection of premium items</p>
          </div>
          <button 
            onClick={() => handleCategoryClick('all')} 
            className="text-sm font-bold text-primary-500 hover:text-primary-600 flex items-center gap-0.5 group"
          >
            View All
            <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.filter(c => c.id !== 'all').map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className="flex flex-col items-center justify-center p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl min-w-[110px] w-28 hover:border-primary-500 dark:hover:border-primary-500 hover:shadow-md hover:shadow-primary-500/5 transition-all group shrink-0"
            >
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-200">
                {getCategoryIcon(cat.id)}
              </div>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200 text-center line-clamp-2">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Promotional Double Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Banner 1 */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-650 to-primary-600 text-white p-8 flex flex-col justify-between aspect-[16/9] shadow-lg group">
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 bg-white/5 rounded-full blur-2xl group-hover:scale-110 transition-all duration-300" />
          <div className="space-y-2.5">
            <span className="text-[10px] font-bold tracking-wider uppercase bg-white/10 border border-white/10 px-2.5 py-1 rounded-full inline-block">Weekly Tech Sale</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">Supercharge your PC setups</h3>
            <p className="text-slate-200 text-xs sm:text-sm max-w-[240px]">Up to 25% off high-end desktop workstations & cooling rigs.</p>
          </div>
          <button 
            onClick={() => handleCategoryClick('pcs')}
            className="mt-6 flex items-center gap-1.5 text-sm font-bold bg-white text-primary-600 px-5 py-2.5 rounded-xl w-fit hover:shadow-md active:scale-95 transition-all"
          >
            Explore PCs <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Banner 2 */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-650 to-secondary-600 text-white p-8 flex flex-col justify-between aspect-[16/9] shadow-lg group">
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 bg-white/5 rounded-full blur-2xl group-hover:scale-110 transition-all duration-300" />
          <div className="space-y-2.5">
            <span className="text-[10px] font-bold tracking-wider uppercase bg-white/10 border border-white/10 px-2.5 py-1 rounded-full inline-block">100% Organic Grocery</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">Pure taste, delivered fast</h3>
            <p className="text-emerald-100 text-xs sm:text-sm max-w-[240px]">Direct organic matchas, roasted espresso beans, and fresh products.</p>
          </div>
          <button 
            onClick={() => handleCategoryClick('groceries')}
            className="mt-6 flex items-center gap-1.5 text-sm font-bold bg-white text-secondary-650 px-5 py-2.5 rounded-xl w-fit hover:shadow-md active:scale-95 transition-all"
          >
            Explore Groceries <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* 4. Featured Deals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white">Featured Deals</h2>
          <p className="text-slate-450 dark:text-slate-500 text-sm mt-1">Don\'t miss our top-rated trending selections</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenModal={onOpenModal}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
