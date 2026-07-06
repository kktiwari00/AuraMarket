import React from 'react';
import { Laptop, Code, Award, CheckCircle2, Shield, Heart } from 'lucide-react';

export default function About() {
  const milestones = [
    { year: '2024', title: 'Ideation & Inception', desc: 'AuraMarket was conceptualized with the goal of creating a premium, lightning-fast e-commerce shopping experience for modern users.' },
    { year: '2025', title: 'Department Expansion', desc: 'We integrated organic groceries and cosmetic beauty items alongside our traditional clothing and electronics catalog.' },
    { year: '2026', title: 'Smart Geolocation & Beyond', desc: 'Introduced browser GPS tracking and reverse lookup algorithms, providing next-day delivery to local zip codes.' }
  ];

  const values = [
    { icon: Award, title: 'Premium Curation', desc: 'We inspect every desktop hardware, apparel weave, and organic grocery batch to maintain highest quality indices.' },
    { icon: Shield, title: 'Privacy & Safety First', desc: 'We never store card details permanently and support mock environments for completely stress-free payment testing.' },
    { icon: Heart, title: 'Customer Delight', desc: 'From free delivery limits to fluid returns, we design every interactive step around your shopping convenience.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 pb-16 animate-fade-in">
      
      {/* 1. Header Hero Panel */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white leading-tight">
          Redefining Shopping with <br />
          <span className="bg-gradient-to-r from-primary-500 to-secondary-400 bg-clip-text text-transparent">
            Aesthetics and Performance
          </span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-base md:text-lg leading-relaxed">
          AuraMarket is a demonstration of state-of-the-art web mechanics, bringing fluid animations, responsive structures, and dynamic calculations together in one unified catalog.
        </p>
      </section>

      {/* 2. Brand Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {values.map((val, idx) => (
          <div 
            key={idx}
            className="p-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl space-y-4 shadow-xs"
          >
            <div className="p-3 bg-primary-50 dark:bg-primary-950/40 rounded-2xl w-fit text-primary-500">
              <val.icon className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-850 dark:text-white">{val.title}</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{val.desc}</p>
          </div>
        ))}
      </section>

      {/* 3. Interactive Story Timeline */}
      <section className="space-y-8 bg-slate-100/50 dark:bg-slate-950/20 border border-slate-150/40 dark:border-slate-900 p-8 sm:p-12 rounded-3xl">
        <div className="text-center max-w-lg mx-auto">
          <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white">Our Journey</h2>
          <p className="text-slate-450 dark:text-slate-500 text-sm mt-1">A timeline of our development and technical growth</p>
        </div>

        <div className="relative border-l-2 border-primary-200 dark:border-primary-900/60 max-w-xl mx-auto space-y-8 pl-6 sm:pl-8 py-2">
          {milestones.map((stone, idx) => (
            <div key={idx} className="relative group">
              {/* Bullet Node */}
              <span className="absolute -left-[31px] sm:-left-[39px] top-1 h-4 w-4 bg-white dark:bg-slate-900 border-4 border-primary-500 rounded-full group-hover:scale-125 transition-transform duration-200" />
              
              <div className="space-y-1">
                <span className="text-xs font-black text-primary-550 tracking-wider uppercase block">{stone.year}</span>
                <h4 className="font-bold text-base text-slate-800 dark:text-white group-hover:text-primary-500 transition-colors">
                  {stone.title}
                </h4>
                <p className="text-slate-500 dark:text-slate-450 text-sm leading-relaxed">
                  {stone.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Tech Stack Badges */}
      <section className="text-center space-y-6">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white">Tech Architecture</h2>
          <p className="text-slate-450 dark:text-slate-500 text-sm mt-1">Engineered using modern web standards for peak responsiveness</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 max-w-lg mx-auto">
          {[
            'React JS v18',
            'Tailwind CSS v3',
            'Vite Bundler',
            'Lucide Icons',
            'Confetti Effects',
            'HTML5 Geolocation',
            'Nominatim Address API',
            'LocalStorage Session Storage'
          ].map((badge, idx) => (
            <span 
              key={idx}
              className="px-3.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-650 dark:text-slate-350 shadow-xs"
            >
              {badge}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
