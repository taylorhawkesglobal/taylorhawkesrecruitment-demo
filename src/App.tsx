import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Metrics from './components/Metrics';
import Sectors from './components/Sectors';
import JobsSection from './components/JobsSection';
import ApplyModal from './components/ApplyModal';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { Job, SectorType } from './types';

export default function App() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [selectedSectorFilter, setSelectedSectorFilter] = useState<SectorType | 'All'>('All');

  // Smooth scroll handler with offset for sticky header
  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80; // height of sticky header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // Open Apply modal for a specific job
  const handleOpenJobApply = (job: Job) => {
    setSelectedJob(job);
    setIsApplyModalOpen(true);
  };

  // Open Apply modal for general CV upload
  const handleOpenGeneralApply = () => {
    setSelectedJob(null);
    setIsApplyModalOpen(true);
  };

  // Handle selecting a sector from the sector cards
  const handleSelectSector = (sector: SectorType) => {
    setSelectedSectorFilter(sector);
    // Smooth scroll down to jobs after filter is set
    setTimeout(() => {
      handleScrollToSection('jobs');
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[#0D0D12] text-white font-sans antialiased selection:bg-brand-accent/30 selection:text-white">
      
      {/* Sticky Header */}
      <Header 
        onOpenGeneralApply={handleOpenGeneralApply} 
        onScrollToSection={handleScrollToSection} 
      />

      <main>
        {/* Hero Section */}
        <Hero 
          onScrollToJobs={() => handleScrollToSection('jobs')} 
          onOpenGeneralApply={handleOpenGeneralApply} 
        />

        {/* Why Northbridge Metrics Band */}
        <Metrics />

        {/* Sector Showcase */}
        <Sectors onSelectSector={handleSelectSector} />

        {/* Live Positions / Jobs Board */}
        <JobsSection 
          onApply={handleOpenJobApply}
          selectedSectorFilter={selectedSectorFilter}
          setSelectedSectorFilter={setSelectedSectorFilter}
        />

        {/* Contact & Executive Consultations */}
        <ContactSection />
      </main>

      {/* Sleek Footer */}
      <Footer onScrollToSection={handleScrollToSection} />

      {/* Central Application Modal (CV drag & drop, success glow) */}
      <ApplyModal 
        job={selectedJob} 
        isOpen={isApplyModalOpen} 
        onClose={() => setIsApplyModalOpen(false)} 
      />

    </div>
  );
}
