import React from 'react';
import { INGREDIENTS } from '../data/landingData';
import { ASSETS } from '../assets';
import { Zap, ShieldCheck, HeartPulse, Flame, Dna, Sparkles, Check, ArrowRight, Gift } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Zap: <Zap className="w-5 h-5 text-[#D00101]" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
  HeartPulse: <HeartPulse className="w-5 h-5 text-red-400" />,
  Flame: <Flame className="w-5 h-5 text-amber-400" />,
  Dna: <Dna className="w-5 h-5 text-blue-400" />,
  Sparkles: <Sparkles className="w-5 h-5 text-yellow-400" />
};

export const IngredientsSection: React.FC = () => {
  return (
    <section className="py-20 bg-zinc-950 border-y border-zinc-800 relative overflow-hidden" id="ingredients">
      
      {/* Background Lighting & Image Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-10 filter blur-sm pointer-events-none"
        style={{ backgroundImage: `url(${ASSETS.ingredientsBg})` }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D00101]/20 border border-[#D00101]/50 text-xs font-mono font-bold text-red-400 uppercase mb-4">
            <Sparkles className="w-4 h-4 text-[#D00101]" />
            <span>CLINICALLY BACKED FORMULA</span>
          </div>

          <h2 className="font-headline font-bold text-3xl sm:text-5xl text-white tracking-tight mb-6">
            7 POWERFUL INGREDIENTS THAT MAKE <span className="text-[#D00101]">TOP-T</span> WORK
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
            These are no ordinary testosterone boosters. Each one was clinically selected to reactivate your body's natural testosterone engine, helping you feel <strong className="text-white">stronger</strong>, <strong className="text-white">more alert</strong>, and <strong className="text-white">full of life</strong> every single day.
          </p>
        </div>

        {/* Natural Ingredients Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {INGREDIENTS.map((ing) => {
            const imgSrc = ASSETS.ingredients[ing.imageKey];

            return (
              <div
                key={ing.id}
                className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 hover:border-[#D00101]/60 transition-all duration-300 flex flex-col justify-between group shadow-2xl relative overflow-hidden"
              >
                <div>
                  {/* Ingredient Image Render */}
                  <div className="relative w-full h-48 rounded-2xl overflow-hidden mb-6 border border-zinc-800 group-hover:border-[#D00101]/40 transition-colors bg-zinc-950">
                    <img
                      src={imgSrc}
                      alt={ing.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
                    <span className="absolute bottom-3 left-3 text-[10px] font-mono font-bold uppercase tracking-wider text-red-400 bg-zinc-950/90 px-2.5 py-1 rounded-md border border-red-900/50">
                      {ing.tag}
                    </span>
                  </div>

                  {/* Card Header: Icon & Tag */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center shrink-0">
                        {iconMap[ing.icon] || <Zap className="w-4 h-4 text-[#D00101]" />}
                      </div>
                      <span className="text-xs font-bold text-[#D00101] font-mono uppercase tracking-wide">
                        {ing.dosage}
                      </span>
                    </div>
                  </div>

                  {/* Ingredient Title & Subtitle */}
                  <h3 className="font-headline font-bold text-2xl text-white tracking-tight mb-1 group-hover:text-[#D00101] transition-colors">
                    {ing.name}
                  </h3>
                  
                  <div className="text-xs font-semibold text-zinc-300 mb-4 italic">
                    "{ing.subtitle}"
                  </div>

                  {/* Main Description */}
                  <p className="text-xs text-zinc-300 leading-relaxed mb-5">
                    {ing.description}
                  </p>

                  {/* BONUS BOX */}
                  <div className="bg-red-950/40 border border-red-800/60 rounded-xl p-3.5 mb-5 flex items-start gap-2.5">
                    <Gift className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] font-mono font-extrabold uppercase text-red-400 tracking-wider block mb-0.5">
                        BONUS BENEFIT:
                      </span>
                      <p className="text-xs text-zinc-200 font-medium leading-snug">
                        {ing.bonus}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bullet points of benefits */}
                <div className="pt-4 border-t border-zinc-800 space-y-2">
                  {ing.benefits.map((b, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-zinc-300 font-medium">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

        {/* Quality Banner & Guarantee Link */}
        <div className="bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#D00101]/10 border border-[#D00101]/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-8 h-8 text-[#D00101]" />
            </div>
            <div>
              <h4 className="font-headline font-bold text-xl text-white mb-1">
                ZERO PROPRIETARY BLENDS — 100% TRANSPARENT LABEL
              </h4>
              <p className="text-xs sm:text-sm text-zinc-400">
                Manufactured in FDA-registered, NSF-certified facilities in the USA. Third-party tested for purity and heavy metals.
              </p>
            </div>
          </div>

          <a
            href={ASSETS.checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta-green px-6 py-3.5 rounded-lg text-sm sm:text-base font-bold whitespace-nowrap shrink-0 flex items-center gap-2"
          >
            <span>CLAIM YOUR SUPPLY NOW</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
