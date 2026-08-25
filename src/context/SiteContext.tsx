import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  ProgramItem, 
  ScheduleSlot, 
  VideoItem, 
  TestimonialItem, 
  SiteAnnouncement, 
  SiteSettings, 
  BookingRegistration, 
  InquirySubmission 
} from '../types';
import { 
  INITIAL_PROGRAMS, 
  INITIAL_SLOTS, 
  INITIAL_VIDEOS, 
  INITIAL_TESTIMONIALS, 
  INITIAL_ANNOUNCEMENT, 
  INITIAL_SETTINGS 
} from '../data/initialData';

interface SiteContextType {
  programs: ProgramItem[];
  slots: ScheduleSlot[];
  videos: VideoItem[];
  testimonials: TestimonialItem[];
  announcement: SiteAnnouncement;
  settings: SiteSettings;
  inquiries: InquirySubmission[];
  isAdminOpen: boolean;
  isAdminAuthenticated: boolean;
  
  // Admin UI State
  setIsAdminOpen: (open: boolean) => void;
  setIsAdminAuthenticated: (auth: boolean) => void;

  // Program Management
  updateProgram: (program: ProgramItem) => void;
  addProgram: (program: ProgramItem) => void;
  deleteProgram: (id: string) => void;

  // Slot & Scheduling Management (Zero-Duplication Engine)
  addSlot: (slot: Omit<ScheduleSlot, 'id' | 'registrations'>) => ScheduleSlot;
  addRecurringClinicSeries: (baseSlot: Omit<ScheduleSlot, 'id' | 'registrations'>, dates: string[]) => void;
  duplicateSlot: (slotId: string, newDate?: string) => ScheduleSlot | null;
  updateSlot: (slot: ScheduleSlot) => void;
  deleteSlot: (id: string) => void;

  // Booking & Conflict Prevention
  bookSlot: (slotId: string, registration: Omit<BookingRegistration, 'id' | 'createdAt' | 'status' | 'slotId' | 'programTitle' | 'date' | 'time' | 'location'>) => { success: boolean; error?: string; registration?: BookingRegistration };
  cancelRegistration: (slotId: string, registrationId: string) => void;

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
  submitInquiry: (inquiry: Omit<InquirySubmission, 'id' | 'createdAt' | 'status'>) => void;
  updateInquiryStatus: (id: string, status: InquirySubmission['status']) => void;
  deleteInquiry: (id: string) => void;

  // Backup & Restore
  exportDataJSON: () => string;
  importDataJSON: (jsonStr: string) => boolean;
  resetToDefaults: () => void;
}

