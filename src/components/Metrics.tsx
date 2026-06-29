import React from 'react';
import { Users, Clock, Flame, Globe, ArrowUpRight } from 'lucide-react';

export default function Metrics() {
  const stats = [
    {
      id: 1,
      stat: '98%',
      label: 'Placement Retention Rate',
      description: 'Of executive placements retain their seat beyond 24 months, vastly exceeding the industry average of 72%.',
      icon: Users,
    },
    {
      id: 2,
      stat: '14 Days',
      label: 'Average Time-to-Shortlist',
      description: 'Precision mapping allows us to introduce three vetted, board-ready candidates in under two weeks.',
      icon: Clock,
    },
    {
      id: 3,
      stat: '85%',
      label: 'Exclusive / Retained Search',
      description: 'Of our active roles are fully unadvertised, confidential vacancies managed directly by our partners.',
      icon: Flame,
    },
    {
      id: 4,
      stat: '25+ Yrs',
      label: 'Boutique Advisory Heritage',
      description: 'Nurtured relationships with leading FTSE-250 boards and elite private equity sponsors globally.',
      icon: Globe,
    },
  ];

  return (
    <section id="why-northbridge" className="relative border-y border-white/5 bg-[#09090D] py-20 lg:py-28">
      {/* Decorative Blur BG */}
      <div className="absolute right-10 bottom-10 h-64 w-64 rounded-full bg-blue-500/5 blur-[80px]" />
      
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="font-mono text-xs font-bold tracking-widest text-brand-accent uppercase">
            Recruitment Methodology
          </h2>
          <p className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Why Northbridge Partners?
          </p>
          <p className="mt-4 font-sans text-base text-gray-400">
            Taylor Hawkes operates under the proprietary Northbridge Strategic Alliance framework. This union equips us with deeper capital networks, unadvertised enterprise briefs, and rigorous candidate profiling.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:max-w-none lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="glass-card glass-card-hover group flex flex-col justify-between rounded-xl p-8 transition-all duration-300 relative overflow-hidden"
              >
                {/* Micro accent corner */}
                <div className="absolute top-0 right-0 h-10 w-10 overflow-hidden">
                  <div className="absolute h-14 w-14 bg-brand-accent/10 rotate-45 translate-x-7 -translate-y-7 transition-colors group-hover:bg-brand-accent/25" />
                  <ArrowUpRight size={12} className="absolute top-2.5 right-2.5 text-gray-500 group-hover:text-brand-accent transition-colors" />
                </div>

                <div>
                  <div className="inline-flex rounded-lg bg-brand-accent/10 p-3 text-brand-accent transition-colors group-hover:bg-brand-accent group-hover:text-white">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-6 font-display text-3xl font-bold tracking-tight text-white group-hover:text-brand-accent transition-colors">
                    {item.stat}
                  </h3>
                  <p className="mt-2 font-sans text-sm font-semibold text-gray-200">
                    {item.label}
                  </p>
                  <p className="mt-3 font-sans text-xs leading-relaxed text-gray-400">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
