import React, { useState } from 'react';
import { Play, Video, Sparkles } from 'lucide-react';
import { useSite } from '../context/SiteContext';

interface VideoShowcaseProps {
  onOpenVideo: (url: string, title: string) => void;
}

export const VideoShowcase: React.FC<VideoShowcaseProps> = ({ onOpenVideo }) => {
  const { videos } = useSite();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Skating', 'Stickhandling', 'Shooting', 'Tactics', 'Video Analysis'];

  const filteredVideos = videos.filter(v => 
    selectedCategory === 'All' ? true : v.category === selectedCategory
  );

  return (
    <section id="videos" className="py-20 bg-hockey-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-hockey-blue/20 border border-hockey-ice/30 text-hockey-ice text-xs font-bold uppercase tracking-wider mb-3">
            <Video className="w-3.5 h-3.5" />
            Training Footage & Video Analysis Hub
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Drills, Mechanics & Action Reels
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Watch real drill progressions, power skating biomechanics, stickhandling channels, and game analysis shift breakdowns.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                selectedCategory === cat
                  ? 'bg-hockey-ice text-hockey-navy shadow-md shadow-hockey-ice/20'
                  : 'bg-hockey-card text-slate-300 hover:bg-slate-800 border border-slate-700/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Videos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map(vid => (
            <div
              key={vid.id}
              onClick={() => onOpenVideo(vid.videoUrl, vid.title)}
              className="glass-panel glass-panel-hover rounded-2xl overflow-hidden border border-slate-800 hover:border-hockey-ice/40 cursor-pointer group flex flex-col justify-between"
            >
              <div className="relative aspect-video w-full bg-black overflow-hidden">
                <img
                  src={vid.posterUrl || 'https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?auto=format&fit=crop&w=800&q=80'}
                  alt={vid.title}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?auto=format&fit=crop&w=800&q=80';
                  }}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-hockey-navy/90 via-transparent to-transparent" />

                {/* Play Button */}
                <div className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-hockey-ice/90 group-hover:bg-white text-hockey-navy flex items-center justify-center transition-transform transform group-hover:scale-110 shadow-lg shadow-hockey-ice/30">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>

                {/* Duration Badge */}
                {vid.duration && (
                  <span className="absolute bottom-3 right-3 px-2 py-0.5 bg-hockey-navy/90 text-slate-200 text-[10px] font-mono rounded">
                    {vid.duration}
                  </span>
                )}

                {/* Category Tag */}
                <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-hockey-blue/90 text-white font-bold text-[10px] uppercase rounded">
                  {vid.category}
                </span>
              </div>

              <div className="p-5">
                <h4 className="text-base font-bold text-white mb-1.5 group-hover:text-hockey-ice transition-colors">
                  {vid.title}
                </h4>
                <p className="text-xs text-slate-400 line-clamp-2">
                  {vid.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
