import React, { useState } from 'react';
import { PACKAGES } from '../data/landingData';
import { ASSETS } from '../assets';
import { Check, ShieldCheck, ShoppingCart, Sparkles, Lock, ArrowRight } from 'lucide-react';

export const PricingSection: React.FC = () => {
  const [selectedPackageId, setSelectedPackageId] = useState<string>('3-bottles');

  return (
    <section className="py-20 bg-zinc-950 text-white relative overflow-hidden" id="pricing">
      
      {/* Background Accent Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D00101]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D00101]/20 border border-[#D00101]/50 text-red-400 text-xs font-mono font-bold uppercase mb-4">
            <Sparkles className="w-4 h-4 text-[#D00101]" />
            <span>OFFICIAL DIRECT PRICING</span>
          </div>

          <h2 className="font-headline font-bold text-3xl sm:text-5xl tracking-tight text-white mb-4">
            SELECT YOUR <span className="text-[#D00101]">TOP-T</span> COMEBACK PLAN
          </h2>

          <p className="text-base sm:text-lg text-zinc-300">
            Reclaim your strength, drive, and peak testosterone. Lock in up to <strong className="text-white">25% OFF</strong> with 60-Day Money-Back Guarantee.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-16">
          {PACKAGES.map((pkg) => {
            const isPopular = pkg.isPopular;
            const isCard3 = pkg.bottles === 5;
            const isSelected = selectedPackageId === pkg.id;

            return (
              <div
                key={pkg.id}
                onClick={() => setSelectedPackageId(pkg.id)}
                className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 cursor-pointer overflow-hidden ${
                  isCard3
                    ? 'bg-gradient-to-b from-[#4a0606] via-[#2c0303] to-[#1a0202] border-2 border-red-700/80 shadow-2xl z-10'
                    : isPopular
                    ? 'bg-zinc-900 border-2 border-[#D00101] shadow-2xl shadow-red-950/50 z-20 scale-102'
                    : 'bg-zinc-900/90 border border-zinc-800 hover:border-zinc-700 z-10'
                }`}
              >
                {/* Popular Diagonal Banner */}
                {isPopular && (
                  <div className="absolute top-4 -right-12 bg-[#D00101] text-white font-headline font-bold text-[10px] uppercase tracking-widest px-12 py-1 rotate-45 shadow-lg">
                    POPULAR
                  </div>
                )}

                <div>
                  {/* Bottle Visual Render */}
                  <div className="relative pt-2 pb-6 flex items-center justify-center min-h-[160px]">
                    {pkg.bottles === 1 ? (
                      <img
                        src={ASSETS.bottle}
                        alt="1 Bottle Top-T"
                        referrerPolicy="no-referrer"
                        className="h-44 object-contain red-glow transition-transform hover:scale-105"
                      />
                    ) : (
                      <img
                        src={ASSETS.bundle}
                        alt={`${pkg.bottles} Bottles Top-T Bundle`}
                        referrerPolicy="no-referrer"
                        className="h-44 object-contain red-glow transition-transform hover:scale-105"
                      />
                    )}
                  </div>

                  {/* Inner Card Content Container */}
                  <div className="bg-zinc-950/70 rounded-2xl p-5 border border-zinc-800/80 mb-6">
                    {/* Header Label */}
                    <div className="text-xs font-mono font-bold text-[#D00101] uppercase tracking-wider mb-1">
                      {pkg.title}
                    </div>

                    {/* Headline */}
                    <h3 className="font-headline font-bold text-xl text-white tracking-tight mb-2">
                      {pkg.headline}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-zinc-300 leading-relaxed min-h-[36px]">
                      {pkg.description}
                    </p>

                    {/* Price Block with Starburst Discount Badge */}
                    <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between">
                      <div>
                        <div className="flex items-baseline gap-1">
                          <span className="text-3xl sm:text-4xl font-headline font-extrabold text-white">
                            ${pkg.pricePerBottle.toFixed(2)}
                          </span>
                          <span className="text-xs text-zinc-400 font-bold uppercase">/ BOTTLE</span>
                        </div>
                        {/* TOTAL Line with Strikethrough */}
                        <div className="text-xs font-mono mt-1 text-zinc-300">
                          TOTAL: <span className="line-through text-red-400 font-semibold mr-1">${pkg.originalTotal.toFixed(2)}</span>
                          <span className="text-white font-bold">${pkg.totalPrice.toFixed(2)}</span>
                        </div>
                      </div>

                      {/* Red Discount Burst Badge */}
                      <div className="relative w-12 h-12 rounded-full bg-[#D00101] flex flex-col items-center justify-center text-white font-headline font-extrabold text-xs shadow-lg shadow-red-900/60 shrink-0 border-2 border-red-400/40">
                        <span>{pkg.discountPercent}</span>
                        <span className="text-[8px] -mt-1 tracking-tighter uppercase font-sans">OFF</span>
                      </div>
                    </div>
                  </div>

                  {/* Features Bullet List */}
                  <ul className="space-y-2.5 mb-8 text-xs text-zinc-200">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <div className="w-4 h-4 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-emerald-400" />
                        </div>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* BUY NOW CTA Button */}
                <div>
                  <a
                    href={ASSETS.checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-cta-green w-full py-4 rounded-xl text-lg font-bold flex items-center justify-center gap-2 shadow-xl shadow-green-900/40 group"
                  >
                    <ShoppingCart className="w-5 h-5 fill-current" />
                    <span>BUY NOW</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>

                  <p className="text-[11px] text-zinc-400 text-center mt-3 font-mono flex items-center justify-center gap-1">
                    <Lock className="w-3 h-3 text-emerald-400" />
                    <span>1-Time Payment • No Subscriptions</span>
                  </p>
                </div>

              </div>
            );
          })}
        </div>

        {/* 60-Day Guarantee Banner Block */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
          <img
            src={ASSETS.guaranteeBadge}
            alt="60-Day Money Back Guarantee"
            referrerPolicy="no-referrer"
            className="w-32 h-32 object-contain shrink-0"
          />
          <div>
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase font-mono mb-1">
              <ShieldCheck className="w-4 h-4 text-[#D00101]" />
              <span>100% RISK-FREE GUARANTEE</span>
            </div>
            <h3 className="font-headline font-bold text-2xl text-white mb-2">
              TRY TOP-T FOR 60 FULL DAYS — RISK FREE
            </h3>
            <p className="text-sm text-zinc-300 leading-relaxed">
              We stand behind Top-T with absolute confidence. Take Top-T daily for up to 60 days. If you don’t feel stronger, sharper, more energetic, and fully satisfied with your transformation, send back your bottles—even if empty—for a 100% full refund of your purchase price. No questions asked.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
