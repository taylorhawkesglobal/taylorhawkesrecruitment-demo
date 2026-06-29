import React, { useState, useMemo } from 'react';
import { Search, MapPin, Landmark, Coins, Briefcase, Filter, X, ChevronDown, ChevronUp, CheckCircle, Scale, ShieldCheck } from 'lucide-react';
import { Job, SectorType } from '../types';
import { EX_JOBS } from '../data/jobs';

interface JobsSectionProps {
  onApply: (job: Job) => void;
  selectedSectorFilter: SectorType | 'All';
  setSelectedSectorFilter: (sector: SectorType | 'All') => void;
}

export default function JobsSection({ onApply, selectedSectorFilter, setSelectedSectorFilter }: JobsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [expandedJobId, setExpandedJobId] = useState<string | null>(null);

  // Extract all unique locations for the select dropdown
  const locations = useMemo(() => {
    const list = new Set<string>();
    EX_JOBS.forEach((job) => {
      // Clean up location strings slightly if needed or extract city name
      const city = job.location.split(',')[0].trim();
      list.add(city);
    });
    return ['All', ...Array.from(list)];
  }, []);

  // Filter Jobs list
  const filteredJobs = useMemo(() => {
    return EX_JOBS.filter((job) => {
      // Sector filter
      const matchesSector = selectedSectorFilter === 'All' || job.sector === selectedSectorFilter;

      // Location filter
      const matchesLocation = selectedLocation === 'All' || job.location.toLowerCase().includes(selectedLocation.toLowerCase());

      // Search query (matches title, description, reference, or requirements)
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        query === '' ||
        job.title.toLowerCase().includes(query) ||
        job.description.toLowerCase().includes(query) ||
        job.referenceCode.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query) ||
        job.requirements.some((req) => req.toLowerCase().includes(query));

      return matchesSector && matchesLocation && matchesSearch;
    });
  }, [selectedSectorFilter, selectedLocation, searchQuery]);

  // Handle expanding details
  const toggleExpand = (id: string) => {
    if (expandedJobId === id) {
      setExpandedJobId(null);
    } else {
      setExpandedJobId(id);
    }
  };

  // Reset filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedLocation('All');
    setSelectedSectorFilter('All');
  };

  // Icon selector based on Sector
  const getSectorIcon = (sector: SectorType) => {
    switch (sector) {
      case 'Finance':
        return <Landmark size={14} className="text-blue-400" />;
      case 'CPA':
        return <ShieldCheck size={14} className="text-purple-400" />;
      case 'Legal':
        return <Scale size={14} className="text-cyan-400" />;
    }
  };

  // Badge colors based on Sector
  const getSectorBadgeClass = (sector: SectorType) => {
    switch (sector) {
      case 'Finance':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'CPA':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'Legal':
        return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
    }
  };

  return (
    <section id="jobs" className="relative bg-[#09090D] py-20 lg:py-28">
      {/* Dynamic Ambient light */}
      <div className="absolute top-1/3 right-10 h-96 w-96 rounded-full bg-brand-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 h-96 w-96 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Jobs Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <h2 className="font-mono text-xs font-bold tracking-widest text-brand-accent uppercase">
              Current Portfolios
            </h2>
            <p className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Confidential Vacancies
            </p>
            <p className="mt-2 font-sans text-sm text-gray-400 max-w-xl">
              We manage a continuous registry of unadvertised board-level, partner, and general counsel searches. Discover matching opportunities below.
            </p>
          </div>
          <div className="mt-4 md:mt-0 font-mono text-xs text-gray-500">
            Showing <span className="text-brand-accent font-semibold">{filteredJobs.length}</span> of {EX_JOBS.length} positions
          </div>
        </div>

        {/* Filter Toolbar Card */}
        <div className="glass-card rounded-xl p-6 mb-10 border border-white/5 shadow-2xl">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            
            {/* Search Input */}
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                <Search size={18} />
              </div>
              <input
                type="text"
                placeholder="Search title, role or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-white/5 py-3 pl-10 pr-4 font-sans text-sm text-white placeholder-gray-500 focus:border-brand-accent focus:bg-white/10 focus:outline-none transition-all duration-300"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-white transition-colors"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Location Select Dropdown */}
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                <MapPin size={18} />
              </div>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full appearance-none rounded-lg border border-white/10 bg-white/5 py-3 pl-10 pr-10 font-sans text-sm text-white focus:border-brand-accent focus:bg-white/10 focus:outline-none transition-all duration-300 cursor-pointer"
              >
                <option value="All" className="bg-[#0D0D12] text-white">All Locations</option>
                {locations.filter(loc => loc !== 'All').map((loc) => (
                  <option key={loc} value={loc} className="bg-[#0D0D12] text-white">
                    {loc}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500">
                <ChevronDown size={16} />
              </div>
            </div>

            {/* Sector Tabs Inside Grid for responsive alignment */}
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono text-gray-500 uppercase mr-1 hidden sm:inline">Sector:</span>
              <div className="flex flex-1 rounded-lg bg-white/5 p-1 border border-white/5">
                {(['All', 'Finance', 'CPA', 'Legal'] as const).map((sec) => (
                  <button
                    key={sec}
                    onClick={() => setSelectedSectorFilter(sec)}
                    className={`flex-1 rounded-md py-1.5 text-xs font-semibold transition-all duration-300 ${
                      selectedSectorFilter === sec
                        ? 'bg-brand-accent text-white shadow-md'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {sec}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Active Filters Display */}
          {(searchQuery !== '' || selectedLocation !== 'All' || selectedSectorFilter !== 'All') && (
            <div className="mt-4 pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] text-gray-500 uppercase tracking-wider">Active:</span>
                {selectedSectorFilter !== 'All' && (
                  <span className="inline-flex items-center space-x-1 rounded-full bg-brand-accent/10 border border-brand-accent/20 px-2.5 py-0.5 text-xs text-brand-accent">
                    <span>Sector: {selectedSectorFilter}</span>
                    <button onClick={() => setSelectedSectorFilter('All')} className="hover:text-white transition-colors">
                      <X size={12} />
                    </button>
                  </span>
                )}
                {selectedLocation !== 'All' && (
                  <span className="inline-flex items-center space-x-1 rounded-full bg-brand-accent/10 border border-brand-accent/20 px-2.5 py-0.5 text-xs text-brand-accent">
                    <span>{selectedLocation}</span>
                    <button onClick={() => setSelectedLocation('All')} className="hover:text-white transition-colors">
                      <X size={12} />
                    </button>
                  </span>
                )}
                {searchQuery !== '' && (
                  <span className="inline-flex items-center space-x-1 rounded-full bg-brand-accent/10 border border-brand-accent/20 px-2.5 py-0.5 text-xs text-brand-accent">
                    <span>&ldquo;{searchQuery}&rdquo;</span>
                    <button onClick={() => setSearchQuery('')} className="hover:text-white transition-colors">
                      <X size={12} />
                    </button>
                  </span>
                )}
              </div>
              <button
                onClick={handleResetFilters}
                className="text-xs font-mono font-medium text-gray-500 hover:text-brand-accent transition-colors underline underline-offset-4"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* Jobs Empty State */}
        {filteredJobs.length === 0 && (
          <div className="glass-card rounded-2xl p-16 text-center border border-white/5 max-w-xl mx-auto">
            <Briefcase size={40} className="mx-auto text-gray-500 mb-4" />
            <h3 className="font-display text-lg font-bold text-white">No Matching Vacancies</h3>
            <p className="mt-2 font-sans text-sm text-gray-400">
              Our partners routinely source for bespoke corporate requirements. Submit your CV and schedule a private callback for unlisted search briefs.
            </p>
            <button
              onClick={handleResetFilters}
              className="mt-6 rounded-lg bg-brand-accent hover:bg-brand-accent-hover px-5 py-2.5 font-sans text-xs font-bold text-white transition-all duration-300"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Jobs Grid (at least 25 roles available natively) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-1">
          {filteredJobs.map((job) => {
            const isExpanded = expandedJobId === job.id;
            return (
              <div
                key={job.id}
                className={`glass-card rounded-xl border border-white/5 p-6 md:p-8 transition-all duration-300 hover:border-brand-accent/30 ${
                  isExpanded ? 'border-brand-accent/40 shadow-[0_0_30px_rgba(59,130,246,0.06)] bg-[#101018]' : ''
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  
                  {/* Job Primary Info */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className={`inline-flex items-center space-x-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${getSectorBadgeClass(job.sector)}`}>
                        {getSectorIcon(job.sector)}
                        <span>{job.sector} Placement</span>
                      </span>
                      <span className="font-mono text-[11px] text-gray-500">Ref: {job.referenceCode}</span>
                    </div>

                    <h3 className="mt-3 font-display text-lg md:text-xl font-bold text-white hover:text-brand-accent transition-colors duration-200">
                      {job.title}
                    </h3>

                    {/* Meta stats */}
                    <div className="mt-4 flex flex-wrap gap-y-2 gap-x-6 text-xs text-gray-400">
                      <div className="flex items-center space-x-1.5">
                        <MapPin size={14} className="text-brand-accent" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <Coins size={14} className="text-brand-accent" />
                        <span>{job.salary}</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <Briefcase size={14} className="text-brand-accent" />
                        <span>{job.type}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex items-center space-x-3 mt-4 lg:mt-0">
                    <button
                      onClick={() => toggleExpand(job.id)}
                      className="inline-flex items-center space-x-1 rounded-lg bg-white/5 hover:bg-white/10 px-4 py-2.5 font-sans text-xs font-semibold text-gray-300 hover:text-white transition-all cursor-pointer"
                    >
                      <span>{isExpanded ? 'Hide Specs' : 'View Specs'}</span>
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                    <button
                      onClick={() => onApply(job)}
                      className="rounded-lg bg-brand-accent hover:bg-brand-accent-hover px-5 py-2.5 font-sans text-xs font-bold text-white transition-all duration-300 shadow-md shadow-brand-accent/10 hover:shadow-brand-accent/20 cursor-pointer"
                    >
                      Apply Now
                    </button>
                  </div>

                </div>

                {/* Expanded Details Panel */}
                {isExpanded && (
                  <div className="mt-6 pt-6 border-t border-white/5 animate-in fade-in slide-in-from-top-3 duration-300">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      
                      {/* Left: Summary description */}
                      <div className="lg:col-span-2">
                        <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white mb-2">
                          Mandate Overview
                        </h4>
                        <p className="font-sans text-sm leading-relaxed text-gray-300">
                          {job.description}
                        </p>
                      </div>

                      {/* Right: Specific requirements */}
                      <div className="lg:col-span-1">
                        <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white mb-2">
                          Key Selection Criteria
                        </h4>
                        <ul className="space-y-2">
                          {job.requirements.map((req, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <CheckCircle size={14} className="mt-0.5 text-brand-accent flex-shrink-0" />
                              <span className="font-sans text-xs text-gray-400 leading-relaxed">{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                    </div>

                    <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                      <span className="font-mono text-[10px] text-gray-500">Active status since {job.postedDate}</span>
                      <button
                        onClick={() => onApply(job)}
                        className="font-sans text-xs font-bold text-brand-accent hover:text-white transition-colors flex items-center space-x-1"
                      >
                        <span>Initiate Direct Application</span>
                        <span>&rarr;</span>
                      </button>
                    </div>
                  </div>
                )}

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
