import React, { useState, useEffect } from 'react';
import { ShieldCheck, Flame, ShoppingCart, Clock } from 'lucide-react';
import { ASSETS } from '../assets';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 52 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { minutes: prev.minutes - 1, seconds: 59 };
        return { minutes: 15, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Urgency Top Bar */}
      <div className="bg-[#D00101] text-white text-xs sm:text-sm font-semibold py-1.5 px-4 text-center flex items-center justify-center gap-2 sm:gap-4 shadow-inner">
        <span className="flex items-center gap-1">
          <Flame className="w-4 h-4 text-yellow-300 animate-pulse" />
          <span className="uppercase tracking-wider">LIMITED TIME OFFER: SAVE UP TO 50% TODAY</span>
        </span>
        <div className="hidden sm:flex items-center gap-1 bg-black/30 px-2 py-0.5 rounded text-yellow-300 font-mono text-xs">
          <Clock className="w-3.5 h-3.5" />
          <span>Discount Expires in {String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}</span>
        </div>
      </div>

      {/* Main Nav Header */}
      <div className={`transition-all duration-300 border-b ${
        scrolled 
          ? 'bg-zinc-950/95 backdrop-blur-md border-zinc-800 py-3 shadow-xl' 
          : 'bg-zinc-950/80 backdrop-blur-sm border-zinc-900 py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#D00101] to-red-900 flex items-center justify-center font-headline font-bold text-2xl text-white shadow-lg shadow-red-900/40 border border-red-500/30 group-hover:scale-105 transition-transform">
              T
            </div>
            <div className="flex flex-col">
              <span className="font-headline font-bold text-2xl tracking-wider text-white flex items-center gap-1">
                TOP<span className="text-[#D00101]">-T</span>
              </span>
              <span className="text-[10px] text-zinc-400 font-mono uppercase tracking-widest -mt-1">
                FORMULA FOR RETURN
              </span>
            </div>
          </a>

          {/* Quick Nav Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-300">
            <a href="#formula" className="hover:text-white transition-colors">The Formula</a>
            <a href="#ingredients" className="hover:text-white transition-colors">Ingredients</a>
            <a href="#benefits" className="hover:text-white transition-colors">Benefits</a>
            <a href="#reviews" className="hover:text-white transition-colors">Reviews</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </nav>

          {/* Header Action Button */}
          <div className="flex items-center gap-3">
            <a
              href={ASSETS.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta-green px-5 py-2.5 rounded-lg text-sm sm:text-base flex items-center gap-2 shadow-lg shadow-green-900/30 hover:shadow-green-500/50"
            >
              <ShoppingCart className="w-4 h-4 fill-current" />
              <span>BUY NOW</span>
            </a>
          </div>

        </div>
      </div>
    </header>
  );
};