const STORAGE_KEYS = {
  PROGRAMS: 'hh_programs_v1',
  SLOTS: 'hh_slots_v1',
  VIDEOS: 'hh_videos_v1',
  TESTIMONIALS: 'hh_testimonials_v1',
  ANNOUNCEMENT: 'hh_announcement_v1',
  SETTINGS: 'hh_settings_v1',
  INQUIRIES: 'hh_inquiries_v1'
};

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [programs, setPrograms] = useState<ProgramItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PROGRAMS);
    return saved ? JSON.parse(saved) : INITIAL_PROGRAMS;
  });

  const [slots, setSlots] = useState<ScheduleSlot[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SLOTS);
    return saved ? JSON.parse(saved) : INITIAL_SLOTS;
  });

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
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  const [inquiries, setInquiries] = useState<InquirySubmission[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
    return saved ? JSON.parse(saved) : [];
  });

  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);

  // Sync state changes to localStorage
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.PROGRAMS, JSON.stringify(programs)); }, [programs]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.SLOTS, JSON.stringify(slots)); }, [slots]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.VIDEOS, JSON.stringify(videos)); }, [videos]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.TESTIMONIALS, JSON.stringify(testimonials)); }, [testimonials]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENT, JSON.stringify(announcement)); }, [announcement]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings)); }, [settings]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inquiries)); }, [inquiries]);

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

  // Scheduling Handlers
  const addSlot = (slotData: Omit<ScheduleSlot, 'id' | 'registrations'>): ScheduleSlot => {
    const newSlot: ScheduleSlot = {
      ...slotData,
      id: 'slot-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
      registrations: []
    };
    setSlots(prev => [...prev, newSlot]);
    return newSlot;
  };

  const addRecurringClinicSeries = (baseSlot: Omit<ScheduleSlot, 'id' | 'registrations'>, dates: string[]) => {
    const newSlots: ScheduleSlot[] = dates.map(d => ({
      ...baseSlot,
      id: 'slot-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4) + '-' + d,
      date: d,
      registrations: []
    }));
    setSlots(prev => [...prev, ...newSlots]);
  };

  const duplicateSlot = (slotId: string, newDate?: string): ScheduleSlot | null => {
    const existing = slots.find(s => s.id === slotId);
    if (!existing) return null;
    const cloned: ScheduleSlot = {
      ...existing,
      id: 'slot-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
      date: newDate || existing.date,
      registrations: []
    };
    setSlots(prev => [...prev, cloned]);
    return cloned;
  };

  const updateSlot = (updated: ScheduleSlot) => {
    setSlots(prev => prev.map(s => s.id === updated.id ? updated : s));
  };

  const deleteSlot = (id: string) => {
    setSlots(prev => prev.filter(s => s.id !== id));
  };

  // Conflict-Free Booking Engine
  const bookSlot = (
    slotId: string, 
    regData: Omit<BookingRegistration, 'id' | 'createdAt' | 'status' | 'slotId' | 'programTitle' | 'date' | 'time' | 'location'>
  ): { success: boolean; error?: string; registration?: BookingRegistration } => {
    const targetSlot = slots.find(s => s.id === slotId);
    if (!targetSlot) {
      return { success: false, error: 'Session not found or unavailable.' };
    }

    if (targetSlot.isLocked) {
      return { success: false, error: 'This session is locked and not accepting new registrations.' };
    }

    if (targetSlot.registrations.length >= targetSlot.maxCapacity) {
      return { success: false, error: 'This session is fully booked (Max capacity reached).' };
    }

    const newReg: BookingRegistration = {
      ...regData,
      id: 'reg-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
      slotId: targetSlot.id,
      programTitle: targetSlot.programTitle,
      date: targetSlot.date,
      time: targetSlot.startTime + ' - ' + targetSlot.endTime,
      location: targetSlot.location,
      createdAt: new Date().toISOString(),
      status: 'Confirmed'
    };

    setSlots(prev => prev.map(s => {
      if (s.id === slotId) {
        return {
          ...s,
          registrations: [...s.registrations, newReg]
        };
      }
      return s;
    }));

    return { success: true, registration: newReg };
  };

  const cancelRegistration = (slotId: string, registrationId: string) => {
    setSlots(prev => prev.map(s => {
      if (s.id === slotId) {
        return {
          ...s,
          registrations: s.registrations.filter(r => r.id !== registrationId)
        };
      }
      return s;
    }));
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
  const submitInquiry = (inqData: Omit<InquirySubmission, 'id' | 'createdAt' | 'status'>) => {
    const newInq: InquirySubmission = {
      ...inqData,
      id: 'inq-' + Date.now(),
      createdAt: new Date().toISOString(),
      status: 'New'
    };
    setInquiries(prev => [newInq, ...prev]);
  };
  const updateInquiryStatus = (id: string, status: InquirySubmission['status']) => {
    setInquiries(prev => prev.map(i => i.id === id ? { ...i, status } : i));
  };
  const deleteInquiry = (id: string) => {
    setInquiries(prev => prev.filter(i => i.id !== id));
  };

  // JSON Portability
  const exportDataJSON = () => {
    const backup = {
      programs,
      slots,
      videos,
      testimonials,
      announcement,
      settings,
      inquiries,
      exportedAt: new Date().toISOString(),
      version: '1.0'
    };
    return JSON.stringify(backup, null, 2);
  };

  const importDataJSON = (jsonStr: string): boolean => {
    try {
      const data = JSON.parse(jsonStr);
      if (data.programs) setPrograms(data.programs);
      if (data.slots) setSlots(data.slots);
      if (data.videos) setVideos(data.videos);
      if (data.testimonials) setTestimonials(data.testimonials);
      if (data.announcement) setAnnouncement(data.announcement);
      if (data.settings) setSettings(data.settings);
      if (data.inquiries) setInquiries(data.inquiries);
      return true;
    } catch (e) {
      console.error('Import error', e);
      return false;
    }
  };

  const resetToDefaults = () => {
    setPrograms(INITIAL_PROGRAMS);
    setSlots(INITIAL_SLOTS);
    setVideos(INITIAL_VIDEOS);
    setTestimonials(INITIAL_TESTIMONIALS);
    setAnnouncement(INITIAL_ANNOUNCEMENT);
    setSettings(INITIAL_SETTINGS);
    setInquiries([]);
    localStorage.clear();
  };

  return (
    <SiteContext.Provider value={{
      programs,
      slots,
      videos,
      testimonials,
      announcement,
      settings,
      inquiries,
      isAdminOpen,
      isAdminAuthenticated,
      setIsAdminOpen,
      setIsAdminAuthenticated,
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
