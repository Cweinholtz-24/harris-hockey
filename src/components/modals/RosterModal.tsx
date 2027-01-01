import React, { useEffect, useState } from 'react';
import { X, Users, Printer, Copy, Check, Calendar, Clock, MapPin, Mail, Phone, Trash2 } from 'lucide-react';
import { BookingRegistration, ScheduleSlot } from '../../types';
import { useSite } from '../../context/SiteContext';
import { ConfirmModal } from './ConfirmModal';

interface RosterModalProps {
  isOpen: boolean;
  slot: ScheduleSlot | null;
  onClose: () => void;
}

export const RosterModal: React.FC<RosterModalProps> = ({
  isOpen,
  slot,
  onClose,
}) => {
  const { cancelRegistration, adminError } = useSite();
  const [copied, setCopied] = useState(false);
  const [removeTarget, setRemoveTarget] = useState<BookingRegistration | null>(null);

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

  const handleCopy = () => {
    const lines = [
      `HARRIS HOCKEY — ATTENDANCE ROSTER`,
      `Session: ${slot.programTitle}`,
      `Date: ${slot.date} | Time: ${slot.startTime} - ${slot.endTime}`,
      `Location: ${slot.location}`,
      `Total Registered: ${slot.registrations.length} / ${slot.maxCapacity}`,
      `--------------------------------------------------`,
      ...slot.registrations.map((r, i) => 
        `${i + 1}. [ ] ${r.playerName} (Age: ${r.playerAge}, Level: ${r.playerLevel}) - Parent: ${r.parentName} (${r.parentPhone}) - Choice: ${r.sessionChoice}`
      )
    ];

    navigator.clipboard.writeText(lines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-hockey-navy/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-3xl bg-hockey-dark border border-hockey-ice/30 rounded-2xl shadow-2xl z-10 overflow-hidden my-8">
        {/* Header */}
        <div className="px-6 py-4 bg-hockey-card border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-hockey-blue/20 border border-hockey-ice/40 rounded-xl text-hockey-ice">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white tracking-wide">
                Session Roster & Attendance
              </h3>
              <p className="text-xs text-slate-400">
                {slot.programTitle}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 border border-slate-700"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied!' : 'Copy Roster'}
            </button>
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 border border-slate-700"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Session Details Bar */}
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
          <div className="font-bold text-white px-2.5 py-1 bg-hockey-blue/30 border border-hockey-ice/40 rounded-lg">
            {slot.registrations.length} / {slot.maxCapacity} Registered
          </div>
        </div>

        {/* Table / List */}
        <div className="p-6">
          {adminError && (
            <div role="alert" className="mb-4 p-3 bg-red-500/20 border border-red-500/40 rounded-xl text-red-300 text-xs font-semibold">
              That did not go through: {adminError}
            </div>
          )}
          {slot.registrations.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-40 text-slate-500" />
              <p className="text-base font-semibold text-slate-300">No players registered yet</p>
              <p className="text-xs text-slate-500 mt-1">
                Open slot capacity: {slot.maxCapacity} player(s)
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 bg-hockey-navy/50 text-slate-400 uppercase tracking-wider">
                    <th className="py-2.5 px-3">Check</th>
                    <th className="py-2.5 px-3">Player</th>
                    <th className="py-2.5 px-3">Age / Tier</th>
                    <th className="py-2.5 px-3">Parent & Contact</th>
                    <th className="py-2.5 px-3">Session</th>
                    <th className="py-2.5 px-3"><span className="sr-only">Remove</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {slot.registrations.map((r, i) => (
                    <tr key={r.id} className="hover:bg-hockey-card/60 transition-colors">
                      <td className="py-3 px-3">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-slate-700 text-hockey-ice focus:ring-hockey-ice bg-hockey-card cursor-pointer"
                        />
                      </td>
                      <td className="py-3 px-3 font-bold text-white">
                        {r.playerName}
                        {r.notes && (
                          <div className="text-[10px] text-slate-400 font-normal italic">
                            Note: {r.notes}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-3 text-slate-300">
                        {r.playerAge} yrs &bull; {r.playerLevel}
                      </td>
                      <td className="py-3 px-3 text-slate-300">
                        <div className="font-semibold text-white">{r.parentName}</div>
                        <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                          <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-hockey-ice" /> {r.parentPhone}</span>
                          <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-hockey-ice" /> {r.parentEmail}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-slate-300 capitalize">
                        <span className="px-2 py-0.5 bg-slate-800 border border-slate-700 rounded text-[11px]">
                          {r.sessionChoice} (${r.price})
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <button
                          onClick={() => setRemoveTarget(r)}
                          aria-label={`Remove ${r.playerName}`}
                          title="Remove booking"
                          className="p-1 text-slate-400 hover:text-red-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        isOpen={removeTarget !== null}
        title="Remove Booking"
        message={`Remove ${removeTarget?.playerName ?? ''} from this session? The spot opens up again. The family is not told, so let them know yourself.`}
        confirmLabel="Remove Booking"
        variant="danger"
        onConfirm={() => {
          if (removeTarget) cancelRegistration(removeTarget.id);
          setRemoveTarget(null);
        }}
        onCancel={() => setRemoveTarget(null)}
      />
    </div>
  );
};
