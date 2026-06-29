import React from 'react';
import { Landmark, ShieldCheck, Scale, ArrowRight, Briefcase } from 'lucide-react';
import { SectorType } from '../types';

interface SectorsProps {
  onSelectSector: (sector: SectorType) => void;
}

export default function Sectors({ onSelectSector }: SectorsProps) {
  const sectorsList = [
    {
      name: 'Finance' as SectorType,
      title: 'Senior & Executive Finance',
      icon: Landmark,
      description: 'Strategic advisory and executive placement of corporate financial leaders who drive growth, manage global liquidity, and structure complex capital markets transactions.',
      placements: [
        'Chief Financial Officers (CFO)',
        'Group Financial Controllers',
        'Global Treasury Directors',
        'VP of FP&A and Commercial Finance',
      ],
      color: 'from-blue-500/20 to-cyan-500/5',
      count: '9 Active Roles',
    },
    {
      name: 'CPA' as SectorType,
      title: 'Public Accounting & US CPA',
      icon: ShieldCheck,
      description: 'Placing specialized practitioners, directors, and equity partners within national and cross-border accounting firms, specialized tax hubs, and auditing teams.',
      placements: [
        'Equity / Partner Track – Audit',
        'US CPA Cross-Border Practice Leads',
        'International Tax Directors',
        'SALT & Forensic Accounting Managers',
      ],
      color: 'from-indigo-500/20 to-purple-500/5',
      count: '9 Active Roles',
    },
    {
      name: 'Legal' as SectorType,
      title: 'Corporate Legal & Compliance',
      icon: Scale,
      description: 'Sourcing elite transactional attorneys, regulatory specialists, and legal leaders responsible for defending corporate integrity and navigating M&A contracts.',
      placements: [
        'General Counsel & Chief Compliance Officers',
        'Senior M&A Transaction Associates',
        'Intellectual Property (IP) Partners',
        'Senior Litigation Counsel & Regulatory Leads',
      ],
      color: 'from-blue-600/20 to-indigo-600/5',
      count: '7 Active Roles',
    },
  ];

  return (
    <section id="sectors" className="relative bg-[#0D0D12] py-20 lg:py-28 overflow-hidden">
      
      {/* Decorative gradient sphere */}
      <div className="absolute top-1/2 left-0 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-brand-accent/5 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="font-mono text-xs font-bold tracking-widest text-brand-accent uppercase">
            Sectors of Excellence
          </h2>
          <p className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Sovereign Placement Domains
          </p>
          <p className="mt-4 font-sans text-base text-gray-400">
            We operate exclusively within three highly specialized corporate niches. This concentration ensures absolute compliance knowledge, candidate trust, and swift pipeline execution.
          </p>
        </div>

        {/* Sector Cards Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {sectorsList.map((sec) => {
            const Icon = sec.icon;
            return (
              <div
                key={sec.name}
                className="glass-card glass-card-hover group flex flex-col justify-between rounded-2xl p-8 transition-all duration-300 border border-white/5 bg-gradient-to-b hover:border-brand-accent/30 relative"
              >
                {/* Visual Glow overlay background */}
                <div className={`absolute inset-0 bg-gradient-to-b ${sec.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl -z-10`} />

                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between">
                    <div className="rounded-xl bg-brand-accent/10 p-3 text-brand-accent group-hover:scale-105 transition-transform duration-300">
                      <Icon size={24} />
                    </div>
                    <span className="flex items-center space-x-1.5 font-mono text-[11px] font-semibold text-brand-accent bg-brand-accent/10 rounded-full px-3 py-1">
                      <Briefcase size={12} />
                      <span>{sec.count}</span>
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="mt-6 font-display text-xl font-bold text-white group-hover:text-brand-accent transition-colors duration-200">
                    {sec.title}
                  </h3>
                  <p className="mt-4 font-sans text-sm text-gray-400 leading-relaxed">
                    {sec.description}
                  </p>

                  {/* Typical Placements */}
                  <div className="mt-6 border-t border-white/5 pt-6">
                    <p className="font-mono text-[10px] text-gray-500 uppercase tracking-wider mb-3">
                      Representative Positions
                    </p>
                    <ul className="space-y-2">
                      {sec.placements.map((p, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-accent/50" />
                          <span className="font-sans text-xs font-medium text-gray-300">{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Explore button */}
                <div className="mt-8 pt-4">
                  <button
                    onClick={() => onSelectSector(sec.name)}
                    className="flex w-full items-center justify-center space-x-2 rounded-lg bg-white/5 hover:bg-brand-accent border border-white/5 hover:border-brand-accent py-3 font-sans text-xs font-bold text-white transition-all duration-300 group-hover:shadow-lg group-hover:shadow-brand-accent/20 cursor-pointer"
                  >
                    <span>View Live {sec.name} Roles</span>
                    <ArrowRight size={14} />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
