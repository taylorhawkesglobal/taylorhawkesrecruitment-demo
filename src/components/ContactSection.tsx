import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, ShieldCheck, CheckCircle } from 'lucide-react';

export default function ContactSection() {
  const [inquiry, setInquiry] = useState({
    name: '',
    organization: '',
    email: '',
    sector: 'Finance',
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setInquiry((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setInquiry({
      name: '',
      organization: '',
      email: '',
      sector: 'Finance',
      message: '',
    });
    setSubmitted(false);
  };

  return (
    <section id="contact" className="relative bg-[#0D0D12] py-20 lg:py-28 overflow-hidden border-t border-white/5">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 left-1/4 h-80 w-80 rounded-full bg-blue-500/5 blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-indigo-500/5 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          
          {/* Left Column: Office Contacts and Info */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs font-bold tracking-widest text-brand-accent uppercase">
                Global Operations
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Schedule an Executive Consultation
              </h2>
              <p className="mt-4 font-sans text-base text-gray-400 leading-relaxed">
                Whether you are a board member seeking to fill a pivotal vacancy or a senior professional evaluating a career transition, we guarantee absolute discretion.
              </p>

              {/* Office listings */}
              <div className="mt-10 space-y-8">
                
                {/* United Kingdom Primary HQ */}
                <div className="flex items-start space-x-4">
                  <div className="rounded-lg bg-white/5 p-3 text-brand-accent border border-white/5">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-white">United Kingdom HQ</h3>
                    <p className="mt-1 font-sans text-xs text-gray-400">
                      3rd Floor, Vantage House, 6-7 Claydons Ln, Rayleigh, SS6 7UP
                    </p>
                    <p className="mt-1 font-mono text-xs text-gray-500">
                      Tel: +44 203 887 1110
                    </p>
                  </div>
                </div>

                {/* New York Placement Bureau */}
                <div className="flex items-start space-x-4">
                  <div className="rounded-lg bg-white/5 p-3 text-brand-accent border border-white/5">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-white">New York Placement Bureau</h3>
                    <p className="mt-1 font-sans text-xs text-gray-400">
                      230 Park Avenue, Suite 1240, New York, NY 10169, United States
                    </p>
                    <p className="mt-1 font-mono text-xs text-gray-500">
                      Tel: +1 (212) 555-0184
                    </p>
                  </div>
                </div>

                {/* Directory Contacts */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/5 pt-8">
                  <div className="flex items-center space-x-3 text-gray-400">
                    <Mail size={16} className="text-brand-accent" />
                    <span className="font-sans text-xs">info@taylorhawkes.com</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-400">
                    <Clock size={16} className="text-brand-accent" />
                    <span className="font-sans text-xs">08:00 &ndash; 18:00 (GMT / EST)</span>
                  </div>
                </div>

              </div>
            </div>

            <div className="mt-10 border-t border-white/5 pt-6 hidden lg:block">
              <div className="flex items-center space-x-3 text-gray-500">
                <ShieldCheck size={18} className="text-brand-accent" />
                <span className="font-mono text-[10px] tracking-wider uppercase">
                  End-To-End Confidentiality Guaranteed &bull; NDA Compliant
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Confidential Client Consultation Request Form */}
          <div className="glass-card rounded-2xl p-8 border border-white/5 shadow-2xl relative">
            {!submitted ? (
              <>
                <div className="mb-6">
                  <h3 className="font-display text-lg font-bold text-white">
                    Confidential Client Inquiries
                  </h3>
                  <p className="font-sans text-xs text-gray-400 mt-1">
                    Hiring boards and managing partners can submit mandate requests directly to our leadership panel.
                  </p>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="client-name" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                      Your Name / Designation
                    </label>
                    <input
                      type="text"
                      id="client-name"
                      name="name"
                      required
                      value={inquiry.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Richard Thornton, Managing Partner"
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 font-sans text-sm text-white placeholder-gray-600 focus:border-brand-accent focus:bg-white/10 focus:outline-none transition-all duration-300"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="client-org" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                        Organization / Firm
                      </label>
                      <input
                        type="text"
                        id="client-org"
                        name="organization"
                        required
                        value={inquiry.organization}
                        onChange={handleInputChange}
                        placeholder="e.g. Thornton Capital PLC"
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 font-sans text-sm text-white placeholder-gray-600 focus:border-brand-accent focus:bg-white/10 focus:outline-none transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label htmlFor="client-email" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                        Direct Email Address
                      </label>
                      <input
                        type="email"
                        id="client-email"
                        name="email"
                        required
                        value={inquiry.email}
                        onChange={handleInputChange}
                        placeholder="e.g. r.thornton@thornton.com"
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 font-sans text-sm text-white placeholder-gray-600 focus:border-brand-accent focus:bg-white/10 focus:outline-none transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="client-sector" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                      Primary Practice Focus
                    </label>
                    <select
                      id="client-sector"
                      name="sector"
                      value={inquiry.sector}
                      onChange={handleInputChange}
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 font-sans text-sm text-white focus:border-brand-accent focus:bg-white/10 focus:outline-none transition-all duration-300 cursor-pointer"
                    >
                      <option value="Finance">Senior &amp; Executive Finance</option>
                      <option value="CPA">CPA &amp; Public Practice Accounting</option>
                      <option value="Legal">Corporate Legal &amp; Compliance</option>
                      <option value="Multi">Multi-Practice Retainer</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="client-msg" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                      Confidential Mandate Scope / Outline
                    </label>
                    <textarea
                      id="client-msg"
                      name="message"
                      required
                      rows={4}
                      value={inquiry.message}
                      onChange={handleInputChange}
                      placeholder="Detail the target parameters, ideal profiles, or background of the vacancy..."
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 font-sans text-sm text-white placeholder-gray-600 focus:border-brand-accent focus:bg-white/10 focus:outline-none transition-all duration-300"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center space-x-2 rounded-lg bg-brand-accent hover:bg-brand-accent-hover py-3.5 font-sans text-xs font-bold text-white transition-all duration-300 shadow-md shadow-brand-accent/20 hover:shadow-brand-accent/40 disabled:opacity-50 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <span className="animate-pulse">Encrypted Transmission in Progress...</span>
                      </>
                    ) : (
                      <>
                        <span>Initiate Private Mandate Consultation</span>
                        <Send size={14} />
                      </>
                    )}
                  </button>
                </form>
              </>
            ) : (
              <div className="py-12 text-center animate-in zoom-in-95 duration-300">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-md shadow-emerald-500/5 mb-6">
                  <CheckCircle size={28} />
                </div>
                <h3 className="font-display text-xl font-bold text-white">Inquiry Transmitted</h3>
                <p className="font-mono text-[10px] text-brand-accent font-semibold tracking-widest uppercase mt-1">
                  Confidential Routing Complete
                </p>
                <p className="mt-4 font-sans text-xs text-gray-400 leading-relaxed max-w-sm mx-auto">
                  A Managing Partner will reach out to you directly at <strong>{inquiry.email}</strong> via secure channels within 4 business hours to organize a consultation.
                </p>
                <button
                  onClick={handleReset}
                  className="mt-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 py-2.5 px-6 font-sans text-xs font-bold text-white transition-all duration-300"
                >
                  New Inbound Request
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
