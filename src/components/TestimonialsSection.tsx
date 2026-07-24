import React from 'react';
import { TESTIMONIALS } from '../data/landingData';
import { Star, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { ASSETS } from '../assets';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 bg-zinc-900/60 border-y border-zinc-800 relative overflow-hidden" id="reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-800 border border-zinc-700 text-amber-400 text-xs font-mono font-bold uppercase mb-4">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>REAL MEN, REAL RESULTS</span>
          </div>

          <h2 className="font-headline font-bold text-3xl sm:text-5xl tracking-tight text-white mb-4">
            VERIFIED <span className="text-[#D00101]">TOP-T</span> SUCCESS STORIES
          </h2>

          <p className="text-base sm:text-lg text-zinc-300">
            Over 24,800 men have reclaimed their natural testosterone, daily energy, and athletic physique. Here is what they have to say:
          </p>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-zinc-950 border border-zinc-800/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-zinc-700 transition-all shadow-xl"
            >
              <div>
                {/* Rating & Verified Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-2.5 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>VERIFIED BUYER</span>
                  </span>
                </div>

                {/* Review Title */}
                <h3 className="font-headline font-bold text-xl text-white mb-3">
                  "{t.title}"
                </h3>

                {/* Review Body */}
                <p className="text-sm text-zinc-300 leading-relaxed mb-6 italic">
                  "{t.comment}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="pt-4 border-t border-zinc-900">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-sm text-white">{t.name}, {t.age}</div>
                    <div className="text-xs text-zinc-400">{t.location} • {t.timeframe}</div>
                  </div>
                </div>

                {/* Metric Badge */}
                <div className="mt-3 inline-block text-[11px] font-mono font-bold text-[#D00101] bg-[#D00101]/10 border border-[#D00101]/30 px-3 py-1 rounded-md">
                  ⚡ {t.metricChange}
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="text-center">
          <a
            href={ASSETS.checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta-green inline-flex items-center gap-3 px-8 py-4 rounded-xl text-lg font-bold shadow-2xl"
          >
            <span>JOIN THOUSANDS OF MEN — BUY NOW</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>

      </div>
    </section>
  );
};
