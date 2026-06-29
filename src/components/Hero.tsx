import React from 'react';
import { ArrowRight, ShieldCheck, Landmark, Scale, ChevronDown } from 'lucide-react';

interface HeroProps {
  onScrollToJobs: () => void;
  onOpenGeneralApply: () => void;
}

export default function Hero({ onScrollToJobs, onOpenGeneralApply }: HeroProps) {
  return (
    <section id="hero" className="relative overflow-hidden bg-[#0D0D12] pt-16 pb-24 md:py-32 lg:py-40">
      
      {/* Dramatic background glow effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-brand-accent/10 blur-[100px] md:h-[800px] md:w-[800px]" />
        <div className="absolute bottom-10 left-10 h-[300px] w-[300px] rounded-full bg-indigo-500/5 blur-[80px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          
          {/* Tagline Badge */}
          <div className="mx-auto mb-6 flex flex-col items-center gap-3">
            <div className="inline-flex items-center space-x-2 rounded-full border border-brand-accent/25 bg-brand-accent/5 px-4 py-1.5 backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-brand-accent animate-pulse" />
              <span className="font-mono text-xs font-semibold tracking-wider text-brand-accent uppercase">
                Elite Executive Search & Placements
              </span>
            </div>
            
            {/* Subsidiary Notice */}
            <div className="inline-flex items-center space-x-1.5 text-xs text-gray-400">
              <span className="font-sans">A proud subsidiary of</span>
              <a 
                href="https://taylorhawkesglobal.com" 
                target="_blank" 
                rel="noreferrer" 
                className="font-semibold text-brand-accent hover:text-blue-300 transition-colors hover:underline underline-offset-2 flex items-center gap-1"
              >
                Taylor Hawkes Global
                <span className="font-mono text-[10px] text-gray-500">(taylorhawkesglobal.com)</span>
              </a>
            </div>
          </div>

          {/* Headline (Space Grotesk) */}
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Unlocking Next-Tier{' '}
            <span className="relative bg-gradient-to-r from-brand-accent via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Executive Capital
            </span>
          </h1>

          {/* Subheading (Inter) */}
          <p className="mx-auto mt-6 max-w-2xl font-sans text-base leading-8 text-gray-400 sm:text-lg md:text-xl">
            Taylor Hawkes Global is a retained boutique search consultancy placing preeminent CPAs, Senior Financial Directors, and Corporate Legal Leaders into multinational conglomerates and high-stakes private equities.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onScrollToJobs}
              className="group relative flex items-center space-x-2 rounded-lg bg-brand-accent px-6 py-4 font-sans text-sm font-bold text-white shadow-lg shadow-brand-accent/20 transition-all duration-300 hover:bg-brand-accent-hover hover:scale-[1.02] hover:shadow-brand-accent/40 cursor-pointer"
            >
              <span>See Live Roles</span>
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={onOpenGeneralApply}
              className="rounded-lg border border-white/10 bg-white/5 px-6 py-4 font-sans text-sm font-semibold text-white transition-all duration-300 hover:border-brand-accent/40 hover:bg-brand-accent/5 hover:scale-[1.02] cursor-pointer"
            >
              Submit Confidential CV
            </button>
          </div>

          {/* Sector Overview Mini badges */}
          <div className="mt-16 border-t border-white/5 pt-10">
            <p className="font-mono text-[11px] uppercase tracking-widest text-gray-500">
              Specialized Executive Portfolios
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-y-4 gap-x-8 text-gray-400">
              <div className="flex items-center space-x-2">
                <Landmark size={18} className="text-brand-accent" />
                <span className="font-sans text-sm font-semibold text-gray-300">Senior Finance</span>
              </div>
              <div className="h-4 w-px bg-white/10 hidden sm:block" />
              <div className="flex items-center space-x-2">
                <ShieldCheck size={18} className="text-brand-accent" />
                <span className="font-sans text-sm font-semibold text-gray-300">Certified Public Accountants (CPA)</span>
              </div>
              <div className="h-4 w-px bg-white/10 hidden sm:block" />
              <div className="flex items-center space-x-2">
                <Scale size={18} className="text-brand-accent" />
                <span className="font-sans text-sm font-semibold text-gray-300">Corporate Legal & GC</span>
              </div>
            </div>
          </div>

          {/* Scroll Down Indicator */}
          <div className="mt-12 flex justify-center animate-bounce">
            <button
              onClick={onScrollToJobs}
              className="text-gray-500 hover:text-white transition-colors p-2"
              aria-label="Scroll to jobs"
            >
              <ChevronDown size={20} />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
