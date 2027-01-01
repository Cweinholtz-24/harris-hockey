import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  ProgramItem, 
  ScheduleSlot, 
  VideoItem, 
  TestimonialItem, 
  SiteAnnouncement, 
  SiteSettings, 
  InquirySubmission 
} from '../types';
import { AdminData, api, ApiError, BookingReceipt, BookingRequest, InquiryRequest, SlotFields } from '../lib/api';
import { 
  INITIAL_PROGRAMS, 
  INITIAL_VIDEOS, 
  INITIAL_TESTIMONIALS, 
  INITIAL_ANNOUNCEMENT, 
  INITIAL_SETTINGS 
} from '../data/initialData';

interface SiteContextType {
  programs: ProgramItem[];
  slots: ScheduleSlot[]; // what visitors see: sessions from today on, without the players
  scheduleStatus: 'loading' | 'ready' | 'failed';
  videos: VideoItem[];
  testimonials: TestimonialItem[];
  announcement: SiteAnnouncement;
  settings: SiteSettings;
  isAdminOpen: boolean;
  isAdminAuthenticated: boolean;
  adminReady: boolean; // the schedule and inbox below have arrived from the server
  adminSlots: ScheduleSlot[]; // every session, with its players
  inquiries: InquirySubmission[];
  adminError: string; // the last change or refresh that did not reach the server
  
  // Admin UI State
  setIsAdminOpen: (open: boolean) => void;
  checkAdminSession: () => Promise<void>;
  signIn: (passcode: string) => Promise<string | null>; // answers what went wrong
  signOut: () => Promise<void>;
  refreshAdminData: () => Promise<boolean>;

  // Program Management
  updateProgram: (program: ProgramItem) => void;
  addProgram: (program: ProgramItem) => void;
  deleteProgram: (id: string) => void;

  // Schedule (saved on the server; each answers true once the server has saved it)
  addSlot: (slot: SlotFields) => Promise<boolean>;
  addRecurringClinicSeries: (baseSlot: SlotFields, dates: string[]) => Promise<boolean>;
  duplicateSlot: (slotId: string) => Promise<boolean>;
  updateSlot: (slot: ScheduleSlot) => Promise<boolean>;
  deleteSlot: (id: string) => Promise<boolean>;

  // Bookings (throw an ApiError when nothing was booked)
  bookSlot: (requestId: string, slotId: string, booking: BookingRequest) => Promise<BookingReceipt>;
  cancelRegistration: (registrationId: string) => Promise<boolean>;

  // Video Management
  updateVideo: (video: VideoItem) => void;
  addVideo: (video: Omit<VideoItem, 'id'>) => void;
  deleteVideo: (id: string) => void;
  updateHeroVideo: (url: string, poster?: string) => void;

  // Testimonials & Announcements
  updateAnnouncement: (announcement: SiteAnnouncement) => void;
  updateSettings: (settings: SiteSettings) => void;
  addTestimonial: (testimonial: Omit<TestimonialItem, 'id'>) => void;
  updateTestimonial: (testimonial: TestimonialItem) => void;
  deleteTestimonial: (id: string) => void;

  // Inquiries
  submitInquiry: (requestId: string, inquiry: InquiryRequest) => Promise<void>;
  updateInquiryStatus: (id: string, status: InquirySubmission['status']) => Promise<boolean>;
  deleteInquiry: (id: string) => Promise<boolean>;

  // Backup & Restore
  exportDataJSON: () => string;
  importDataJSON: (jsonStr: string) => boolean;
  resetToDefaults: () => void;
}

const STORAGE_KEYS = {
  PROGRAMS: 'hh_programs_v1',
  VIDEOS: 'hh_videos_v1',
  TESTIMONIALS: 'hh_testimonials_v1',
  ANNOUNCEMENT: 'hh_announcement_v1',
  SETTINGS: 'hh_settings_v1'
};

