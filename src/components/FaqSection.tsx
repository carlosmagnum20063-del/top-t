import React, { useState } from 'react';
import { FAQS } from '../data/landingData';
import { ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';
import { ASSETS } from '../assets';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 bg-zinc-950 text-white relative" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono font-bold text-zinc-300 uppercase mb-4">
            <HelpCircle className="w-4 h-4 text-[#D00101]" />
            <span>GOT QUESTIONS?</span>
          </div>

          <h2 className="font-headline font-bold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            FREQUENTLY ASKED <span className="text-[#D00101]">QUESTIONS</span>
          </h2>

          <p className="text-zinc-400 text-sm sm:text-base">
            Everything you need to know about Top-T before starting your transformation.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4 mb-16">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-zinc-900/80 border border-zinc-800 rounded-2xl overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-headline font-bold text-lg sm:text-xl text-white">
                    {faq.question}
                  </span>
                  <ChevronDown className={`w-5 h-5 text-[#D00101] shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-zinc-300 text-sm sm:text-base leading-relaxed border-t border-zinc-800/60">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* FAQ Bottom CTA */}
        <div className="text-center bg-zinc-900 border border-zinc-800 p-8 rounded-2xl">
          <h3 className="font-headline font-bold text-2xl text-white mb-2">
            READY TO TRY TOP-T RISK FREE?
          </h3>
          <p className="text-sm text-zinc-400 mb-6">
            Get up to 50% OFF + Free Express Shipping + 60-Day Guarantee today.
          </p>
          <a
            href={ASSETS.checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta-green px-8 py-4 rounded-xl text-lg font-bold inline-flex items-center gap-2"
          >
            <span>GET TOP-T NOW</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>

      </div>
    </section>
  );
};
