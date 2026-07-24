import React from 'react';
import { ShieldCheck, CheckCircle2, Zap, ArrowRight, Star, Award, Lock } from 'lucide-react';
import { ASSETS } from '../assets';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center overflow-hidden bg-zinc-950">
      
      {/* Background Image with Dark Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-25 scale-105 transform filter blur-[1px]"
        style={{ backgroundImage: `url(${ASSETS.heroBg})` }}
      />
      
      {/* Dark Overlay Gradients */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-zinc-950/90 via-zinc-950/95 to-zinc-950" />
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent" />
      
      {/* Red Accent Radial Glow behind product */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-[#D00101]/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Value Proposition */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Redline Header */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D00101]/10 border border-[#D00101]/40 mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-[#D00101] animate-ping" />
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-red-400 uppercase font-mono">
                Introducing Top T — Your Formula for Return
              </span>
            </div>

            {/* Main Headline - Pure Bright White */}
            <h1 className="font-headline font-bold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1] mb-6 drop-shadow-md">
              RECLAIM PEAK <span className="text-[#D00101] underline decoration-[#D00101]/40 decoration-wavy underline-offset-8">TESTOSTERONE</span>, STRENGTH & DAILY VITALITY
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-zinc-300 leading-relaxed font-normal mb-8 max-w-2xl">
              Scientifically engineered with <strong className="text-white">Fadogia Agrestis, LJ100® Tongkat Ali & KSM-66® Ashwagandha</strong> to ignite free testosterone production, build lean muscle, cut stubborn fat, and restore unshakeable male confidence.
            </p>

            {/* Value Bullets Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full mb-8 text-sm sm:text-base font-medium text-zinc-200">
              <div className="flex items-center gap-2.5 bg-zinc-900/80 border border-zinc-800/80 p-3 rounded-lg backdrop-blur-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Stimulates Natural Free T Production</span>
              </div>
              <div className="flex items-center gap-2.5 bg-zinc-900/80 border border-zinc-800/80 p-3 rounded-lg backdrop-blur-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Accelerates Muscle Recovery & Strength</span>
              </div>
              <div className="flex items-center gap-2.5 bg-zinc-900/80 border border-zinc-800/80 p-3 rounded-lg backdrop-blur-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Eliminates Fatigue & Brain Fog</span>
              </div>
              <div className="flex items-center gap-2.5 bg-zinc-900/80 border border-zinc-800/80 p-3 rounded-lg backdrop-blur-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Elevates Libido, Drive & Male Energy</span>
              </div>
            </div>

            {/* CTA Button Block */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-8">
              <a
                href={ASSETS.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta-green px-8 py-4 rounded-xl text-lg sm:text-xl font-bold flex items-center justify-center gap-3 shadow-2xl shadow-green-600/40 border border-emerald-400/30 group"
              >
                <span>GET IT NOW</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1.5 transition-transform" />
              </a>

              <a
                href="#pricing"
                className="px-6 py-4 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 hover:text-white font-semibold text-center text-sm transition-all"
              >
                View Package Options & Savings
              </a>
            </div>

            {/* Guarantees & Social Proof Summary */}
            <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-zinc-400 pt-2 border-t border-zinc-800/80 w-full">
              <div className="flex items-center gap-1.5 text-amber-400 font-semibold">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-white ml-1">4.9/5</span>
                <span className="text-zinc-400 font-normal">(24,800+ Verified Buyers)</span>
              </div>

              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#D00101]" />
                <span>60-Day Money Back Guarantee</span>
              </div>

              <div className="flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-emerald-400" />
                <span>256-Bit SSL Encrypted</span>
              </div>
            </div>

          </div>

          {/* Right Column: Dedicated Product Bottle Showcase Banner */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
            
            {/* Glowing Backdrop Card */}
            <div className="relative w-full max-w-md mx-auto aspect-square rounded-3xl bg-gradient-to-b from-zinc-900/90 to-zinc-950 p-6 border border-zinc-800/80 shadow-2xl flex flex-col items-center justify-center group">
              
              {/* Product Glow Effects */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#D00101]/20 via-transparent to-emerald-500/10 opacity-70 group-hover:opacity-100 transition-opacity" />
              
              {/* Discount Tag Badge */}
              <div className="absolute top-4 right-4 z-20 bg-[#D00101] text-white font-headline font-bold text-xs uppercase px-3 py-1.5 rounded-full shadow-lg shadow-red-900/50 flex items-center gap-1 animate-bounce">
                <Zap className="w-3.5 h-3.5 fill-current" />
                <span>OFFICIAL TOP-T FORMULA</span>
              </div>

              {/* Dedicated Product Render Photo */}
              <div className="relative z-10 w-full h-full flex items-center justify-center py-2">
                <img
                  src={ASSETS.bundle}
                  alt="Official Enhanced Labs Top-T Formula Bottles"
                  referrerPolicy="no-referrer"
                  className="max-h-[380px] object-contain red-glow transition-transform duration-500 hover:scale-105 drop-shadow-[0_20px_30px_rgba(208,1,1,0.3)]"
                />
              </div>

              {/* Product Spec Badges */}
              <div className="relative z-10 w-full grid grid-cols-3 gap-2 mt-2 pt-4 border-t border-zinc-800 text-center">
                <div className="p-2 bg-zinc-900/80 rounded-lg border border-zinc-800">
                  <div className="text-xs font-bold text-white">100%</div>
                  <div className="text-[10px] text-zinc-400 uppercase">Natural</div>
                </div>
                <div className="p-2 bg-zinc-900/80 rounded-lg border border-zinc-800">
                  <div className="text-xs font-bold text-white">cGMP</div>
                  <div className="text-[10px] text-zinc-400 uppercase">Certified</div>
                </div>
                <div className="p-2 bg-zinc-900/80 rounded-lg border border-zinc-800">
                  <div className="text-xs font-bold text-[#D00101]">CLINICAL</div>
                  <div className="text-[10px] text-zinc-400 uppercase">Dosages</div>
                </div>
              </div>

            </div>

            {/* Stock Alert Warning under product */}
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-4 py-2 rounded-full">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              <span>HIGH DEMAND ALERT: Stock levels extremely limited for current batch</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
