import React, { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { ScheduleSlot } from '../../types';
import { Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Plus, 
  Edit2, 
  Copy, 
  Trash2, 
  Lock, 
  Unlock, 
  CheckCircle,
  Table as TableIcon,
  ChevronLeft,
  ChevronRight,
  Printer
} from 'lucide-react';
import { ConfirmModal } from '../modals/ConfirmModal';

interface AdminCalendarProps {
  onOpenSlotManager: (slot?: ScheduleSlot | null) => void;
  onOpenRoster: (slot: ScheduleSlot) => void;
}

export const AdminCalendar: React.FC<AdminCalendarProps> = ({
  onOpenSlotManager,
  onOpenRoster,
}) => {
  const { adminSlots: slots, deleteSlot, updateSlot, duplicateSlot } = useSite();
  const [viewMode, setViewMode] = useState<'agenda' | 'table'>('agenda');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'clinics' | 'private' | 'off-ice'>('all');
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const filteredSlots = slots.filter(slot => {
    if (selectedFilter === 'clinics' && slot.programId !== 'spring-summer-clinics') return false;
    if (selectedFilter === 'private' && slot.programId !== 'private-training') return false;
    if (selectedFilter === 'off-ice' && slot.programId !== 'off-ice-training') return false;
    return true;
  }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const playersOfDeleteTarget = slots.find(s => s.id === deleteTargetId)?.registrations.length ?? 0;

  // Aggregate stats
  const totalSlots = slots.length;
  const totalRegistrations = slots.reduce((acc, s) => acc + s.registrations.length, 0);
  const totalCapacity = slots.reduce((acc, s) => acc + s.maxCapacity, 0);
  const totalRevenue = slots.reduce((acc, s) => {
    return acc + s.registrations.reduce((rAcc, r) => rAcc + r.price, 0);
  }, 0);

  return (
    <div className="space-y-6">
      {/* Top Stat Overview Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="glass-panel p-4 rounded-xl border border-slate-800">
          <div className="text-xs text-slate-400 uppercase font-semibold">Active Sessions</div>
          <div className="text-2xl font-black text-white mt-1">{totalSlots}</div>
        </div>
        <div className="glass-panel p-4 rounded-xl border border-slate-800">
          <div className="text-xs text-slate-400 uppercase font-semibold">Total Signups</div>
          <div className="text-2xl font-black text-hockey-ice mt-1">{totalRegistrations}</div>
        </div>
        <div className="glass-panel p-4 rounded-xl border border-slate-800">
          <div className="text-xs text-slate-400 uppercase font-semibold">Capacity Fill Rate</div>
          <div className="text-2xl font-black text-emerald-400 mt-1">
            {totalCapacity > 0 ? Math.round((totalRegistrations / totalCapacity) * 100) : 0}%
          </div>
        </div>
        <div className="glass-panel p-4 rounded-xl border border-slate-800">
          <div className="text-xs text-slate-400 uppercase font-semibold">Total Booking Value</div>
          <div className="text-2xl font-black text-amber-400 mt-1">${totalRevenue}</div>
        </div>
      </div>

      {/* Action Header & View Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('agenda')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
              viewMode === 'agenda' ? 'bg-hockey-ice text-hockey-navy shadow' : 'bg-hockey-card text-slate-300'
            }`}
          >
            Agenda View
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1 ${
              viewMode === 'table' ? 'bg-hockey-ice text-hockey-navy shadow' : 'bg-hockey-card text-slate-300'
            }`}
          >
            <TableIcon className="w-3.5 h-3.5" /> Table View
          </button>

          {/* Program filter */}
          <select
            value={selectedFilter}
            onChange={(e) => setSelectedFilter(e.target.value as any)}
            className="px-3 py-1.5 bg-hockey-card border border-slate-700 rounded-lg text-xs text-white"
          >
            <option value="all">All Programs</option>
            <option value="clinics">Clinics Only</option>
            <option value="private">Private 1-on-1</option>
            <option value="off-ice">Off-Ice Only</option>
          </select>
        </div>

        <button
          onClick={() => onOpenSlotManager(null)}
          className="w-full sm:w-auto px-4 py-2 bg-gradient-to-r from-hockey-blue to-hockey-ice text-hockey-navy font-black text-xs uppercase tracking-wider rounded-xl shadow-lg flex items-center justify-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Add Ice Session / Clinic
        </button>
      </div>

      {/* Agenda Cards View */}
      {viewMode === 'agenda' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSlots.map(slot => {
            const registered = slot.registrations.length;
            const remaining = slot.maxCapacity - registered;
            const isFull = remaining <= 0;

            return (
              <div
                key={slot.id}
                className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col justify-between relative group"
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-hockey-blue/30 text-hockey-ice rounded">
                      {slot.sessionType.toUpperCase()} &bull; {slot.ageGroup || 'Open'}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => updateSlot({ ...slot, isLocked: !slot.isLocked })}
                        title={slot.isLocked ? 'Unlock Session' : 'Lock Session (No more bookings)'}
                        className="p-1 text-slate-400 hover:text-amber-400"
                      >
                        {slot.isLocked ? <Lock className="w-3.5 h-3.5 text-red-400" /> : <Unlock className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        onClick={() => duplicateSlot(slot.id)}
                        title="1-Click Clone Slot"
                        className="p-1 text-slate-400 hover:text-hockey-ice"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onOpenSlotManager(slot)}
                        title="Edit Slot"
                        className="p-1 text-slate-400 hover:text-white"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setDeleteTargetId(slot.id)}
                        title="Delete Slot"
                        className="p-1 text-slate-400 hover:text-red-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <h4 className="text-base font-bold text-white mb-2">{slot.programTitle}</h4>

                  <div className="space-y-1.5 text-xs text-slate-300 mb-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-hockey-ice" />
                      <span>{slot.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-hockey-ice" />
                      <span>{slot.startTime} - {slot.endTime}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-hockey-ice" />
                      <span className="truncate">{slot.location}</span>
                    </div>
                  </div>

                  {/* Roster Counter */}
                  <div className="p-3 bg-hockey-navy/80 rounded-xl border border-slate-800 mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-hockey-ice" />
                      <span className="text-xs font-bold text-white">{registered} / {slot.maxCapacity} Registered</span>
                    </div>
                    <button
                      onClick={() => onOpenRoster(slot)}
                      className="px-2.5 py-1 bg-hockey-blue/20 hover:bg-hockey-blue border border-hockey-ice/30 text-hockey-ice hover:text-white rounded text-[11px] font-bold transition-colors"
                    >
                      View Roster
                    </button>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span>Fee: ${slot.singlePrice} {slot.doublePrice ? `($${slot.doublePrice} dbl)` : ''}</span>
                  <span className={`font-bold ${isFull ? 'text-red-400' : 'text-emerald-400'}`}>
                    {slot.isLocked ? 'Locked' : isFull ? 'Full' : `${remaining} spots open`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Table View */}
      {viewMode === 'table' && (
        <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-hockey-navy text-slate-400 border-b border-slate-800 uppercase tracking-wider">
                  <th className="py-3 px-4">Date & Time</th>
                  <th className="py-3 px-4">Session / Program</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Registered</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredSlots.map(slot => (
                  <tr key={slot.id} className="hover:bg-hockey-card/50 transition-colors">
                    <td className="py-3 px-4 text-white font-semibold whitespace-nowrap">
                      {slot.date}
                      <div className="text-[11px] text-slate-400 font-normal">{slot.startTime} - {slot.endTime}</div>
                    </td>
                    <td className="py-3 px-4 text-white font-bold">
                      {slot.programTitle}
                      <div className="text-[10px] text-hockey-ice font-normal uppercase">{slot.ageGroup || 'All Ages'}</div>
                    </td>
                    <td className="py-3 px-4 text-slate-300">{slot.location}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => onOpenRoster(slot)}
                        className="px-2.5 py-1 bg-hockey-blue/20 hover:bg-hockey-blue text-hockey-ice hover:text-white border border-hockey-ice/30 rounded font-bold transition-colors"
                      >
                        {slot.registrations.length} / {slot.maxCapacity} View List
                      </button>
                    </td>
                    <td className="py-3 px-4 text-slate-200 font-bold">${slot.singlePrice}</td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button
                        onClick={() => duplicateSlot(slot.id)}
                        title="Duplicate"
                        className="p-1 text-slate-400 hover:text-hockey-ice mr-1"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onOpenSlotManager(slot)}
                        title="Edit"
                        className="p-1 text-slate-400 hover:text-white mr-1"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setDeleteTargetId(slot.id)}
                        title="Delete"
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
        </div>
      )}

      {/* Delete Slot Confirmation Modal */}
      <ConfirmModal
        isOpen={deleteTargetId !== null}
        title="Delete Ice Session"
        message={playersOfDeleteTarget === 0
          ? 'Are you sure you want to remove this scheduled session? Nobody is registered for it.'
          : `${playersOfDeleteTarget} ${playersOfDeleteTarget === 1 ? 'player is' : 'players are'} registered. Deleting the session also deletes their bookings and contact details, and nobody is told. Copy the roster first if you still need to reach them.`}
        confirmLabel="Delete Session"
        variant="danger"
        onConfirm={() => {
          if (deleteTargetId) deleteSlot(deleteTargetId);
          setDeleteTargetId(null);
        }}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
};
