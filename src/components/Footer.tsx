import React from 'react';
import { Lock, ShieldCheck, CreditCard } from 'lucide-react';
import { ASSETS } from '../assets';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 text-zinc-500 text-xs py-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Footer Strip: Security & Guarantee Badges */}
        <div className="flex flex-wrap items-center justify-between gap-6 pb-8 border-b border-zinc-900 text-zinc-400">
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center font-headline font-bold text-lg text-white">
              T
            </div>
            <span className="font-headline font-bold text-xl text-white tracking-wider">
              TOP<span className="text-[#D00101]">-T</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono text-xs">
            <span className="flex items-center gap-1 text-emerald-400">
              <Lock className="w-4 h-4" /> 256-Bit SSL Encrypted
            </span>
            <span className="flex items-center gap-1 text-zinc-300">
              <ShieldCheck className="w-4 h-4 text-[#D00101]" /> 60-Day Money Back Guarantee
            </span>
            <span className="flex items-center gap-1 text-zinc-300">
              <CreditCard className="w-4 h-4 text-blue-400" /> Digistore24 Verified Merchant
            </span>
          </div>

        </div>

        {/* FDA & Health Disclaimers */}
        <div className="space-y-3 leading-relaxed text-[11px] text-zinc-300">
          <p>
            <strong>FDA Disclaimer:</strong> Statements on this website have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease. The information provided on this site is for informational purposes only and is not intended as a substitute for advice from your physician or other health care professional.
          </p>
          <p>
            <strong>Individual Results May Vary:</strong> Individual results may vary depending on personal genetics, diet, exercise habits, and overall health status. Always consult with a qualified physician before starting any diet, supplement regimen, or exercise routine.
          </p>
          <p>
            <strong>Order Processing & Fulfillment:</strong> Digistore24 GmbH is the reseller of products on this site. Digistore24® is a registered trademark of Digistore24 GmbH, a German corporation located at Storkower Str. 132, 10407 Berlin, Germany and used by permission.
          </p>
        </div>

        {/* Copyright & Nav */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-zinc-900 text-zinc-300">
          <p>© {new Date().getFullYear()} Top-T High Performance Formula. All Rights Reserved.</p>
          
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Shipping & Returns</a>
            <a href="#" className="hover:text-white transition-colors">Contact Support</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
