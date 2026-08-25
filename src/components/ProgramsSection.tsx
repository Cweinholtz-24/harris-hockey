import React from 'react';
import { useSite } from '../context/SiteContext';
import { ProgramCard } from './ProgramCard';
import { Sparkles } from 'lucide-react';

interface ProgramsSectionProps {
  onOpenVideo: (url: string, title: string) => void;
  onOpenInquiry: (progName: string) => void;
}

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({
  onOpenVideo,
  onOpenInquiry,
}) => {
  const { programs } = useSite();
  const activePrograms = programs.filter(p => p.active);

  return (
    <section id="programs" className="py-20 bg-hockey-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-hockey-blue/20 border border-hockey-ice/30 text-hockey-ice text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Comprehensive Training Program Lineup
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Available Programs & Clinics
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            From customized 1-on-1 private lessons to high-intensity off-season clinic series, explore our full spectrum of hockey development services.
          </p>
        </div>

        {/* 6 Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activePrograms.map((prog) => (
            <ProgramCard
              key={prog.id}
              program={prog}
              onOpenVideo={onOpenVideo}
              onOpenInquiry={onOpenInquiry}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
