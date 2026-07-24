import React from 'react';
import { XCircle, CheckCircle, AlertTriangle, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';
import { ASSETS } from '../assets';

export const ProblemSolutionSection: React.FC = () => {
  return (
    <section className="py-20 bg-zinc-950 text-white relative overflow-hidden" id="formula">
      
      {/* Background Accent Lines */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-red-900/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-800/60 text-red-400 text-xs font-mono font-bold uppercase mb-4">
            <AlertTriangle className="w-4 h-4 text-[#D00101]" />
            <span>THE SILENT MALE EPIDEMIC</span>
          </div>
          
          <h2 className="font-headline font-bold text-3xl sm:text-5xl tracking-tight text-white mb-6">
            WHY MEN LOSE THEIR EDGE <span className="text-[#D00101]">AFTER AGE 30</span>
          </h2>
          
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
            Starting at age 28, male testosterone levels plummet by an average of <strong className="text-white">1.5% every year</strong>. Combined with modern stress, microplastics, endocrine disruptors, and nutrient-depleted soil, over <strong className="text-red-400">70% of men</strong> operate at a fraction of their biological potential.
          </p>
        </div>

        {/* Side-by-Side Comparison Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          
          {/* Left Card: Low T Crisis */}
          <div className="bg-zinc-900/60 border border-red-900/30 rounded-2xl p-6 sm:p-8 backdrop-blur-sm relative overflow-hidden group flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-900/10 rounded-full blur-2xl pointer-events-none" />
            
            <div>
              {/* Photo of Fatigued Man */}
              <div className="relative w-full h-52 sm:h-60 rounded-xl overflow-hidden mb-6 border border-red-900/40 shadow-lg">
                <img
                  src={ASSETS.fatiguedMan}
                  alt="Fatigued and exhausted man suffering from low testosterone"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                <div className="absolute bottom-3 left-3 bg-red-950/90 border border-red-700/60 text-red-400 font-mono text-[11px] font-bold uppercase px-3 py-1 rounded-md flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                  <span>SIGNS OF FATIGUE & HORMONAL DECLINE</span>
                </div>
              </div>

              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-zinc-800">
                <div className="w-12 h-12 rounded-xl bg-red-950 border border-red-800/50 flex items-center justify-center text-red-500 font-bold shrink-0">
                  <XCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-headline font-bold text-xl text-white">THE LOW-T TRAP</h3>
                  <p className="text-xs text-red-400/90 font-mono">Unaddressed Hormonal Decline</p>
                </div>
              </div>

              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-zinc-300 text-sm sm:text-base">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span><strong className="text-white">Constant Fatigue & Brain Fog:</strong> Waking up exhausted, relying on caffeine, and struggling to stay focused throughout the day.</span>
                </li>
                <li className="flex items-start gap-3 text-zinc-300 text-sm sm:text-base">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span><strong className="text-white">Stubborn Belly & Chest Fat:</strong> Sluggish metabolism causing soft body composition despite working out in the gym.</span>
                </li>
                <li className="flex items-start gap-3 text-zinc-300 text-sm sm:text-base">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span><strong className="text-white">Weak Muscle Recovery & Strength Loss:</strong> Soreness lasting for days, flat muscles, and zero progress on compound lifts.</span>
                </li>
                <li className="flex items-start gap-3 text-zinc-300 text-sm sm:text-base">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span><strong className="text-white">Fading Drive & Motivation:</strong> Loss of competitive ambition, reduced bedroom performance, and low self-confidence.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Card: The Top-T Return */}
          <div className="bg-gradient-to-b from-zinc-900 to-zinc-950 border border-emerald-500/40 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl shadow-emerald-950/20 group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -top-3 right-6 bg-emerald-500 text-zinc-950 font-mono text-xs font-bold uppercase px-3 py-1 rounded-full shadow-md">
              THE SOLUTION
            </div>

            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-zinc-800">
              <div className="w-12 h-12 rounded-xl bg-emerald-950 border border-emerald-700/50 flex items-center justify-center text-emerald-400 font-bold shrink-0">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-headline font-bold text-xl text-white">THE TOP-T RETURN</h3>
                <p className="text-xs text-emerald-400 font-mono">Optimized Biological Vitality</p>
              </div>
            </div>

            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-zinc-200 text-sm sm:text-base">
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Relentless Daily Energy:</strong> Surge through work and intense workouts with clean, natural drive from sunrise to bedtime.</span>
              </li>
              <li className="flex items-start gap-3 text-zinc-200 text-sm sm:text-base">
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Accelerated Muscle & Fat Loss:</strong> High free T optimizes protein synthesis for dense, vascular lean muscle tissue.</span>
              </li>
              <li className="flex items-start gap-3 text-zinc-200 text-sm sm:text-base">
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Peak Cortisol Control:</strong> KSM-66® Ashwagandha shields your testosterone from stress, maintaining steady focus under pressure.</span>
              </li>
              <li className="flex items-start gap-3 text-zinc-200 text-sm sm:text-base">
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Commanding Alpha Confidence:</strong> Reclaim fierce motivation, bedroom stamina, and the vital spark that defines top performers.</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Section Callout CTA */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <h4 className="font-headline font-bold text-2xl text-white mb-1">
              READY TO RECLAIM YOUR FORMULA FOR RETURN?
            </h4>
            <p className="text-sm text-zinc-400">
              Start optimizing your natural testosterone production risk-free today.
            </p>
          </div>
          <a
            href={ASSETS.checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta-green px-8 py-4 rounded-xl text-base font-bold whitespace-nowrap shrink-0 flex items-center gap-2"
          >
            <span>BUY TOP-T NOW</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>

      </div>
    </section>
  );
};
