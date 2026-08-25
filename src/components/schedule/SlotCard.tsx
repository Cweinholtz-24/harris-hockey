import React from 'react';
import { Calendar, Clock, MapPin, Users, CheckCircle2, AlertCircle } from 'lucide-react';
import { ScheduleSlot } from '../../types';

interface SlotCardProps {
  slot: ScheduleSlot;
  onRegister: (slot: ScheduleSlot) => void;
}

export const SlotCard: React.FC<SlotCardProps> = ({ slot, onRegister }) => {
  const registeredCount = slot.registrations.length;
  const remainingSpots = slot.maxCapacity - registeredCount;
  const isFull = remainingSpots <= 0 || slot.isLocked;

  const getCapacityBadge = () => {
    if (slot.isLocked) {
      return (
        <span className="px-2.5 py-1 bg-red-500/20 text-red-300 border border-red-500/30 rounded-lg text-xs font-bold">
          Locked
        </span>
      );
    }
    if (isFull) {
      return (
        <span className="px-2.5 py-1 bg-red-500/20 text-red-300 border border-red-500/30 rounded-lg text-xs font-bold uppercase">
          Sold Out
        </span>
      );
    }
    if (slot.sessionType === 'private') {
      return (
        <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-lg text-xs font-bold">
          1-on-1 Open
        </span>
      );
    }
    return (
      <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
        remainingSpots <= 3 
          ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' 
          : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
      }`}>
        {remainingSpots} {remainingSpots === 1 ? 'Spot Left' : 'Spots Left'}
      </span>
    );
  };

  return (
    <div className={`glass-panel rounded-2xl p-5 border transition-all duration-300 flex flex-col justify-between ${
      isFull ? 'opacity-60 border-slate-800' : 'border-slate-800 hover:border-hockey-ice/40'
    }`}>
      <div>
        {/* Top Header Row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <span className="text-[10px] font-bold text-hockey-ice uppercase tracking-wider">
              {slot.ageGroup || 'All Ages'}
            </span>
            <h4 className="text-lg font-bold text-white tracking-wide">
              {slot.programTitle}
            </h4>
          </div>
          {getCapacityBadge()}
        </div>

        {/* Date, Time, Location */}
        <div className="space-y-2 text-xs text-slate-300 mb-4 bg-hockey-navy/50 p-3 rounded-xl border border-slate-800/80">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-hockey-ice flex-shrink-0" />
            <span className="font-semibold text-white">{slot.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-hockey-ice flex-shrink-0" />
            <span>{slot.startTime} - {slot.endTime}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-hockey-ice flex-shrink-0" />
            <span className="truncate">{slot.location}</span>
          </div>
        </div>

        {/* Capacity Progress Bar for Clinics */}
        {slot.maxCapacity > 1 && (
          <div className="mb-4">
            <div className="flex justify-between text-[11px] text-slate-400 mb-1">
              <span>Registrations</span>
              <span className="font-bold text-slate-200">{registeredCount} / {slot.maxCapacity}</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all ${
                  isFull ? 'bg-red-500' : remainingSpots <= 3 ? 'bg-amber-400' : 'bg-hockey-ice'
                }`}
                style={{ width: `${Math.min(100, (registeredCount / slot.maxCapacity) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Notes */}
        {slot.notes && (
          <p className="text-[11px] text-slate-400 italic mb-4">
            {slot.notes}
          </p>
        )}
      </div>

      {/* Pricing & Register Button */}
      <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-800 mt-2">
        <div>
          <div className="text-[10px] text-slate-400 uppercase font-semibold">Fee:</div>
          <div className="text-base font-black text-white">
            ${slot.singlePrice}
            {slot.doublePrice && (
              <span className="text-xs text-hockey-ice font-normal ml-1">
                / ${slot.doublePrice} dbl
              </span>
            )}
          </div>
        </div>

        <button
          onClick={() => onRegister(slot)}
          disabled={isFull}
          className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            isFull
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-hockey-blue to-hockey-ice hover:from-blue-600 hover:to-cyan-400 text-hockey-navy shadow-lg shadow-hockey-ice/20'
          }`}
        >
          {isFull ? 'Full / Closed' : 'Register Now'}
        </button>
      </div>
    </div>
  );
};
