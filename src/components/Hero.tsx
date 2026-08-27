import React from 'react';
import { Play, Calendar, Award, Target, Flame, ArrowRight, ShieldCheck } from 'lucide-react';
import { useSite } from '../context/SiteContext';

interface HeroProps {
  onOpenVideo: (url: string, title: string) => void;
  onOpenInquiry: (progName?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenVideo, onOpenInquiry }) => {
  const { settings } = useSite();

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-36 sm:pt-44 pb-20 overflow-hidden">
      {/* Background Graphic & Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={settings.heroVideoPoster}
          alt="Harris Hockey Training"
          className="w-full h-full object-cover opacity-25 filter brightness-75 scale-105 transform motion-safe:animate-pulse-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-hockey-navy via-hockey-navy/85 to-hockey-navy/60" />
        <div className="absolute inset-0 bg-ice-glow" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Large Brand Emblem in Hero */}
        <div className="flex justify-center mb-6 animate-fade-in">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-hockey-blue via-hockey-ice to-cyan-400 rounded-full blur-md opacity-60 group-hover:opacity-100 transition duration-500 group-hover:duration-200 animate-pulse-slow"></div>
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden bg-white p-2.5 shadow-2xl shadow-hockey-ice/30 ring-4 ring-hockey-ice/50 flex items-center justify-center transform group-hover:scale-105 transition-transform duration-300">
              <img 
                src="/logo.png" 
                alt="Harris Hockey Emblem" 
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Top Highlight Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-hockey-blue/20 border border-hockey-ice/40 backdrop-blur-md mb-6 animate-fade-in">
          <Flame className="w-4 h-4 text-hockey-ice animate-bounce" />
          <span className="text-xs font-bold text-hockey-ice uppercase tracking-widest">
            Premier Buffalo & Niagara Hockey Coaching
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight text-white max-w-5xl mx-auto leading-none mb-6">
          Elevate Your Game With <span className="text-gradient-ice">Harris Hockey</span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed mb-10">
          Year-round private 1-on-1 coaching, high-tempo small groups, Spring & Summer clinic series, and game video breakdowns engineered to build hockey IQ, power skating, and goal-scoring supremacy.
        </p>

        {/* Dual CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#schedule"
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-hockey-blue via-hockey-ice to-cyan-400 hover:from-blue-600 hover:to-hockey-ice text-hockey-navy font-black text-sm uppercase tracking-wider rounded-xl transition-all shadow-xl shadow-hockey-ice/20 flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
          >
            <Calendar className="w-4 h-4" />
            View Schedule & Register
          </a>

          <button
            onClick={() => onOpenVideo(settings.heroVideoUrl, 'Harris Hockey Elite Development')}
            className="w-full sm:w-auto px-8 py-4 bg-hockey-card/80 hover:bg-hockey-card border border-hockey-ice/30 text-white font-bold text-sm uppercase tracking-wider rounded-xl transition-all backdrop-blur-md flex items-center justify-center gap-2 group hover:border-hockey-ice"
          >
            <div className="w-6 h-6 rounded-full bg-hockey-ice text-hockey-navy flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            </div>
            Watch Training In Action
          </button>
        </div>

        {/* 4 Feature Badges */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <div className="glass-panel p-4 rounded-2xl border border-slate-800/80 flex items-center gap-3 text-left">
            <div className="p-2.5 bg-hockey-blue/20 border border-hockey-ice/30 rounded-xl text-hockey-ice">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-black text-white uppercase">Year-Round</div>
              <div className="text-[11px] text-slate-400">All Area Ice Rinks</div>
            </div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-slate-800/80 flex items-center gap-3 text-left">
            <div className="p-2.5 bg-hockey-blue/20 border border-hockey-ice/30 rounded-xl text-hockey-ice">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-black text-white uppercase">1-on-1 & Clinics</div>
              <div className="text-[11px] text-slate-400">Tailored Progressions</div>
            </div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-slate-800/80 flex items-center gap-3 text-left">
            <div className="p-2.5 bg-hockey-blue/20 border border-hockey-ice/30 rounded-xl text-hockey-ice">
              <Play className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-black text-white uppercase">Video Breakdown</div>
              <div className="text-[11px] text-slate-400">Shift-by-Shift Analysis</div>
            </div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-slate-800/80 flex items-center gap-3 text-left">
            <div className="p-2.5 bg-hockey-blue/20 border border-hockey-ice/30 rounded-xl text-hockey-ice">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-black text-white uppercase">Hyde Park & Home</div>
              <div className="text-[11px] text-slate-400">On-Ice & Pelittera's</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
