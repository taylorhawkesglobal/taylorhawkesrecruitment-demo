import React, { useState } from 'react';
import { Menu, X, FileText, ChevronRight } from 'lucide-react';

interface HeaderProps {
  onOpenGeneralApply: () => void;
  onScrollToSection: (id: string) => void;
}

export default function Header({ onOpenGeneralApply, onScrollToSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Sectors', id: 'sectors' },
    { label: 'Why Northbridge', id: 'why-northbridge' },
    { label: 'Live Roles', id: 'jobs' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onScrollToSection(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#0D0D12]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl h-20 items-center justify-between px-6 lg:px-8">
        
        {/* Minimalist Logo */}
        <div 
          className="flex cursor-pointer items-center space-x-3 group"
          onClick={() => onScrollToSection('hero')}
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded bg-gradient-to-br from-brand-accent to-[#1E3A8A] font-display text-lg font-bold text-white shadow-lg shadow-brand-accent/20 transition-all duration-300 group-hover:scale-105 group-hover:shadow-brand-accent/40">
            TH
            <div className="absolute -inset-0.5 -z-10 rounded bg-gradient-to-br from-brand-accent to-transparent opacity-0 blur-sm transition-opacity duration-300 group-hover:opacity-100" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-widest text-white transition-colors duration-300 group-hover:text-brand-accent">
              TAYLOR HAWKES
            </span>
            <span className="text-[10px] font-mono tracking-wider text-gray-500 uppercase">
              Executive Recruitment
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="font-sans text-sm font-medium text-gray-400 hover:text-white hover:underline hover:underline-offset-8 hover:decoration-brand-accent/60 transition-colors duration-200 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Header CTA Button */}
        <div className="hidden md:flex items-center space-x-4">
          <button
            onClick={onOpenGeneralApply}
            className="group flex items-center space-x-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 font-sans text-xs font-semibold text-white hover:border-brand-accent/40 hover:bg-brand-accent/10 transition-all duration-300"
          >
            <FileText size={14} className="text-brand-accent transition-transform group-hover:scale-110" />
            <span>Submit CV</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/5 bg-[#0D0D12] px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-5 duration-200">
          <div className="space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="block w-full text-left rounded-lg py-3 px-4 font-sans text-base font-semibold text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="pt-4 border-t border-white/5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenGeneralApply();
              }}
              className="flex w-full items-center justify-center space-x-2 rounded-lg bg-brand-accent py-3 px-4 font-sans text-sm font-bold text-white hover:bg-brand-accent-hover transition-colors"
            >
              <FileText size={16} />
              <span>Submit CV Portfolio</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
