import React from 'react';
import { Landmark, ArrowUp, Linkedin, Twitter, Globe, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (id: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#09090D] border-t border-white/5 pt-16 pb-12 overflow-hidden">
      
      {/* Decorative gradient light */}
      <div className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-accent/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        
        {/* Upper footer */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 pb-12 border-b border-white/5">
          
          {/* Logo brand brief */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onScrollToSection('hero')}>
              <div className="flex h-9 w-9 items-center justify-center rounded bg-brand-accent font-display text-sm font-bold text-white shadow-md">
                TH
              </div>
              <span className="font-display text-base font-bold tracking-widest text-white">
                TAYLOR HAWKES
              </span>
            </div>
            <p className="mt-4 font-sans text-xs text-gray-500 max-w-sm leading-relaxed">
              Taylor Hawkes Executive Search is a premier boutique firm specializing in the confidential mapping and recruitment of board-level officers, certified public accountants, and legal counsels for high-performance entities.
            </p>
          </div>

          {/* Quick navigational links */}
          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white mb-4">
              Consultancy Hub
            </h4>
            <ul className="space-y-2.5">
              {['Sectors', 'Why-Northbridge', 'Jobs', 'Contact'].map((id) => (
                <li key={id}>
                  <button
                    onClick={() => onScrollToSection(id.toLowerCase())}
                    className="font-sans text-xs font-medium text-gray-400 hover:text-white hover:underline transition-colors cursor-pointer"
                  >
                    {id === 'Why-Northbridge' ? 'Why Northbridge' : id === 'Jobs' ? 'Live Portfolios' : id}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Corporate details */}
          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white mb-4">
              Strict Regulations
            </h4>
            <p className="font-sans text-xs text-gray-500 leading-relaxed mb-3">
              A subsidiary of <a href="https://taylorhawkesglobal.com" target="_blank" rel="noreferrer" className="text-brand-accent hover:underline">Taylor Hawkes Global</a>. Registered office: 3rd Floor, Vantage House, 6-7 Claydons Ln, Rayleigh, SS6 7UP.
            </p>
            <div className="flex items-center space-x-2 text-brand-accent">
              <ShieldCheck size={14} />
              <span className="font-mono text-[9px] uppercase tracking-wider font-semibold">
                EEO compliant &bull; ISO certified
              </span>
            </div>
          </div>

        </div>

        {/* Lower footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Copyright label */}
          <div className="text-center sm:text-left">
            <p className="font-mono text-[10px] text-gray-600">
              &copy; {currentYear} Taylor Hawkes Accounting Global. Powered by Northbridge Strategic Alliance. All rights reserved.
            </p>
            <p className="font-sans text-[9px] text-gray-700 mt-1 max-w-lg leading-normal">
              Disclaimer: Placing premium talent on behalf of third-party organizations. Executive searches remain highly confidential. Candidate credentials undergo strict validation.
            </p>
          </div>

          {/* Action buttons and socials */}
          <div className="flex items-center space-x-4">
            
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noreferrer" 
              className="rounded-full bg-white/5 border border-white/5 p-2 text-gray-400 hover:text-white hover:bg-white/10 transition-all"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={16} />
            </a>
            
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noreferrer" 
              className="rounded-full bg-white/5 border border-white/5 p-2 text-gray-400 hover:text-white hover:bg-white/10 transition-all"
              aria-label="Twitter Profile"
            >
              <Twitter size={16} />
            </a>

            <button
              onClick={() => onScrollToSection('hero')}
              className="rounded-full bg-brand-accent border border-brand-accent p-2 text-white hover:bg-brand-accent-hover transition-all cursor-pointer"
              aria-label="Back to top"
            >
              <ArrowUp size={16} />
            </button>

          </div>

        </div>

      </div>
    </footer>
  );
}
