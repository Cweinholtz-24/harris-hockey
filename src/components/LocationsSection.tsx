import React from 'react';
import { MapPin, Navigation, Dumbbell, Home, Shield, ExternalLink } from 'lucide-react';

export const LocationsSection: React.FC = () => {
  const facilities = [
    {
      name: 'Hyde Park Ice Pavilion',
      type: 'Primary On-Ice Rink',
      location: 'Niagara Falls, NY',
      desc: 'Home of our Spring & Summer Clinics and private training sessions. Features two ice surfaces and full dressing facilities.',
      badge: 'Main Ice Arena',
      icon: MapPin,
      rinks: ['Rink 1 (Olympic)', 'Rink 2 (Standard)']
    },
    {
      name: 'Pelittera’s Fitness Facility',
      type: 'Off-Ice Dryland Training',
      location: 'Western New York',
      desc: 'Dedicated dryland facility equipped with synthetic shooting lanes, rapid puckhandling channels, plyometrics, and athlete conditioning stations.',
      badge: 'Dryland Center',
      icon: Dumbbell,
      rinks: ['Shooting Range', 'Agility Zone']
    },
    {
      name: 'At-Home Private Training',
      type: 'Mobile Coaching Setup',
      location: 'Your Driveway / Synthetic Ice',
      desc: 'Coach Harris brings specialized shooting targets, weighted pucks, and speed gates directly to your home synthetic ice, garage, or shooting pad.',
      badge: 'At Your Door',
      icon: Home,
      rinks: ['Private Setup', 'Custom Drills']
    },
    {
      name: 'Buffalo & Niagara Area Rinks',
      type: 'Flexible Ice Bookings',
      location: 'WNY Area Venues',
      desc: 'Available for team practices, small groups, and 1-on-1 private lessons at all local ice arenas across Erie and Niagara counties.',
      badge: 'Year-Round Access',
      icon: Navigation,
      rinks: ['All Area Arenas', 'Team Home Ice']
    }
  ];

  return (
    <section id="locations" className="py-20 bg-hockey-navy relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-hockey-blue/20 border border-hockey-ice/30 text-hockey-ice text-xs font-bold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5" />
            Training Facilities & Partner Arenas
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Where We Train
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Convenient on-ice and off-ice facilities located across the Greater Buffalo and Niagara Falls region.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((fac, idx) => {
            const Icon = fac.icon;
            return (
              <div
                key={idx}
                className="glass-panel glass-panel-hover rounded-2xl p-6 border border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-hockey-blue/20 border border-hockey-ice/30 rounded-xl text-hockey-ice">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-0.5 bg-slate-800 border border-slate-700 text-slate-300 text-[10px] font-bold uppercase rounded">
                      {fac.badge}
                    </span>
                  </div>

                  <span className="text-[10px] font-bold text-hockey-ice uppercase tracking-wider">
                    {fac.type}
                  </span>
                  <h3 className="text-lg font-bold text-white mb-1">
                    {fac.name}
                  </h3>
                  <div className="text-xs text-slate-400 mb-3 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-500" />
                    {fac.location}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {fac.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                  {fac.rinks.map((r, i) => (
                    <span key={i} className="text-[10px] px-2 py-0.5 bg-hockey-navy/80 text-slate-400 border border-slate-800 rounded">
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
