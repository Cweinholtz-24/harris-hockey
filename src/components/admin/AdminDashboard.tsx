import React, { useEffect, useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { 
  X, 
  Calendar, 
  Users, 
  Video, 
  FileText, 
  Settings, 
  ShieldCheck, 
  LogOut, 
  Download, 
  Upload, 
  RefreshCw, 
  Mail, 
  Layers, 
  Bell, 
  MessageSquare,
  Lock
} from 'lucide-react';
import { AdminCalendar } from './AdminCalendar';
import { ProgramEditor } from './ProgramEditor';
import { VideoManager } from './VideoManager';
import { SlotManagerModal } from './SlotManagerModal';
import { RosterModal } from '../modals/RosterModal';
import { ConfirmModal } from '../modals/ConfirmModal';
import { InquirySubmission, ScheduleSlot } from '../../types';

export const AdminDashboard: React.FC = () => {
  const { 
    isAdminOpen, 
    setIsAdminOpen, 
    isAdminAuthenticated, 
    checkAdminSession,
    signIn,
    signOut,
    refreshAdminData,
    adminReady,
    adminSlots,
    adminError,
    announcement,
    updateAnnouncement,
    inquiries,
    updateInquiryStatus,
    deleteInquiry,
    exportDataJSON,
    importDataJSON,
    resetToDefaults
  } = useSite();

  const [activeTab, setActiveTab] = useState<'calendar' | 'programs' | 'videos' | 'inquiries' | 'settings'>('calendar');
  const [passcode, setPasscode] = useState('');
  const [passError, setPassError] = useState('');
  const [isBusy, setIsBusy] = useState(false);
  const [slotManagerOpen, setSlotManagerOpen] = useState(false);
  const [selectedSlotForEdit, setSelectedSlotForEdit] = useState<ScheduleSlot | null>(null);
  const [rosterSlotId, setRosterSlotId] = useState<string | null>(null);
  const rosterSlot = adminSlots.find(s => s.id === rosterSlotId) ?? null;
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [deleteInquiryTarget, setDeleteInquiryTarget] = useState<InquirySubmission | null>(null);
  const [importStatus, setImportStatus] = useState<string>('');

  const busyWhile = async (work: Promise<unknown>) => {
    setIsBusy(true);
    await work;
    setIsBusy(false);
  };

  // A coach who signed in on this device in the last days goes straight in.
  useEffect(() => {
    if (isAdminOpen) busyWhile(checkAdminSession());
  }, [isAdminOpen]);

  if (!isAdminOpen) return null;

  // The server checks the passcode. This page does not know it.
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassError('');
    await busyWhile(signIn(passcode).then(problem => {
      if (problem) setPassError(problem);
      else setPasscode('');
    }));
  };

  const handleExport = () => {
    const jsonStr = exportDataJSON();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `harris-hockey-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const success = importDataJSON(content);
      if (success) {
        setImportStatus('Website content imported.');
        setTimeout(() => setImportStatus(''), 3000);
      } else {
        setImportStatus('Import failed. Invalid JSON format.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-md overflow-hidden">
      <div className="relative w-full max-w-7xl h-[92vh] bg-hockey-dark border border-hockey-ice/40 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-scale-up">
        {/* Top Master Admin Bar */}
        <div className="px-6 py-4 bg-hockey-navy border-b border-slate-800 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-hockey-blue/20 border border-hockey-ice/40 rounded-xl text-hockey-ice">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white tracking-wide uppercase">
                Harris Hockey <span className="text-hockey-ice">Admin Portal</span>
              </h2>
              <p className="text-xs text-slate-400">
                Interactive Schedule, CMS, Video Manager & Inquiries Hub
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isAdminAuthenticated && (
              <>
                <button
                  onClick={() => busyWhile(refreshAdminData())}
                  disabled={isBusy}
                  className="p-2 text-slate-400 hover:text-hockey-ice transition-colors"
                  title="Refresh bookings and inquiries"
                >
                  <RefreshCw className={`w-5 h-5 ${isBusy ? 'animate-spin' : ''}`} />
                </button>
                <button
                  onClick={() => signOut()}
                  className="p-2 text-slate-400 hover:text-amber-400 transition-colors"
                  title="Sign out on this device"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            )}
            <button
              onClick={() => setIsAdminOpen(false)}
              aria-label="Close Admin"
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {isAdminAuthenticated && adminError && (
          <div role="alert" className="px-6 py-3 bg-red-500/20 border-b border-red-500/40 text-red-200 text-xs font-semibold">
            {adminReady ? 'That did not go through' : 'The schedule and inquiries could not be loaded'}: {adminError}
          </div>
        )}

        {/* Content Area */}
        {!isAdminAuthenticated ? (
          /* Authentication Form */
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="w-full max-w-sm bg-hockey-card p-8 rounded-2xl border border-slate-800 shadow-xl text-center">
              <div className="w-12 h-12 bg-hockey-blue/20 border border-hockey-ice/40 rounded-2xl flex items-center justify-center mx-auto mb-4 text-hockey-ice">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1">Admin Access Required</h3>
              <p className="text-xs text-slate-400 mb-6">Enter coach passcode to manage schedule and website content</p>

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {passError && (
                  <div className="p-2 bg-red-500/20 text-red-300 border border-red-500/30 rounded-lg text-xs font-semibold">
                    {passError}
                  </div>
                )}
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter passcode..."
                  className="w-full px-4 py-2.5 bg-hockey-dark border border-slate-700 rounded-xl text-white text-center tracking-widest text-sm focus:outline-none focus:border-hockey-ice"
                  autoComplete="current-password"
                  autoFocus
                />
                <button
                  type="submit"
                  disabled={isBusy}
                  className="disabled:opacity-60 w-full py-3 bg-gradient-to-r from-hockey-blue to-hockey-ice text-hockey-navy font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg hover:brightness-110 transition-all"
                >
                  {isBusy ? 'Checking...' : 'Unlock Admin Dashboard'}
                </button>
              </form>
            </div>
          </div>
        ) : !adminReady ? (
          <div className="flex-1 flex items-center justify-center p-6">
            <button
              onClick={() => busyWhile(refreshAdminData())}
              disabled={isBusy}
              className="px-5 py-3 bg-hockey-blue hover:bg-hockey-ice hover:text-hockey-navy text-white font-bold text-xs uppercase rounded-xl disabled:opacity-60"
            >
              {isBusy ? 'Loading...' : 'Try again'}
            </button>
          </div>
        ) : (
          /* Authenticated Dashboard */
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            {/* Sidebar Tabs */}
            <div className="w-full md:w-64 bg-hockey-navy/80 border-r border-slate-800 p-4 flex flex-row md:flex-col gap-2 flex-shrink-0 overflow-x-auto">
              <button
                onClick={() => setActiveTab('calendar')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all text-left whitespace-nowrap ${
                  activeTab === 'calendar' ? 'bg-hockey-ice text-hockey-navy shadow-lg' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span>Calendar & Slots</span>
              </button>

              <button
                onClick={() => setActiveTab('programs')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all text-left whitespace-nowrap ${
                  activeTab === 'programs' ? 'bg-hockey-ice text-hockey-navy shadow-lg' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>Programs CMS</span>
              </button>

              <button
                onClick={() => setActiveTab('videos')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all text-left whitespace-nowrap ${
                  activeTab === 'videos' ? 'bg-hockey-ice text-hockey-navy shadow-lg' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Video className="w-4 h-4" />
                <span>Video Manager</span>
              </button>

              <button
                onClick={() => setActiveTab('inquiries')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all text-left whitespace-nowrap ${
                  activeTab === 'inquiries' ? 'bg-hockey-ice text-hockey-navy shadow-lg' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Mail className="w-4 h-4" />
                <span>Inquiries Inbox ({inquiries.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('settings')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all text-left whitespace-nowrap ${
                  activeTab === 'settings' ? 'bg-hockey-ice text-hockey-navy shadow-lg' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Settings className="w-4 h-4" />
                <span>Site Banner & Backup</span>
              </button>
            </div>

            {/* Main Content View */}
            <div className="flex-1 p-6 overflow-y-auto bg-hockey-dark/95">
              {(activeTab === 'programs' || activeTab === 'videos' || activeTab === 'settings') && (
                <p className="mb-4 p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-200 text-xs">
                  Changes on this tab are saved in this browser only. Visitors do not see them yet.
                </p>
              )}

              {activeTab === 'calendar' && (
                <AdminCalendar
                  onOpenSlotManager={(slot) => {
                    setSelectedSlotForEdit(slot || null);
                    setSlotManagerOpen(true);
                  }}
                  onOpenRoster={(slot) => setRosterSlotId(slot.id)}
                />
              )}

              {activeTab === 'programs' && <ProgramEditor />}

              {activeTab === 'videos' && <VideoManager />}

              {activeTab === 'inquiries' && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-white">Incoming Client Inquiries ({inquiries.length})</h3>
                  <p className="text-xs text-slate-400">Review custom booking inquiries and coach consultations.</p>

                  {inquiries.length === 0 ? (
                    <div className="text-center py-12 text-slate-500 text-sm">
                      No customer inquiries submitted yet.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {inquiries.map(inq => (
                        <div key={inq.id} className="glass-panel p-4 rounded-xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-bold text-white text-sm">{inq.name}</span>
                              <span className="text-[10px] px-2 py-0.5 bg-hockey-blue/30 text-hockey-ice rounded font-semibold">{inq.programInterest}</span>
                              <span className="text-[10px] text-slate-500">{new Date(inq.createdAt).toLocaleDateString()}</span>
                            </div>
                            <div className="text-xs text-slate-300 mb-1">
                              <span>Phone: <a href={`tel:${inq.phone}`} className="text-hockey-ice underline">{inq.phone}</a></span> &bull; 
                              <span> Email: <a href={`mailto:${inq.email}`} className="text-hockey-ice underline ml-1">{inq.email}</a></span> &bull; 
                              <span className="ml-1">Tier: {inq.playerAgeLevel}</span> &bull; 
                              <span className="ml-1">Location: {inq.preferredLocation}</span>
                            </div>
                            {inq.message && (
                              <p className="text-xs text-slate-400 italic bg-hockey-navy/60 p-2 rounded border border-slate-800">
                                "{inq.message}"
                              </p>
                            )}
                          </div>

                          <div className="flex items-center gap-2">
                            <select
                              value={inq.status}
                              onChange={(e) => updateInquiryStatus(inq.id, e.target.value as InquirySubmission['status'])}
                              className="px-2.5 py-1 bg-hockey-card border border-slate-700 rounded text-xs text-white"
                            >
                              <option value="New">New</option>
                              <option value="Contacted">Contacted</option>
                              <option value="Booked">Booked</option>
                              <option value="Archived">Archived</option>
                            </select>
                            <button
                              onClick={() => setDeleteInquiryTarget(inq)}
                              aria-label={`Delete the inquiry from ${inq.name}`}
                              className="p-1 text-slate-500 hover:text-red-400"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="space-y-6 max-w-2xl">
                  <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
                    <h3 className="text-lg font-bold text-white">Top Alert & Announcement Bar</h3>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Banner Announcement Text</label>
                      <input
                        type="text"
                        value={announcement.text}
                        onChange={(e) => updateAnnouncement({ ...announcement, text: e.target.value })}
                        className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Link CTA Text</label>
                        <input
                          type="text"
                          value={announcement.linkText}
                          onChange={(e) => updateAnnouncement({ ...announcement, linkText: e.target.value })}
                          className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Badge</label>
                        <input
                          type="text"
                          value={announcement.badge || ''}
                          onChange={(e) => updateAnnouncement({ ...announcement, badge: e.target.value })}
                          className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs"
                        />
                      </div>
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
                      <input
                        type="checkbox"
                        checked={announcement.isActive}
                        onChange={(e) => updateAnnouncement({ ...announcement, isActive: e.target.checked })}
                        className="rounded border-slate-700 text-hockey-ice"
                      />
                      Enable banner on public website
                    </label>
                  </div>

                  {/* 1-Click Backup & Restore */}
                  <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
                    <h3 className="text-lg font-bold text-white">Data Backup & Portability</h3>
                    <p className="text-xs text-slate-400">Export the schedule, bookings, inquiries and website content to one file. Importing a file brings back the website content only; the schedule, bookings and inquiries stay as they are on the server.</p>
                    
                    {importStatus && (
                      <div className="p-2.5 bg-hockey-blue/20 text-hockey-ice border border-hockey-ice/30 rounded-xl text-xs">
                        {importStatus}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={handleExport}
                        className="px-4 py-2.5 bg-hockey-blue hover:bg-hockey-ice hover:text-hockey-navy text-white font-bold text-xs uppercase rounded-xl transition-all flex items-center gap-2 shadow"
                      >
                        <Download className="w-4 h-4" /> Export Backup JSON
                      </button>

                      <label className="px-4 py-2.5 bg-hockey-card hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-xs uppercase rounded-xl transition-all cursor-pointer flex items-center gap-2">
                        <Upload className="w-4 h-4" /> Import Backup JSON
                        <input type="file" accept=".json" onChange={handleImportFile} className="hidden" />
                      </label>

                      <button
                        onClick={() => setShowResetConfirm(true)}
                        className="px-4 py-2.5 bg-red-600/20 hover:bg-red-600 border border-red-500/30 text-red-300 hover:text-white font-bold text-xs uppercase rounded-xl transition-all flex items-center gap-2"
                      >
                        <RefreshCw className="w-4 h-4" /> Reset To Initial Template
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Slot Manager Modal */}
        <SlotManagerModal
          isOpen={slotManagerOpen}
          editSlot={selectedSlotForEdit}
          onClose={() => {
            setSlotManagerOpen(false);
            setSelectedSlotForEdit(null);
          }}
        />

        {/* Roster Modal */}
        <RosterModal
          isOpen={rosterSlot !== null}
          slot={rosterSlot}
          onClose={() => setRosterSlotId(null)}
        />

        {/* Reset Confirmation Modal */}
        <ConfirmModal
          isOpen={showResetConfirm}
          title="Reset Website Content?"
          message="This puts the programs, videos, reviews and banner back to the original template. The schedule, bookings and inquiries are not touched."
          confirmLabel="Reset Data"
          variant="danger"
          onConfirm={() => {
            resetToDefaults();
            setShowResetConfirm(false);
          }}
          onCancel={() => setShowResetConfirm(false)}
        />

        <ConfirmModal
          isOpen={deleteInquiryTarget !== null}
          title="Delete Inquiry"
          message={`Delete the inquiry from ${deleteInquiryTarget?.name ?? ''}? This cannot be undone. Choose "Archived" instead to keep it.`}
          confirmLabel="Delete Inquiry"
          variant="danger"
          onConfirm={() => {
            if (deleteInquiryTarget) deleteInquiry(deleteInquiryTarget.id);
            setDeleteInquiryTarget(null);
          }}
          onCancel={() => setDeleteInquiryTarget(null)}
        />
      </div>
    </div>
  );
};
