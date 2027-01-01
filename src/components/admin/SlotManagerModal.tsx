import React, { useState, useEffect } from 'react';
import { X, Plus, Calendar, Clock, MapPin, DollarSign, Users, Copy, Sparkles } from 'lucide-react';
import { ScheduleSlot } from '../../types';
import { useSite } from '../../context/SiteContext';

interface SlotManagerModalProps {
  isOpen: boolean;
  editSlot?: ScheduleSlot | null;
  onClose: () => void;
}

export const SlotManagerModal: React.FC<SlotManagerModalProps> = ({
  isOpen,
  editSlot,
  onClose,
}) => {
  const { programs, addSlot, updateSlot, addRecurringClinicSeries, adminError } = useSite();
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  const [mode, setMode] = useState<'single' | 'recurring'>('single');
  const [programId, setProgramId] = useState('spring-summer-clinics');
  const [programTitle, setProgramTitle] = useState('Spring Clinic: Power Skating & Skills');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [startTime, setStartTime] = useState('09:00 AM');
  const [endTime, setEndTime] = useState('10:30 AM');
  const [location, setLocation] = useState('Hyde Park Ice Pavilion - Rink 1');
  const [instructor, setInstructor] = useState('Coach Harris');
  const [maxCapacity, setMaxCapacity] = useState<number>(16);
  const [singlePrice, setSinglePrice] = useState<number>(30);
  const [doublePrice, setDoublePrice] = useState<number | undefined>(50);
  const [sessionType, setSessionType] = useState<ScheduleSlot['sessionType']>('single');
  const [ageGroup, setAgeGroup] = useState('Squirt & Peewee (9-12 yrs)');
  const [notes, setNotes] = useState('');

  // Recurring options
  const [recurringWeeks, setRecurringWeeks] = useState<number>(6);
  const [selectedDayOfWeek, setSelectedDayOfWeek] = useState<number>(6); // 6 = Saturday

  useEffect(() => {
    setSaveFailed(false);
    if (editSlot) {
      setProgramId(editSlot.programId);
      setProgramTitle(editSlot.programTitle);
      setDate(editSlot.date);
      setStartTime(editSlot.startTime);
      setEndTime(editSlot.endTime);
      setLocation(editSlot.location);
      setInstructor(editSlot.instructor);
      setMaxCapacity(editSlot.maxCapacity);
      setSinglePrice(editSlot.singlePrice);
      setDoublePrice(editSlot.doublePrice ?? undefined);
      setSessionType(editSlot.sessionType);
      setAgeGroup(editSlot.ageGroup || '');
      setNotes(editSlot.notes || '');
      setMode('single');
    } else {
      // Default to clinic setup
      setProgramId('spring-summer-clinics');
      setProgramTitle('Spring Clinic: Power Skating & Skills');
      setMaxCapacity(16);
      setSinglePrice(30);
      setDoublePrice(50);
      setSessionType('single');
    }
  }, [editSlot, isOpen]);

  const handleProgramChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value;
    setProgramId(selectedId);
    const prog = programs.find(p => p.id === selectedId);
    if (prog) {
      setProgramTitle(prog.title);
      if (selectedId === 'private-training') {
        setMaxCapacity(1);
        setSinglePrice(125);
        setDoublePrice(undefined);
        setSessionType('private');
      } else if (selectedId === 'spring-summer-clinics') {
        setMaxCapacity(16);
        setSinglePrice(30);
        setDoublePrice(50);
        setSessionType('single');
      } else if (selectedId === 'off-ice-training') {
        setMaxCapacity(8);
        setSinglePrice(60);
        setDoublePrice(undefined);
        setLocation('Pelittera’s Fitness Facility');
        setSessionType('single');
      } else if (selectedId === 'small-group-training') {
        setMaxCapacity(8);
        setSinglePrice(125);
        setDoublePrice(undefined);
        setSessionType('single');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let saved: Promise<boolean>;

    if (editSlot) {
      saved = updateSlot({
        ...editSlot,
        programId,
        programTitle,
        date,
        startTime,
        endTime,
        location,
        instructor,
        maxCapacity,
        singlePrice,
        doublePrice,
        sessionType,
        ageGroup,
        notes
      });
    } else if (mode === 'recurring') {
      // Calculate recurring dates
      const recurringDates: string[] = [];
      const startDateObj = new Date(date + 'T12:00:00');
      for (let i = 0; i < recurringWeeks; i++) {
        const nextDate = new Date(startDateObj);
        nextDate.setDate(startDateObj.getDate() + i * 7);
        recurringDates.push(nextDate.toISOString().split('T')[0]);
      }

      saved = addRecurringClinicSeries({
        programId,
        programTitle,
        date,
        startTime,
        endTime,
        location,
        instructor,
        maxCapacity,
        singlePrice,
        doublePrice,
        sessionType,
        ageGroup,
        notes
      }, recurringDates);
    } else {
      saved = addSlot({
        programId,
        programTitle,
        date,
        startTime,
        endTime,
        location,
        instructor,
        maxCapacity,
        singlePrice,
        doublePrice,
        sessionType,
        ageGroup,
        notes
      });
    }

    setSaving(true);
    const ok = await saved;
    setSaving(false);
    setSaveFailed(!ok);
    if (ok) onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-hockey-navy/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Container */}
      <div className="relative w-full max-w-2xl bg-hockey-dark border border-hockey-ice/30 rounded-2xl shadow-2xl z-10 overflow-hidden my-8">
        {/* Header */}
        <div className="px-6 py-4 bg-hockey-card border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-hockey-blue/20 border border-hockey-ice/40 rounded-xl text-hockey-ice">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-wide">
                {editSlot ? 'Edit Session / Clinic Slot' : 'Create Ice Session / Clinic'}
              </h3>
              <p className="text-xs text-slate-400">
                Configure schedule availability, max capacity, and pricing
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {saveFailed && (
            <div role="alert" className="p-3 bg-red-500/20 border border-red-500/40 rounded-xl text-red-300 text-xs font-semibold">
              Not saved: {adminError}
            </div>
          )}

          {/* Mode Switcher if creating new */}
          {!editSlot && (
            <div className="flex rounded-xl bg-hockey-navy p-1 border border-slate-800">
              <button
                type="button"
                onClick={() => setMode('single')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                  mode === 'single' ? 'bg-hockey-ice text-hockey-navy shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                Single Date Slot
              </button>
              <button
                type="button"
                onClick={() => setMode('recurring')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                  mode === 'recurring' ? 'bg-hockey-ice text-hockey-navy shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Recurring Weekly Series (Zero-Duplication)
              </button>
            </div>
          )}

          {/* Program Select */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Program Type *
              </label>
              <select
                value={programId}
                onChange={handleProgramChange}
                className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-hockey-ice"
              >
                {programs.map(p => (
                  <option key={p.id} value={p.id}>{p.title}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Session Display Title *
              </label>
              <input
                type="text"
                required
                value={programTitle}
                onChange={(e) => setProgramTitle(e.target.value)}
                placeholder="e.g. Spring Clinic: Edgework & Scoring"
                className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-hockey-ice"
              />
            </div>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                {mode === 'recurring' ? 'Start Date (Week 1) *' : 'Session Date *'}
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-hockey-ice"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Start Time *
              </label>
              <input
                type="text"
                required
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                placeholder="09:00 AM"
                className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-hockey-ice"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                End Time *
              </label>
              <input
                type="text"
                required
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                placeholder="10:30 AM"
                className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-hockey-ice"
              />
            </div>
          </div>

          {/* If Recurring Series */}
          {mode === 'recurring' && !editSlot && (
            <div className="p-3 bg-hockey-navy/90 border border-hockey-ice/40 rounded-xl">
              <label className="block text-xs font-bold text-hockey-ice uppercase tracking-wider mb-1">
                Number of Weekly Sessions to Generate:
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min={2}
                  max={24}
                  value={recurringWeeks}
                  onChange={(e) => setRecurringWeeks(parseInt(e.target.value) || 6)}
                  className="w-24 px-3 py-1.5 bg-hockey-card border border-slate-700 rounded-lg text-white font-bold text-sm"
                />
                <span className="text-xs text-slate-300">
                  Creates {recurringWeeks} consecutive weekly dates automatically!
                </span>
              </div>
            </div>
          )}

          {/* Location & Instructor */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Location / Facility *
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-hockey-ice"
              >
                <option value="Hyde Park Ice Pavilion - Rink 1">Hyde Park Ice Pavilion - Rink 1</option>
                <option value="Hyde Park Ice Pavilion - Rink 2">Hyde Park Ice Pavilion - Rink 2</option>
                <option value="Pelittera’s Fitness Facility">Pelittera’s Fitness Facility</option>
                <option value="Area Arena / Flexible Rink">Area Arena / Flexible Rink</option>
                <option value="At-Home Setup">At-Home Setup</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Instructor
              </label>
              <input
                type="text"
                value={instructor}
                onChange={(e) => setInstructor(e.target.value)}
                className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-hockey-ice"
              />
            </div>
          </div>

          {/* Capacity & Pricing (The key clinic controls!) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-3 bg-hockey-navy/50 rounded-xl border border-slate-800">
            <div>
              <label className="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-1">
                Max Capacity Cap *
              </label>
              <input
                type="number"
                min={1}
                max={50}
                required
                value={maxCapacity}
                onChange={(e) => setMaxCapacity(parseInt(e.target.value) || 1)}
                className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-sm font-bold"
              />
              <span className="text-[10px] text-slate-400">1 for private, 12-20 for clinics</span>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-1">
                Single Fee ($) *
              </label>
              <input
                type="number"
                min={0}
                required
                value={singlePrice}
                onChange={(e) => setSinglePrice(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-sm font-bold"
              />
              <span className="text-[10px] text-slate-400">$30 for single clinic / $125 private</span>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-1">
                Double / B2B Fee ($)
              </label>
              <input
                type="number"
                min={0}
                value={doublePrice || ''}
                onChange={(e) => setDoublePrice(e.target.value ? parseFloat(e.target.value) : undefined)}
                placeholder="Optional e.g. 50"
                className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-sm font-bold"
              />
              <span className="text-[10px] text-slate-400">$50 for back-to-backs</span>
            </div>
          </div>

          {/* Age Group & Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Target Age Group / Tier
              </label>
              <input
                type="text"
                value={ageGroup}
                onChange={(e) => setAgeGroup(e.target.value)}
                placeholder="e.g. Squirt & Peewee (Ages 9-12)"
                className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-hockey-ice"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Drill Notes / Curriculum (Optional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Stride power, deceptive releases, small area play"
                className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-hockey-ice"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-hockey-card hover:bg-slate-800 text-slate-300 text-xs font-bold rounded-xl border border-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="disabled:opacity-60 px-6 py-2.5 bg-gradient-to-r from-hockey-blue to-hockey-ice hover:from-blue-600 hover:to-cyan-400 text-hockey-navy text-xs font-black uppercase tracking-wider rounded-xl shadow-lg flex items-center gap-1.5"
            >
              {saving ? 'Saving...' : editSlot ? 'Save Changes' : mode === 'recurring' ? `Generate ${recurringWeeks} Sessions` : 'Add Session'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
