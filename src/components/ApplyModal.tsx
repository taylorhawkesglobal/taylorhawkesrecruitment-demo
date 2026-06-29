import React, { useState, useRef, DragEvent } from 'react';
import { X, Upload, CheckCircle2, ShieldCheck, Mail, ArrowRight, Loader2, FileUp } from 'lucide-react';
import { Job, ApplicationForm } from '../types';

interface ApplyModalProps {
  job: Job | null; // null if general application
  isOpen: boolean;
  onClose: () => void;
}

export default function ApplyModal({ job, isOpen, onClose }: ApplyModalProps) {
  const [form, setForm] = useState<ApplicationForm>({
    name: '',
    email: '',
    phone: '',
    linkedin: '',
    currentCompany: '',
    executiveSummary: '',
  });

  const [cvFile, setCvFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  // Handle Input Changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Drag & Drop Handlers
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      // Only allow PDF, DOC, DOCX
      const ext = file.name.split('.').pop()?.toLowerCase();
      if (ext && ['pdf', 'doc', 'docx'].includes(ext)) {
        setCvFile(file);
      }
    }
  };

  // Click file select handler
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setCvFile(e.target.files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const removeFile = () => {
    setCvFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Form Submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // Simulate luxury API response lag
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  // Reset modal state on close
  const handleDismiss = () => {
    setSubmitted(false);
    setForm({
      name: '',
      email: '',
      phone: '',
      linkedin: '',
      currentCompany: '',
      executiveSummary: '',
    });
    setCvFile(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 sm:p-6 md:p-10">
      
      {/* Blurred overlay background */}
      <div 
        className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity duration-300"
        onClick={handleDismiss}
      />

      {/* Modal Card container */}
      <div className="relative z-10 w-full max-w-2xl rounded-2xl border border-white/10 frosted-glass shadow-2xl transition-all duration-300 overflow-hidden">
        
        {/* Subtle accent header line */}
        <div className="h-1.5 w-full bg-gradient-to-r from-brand-accent via-indigo-500 to-cyan-500" />

        {/* Close Button */}
        <button
          onClick={handleDismiss}
          className="absolute top-4 right-4 rounded-full p-2 text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {/* Normal Form state */}
        {!submitted ? (
          <div className="p-6 sm:p-8">
            <div className="mb-6">
              <span className="font-mono text-[10px] text-brand-accent tracking-widest uppercase font-semibold">
                {job ? 'Targeted Placement Mandate' : 'General Search Portfolio'}
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                {job ? `Apply: ${job.title}` : 'Submit Confidential CV'}
              </h2>
              {job && (
                <p className="font-mono text-xs text-gray-400 mt-1.5">
                  Reference: {job.referenceCode} &bull; {job.location} &bull; {job.salary}
                </p>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Row 1: Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                    Full Name <span className="text-brand-accent">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Eleanor Vance"
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 font-sans text-sm text-white placeholder-gray-600 focus:border-brand-accent focus:bg-white/10 focus:outline-none transition-all duration-300"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                    Email Address <span className="text-brand-accent">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleInputChange}
                    placeholder="e.g. eleanor.vance@executive.com"
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 font-sans text-sm text-white placeholder-gray-600 focus:border-brand-accent focus:bg-white/10 focus:outline-none transition-all duration-300"
                  />
                </div>
              </div>

              {/* Row 2: Phone and LinkedIn */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                    Phone Number <span className="text-brand-accent">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. +44 20 7946 0192"
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 font-sans text-sm text-white placeholder-gray-600 focus:border-brand-accent focus:bg-white/10 focus:outline-none transition-all duration-300"
                  />
                </div>
                <div>
                  <label htmlFor="linkedin" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                    LinkedIn Profile URL
                  </label>
                  <input
                    type="url"
                    id="linkedin"
                    name="linkedin"
                    value={form.linkedin}
                    onChange={handleInputChange}
                    placeholder="e.g. linkedin.com/in/eleanorvance"
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 font-sans text-sm text-white placeholder-gray-600 focus:border-brand-accent focus:bg-white/10 focus:outline-none transition-all duration-300"
                  />
                </div>
              </div>

              {/* Row 3: Current Company */}
              <div>
                <label htmlFor="currentCompany" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                  Current Company &amp; Position
                </label>
                <input
                  type="text"
                  id="currentCompany"
                  name="currentCompany"
                  value={form.currentCompany}
                  onChange={handleInputChange}
                  placeholder="e.g. Deloitte UK - Senior Audit Director"
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 font-sans text-sm text-white placeholder-gray-600 focus:border-brand-accent focus:bg-white/10 focus:outline-none transition-all duration-300"
                />
              </div>

              {/* Drag and Drop CV File Upload */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                  Executive CV / Resume Attachment <span className="text-brand-accent">*</span>
                </label>
                
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`border border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-300 ${
                    isDragging 
                      ? 'border-brand-accent bg-brand-accent/10 scale-[0.99]' 
                      : cvFile 
                        ? 'border-emerald-500/30 bg-emerald-500/5' 
                        : 'border-white/10 bg-white/5 hover:border-white/20'
                  }`}
                  onClick={triggerFileSelect}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    required={!cvFile}
                  />

                  {cvFile ? (
                    <div className="flex items-center justify-between px-2 text-left">
                      <div className="flex items-center space-x-3 truncate">
                        <div className="rounded bg-emerald-500/10 p-2 text-emerald-400">
                          <FileUp size={18} />
                        </div>
                        <div className="truncate">
                          <p className="font-sans text-sm font-semibold text-white truncate max-w-[280px] sm:max-w-[400px]">
                            {cvFile.name}
                          </p>
                          <p className="font-mono text-[10px] text-gray-500">
                            {(cvFile.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFile();
                        }}
                        className="rounded-full bg-white/5 hover:bg-red-500/10 p-1.5 text-gray-400 hover:text-red-400 transition-colors"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <Upload size={24} className="text-brand-accent mb-2 transition-transform duration-300 group-hover:scale-110" />
                      <p className="font-sans text-sm font-semibold text-gray-300">
                        Drag your Executive CV here, or <span className="text-brand-accent font-bold hover:underline">browse files</span>
                      </p>
                      <p className="font-mono text-[10px] text-gray-500 mt-1">
                        Supported formats: PDF, DOCX, DOC (Max 15MB)
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Row 4: Executive Summary */}
              <div>
                <label htmlFor="executiveSummary" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                  Executive Summary / Core Competencies <span className="text-brand-accent">*</span>
                </label>
                <textarea
                  id="executiveSummary"
                  name="executiveSummary"
                  required
                  rows={4}
                  value={form.executiveSummary}
                  onChange={handleInputChange}
                  placeholder="Summarize your board alignment, key qualifications, and placement expectations..."
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 font-sans text-sm text-white placeholder-gray-600 focus:border-brand-accent focus:bg-white/10 focus:outline-none transition-all duration-300"
                />
              </div>

              {/* Form Actions */}
              <div className="flex items-center justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={handleDismiss}
                  className="rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 px-5 py-3 font-sans text-xs font-semibold text-gray-300 hover:text-white transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex items-center justify-center space-x-2 rounded-lg bg-brand-accent hover:bg-brand-accent-hover px-6 py-3 font-sans text-xs font-bold text-white transition-all duration-300 shadow-md shadow-brand-accent/20 hover:shadow-brand-accent/40 disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Verifying Portfolio...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Executive Portfolio</span>
                      <ArrowRight size={14} />
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        ) : (
          /* Glowing Success confirmation state overlay inside modal card */
          <div className="p-8 sm:p-12 text-center animate-in zoom-in-95 duration-300">
            <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-accent/10 text-brand-accent border border-brand-accent/20 shadow-lg glow-blue mb-6">
              <CheckCircle2 size={32} />
              <div className="absolute -inset-1 rounded-full bg-brand-accent/20 blur-sm -z-10 animate-ping" />
            </div>

            <h3 className="font-display text-2xl font-bold text-white mb-2">
              Portfolio Successfully Transmitted
            </h3>
            
            <p className="font-mono text-xs text-brand-accent font-semibold tracking-wide uppercase mb-6">
              Security Protocol Vetted &amp; Logged
            </p>

            <div className="glass-card rounded-xl p-5 border border-white/5 max-w-md mx-auto mb-8 text-left space-y-3">
              <div className="flex items-start space-x-2.5">
                <ShieldCheck size={16} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                <p className="font-sans text-xs text-gray-300 leading-relaxed">
                  Your application has been received. You're now subscribed to the <strong>Taylor Hawkes Global</strong> newsletter.
                </p>
              </div>
              <div className="flex items-start space-x-2.5">
                <Mail size={16} className="text-brand-accent mt-0.5 flex-shrink-0" />
                <p className="font-sans text-xs text-gray-400 leading-relaxed">
                  An encrypted receipt has been generated for <strong>{form.email}</strong>. A lead executive search partner will initiate a secure contact within 24 business hours.
                </p>
              </div>
            </div>

            <button
              onClick={handleDismiss}
              className="rounded-lg bg-brand-accent hover:bg-brand-accent-hover px-8 py-3 font-sans text-xs font-bold text-white transition-all duration-300 shadow-md shadow-brand-accent/10"
            >
              Return to Placement Index
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
