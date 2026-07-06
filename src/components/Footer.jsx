import React, { useState } from 'react';
import { Laptop, Send, Heart, Shield, Award, Clock } from 'lucide-react';

export default function Footer({ setCurrentTab }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 transition-colors duration-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Value Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-slate-800 text-sm">
          <div className="flex gap-4 items-start">
            <div className="p-3 bg-slate-800 rounded-2xl text-primary-400 shrink-0">
              <Shield className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Secure Payments</h4>
              <p className="text-slate-400 mt-1 text-xs leading-normal">Fully encrypted SSL transactions with multi-gateway safety measures.</p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="p-3 bg-slate-800 rounded-2xl text-primary-400 shrink-0">
              <Clock className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">24/7 Support</h4>
              <p className="text-slate-400 mt-1 text-xs leading-normal">Dedicated team ready to assist with delivery or payment inquiries anytime.</p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="p-3 bg-slate-800 rounded-2xl text-primary-400 shrink-0">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Quality Assurance</h4>
              <p className="text-slate-400 mt-1 text-xs leading-normal">100% genuine guarantees on electronics, clothing, and groceries.</p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="p-3 bg-slate-800 rounded-2xl text-primary-400 shrink-0">
              <Send className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Lightning Shipping</h4>
              <p className="text-slate-400 mt-1 text-xs leading-normal">Enjoy next-day local delivery pre-calculated using geolocation.</p>
            </div>
          </div>
        </div>

        {/* Footer Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-12">
          {/* Brand Col */}
          <div className="space-y-4">
            <a 
              href="#home" 
              onClick={(e) => { e.preventDefault(); setCurrentTab('home'); }}
              className="flex items-center gap-2 text-2xl font-black bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent"
            >
              <Laptop className="h-7 w-7 text-primary-450 shrink-0" />
              <span>AuraMarket</span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed">
              Elevating your lifestyle shopping with curated selections of laptops, clothing, mobile hardware, and everyday groceries in one gorgeous location.
            </p>
          </div>

          {/* Nav Categories Col */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4.5">Browse Catalog</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: "Laptops & PC", id: "shop" },
                { name: "Men & Women Apparel", id: "shop" },
                { name: "Beauty & Grooming", id: "shop" },
                { name: "Organic Groceries", id: "shop" }
              ].map((link, idx) => (
                <li key={idx}>
                  <a 
                    href={`#${link.id}`} 
                    onClick={(e) => { e.preventDefault(); setCurrentTab(link.id); }}
                    className="hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Info Links */}
          <div>
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4.5">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a 
                  href="#about" 
                  onClick={(e) => { e.preventDefault(); setCurrentTab('about'); }}
                  className="hover:text-white transition-colors"
                >
                  About the Website
                </a>
              </li>
              <li><a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#faq" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Frequently Asked Questions</a></li>
            </ul>
          </div>

          {/* Newsletter subscription */}
          <div className="space-y-4">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">Join Newsletter</h4>
            <p className="text-xs text-slate-450 leading-relaxed">
              Get 10% off your first checkout and alerts on seasonal electronics or fashion sales.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
                className="w-full px-4 py-2.5 bg-slate-800 text-white rounded-xl text-xs border border-slate-700 outline-none focus:border-primary-500 transition-colors"
              />
              <button 
                type="submit" 
                className="p-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl transition-all shadow-md active:scale-95 shrink-0 flex items-center justify-center"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-emerald-450 font-bold animate-fade-in">
                Thank you! Coupon code **AURA10** sent to inbox.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Panel */}
        <div className="border-t border-slate-800 pt-8 mt-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} AuraMarket. All rights reserved.</p>
          <p className="flex items-center gap-1 mt-4 md:mt-0">
            Crafted with <Heart className="h-3.5 w-3.5 text-red-500 fill-current" /> using ReactJS & TailwindCSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
