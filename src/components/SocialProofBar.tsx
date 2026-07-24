import React from 'react';
import { Award, ShieldCheck, Flame, TrendingUp } from 'lucide-react';

export const SocialProofBar: React.FC = () => {
  return (
    <section className="bg-zinc-900/90 border-y border-zinc-800/80 py-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Media Mention Logos Banner */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 pb-8 border-b border-zinc-800/80">
          <p className="text-xs uppercase tracking-widest text-zinc-400 font-semibold font-mono text-center md:text-left shrink-0">
            FEATURED & CLINICALLY REVIEWED IN
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-8 sm:gap-12 opacity-70 grayscale hover:grayscale-0 transition-all text-zinc-400 font-headline font-bold text-lg sm:text-xl">
            <span className="tracking-tight hover:text-white transition-colors">MEN'S HEALTH</span>
            <span className="tracking-tight hover:text-white transition-colors">MUSCLE & FITNESS</span>
            <span className="tracking-tight hover:text-white transition-colors">HEALTHLINE</span>
            <span className="tracking-tight hover:text-white transition-colors">BODYBUILDING.COM</span>
            <span className="tracking-tight hover:text-white transition-colors">SCIENCE DIRECT</span>
          </div>
        </div>

        {/* 4 Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center">
            <div className="text-3xl sm:text-4xl font-headline font-bold text-white mb-1 flex items-center gap-1">
              <span>24,800+</span>
              <span className="text-[#D00101] text-2xl">+</span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 font-medium">Men Reclaimed T-Levels</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="text-3xl sm:text-4xl font-headline font-bold text-white mb-1">
              98.4%
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 font-medium">Re-Order & Satisfaction Rate</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="text-3xl sm:text-4xl font-headline font-bold text-emerald-400 mb-1 flex items-center gap-1">
              <TrendingUp className="w-6 h-6 text-emerald-400" />
              <span>+184 ng/dL</span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 font-medium">Average Free-T Boost in 60 Days</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="text-3xl sm:text-4xl font-headline font-bold text-white mb-1 flex items-center gap-1">
              <ShieldCheck className="w-7 h-7 text-[#D00101]" />
              <span>100%</span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 font-medium">Risk-Free 60-Day Guarantee</p>
          </div>
        </div>

      </div>
    </section>
  );
};
