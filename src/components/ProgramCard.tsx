import React from 'react';
import { Play, Check, MapPin, Calendar, DollarSign, ArrowRight } from 'lucide-react';
import { ProgramItem } from '../types';

interface ProgramCardProps {
  program: ProgramItem;
  onOpenVideo: (url: string, title: string) => void;
  onOpenInquiry: (progName: string) => void;
}

export const ProgramCard: React.FC<ProgramCardProps> = ({
  program,
  onOpenVideo,
  onOpenInquiry,
}) => {
  return (
    <div className="glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col justify-between border border-slate-800 hover:border-hockey-ice/40 transition-all duration-300">
      {/* Video / Image Teaser Container */}
      <div className="relative aspect-video w-full bg-hockey-dark overflow-hidden group">
        <img 
          src={program.posterUrl || 'https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?auto=format&fit=crop&w=800&q=80'} 
          alt={program.title}
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?auto=format&fit=crop&w=800&q=80';
          }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-hockey-card via-hockey-card/40 to-transparent" />
        
        {/* Program Badge */}
        {program.badge && (
          <div className="absolute top-3 left-3 px-3 py-1 bg-hockey-blue/90 border border-hockey-ice/40 text-white font-black text-[10px] uppercase tracking-wider rounded-lg shadow-md backdrop-blur-md">
            {program.badge}
          </div>
        )}

        {/* Video Play Button Overlay */}
        {program.videoUrl && (
          <button
            onClick={() => onOpenVideo(program.videoUrl || '', program.title + ' — Drill Preview')}
            className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-hockey-ice/90 hover:bg-white text-hockey-navy flex items-center justify-center transition-transform transform hover:scale-110 shadow-xl shadow-hockey-ice/30 backdrop-blur-sm"
            aria-label="Play Video Preview"
          >
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </button>
        )}

        {/* Location & Season Bar */}
        <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[11px] text-slate-200">
          <span className="flex items-center gap-1 bg-hockey-navy/80 px-2 py-0.5 rounded border border-slate-700/60">
            <MapPin className="w-3 h-3 text-hockey-ice" />
            <span className="truncate max-w-[150px]">{program.location}</span>
          </span>
          <span className="flex items-center gap-1 bg-hockey-navy/80 px-2 py-0.5 rounded border border-slate-700/60">
            <Calendar className="w-3 h-3 text-hockey-ice" />
            <span>{program.availability}</span>
          </span>
        </div>
      </div>

      {/* Content Container */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="text-[10px] font-black text-hockey-ice tracking-widest uppercase mb-1">
            {program.subtitle}
          </div>
          <h3 className="text-xl font-bold text-white mb-2 tracking-wide">
            {program.title}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-4">
            {program.description}
          </p>

          {/* Pricing Highlight */}
          <div className="p-3 bg-hockey-navy/60 rounded-xl border border-slate-800 mb-4">
            <div className="text-xs text-slate-400 uppercase font-semibold">Pricing / Investment:</div>
            <div className="text-lg font-black text-white flex items-baseline gap-1.5">
              <span>{program.pricing}</span>
            </div>
            {program.pricingDetails && (
              <div className="text-[11px] text-slate-400 mt-0.5">
                {program.pricingDetails}
              </div>
            )}
          </div>

          {/* Bullet Points */}
          <div className="space-y-1.5 mb-6">
            {program.features.map((f, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                <Check className="w-3.5 h-3.5 text-hockey-ice flex-shrink-0 mt-0.5" />
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
          <a
            href="#schedule"
            className="py-2.5 px-3 bg-hockey-blue hover:bg-hockey-ice hover:text-hockey-navy text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all text-center flex items-center justify-center gap-1"
          >
            View Dates
          </a>
          <button
            onClick={() => onOpenInquiry(program.title)}
            className="py-2.5 px-3 bg-hockey-dark hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all text-center"
          >
            Inquire / Book
          </button>
        </div>
      </div>
    </div>
  );
};
