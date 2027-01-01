import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, Calendar, MapPin, Sparkles } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { newRequestId } from '../../lib/api';

interface InquiryModalProps {
  isOpen: boolean;
  preSelectedProgram?: string;
  onClose: () => void;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  preSelectedProgram = '',
  onClose,
}) => {
  const { programs, submitInquiry, settings } = useSite();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [programInterest, setProgramInterest] = useState(preSelectedProgram || 'Private Training');
  const [preferredLocation, setPreferredLocation] = useState('Hyde Park Ice Pavilion');
  const [playerAgeLevel, setPlayerAgeLevel] = useState('Peewee (11-12 yrs)');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [requestId, setRequestId] = useState(newRequestId);

  useEffect(() => {
    if (preSelectedProgram) {
      setProgramInterest(preSelectedProgram);
    }
  }, [preSelectedProgram]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || isSending) return;

    setIsSending(true);
    setErrorMsg('');
    try {
      await submitInquiry(requestId, {
        name,
        email,
        phone,
        programInterest,
        preferredLocation,
        playerAgeLevel,
        message
      });
      setIsSubmitted(true);
      setRequestId(newRequestId());
    } catch (error) {
      setErrorMsg(`${(error as Error).message} Your inquiry was not sent. If it keeps happening, call ${settings.phone}.`);
    } finally {
      setIsSending(false);
    }
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    setErrorMsg('');
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-hockey-navy/85 backdrop-blur-md transition-opacity"
        onClick={handleResetAndClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-xl bg-hockey-dark border border-hockey-ice/30 rounded-2xl shadow-2xl z-10 overflow-hidden my-8">
        {/* Header */}
        <div className="px-6 py-5 bg-hockey-card border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-hockey-blue/20 border border-hockey-ice/40 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-hockey-ice" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white tracking-wide">
                Book Training / Inquiry
              </h3>
              <p className="text-xs text-slate-400">
                Connect directly with Coach Harris for custom scheduling
              </p>
            </div>
          </div>
          <button
            onClick={handleResetAndClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          {isSubmitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-500/40">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold text-white mb-2">
                Inquiry Received!
              </h4>
              <p className="text-slate-300 text-sm max-w-md mx-auto mb-6">
                Thank you, <strong className="text-white">{name}</strong>. Coach Harris has received your inquiry for <strong className="text-hockey-ice">{programInterest}</strong> and will follow up shortly by phone or email.
              </p>
              <button
                onClick={handleResetAndClose}
                className="px-6 py-3 bg-hockey-blue hover:bg-hockey-ice hover:text-hockey-navy font-bold rounded-xl transition-all shadow-lg text-sm"
              >
                Close & Return to Site
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Parent / Player Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. John Miller"
                    className="w-full px-4 py-2.5 bg-hockey-card border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-hockey-ice focus:ring-1 focus:ring-hockey-ice text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(716) 555-0199"
                    className="w-full px-4 py-2.5 bg-hockey-card border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-hockey-ice focus:ring-1 focus:ring-hockey-ice text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="parent@example.com"
                  className="w-full px-4 py-2.5 bg-hockey-card border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-hockey-ice focus:ring-1 focus:ring-hockey-ice text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Program Interested In
                  </label>
                  <select
                    value={programInterest}
                    onChange={(e) => setProgramInterest(e.target.value)}
                    className="w-full px-4 py-2.5 bg-hockey-card border border-slate-700 rounded-xl text-white focus:outline-none focus:border-hockey-ice text-sm"
                  >
                    {programs.map(p => (
                      <option key={p.id} value={p.title}>{p.title}</option>
                    ))}
                    <option value="Custom Team Consultation">Custom Team Consultation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Player Age / Tier
                  </label>
                  <select
                    value={playerAgeLevel}
                    onChange={(e) => setPlayerAgeLevel(e.target.value)}
                    className="w-full px-4 py-2.5 bg-hockey-card border border-slate-700 rounded-xl text-white focus:outline-none focus:border-hockey-ice text-sm"
                  >
                    <option value="Mite (6-8 yrs)">Mite (6-8 yrs)</option>
                    <option value="Squirt (9-10 yrs)">Squirt (9-10 yrs)</option>
                    <option value="Peewee (11-12 yrs)">Peewee (11-12 yrs)</option>
                    <option value="Bantam (13-14 yrs)">Bantam (13-14 yrs)</option>
                    <option value="Midget / High School (15-18 yrs)">Midget / High School (15-18 yrs)</option>
                    <option value="Junior / College">Junior / College</option>
                    <option value="Adult / Other">Adult / Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Preferred Location / Facility
                </label>
                <select
                  value={preferredLocation}
                  onChange={(e) => setPreferredLocation(e.target.value)}
                  className="w-full px-4 py-2.5 bg-hockey-card border border-slate-700 rounded-xl text-white focus:outline-none focus:border-hockey-ice text-sm"
                >
                  <option value="Hyde Park Ice Pavilion">Hyde Park Ice Pavilion (Niagara Falls, NY)</option>
                  <option value="Pelittera’s Fitness Facility">Pelittera’s Fitness Facility (Off-Ice)</option>
                  <option value="At Own Home / Private Setup">At Own Home / Private Setup</option>
                  <option value="Other Area Rink">Other Buffalo / Niagara Area Arena</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Goals or Specific Drill Focus (Optional)
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about specific development goals (e.g. edgework, shot release, defensive tactics, schedule dates)..."
                  className="w-full px-4 py-2.5 bg-hockey-card border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-hockey-ice text-sm resize-none"
                />
              </div>

              {errorMsg && (
                <div role="alert" className="p-3 bg-red-500/20 border border-red-500/40 rounded-xl text-red-300 text-xs font-semibold">
                  {errorMsg}
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSending}
                  className="disabled:opacity-60 w-full py-3.5 bg-gradient-to-r from-hockey-blue to-hockey-ice hover:from-blue-600 hover:to-cyan-400 text-hockey-navy font-black tracking-wider uppercase rounded-xl transition-all shadow-lg shadow-hockey-ice/20 flex items-center justify-center gap-2 text-sm"
                >
                  <Send className="w-4 h-4" />
                  {isSending ? 'Sending...' : 'Submit Inquiry'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