// Settings saved by an older version, or in an older backup, still carry the old passcode.
const withoutPasscode = (saved: SiteSettings & { adminPasscode?: string }): SiteSettings => {
  const { adminPasscode: _old, ...settings } = saved;
  return settings;
};

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [programs, setPrograms] = useState<ProgramItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PROGRAMS);
    return saved ? JSON.parse(saved) : INITIAL_PROGRAMS;
  });

  const [slots, setSlots] = useState<ScheduleSlot[]>([]);
  const [scheduleStatus, setScheduleStatus] = useState<SiteContextType['scheduleStatus']>('loading');

  const [videos, setVideos] = useState<VideoItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.VIDEOS);
    return saved ? JSON.parse(saved) : INITIAL_VIDEOS;
  });

  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TESTIMONIALS);
    return saved ? JSON.parse(saved) : INITIAL_TESTIMONIALS;
  });

  const [announcement, setAnnouncement] = useState<SiteAnnouncement>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENT);
    return saved ? JSON.parse(saved) : INITIAL_ANNOUNCEMENT;
  });

  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return saved ? withoutPasscode(JSON.parse(saved)) : INITIAL_SETTINGS;
  });

  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);
  const [adminData, setAdminData] = useState<AdminData | null>(null);
  const [adminError, setAdminError] = useState<string>('');

  useEffect(() => {
    api.schedule()
      .then(({ slots: found }) => {
        setSlots(found.map(slot => ({ ...slot, registrations: [] })));
        setScheduleStatus('ready');
      })
      .catch(() => setScheduleStatus('failed'));
  }, []);

  // Sync state changes to localStorage
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.PROGRAMS, JSON.stringify(programs)); }, [programs]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.VIDEOS, JSON.stringify(videos)); }, [videos]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.TESTIMONIALS, JSON.stringify(testimonials)); }, [testimonials]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENT, JSON.stringify(announcement)); }, [announcement]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings)); }, [settings]);

  // Program Handlers
  const updateProgram = (updated: ProgramItem) => {
    setPrograms(prev => prev.map(p => p.id === updated.id ? updated : p));
  };
  const addProgram = (newProg: ProgramItem) => {
    setPrograms(prev => [...prev, newProg]);
  };
  const deleteProgram = (id: string) => {
    setPrograms(prev => prev.filter(p => p.id !== id));
  };

  // Admin sign-in and everything the server keeps. The server answers each change with the
  // whole schedule and inbox as they are now, so two coaches never work from different lists.
  const fromServer = async (change: Promise<AdminData>): Promise<boolean> => {
    try {
      setAdminData(await change);
      setAdminError('');
      return true;
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        setIsAdminAuthenticated(false);
        setAdminData(null);
      }
      setAdminError((error as Error).message);
      return false;
    }
  };

  const refreshAdminData = () => fromServer(api.adminData());

  const enterAdmin = async () => {
    setIsAdminAuthenticated(true);
    await refreshAdminData();
  };

  const checkAdminSession = async () => {
    const { signedIn } = await api.isSignedIn().catch(() => ({ signedIn: false }));
    if (signedIn) await enterAdmin();
  };

  const signIn = async (passcode: string): Promise<string | null> => {
    try {
      await api.signIn(passcode);
    } catch (error) {
      return (error as Error).message;
    }
    await enterAdmin();
    return null;
  };

  const signOut = async () => {
    try {
      await api.signOut();
    } catch {
      setAdminError('Could not sign out. Check your connection and try again.');
      return;
    }
    setIsAdminAuthenticated(false);
    setAdminData(null);
    setAdminError('');
  };

  // Scheduling Handlers
  const slotFields = ({ id: _id, registrations: _players, bookedCount: _count, ...fields }: ScheduleSlot): SlotFields => fields;

  const addSlot = (slot: SlotFields) => fromServer(api.addSlots([slot]));

  const addRecurringClinicSeries = (baseSlot: SlotFields, dates: string[]) =>
    fromServer(api.addSlots(dates.map(date => ({ ...baseSlot, date }))));

  const duplicateSlot = async (slotId: string) => {
    const existing = adminData?.slots.find(s => s.id === slotId);
    return existing ? addSlot(slotFields(existing)) : false;
  };

  const updateSlot = (slot: ScheduleSlot) => fromServer(api.updateSlot({ ...slotFields(slot), id: slot.id }));
  const deleteSlot = (id: string) => fromServer(api.deleteSlot(id));
  const cancelRegistration = (registrationId: string) => fromServer(api.deleteBooking(registrationId));

  const bookSlot = async (requestId: string, slotId: string, details: BookingRequest): Promise<BookingReceipt> => {
    const { booking } = await api.book(requestId, slotId, details);
    setSlots(prev => prev.map(s => s.id === slotId ? { ...s, bookedCount: booking.bookedCount } : s));
    return booking;
  };

  // Video Management
  const updateVideo = (updated: VideoItem) => {
    setVideos(prev => prev.map(v => v.id === updated.id ? updated : v));
  };
  const addVideo = (vidData: Omit<VideoItem, 'id'>) => {
    const newVid: VideoItem = {
      ...vidData,
      id: 'vid-' + Date.now()
    };
    setVideos(prev => [...prev, newVid]);
  };
  const deleteVideo = (id: string) => {
    setVideos(prev => prev.filter(v => v.id !== id));
  };
  const updateHeroVideo = (url: string, poster?: string) => {
    setSettings(prev => ({
      ...prev,
      heroVideoUrl: url,
      heroVideoPoster: poster || prev.heroVideoPoster
    }));
  };

  // Content & Settings
  const updateAnnouncement = (ann: SiteAnnouncement) => setAnnouncement(ann);
  const updateSettings = (st: SiteSettings) => setSettings(st);

  const addTestimonial = (tData: Omit<TestimonialItem, 'id'>) => {
    const newT: TestimonialItem = { ...tData, id: 'test-' + Date.now() };
    setTestimonials(prev => [...prev, newT]);
  };
  const updateTestimonial = (updated: TestimonialItem) => {
    setTestimonials(prev => prev.map(t => t.id === updated.id ? updated : t));
  };
  const deleteTestimonial = (id: string) => {
    setTestimonials(prev => prev.filter(t => t.id !== id));
  };

  // Inquiries
  const submitInquiry = async (requestId: string, inquiry: InquiryRequest) => {
    await api.inquire(requestId, inquiry);
  };
  const updateInquiryStatus = (id: string, status: InquirySubmission['status']) =>
    fromServer(api.setInquiryStatus(id, status));
  const deleteInquiry = (id: string) => fromServer(api.deleteInquiry(id));

  // JSON Portability
  const exportDataJSON = () => {
    const backup = {
      programs,
      slots: adminData?.slots,
      videos,
      testimonials,
      announcement,
      settings,
      inquiries: adminData?.inquiries,
      exportedAt: new Date().toISOString(),
      version: '1.0'
    };
    return JSON.stringify(backup, null, 2);
  };

  const importDataJSON = (jsonStr: string): boolean => {
    try {
      const data = JSON.parse(jsonStr);
      if (data.programs) setPrograms(data.programs);
      if (data.videos) setVideos(data.videos);
      if (data.testimonials) setTestimonials(data.testimonials);
      if (data.announcement) setAnnouncement(data.announcement);
      if (data.settings) setSettings(withoutPasscode(data.settings));
      return true;
    } catch (e) {
      console.error('Import error', e);
      return false;
    }
  };

  const resetToDefaults = () => {
    setPrograms(INITIAL_PROGRAMS);
    setVideos(INITIAL_VIDEOS);
    setTestimonials(INITIAL_TESTIMONIALS);
    setAnnouncement(INITIAL_ANNOUNCEMENT);
    setSettings(INITIAL_SETTINGS);
    localStorage.clear();
  };

  return (
    <SiteContext.Provider value={{
      programs,
      slots,
      scheduleStatus,
      videos,
      testimonials,
      announcement,
      settings,
      isAdminOpen,
      isAdminAuthenticated,
      adminReady: adminData !== null,
      adminSlots: adminData?.slots ?? [],
      inquiries: adminData?.inquiries ?? [],
      adminError,
      setIsAdminOpen,
      checkAdminSession,
      signIn,
      signOut,
      refreshAdminData,
      updateProgram,
      addProgram,
      deleteProgram,
      addSlot,
      addRecurringClinicSeries,
      duplicateSlot,
      updateSlot,
      deleteSlot,
      bookSlot,
      cancelRegistration,
      updateVideo,
      addVideo,
      deleteVideo,
      updateHeroVideo,
      updateAnnouncement,
      updateSettings,
      addTestimonial,
      updateTestimonial,
      deleteTestimonial,
      submitInquiry,
      updateInquiryStatus,
      deleteInquiry,
      exportDataJSON,
      importDataJSON,
      resetToDefaults
    }}>
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => {
  const context = useContext(SiteContext);
  if (!context) {
    throw new Error('useSite must be used within a SiteProvider');
  }
  return context;
};
