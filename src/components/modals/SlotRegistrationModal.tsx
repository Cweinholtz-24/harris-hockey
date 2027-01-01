import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, MapPin, CheckCircle2, User, DollarSign, ShieldCheck } from 'lucide-react';
import { ScheduleSlot } from '../../types';
import { useSite } from '../../context/SiteContext';
import { BookingReceipt, newRequestId } from '../../lib/api';

interface SlotRegistrationModalProps {
  isOpen: boolean;
  slot: ScheduleSlot | null;
  onClose: () => void;
  onOpenWaiver: () => void;
}

export const SlotRegistrationModal: React.FC<SlotRegistrationModalProps> = ({
  isOpen,
  slot,
  onClose,
  onOpenWaiver,
}) => {
  const { bookSlot, settings } = useSite();
  const [playerName, setPlayerName] = useState('');
  const [playerAge, setPlayerAge] = useState<number | string>(11);
  const [playerLevel, setPlayerLevel] = useState('Peewee');
  const [parentName, setParentName] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [sessionChoice, setSessionChoice] = useState<'single' | 'double' | 'standard'>('single');
  const [agreedToWaiver, setAgreedToWaiver] = useState(false);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [receiptDetails, setReceiptDetails] = useState<BookingReceipt | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [requestId, setRequestId] = useState(newRequestId);

  useEffect(() => {
    if (slot) {
      if (slot.sessionType === 'double') {
        setSessionChoice('double');
      } else if (slot.sessionType === 'private') {
        setSessionChoice('standard');
      } else {
        setSessionChoice('single');
      }
      setIsSuccess(false);
      setErrorMsg('');
      setRequestId(newRequestId());
    }
  }, [slot]);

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

  if (!isOpen || !slot) return null;

  const currentPrice = sessionChoice === 'double' && slot.doublePrice 
    ? slot.doublePrice 
    : slot.singlePrice;

  const remainingSpots = slot.maxCapacity - (isSuccess && receiptDetails ? receiptDetails.bookedCount : slot.bookedCount);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;
    if (!playerName || !parentName || !parentEmail || !parentPhone) {
      setErrorMsg('Please complete all required fields.');
      return;
    }
    if (!agreedToWaiver) {
      setErrorMsg('You must review and agree to the Liability Waiver to proceed.');
      return;
    }

    setIsSending(true);
    setErrorMsg('');
    try {
      setReceiptDetails(await bookSlot(requestId, slot.id, {
        playerName,
        playerAge,
        playerLevel,
        parentName,
        parentEmail,
        parentPhone,
        sessionChoice,
        notes,
        waiverAccepted: agreedToWaiver
      }));
      setIsSuccess(true);
    } catch (error) {
      setErrorMsg(`${(error as Error).message} If it keeps happening, call ${settings.phone} to book.`);
    } finally {
      setIsSending(false);
    }
  };

  const handleClose = () => {
    setIsSuccess(false);
    setPlayerName('');
    setParentName('');
    setParentEmail('');
    setParentPhone('');
    setNotes('');
    setAgreedToWaiver(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-hockey-navy/85 backdrop-blur-md transition-opacity"
        onClick={handleClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-xl bg-hockey-dark border border-hockey-ice/30 rounded-2xl shadow-2xl z-10 overflow-hidden my-8">
        {/* Header */}
        <div className="px-6 py-4 bg-hockey-card border-b border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-hockey-ice uppercase tracking-wider">
              {slot.sessionType === 'private' ? '1-on-1 Private Session' : 'Clinic Registration'}
            </span>
            <h3 className="text-xl font-bold text-white tracking-wide">
              {slot.programTitle}
            </h3>
          </div>
          <button
            onClick={handleClose}
            aria-label="Close"
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Slot Session Info Badge */}
        <div className="px-6 py-3 bg-hockey-navy/70 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-hockey-ice" />
            <span>{slot.date}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-hockey-ice" />
            <span>{slot.startTime} - {slot.endTime}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-hockey-ice" />
            <span>{slot.location}</span>
          </div>
          <div className="font-bold text-white px-2 py-0.5 bg-hockey-blue/30 border border-hockey-ice/40 rounded">
            {remainingSpots} {remainingSpots === 1 ? 'spot left' : 'spots left'}
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          {isSuccess && receiptDetails ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-500/40">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold text-white mb-2">
                Registration Confirmed!
              </h4>
              <p className="text-slate-300 text-sm max-w-md mx-auto mb-4">
                You're all set for <strong className="text-white">{receiptDetails.programTitle}</strong>! The booking is saved for <strong className="text-hockey-ice">{receiptDetails.playerName}</strong>.
              </p>

              <div className="bg-hockey-card p-4 rounded-xl border border-slate-800 text-left text-xs space-y-2 mb-6 max-w-md mx-auto">
                <div className="flex justify-between">
                  <span className="text-slate-400">Confirmation ID:</span>
                  <span className="font-mono text-white font-bold">{receiptDetails.id.slice(0, 8).toUpperCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Date & Time:</span>
                  <span className="text-white">{receiptDetails.date} ({receiptDetails.time})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Location:</span>
                  <span className="text-white">{receiptDetails.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Registration Fee:</span>
                  <span className="text-emerald-400 font-bold">${receiptDetails.price}</span>
                </div>
              </div>

              <button
                onClick={handleClose}
                className="px-6 py-2.5 bg-hockey-blue hover:bg-hockey-ice hover:text-hockey-navy font-bold rounded-xl transition-all shadow-lg text-sm"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Single vs Double Pricing Option if clinic offers double */}
              {slot.doublePrice && (
                <div className="p-3 bg-hockey-card rounded-xl border border-hockey-ice/30">
                  <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-wide">
                    Select Session Option
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setSessionChoice('single')}
                      className={`p-3 rounded-lg border text-left transition-all ${
                        sessionChoice === 'single'
                          ? 'border-hockey-ice bg-hockey-blue/20 text-white'
                          : 'border-slate-700 bg-hockey-navy text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      <div className="font-bold text-sm">Single Session</div>
                      <div className="text-hockey-ice font-extrabold">${slot.singlePrice}</div>
                      <div className="text-[10px] text-slate-400">This time slot only</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSessionChoice('double')}
                      className={`p-3 rounded-lg border text-left transition-all ${
                        sessionChoice === 'double'
                          ? 'border-hockey-ice bg-hockey-blue/20 text-white'
                          : 'border-slate-700 bg-hockey-navy text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      <div className="font-bold text-sm">Double / Back-to-Back</div>
                      <div className="text-emerald-400 font-extrabold">${slot.doublePrice}</div>
                      <div className="text-[10px] text-slate-400">Includes both sessions ($10 off)</div>
                    </button>
                  </div>
                </div>
              )}

              {/* Player Information */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Player Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    placeholder="e.g. Connor Miller"
                    className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-hockey-ice"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Player Age *
                  </label>
                  <input
                    type="number"
                    required
                    min={4}
                    max={65}
                    value={playerAge}
                    onChange={(e) => setPlayerAge(e.target.value)}
                    className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-hockey-ice"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Skill Tier / Level *
                </label>
                <select
                  value={playerLevel}
                  onChange={(e) => setPlayerLevel(e.target.value)}
                  className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-hockey-ice"
                >
                  <option value="Mite (House / Travel)">Mite (House / Travel)</option>
                  <option value="Squirt (Single A / AA / AAA)">Squirt (Single A / AA / AAA)</option>
                  <option value="Peewee (Single A / AA / AAA)">Peewee (Single A / AA / AAA)</option>
                  <option value="Bantam (Single A / AA / AAA)">Bantam (Single A / AA / AAA)</option>
                  <option value="Midget / High School Varsity">Midget / High School Varsity</option>
                  <option value="Junior / Prep / College">Junior / Prep / College</option>
                  <option value="Adult / Rec">Adult / Rec</option>
                </select>
              </div>

              {/* Parent / Guardian Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Parent / Contact Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="e.g. Dave Miller"
                    className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-hockey-ice"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Parent Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={parentPhone}
                    onChange={(e) => setParentPhone(e.target.value)}
                    placeholder="(716) 555-0199"
                    className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-hockey-ice"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={parentEmail}
                  onChange={(e) => setParentEmail(e.target.value)}
                  placeholder="parent@example.com"
                  className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-hockey-ice"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Player Notes / Medical info (Optional)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. recovering from minor ankle strain, focus on backhand shots"
                  className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-hockey-ice"
                />
              </div>

              {/* Terms & Liability Agreement */}
              <div className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer p-3 bg-hockey-navy rounded-xl border border-slate-800">
                  <input
                    type="checkbox"
                    checked={agreedToWaiver}
                    onChange={(e) => setAgreedToWaiver(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded text-hockey-ice focus:ring-hockey-ice border-slate-700 bg-hockey-card"
                  />
                  <span className="text-xs text-slate-300 leading-relaxed">
                    I acknowledge and agree to the{' '}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenWaiver();
                      }}
                      className="text-hockey-ice underline hover:text-white"
                    >
                      Harris Hockey Liability Waiver & Terms of Service
                    </button>
                    .
                  </span>
                </label>
              </div>

              {errorMsg && (
                <div role="alert" className="p-3 bg-red-500/20 border border-red-500/40 rounded-xl text-red-300 text-xs font-semibold">
                  {errorMsg}
                </div>
              )}

              {/* Total & Submit */}
              <div className="pt-2 flex items-center justify-between gap-4 border-t border-slate-800">
                <div>
                  <div className="text-xs text-slate-400">Total Fee:</div>
                  <div className="text-2xl font-black text-white">
                    ${currentPrice}
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={isSending}
                  className="disabled:opacity-60 px-6 py-3 bg-gradient-to-r from-hockey-blue to-hockey-ice hover:from-blue-600 hover:to-cyan-400 text-hockey-navy font-black tracking-wider uppercase rounded-xl transition-all shadow-lg text-sm flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {isSending ? 'Sending...' : 'Confirm Registration'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
