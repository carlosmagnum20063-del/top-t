import React from 'react';
import { Flame, Dumbbell, Brain, HeartPulse, ArrowRight } from 'lucide-react';
import { ASSETS } from '../assets';

export const BenefitsSection: React.FC = () => {
  return (
    <section className="py-20 bg-zinc-950 text-white relative overflow-hidden" id="benefits">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/80 border border-red-800/60 text-red-400 text-xs font-mono font-bold uppercase mb-4">
            <Flame className="w-4 h-4 text-[#D00101]" />
            <span>TRANSFORMATION PILLARS</span>
          </div>

          <h2 className="font-headline font-bold text-3xl sm:text-5xl tracking-tight text-white mb-6">
            4 WAYS TOP-T RESTORES YOUR <span className="text-[#D00101]">PRIMAL POTENTIAL</span>
          </h2>

          <p className="text-base sm:text-lg text-zinc-300">
            Engineered to work synergistically across your hormonal pathways, cardiovascular system, and central nervous system for total performance.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          {/* Pillar 1 */}
          <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-8 hover:border-[#D00101]/60 transition-all duration-300 flex flex-col justify-between relative group">
            <div className="flex items-start gap-5 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-red-950/90 border border-red-800/60 flex items-center justify-center text-[#D00101] shrink-0 group-hover:scale-110 transition-transform">
                <Flame className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-[#D00101] uppercase tracking-widest">PILLAR 01</span>
                <h3 className="font-headline font-bold text-2xl text-white mt-1">
                  NATURAL FREE TESTOSTERONE SURGE
                </h3>
              </div>
            </div>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              By unbinding circulating testosterone from SHBG protein and stimulating pituitary LH signaling, Top-T unlocks biologically active free testosterone. Experience elevated energy, stamina, and drive without synthetic HRT risks.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-8 hover:border-[#D00101]/60 transition-all duration-300 flex flex-col justify-between relative group">
            <div className="flex items-start gap-5 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-emerald-400 shrink-0 group-hover:scale-110 transition-transform">
                <Dumbbell className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest">PILLAR 02</span>
                <h3 className="font-headline font-bold text-2xl text-white mt-1">
                  EXPLOSIVE STRENGTH & LEAN MUSCLE
                </h3>
              </div>
            </div>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              Elevated testosterone enhances nitrogen retention and intracellular muscle protein synthesis. Pack on dense, vascular muscle while burning off stubborn subcutaneous body fat around the lower waist and chest.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-8 hover:border-[#D00101]/60 transition-all duration-300 flex flex-col justify-between relative group">
            <div className="flex items-start gap-5 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-amber-400 shrink-0 group-hover:scale-110 transition-transform">
                <Brain className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest">PILLAR 03</span>
                <h3 className="font-headline font-bold text-2xl text-white mt-1">
                  RAZOR-SHARP MENTAL FOCUS
                </h3>
              </div>
            </div>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              KSM-66® Ashwagandha actively lowers cortisol levels by up to 27%. Neutralize brain fog, protect neurotransmitter balance, and sustain crisp decision-making clarity during long high-pressure workdays.
            </p>
          </div>

          {/* Pillar 4 */}
          <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-8 hover:border-[#D00101]/60 transition-all duration-300 flex flex-col justify-between relative group">
            <div className="flex items-start gap-5 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-rose-500 shrink-0 group-hover:scale-110 transition-transform">
                <HeartPulse className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-rose-500 uppercase tracking-widest">PILLAR 04</span>
                <h3 className="font-headline font-bold text-2xl text-white mt-1">
                  COMMANDING LIBIDO & VITALITY
                </h3>
              </div>
            </div>
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              Re-ignite passion and bedroom stamina with Tribulus Terrestris and Tongkat Ali. Enjoy enhanced peripheral micro-circulation, nitric oxide response, and youthful physical confidence.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
