export interface ProgramItem {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  pricing: string;
  pricingDetails?: string;
  availability: string;
  location: string;
  features: string[];
  badge?: string;
  videoUrl?: string; // YouTube, Vimeo, or direct MP4
  posterUrl?: string;
  active: boolean;
  order: number;
}

export interface VideoItem {
  id: string;
  title: string;
  category: 'All' | 'Skating' | 'Stickhandling' | 'Shooting' | 'Tactics' | 'Video Analysis';
  description: string;
  videoUrl: string;
  posterUrl?: string;
  duration?: string;
  featured?: boolean;
}

export interface ScheduleSlot {
  id: string;
  programId: string;
  programTitle: string;
  date: string; // YYYY-MM-DD
  startTime: string; // e.g. "09:00 AM"
  endTime: string; // e.g. "10:30 AM"
  location: string; // e.g. "Hyde Park Ice Pavilion - Rink 1"
  instructor: string;
  maxCapacity: number; // 1 for private, 12-20 for clinics
  singlePrice: number; // e.g. 30
  doublePrice?: number; // e.g. 50 (for back-to-backs)
  sessionType: 'single' | 'double' | 'private' | 'team';
  ageGroup?: string; // e.g. "Squirt / Peewee (9-12 yrs)"
  notes?: string;
  registrations: BookingRegistration[];
  isLocked?: boolean;
}

export interface BookingRegistration {
  id: string;
  slotId: string;
  programTitle: string;
  date: string;
  time: string;
  location: string;
  playerName: string;
  playerAge: number | string;
  playerLevel: string; // Mite, Squirt, Peewee, Bantam, Midget, Junior, Adult
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  sessionChoice: 'single' | 'double' | 'standard';
  pricePaid: number;
  notes?: string;
  createdAt: string;
  status: 'Confirmed' | 'Pending' | 'Cancelled' | 'Attended';
}

export interface InquirySubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  programInterest: string;
  preferredLocation: string;
  playerAgeLevel: string;
  message: string;
  createdAt: string;
  status: 'New' | 'Contacted' | 'Booked' | 'Archived';
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: 'Player' | 'Parent / Family' | 'Coach';
  playerDetails?: string;
  rating: number;
  highlight: string;
}

export interface SiteAnnouncement {
  text: string;
  linkText: string;
  linkTarget: string; // e.g. '#schedule' or '#programs'
  isActive: boolean;
  badge?: string;
}

export interface SiteSettings {
  siteTitle: string;
  tagline: string;
  phone: string;
  email: string;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
  heroVideoUrl: string;
  heroVideoPoster: string;
  adminPasscode: string;
}
