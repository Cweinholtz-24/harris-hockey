import React, { useState } from 'react';
import { Calendar, Filter, MapPin, Sparkles, AlertCircle } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { SlotCard } from './SlotCard';
import { ScheduleSlot } from '../../types';

interface ScheduleSectionProps {
  onRegisterSlot: (slot: ScheduleSlot) => void;
}

export const ScheduleSection: React.FC<ScheduleSectionProps> = ({ onRegisterSlot }) => {
  const { slots, scheduleStatus, settings } = useSite();
  const [selectedProgram, setSelectedProgram] = useState<string>('All');
  const [selectedLocation, setSelectedLocation] = useState<string>('All');
  const [dateFilter, setDateFilter] = useState<string>('');

  const programsFilterOptions = ['All', 'Clinics', 'Private 1-on-1', 'Off-Ice Training'];
  const locationsFilterOptions = ['All', 'Hyde Park Ice Pavilion', 'Pelittera’s Fitness Facility', 'Other'];

  const filteredSlots = slots.filter(slot => {
    // Program match
    if (selectedProgram === 'Clinics' && slot.programId !== 'spring-summer-clinics') return false;
    if (selectedProgram === 'Private 1-on-1' && slot.programId !== 'private-training') return false;
    if (selectedProgram === 'Off-Ice Training' && slot.programId !== 'off-ice-training') return false;

    // Location match
    if (selectedLocation !== 'All' && !slot.location.toLowerCase().includes(selectedLocation.toLowerCase().split(' ')[0])) {
      return false;
    }

    // Date match
    if (dateFilter && slot.date !== dateFilter) return false;

    return true;
  });

  return (
    <section id="schedule" className="py-20 bg-hockey-navy relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-hockey-blue/20 border border-hockey-ice/30 text-hockey-ice text-xs font-bold uppercase tracking-wider mb-3">
            <Calendar className="w-3.5 h-3.5" />
            Live Clinic & Ice Booking Schedule
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Upcoming Open Sessions & Clinics
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Select an open clinic date or 1-on-1 ice slot below to register directly. Your spot is saved as soon as you see the confirmation.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Program Pills */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {programsFilterOptions.map(prog => (
              <button
                key={prog}
                onClick={() => setSelectedProgram(prog)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  selectedProgram === prog
                    ? 'bg-hockey-ice text-hockey-navy shadow-md shadow-hockey-ice/20'
                    : 'bg-hockey-card text-slate-300 hover:bg-slate-800 border border-slate-700/60'
                }`}
              >
                {prog}
              </button>
            ))}
          </div>

          {/* Location & Date Filters */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex-1 md:w-56">
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-hockey-ice"
              >
                {locationsFilterOptions.map(loc => (
                  <option key={loc} value={loc}>Location: {loc}</option>
                ))}
              </select>
            </div>

            <div className="flex-1 md:w-44">
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full px-3 py-1.5 bg-hockey-card border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-hockey-ice"
              />
            </div>

            {dateFilter && (
              <button
                onClick={() => setDateFilter('')}
                className="text-xs text-hockey-ice hover:underline px-2"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Slots Grid */}
        {scheduleStatus !== 'ready' || slots.length === 0 ? (
          <div className="text-center py-16 px-4 glass-panel rounded-2xl border border-slate-800" role="status">
            <Calendar className="w-12 h-12 text-slate-500 mx-auto mb-3" />
            <h4 className="text-lg font-bold text-white mb-1">
              {scheduleStatus === 'loading' && 'Loading the schedule...'}
              {scheduleStatus === 'failed' && 'The schedule could not be loaded'}
              {scheduleStatus === 'ready' && 'No open sessions right now'}
            </h4>
            {scheduleStatus !== 'loading' && (
              <p className="text-xs text-slate-400">
                {scheduleStatus === 'failed'
                  ? 'Please try again in a minute, or call '
                  : 'New ice times are added here as they are set. To ask about one, call '}
                <a href={`tel:${settings.phone.replace(/\D/g, '')}`} className="text-hockey-ice underline">{settings.phone}</a>.
              </p>
            )}
          </div>
        ) : filteredSlots.length === 0 ? (
          <div className="text-center py-16 glass-panel rounded-2xl border border-slate-800">
            <AlertCircle className="w-12 h-12 text-slate-500 mx-auto mb-3" />
            <h4 className="text-lg font-bold text-white mb-1">No sessions match your filters</h4>
            <p className="text-xs text-slate-400 mb-4">
              Try changing your program or location filters, or check back soon for newly added ice times.
            </p>
            <button
              onClick={() => {
                setSelectedProgram('All');
                setSelectedLocation('All');
                setDateFilter('');
              }}
              className="px-4 py-2 bg-hockey-blue hover:bg-hockey-ice hover:text-hockey-navy text-white text-xs font-bold rounded-xl transition-all"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSlots.map(slot => (
              <SlotCard
                key={slot.id}
                slot={slot}
                onRegister={onRegisterSlot}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
