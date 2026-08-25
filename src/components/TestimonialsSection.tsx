import React, { useState } from 'react';
import { Star, Quote, Sparkles, MessageSquare } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export const TestimonialsSection: React.FC = () => {
  const { testimonials } = useSite();
  const [filterRole, setFilterRole] = useState<'All' | 'Player' | 'Parent / Family' | 'Coach'>('All');

  const filtered = testimonials.filter(t => 
    filterRole === 'All' ? true : t.role === filterRole
  );

  return (
    <section id="testimonials" className="py-20 bg-hockey-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-hockey-blue/20 border border-hockey-ice/30 text-hockey-ice text-xs font-bold uppercase tracking-wider mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            Client Success & Development Stories
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Player, Family & Coach Reviews
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Read what players and parents across WNY say about the results, intensity, and skill progression with Harris Hockey.
          </p>
        </div>

        {/* Role Tabs */}
        <div className="flex justify-center gap-2 mb-10">
          {(['All', 'Parent / Family', 'Player', 'Coach'] as const).map(role => {
            const label = role === 'All' ? 'All Reviews' : role === 'Parent / Family' ? 'Family Reviews' : role === 'Player' ? 'Players' : 'Coaches';
            return (
              <button
                key={role}
                onClick={() => setFilterRole(role)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  filterRole === role
                    ? 'bg-hockey-ice text-hockey-navy shadow-md shadow-hockey-ice/20'
                    : 'bg-hockey-card text-slate-300 hover:bg-slate-800 border border-slate-700/60'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(item => (
            <div
              key={item.id}
              className="glass-panel glass-panel-hover rounded-2xl p-6 border border-slate-800 flex flex-col justify-between"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(item.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Highlight Tag */}
                <div className="text-xs font-bold text-hockey-ice mb-3">
                  "{item.highlight}"
                </div>

                {/* Quote Text */}
                <p className="text-xs text-slate-300 leading-relaxed italic mb-6">
                  "{item.quote}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <div className="font-bold text-white text-xs">
                    {item.author}
                  </div>
                  {item.playerDetails && (
                    <div className="text-[10px] text-slate-400">
                      {item.playerDetails}
                    </div>
                  )}
                </div>
                <span className="px-2 py-0.5 bg-slate-800 text-slate-300 text-[10px] font-semibold rounded uppercase">
                  {item.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
