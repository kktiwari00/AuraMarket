import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, RefreshCw } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

export default function Shop({ 
  selectedCategory, 
  setSelectedCategory, 
  searchQuery,
  setSearchQuery,
  onOpenModal, 
  onAddToCart 
}) {
  const [sortBy, setSortBy] = useState('featured');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortBy('featured');
    setOnlyInStock(false);
  };

  const processedProducts = useMemo(() => {
    let result = [...products];

    // Category Filter
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Search query matching (matches title, description, and category names)
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().replace('_', ' ').includes(query)
      );
    }

    // Stock Filter
    if (onlyInStock) {
      result = result.filter(p => p.inStock);
    }

    // Sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'featured':
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }, [selectedCategory, searchQuery, onlyInStock, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      
      {/* Sticky horizontal categories scrollbar - shows every time when scrolling */}
      <div className="sticky top-20 z-30 bg-slate-50/95 dark:bg-slate-950/95 backdrop-blur-md py-4 mb-6 border-b border-slate-100 dark:border-slate-800/80 flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              setSelectedCategory(cat.id);
              // Clear search query if they explicitly switch categories so they don't get empty results
              setSearchQuery('');
            }}
            className={`px-4.5 py-2.5 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer active:scale-95 flex items-center gap-1.5 shadow-xs ${
              selectedCategory === cat.id
                ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-md shadow-primary-500/20'
                : 'bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
            }`}
          >
            <span>{cat.name}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* DESKTOP SIDEBAR - Categories & Preferences */}
        <aside className="hidden lg:block w-64 shrink-0 space-y-6">
          {/* Categories card list in sidebar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm">
            <h3 className="font-extrabold text-slate-800 dark:text-white mb-4 uppercase tracking-wider text-xs">Categories</h3>
            <div className="space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setSearchQuery('');
                  }}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400'
                      : 'text-slate-500 hover:text-slate-850 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <span>{cat.name}</span>
                  {selectedCategory === cat.id && (
                    <span className="w-1.5 h-1.5 bg-primary-550 rounded-full" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 space-y-4 shadow-sm">
            <h3 className="font-extrabold text-slate-800 dark:text-white mb-2 uppercase tracking-wider text-xs">Preferences</h3>
            
            {/* Stock filter */}
            <label className="flex items-center gap-2.5 text-xs text-slate-650 dark:text-slate-400 font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
                className="h-4 w-4 rounded-md border-slate-355 text-primary-650 focus:ring-primary-500 accent-primary-500 cursor-pointer"
              />
              <span>Only show items in stock</span>
            </label>

            {/* Reset Filter Button */}
            <button
              onClick={handleResetFilters}
              className="w-full flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-750 border border-slate-200/40 dark:border-slate-700/60 rounded-xl transition-all cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Reset All Filters
            </button>
          </div>
        </aside>

        {/* PRODUCT CATALOG WORKSPACE */}
        <main className="flex-1 space-y-6">
          {/* Search bar & Sorting bar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 p-4 rounded-3xl flex flex-col sm:flex-row gap-4 items-center justify-between shadow-xs">
            {/* Search input */}
            <div className="relative w-full sm:max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search className="h-4.5 w-4.5" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  // When user types in search bar, reset category to 'all' to show global results
                  if (e.target.value.trim() !== '') {
                    setSelectedCategory('all');
                  }
                }}
                placeholder="Search premium products..."
                className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 rounded-2xl text-sm outline-none focus:border-primary-500 transition-colors dark:text-white"
              />
            </div>

            {/* Sorting dropdown */}
            <div className="flex gap-2 w-full sm:w-auto shrink-0 justify-end">
              <div className="relative flex items-center bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 px-3 py-2 rounded-2xl w-full sm:w-auto">
                <ArrowUpDown className="h-4 w-4 text-slate-400 mr-2" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-sm font-semibold border-none outline-none cursor-pointer text-slate-750 dark:text-slate-250 pr-6 w-full sm:w-auto"
                >
                  <option value="featured" className="dark:bg-slate-900 text-slate-800 dark:text-white">Sort: Featured</option>
                  <option value="price-low" className="dark:bg-slate-900 text-slate-800 dark:text-white">Price: Low to High</option>
                  <option value="price-high" className="dark:bg-slate-900 text-slate-800 dark:text-white">Price: High to Low</option>
                  <option value="rating" className="dark:bg-slate-900 text-slate-800 dark:text-white">Top Rated</option>
                </select>
              </div>

              {/* Preferences button on mobile */}
              <button
                onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                className="lg:hidden p-3 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 rounded-2xl text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer"
                title="Filters"
              >
                <SlidersHorizontal className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

          {/* MOBILE PREFERENCES OPTIONS */}
          {mobileFiltersOpen && (
            <div className="lg:hidden bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 p-5 rounded-3xl space-y-4 animate-slide-down shadow-md">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-xs text-slate-650 dark:text-slate-400 font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyInStock}
                    onChange={(e) => setOnlyInStock(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-350 text-primary-650 focus:ring-primary-500 accent-primary-500"
                  />
                  <span>Only show items in stock</span>
                </label>

                <button
                  onClick={handleResetFilters}
                  className="text-xs font-bold text-primary-550 hover:underline flex items-center gap-1"
                >
                  Clear All
                </button>
              </div>
            </div>
          )}

          {/* PRODUCT GRID */}
          {processedProducts.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-16 rounded-3xl flex flex-col items-center justify-center text-center space-y-4 shadow-sm">
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-full border border-slate-100 dark:border-slate-800">
                <Search className="h-8 w-8 text-slate-400" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 dark:text-white text-lg">No matching products found</h3>
                <p className="text-slate-550 dark:text-slate-400 text-sm mt-1 max-w-sm">
                  We couldn't locate anything matching your criteria. Try adjusting your preferences or query string.
                </p>
              </div>
              <button
                onClick={handleResetFilters}
                className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl text-xs transition-all shadow-md cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {processedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenModal={onOpenModal}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          )}
        </main>

      </div>
    </div>
  );
}
