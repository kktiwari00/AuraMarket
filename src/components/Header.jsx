import React, { useState } from 'react';
import { ShoppingBag, Sun, Moon, LogIn, LogOut, Laptop, Menu, X, Search } from 'lucide-react';
import LocationFetcher from './LocationFetcher';

export default function Header({ 
  currentTab, 
  setCurrentTab, 
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  theme, 
  toggleTheme, 
  user, 
  onLogout, 
  onOpenLogin, 
  cartCount, 
  onOpenCart,
  address,
  setAddress
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const navLinks = [
    { id: 'home', name: 'Home' },
    { id: 'shop', name: 'Shop' },
    { id: 'about', name: 'About' }
  ];

  const handleLogoClick = (e) => {
    e.preventDefault();
    setSelectedCategory('all');
    setSearchQuery('');
    setCurrentTab('home');
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setSelectedCategory('all'); // Clear category filter to show global matches
    if (currentTab !== 'shop') {
      setCurrentTab('shop');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full glass shadow-xs transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 gap-4">
          
          {/* Logo - clicking resets filters & goes to home */}
          <div className="flex items-center gap-8 shrink-0">
            <a 
              href="#home" 
              onClick={handleLogoClick}
              className="flex items-center gap-2 text-2xl font-black bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent hover:opacity-90 transition-opacity active:scale-98"
            >
              <Laptop className="h-7 w-7 text-primary-500 shrink-0" />
              <span>Aura<span className='text-[#d97706]'>M</span>arket</span>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    if (link.id === 'shop') {
                      setSelectedCategory('all');
                      setSearchQuery('');
                    }
                    setCurrentTab(link.id);
                  }}
                  className={`text-sm font-semibold tracking-wide transition-all ${
                    currentTab === link.id
                      ? 'text-primary-600 dark:text-primary-400 font-bold'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Global Header Search Bar - hidden on mobile/tablet */}
          <div className="hidden lg:block relative flex-1 max-w-xs xl:max-w-sm">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="h-4 w-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search products globally..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-150/50 dark:bg-slate-800/40 border border-slate-200/30 dark:border-slate-700/30 rounded-xl text-xs outline-none focus:border-primary-500 transition-colors dark:text-white"
            />
          </div>

          {/* Right Action Icons Panel */}
          <div className="hidden md:flex items-center gap-6 shrink-0">
            {/* Geolocation Widget */}
            <LocationFetcher address={address} setAddress={setAddress} />

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl bg-slate-100/60 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-770 transition-colors cursor-pointer"
              title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Shopping Cart Trigger */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-xl bg-slate-100/60 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 h-5 w-5 bg-gradient-to-r from-primary-900 to-primary-500 text-white rounded-full flex items-center justify-center text-[10px] font-extrabold shadow-sm animate-scale-in">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Authentication Action */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-2.5 pl-3.5 pr-2 py-1.5 bg-slate-100/60 dark:bg-slate-800/60 border border-slate-200/40 dark:border-slate-700/40 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all font-semibold text-sm text-slate-700 dark:text-slate-250 cursor-pointer"
                >
                  <div className="h-7 w-7 rounded-lg bg-gradient-to-tr from-primary-500 to-secondary-400 text-white font-bold flex items-center justify-center text-xs">
                    {user.name.charAt(0)}
                  </div>
                  <span className="max-w-[80px] truncate">{user.name}</span>
                </button>

                {/* Desktop User Dropdown */}
                {profileDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setProfileDropdownOpen(false)} />
                    <div className="absolute right-0 mt-2.5 w-48 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl rounded-2xl p-2 z-20 animate-scale-in">
                      <div className="px-3.5 py-2 border-b border-slate-100 dark:border-slate-800/65 text-left">
                        <p className="text-xs text-slate-455 font-semibold">Logged in as</p>
                        <p className="text-sm font-bold text-slate-800 dark:text-white truncate">{user.email}</p>
                      </div>
                      <button
                        onClick={() => { onLogout(); setProfileDropdownOpen(false); }}
                        className="w-full mt-1.5 flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl transition-colors font-semibold cursor-pointer"
                      >
                        <LogOut className="h-4.5 w-4.5" />
                        Log Out
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="flex items-center gap-1.5 px-4.5 py-2.5 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 text-white text-sm font-semibold rounded-xl transition-all shadow-md active:scale-97 hover:scale-[1.02] cursor-pointer"
              >
                <LogIn className="h-4 w-4" />
                Sign In
              </button>
            )}
          </div>

          {/* Mobile Menu Actions */}
          <div className="flex items-center gap-4 md:hidden shrink-0">
            {/* Location for mobile */}
            <LocationFetcher address={address} setAddress={setAddress} />

            {/* Cart for mobile */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-pointer active:scale-90"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 h-5 w-5 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-full flex items-center justify-center text-[10px] font-extrabold">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-500 dark:text-slate-400 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 dark:border-slate-800/80 bg-white dark:bg-slate-900 px-4 py-4 space-y-4 shadow-xl transition-colors duration-300 animate-slide-down">
          {/* Mobile Search Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="h-4 w-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search products globally..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 rounded-xl text-xs outline-none focus:border-primary-500 transition-colors dark:text-white"
            />
          </div>

          <nav className="flex flex-col gap-3.5">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  if (link.id === 'shop') {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }
                  setCurrentTab(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-2 rounded-xl text-sm font-bold transition-all ${
                  currentTab === link.id
                    ? 'bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex items-center justify-between">
            <span className="text-sm text-slate-555 dark:text-slate-400 font-semibold">Change Theme</span>
            <button
              onClick={toggleTheme}
              className="flex items-center gap-2 px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 rounded-xl text-sm text-slate-650 dark:text-slate-350 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-4.5 w-4.5 text-amber-500" />
                  Light Mode
                </>
              ) : (
                <>
                  <Moon className="h-4.5 w-4.5" />
                  Dark Mode
                </>
              )}
            </button>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
            {user ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3 px-3">
                  <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-primary-500 to-secondary-400 text-white font-bold flex items-center justify-center text-sm shrink-0">
                    {user.name.charAt(0)}
                  </div>
                  <div className="overflow-hidden">
                    <p className="font-bold text-sm text-slate-850 dark:text-white truncate">{user.name}</p>
                    <p className="text-xs text-slate-450 truncate">{user.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => { onLogout(); setMobileMenuOpen(false); }}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-red-50 dark:bg-red-950/20 hover:bg-red-100 dark:hover:bg-red-900/30 text-red-500 text-sm font-semibold rounded-2xl transition-all cursor-pointer"
                >
                  <LogOut className="h-4.5 w-4.5" />
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => { onOpenLogin(); setMobileMenuOpen(false); }}
                className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white text-sm font-semibold rounded-2xl transition-all shadow-md cursor-pointer"
              >
                <LogIn className="h-4.5 w-4.5" />
                Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
