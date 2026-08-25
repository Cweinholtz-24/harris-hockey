import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PhilosophyTicker } from './components/PhilosophyTicker';
import { ProgramsSection } from './components/ProgramsSection';
import { ScheduleSection } from './components/schedule/ScheduleSection';
import { VideoShowcase } from './components/VideoShowcase';
import { LocationsSection } from './components/LocationsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { VideoPlayerModal } from './components/modals/VideoPlayerModal';
import { InquiryModal } from './components/modals/InquiryModal';
import { SlotRegistrationModal } from './components/modals/SlotRegistrationModal';
import { WaiverModal } from './components/modals/WaiverModal';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { ScheduleSlot } from './types';

export const App: React.FC = () => {
  const [videoModal, setVideoModal] = useState<{ isOpen: boolean; url: string; title: string }>({
    isOpen: false,
    url: '',
    title: '',
  });

  const [inquiryModal, setInquiryModal] = useState<{ isOpen: boolean; program?: string }>({
    isOpen: false,
    program: '',
  });

  const [slotRegModal, setSlotRegModal] = useState<{ isOpen: boolean; slot: ScheduleSlot | null }>({
    isOpen: false,
    slot: null,
  });

  const [waiverModalOpen, setWaiverModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-hockey-navy text-slate-100 flex flex-col justify-between">
      {/* Sticky Header */}
      <Navbar onOpenInquiry={(prog) => setInquiryModal({ isOpen: true, program: prog })} />

      {/* Main Page Flow */}
      <main>
        <Hero
          onOpenVideo={(url, title) => setVideoModal({ isOpen: true, url, title })}
          onOpenInquiry={(prog) => setInquiryModal({ isOpen: true, program: prog })}
        />

        <PhilosophyTicker />

        <ProgramsSection
          onOpenVideo={(url, title) => setVideoModal({ isOpen: true, url, title })}
          onOpenInquiry={(prog) => setInquiryModal({ isOpen: true, program: prog })}
        />

        <ScheduleSection
          onRegisterSlot={(slot) => setSlotRegModal({ isOpen: true, slot })}
        />

        <VideoShowcase
          onOpenVideo={(url, title) => setVideoModal({ isOpen: true, url, title })}
        />

        <LocationsSection />

        <TestimonialsSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenWaiver={() => setWaiverModalOpen(true)}
        onOpenInquiry={(prog) => setInquiryModal({ isOpen: true, program: prog })}
      />

      {/* Custom Modal Suite (Zero Native Dialogs Standard) */}
      <VideoPlayerModal
        isOpen={videoModal.isOpen}
        videoUrl={videoModal.url}
        title={videoModal.title}
        onClose={() => setVideoModal({ isOpen: false, url: '', title: '' })}
      />

      <InquiryModal
        isOpen={inquiryModal.isOpen}
        preSelectedProgram={inquiryModal.program}
        onClose={() => setInquiryModal({ isOpen: false, program: '' })}
      />

      <SlotRegistrationModal
        isOpen={slotRegModal.isOpen}
        slot={slotRegModal.slot}
        onClose={() => setSlotRegModal({ isOpen: false, slot: null })}
        onOpenWaiver={() => setWaiverModalOpen(true)}
      />

      <WaiverModal
        isOpen={waiverModalOpen}
        onClose={() => setWaiverModalOpen(false)}
      />

      <AdminDashboard />
    </div>
  );
};
