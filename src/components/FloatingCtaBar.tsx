import React, { useState, useEffect } from 'react';
import { ShoppingCart, Flame, ArrowRight, ShieldCheck } from 'lucide-react';
import { ASSETS } from '../assets';

export const FloatingCtaBar: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when user scrolls down past 500px
      if (window.scrollY > 500) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <aside aria-label="Floating order bar" className="fixed bottom-0 left-0 right-0 z-40 bg-zinc-950/95 border-t border-zinc-800 p-3 sm:p-4 backdrop-blur-md shadow-2xl transition-all duration-300 transform translate-y-0">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Product & Discount Info */}
        <div className="hidden sm:flex items-center gap-3">
          <img
            src={ASSETS.bottle}
            alt="Top-T Bottle"
            referrerPolicy="no-referrer"
            className="w-10 h-10 object-contain red-glow"
          />
          <div>
            <div className="font-headline font-bold text-base text-white flex items-center gap-2">
              <span>TOP-T FORMULA FOR RETURN</span>
              <span className="text-[10px] font-mono font-bold text-[#D00101] bg-[#D00101]/20 px-2 py-0.5 rounded border border-[#D00101]/40 uppercase">
                50% OFF SPECIAL
              </span>
            </div>
            <div className="text-xs text-zinc-400 flex items-center gap-2">
              <span className="text-emerald-400 font-semibold">In Stock & Ready to Ship</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-zinc-400" />
                60-Day Guarantee
              </span>
            </div>
          </div>
        </div>

        {/* Mobile Mini Title */}
        <div className="sm:hidden flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-[#D00101]/20 flex items-center justify-center font-bold text-[#D00101] text-xs">
            T
          </div>
          <div>
            <div className="font-headline font-bold text-xs text-white">TOP-T SPECIAL</div>
            <div className="text-[10px] text-emerald-400 font-bold">50% OFF TODAY</div>
          </div>
        </div>

        {/* Action Button CTA */}
        <a
          href={ASSETS.checkoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cta-green px-6 sm:px-8 py-3 rounded-lg text-sm sm:text-base font-bold flex items-center gap-2 shadow-lg shrink-0"
        >
          <ShoppingCart className="w-4 h-4 fill-current" />
          <span>BUY NOW</span>
          <ArrowRight className="w-4 h-4 hidden sm:block" />
        </a>

      </div>
    </aside>
  );
};
