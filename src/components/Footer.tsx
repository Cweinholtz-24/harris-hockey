import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube, Shield, ArrowUp } from 'lucide-react';
import { useSite } from '../context/SiteContext';

interface FooterProps {
  onOpenWaiver: () => void;
  onOpenInquiry: (progName?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenWaiver, onOpenInquiry }) => {
  const { settings, setIsAdminOpen } = useSite();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-hockey-navy border-t border-slate-800 text-slate-300 pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-white border-2 border-hockey-ice/50 p-1.5 flex items-center justify-center shadow-xl shadow-hockey-ice/20 shrink-0">
                <img src="/logo.png" alt="Harris Hockey" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-2xl text-white tracking-wider leading-tight">
                  HARRIS <span className="text-hockey-ice">HOCKEY</span>
                </span>
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-widest">
                  Elite Skill Development
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {settings.tagline}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-lg bg-hockey-card hover:bg-hockey-blue border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={settings.facebookUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-lg bg-hockey-card hover:bg-hockey-blue border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={settings.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-8 h-8 rounded-lg bg-hockey-card hover:bg-hockey-blue border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Training Programs
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#programs" className="hover:text-hockey-ice transition-colors">Private 1-on-1 Training</a></li>
              <li><a href="#programs" className="hover:text-hockey-ice transition-colors">Small Group Sessions</a></li>
              <li><a href="#schedule" className="hover:text-hockey-ice transition-colors">Spring & Summer Clinics</a></li>
              <li><a href="#programs" className="hover:text-hockey-ice transition-colors">Individual Video Analysis</a></li>
              <li><a href="#programs" className="hover:text-hockey-ice transition-colors">Off-Ice Skills & Dryland</a></li>
              <li><a href="#programs" className="hover:text-hockey-ice transition-colors">Team Training & Systems</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Contact Coach Harris
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-hockey-ice flex-shrink-0" />
                <a href={`tel:${settings.phone.replace(/\D/g, '')}`} className="hover:text-hockey-ice font-semibold text-white">
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-hockey-ice flex-shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-hockey-ice text-white">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-hockey-ice flex-shrink-0 mt-0.5" />
                <span>Hyde Park Ice Pavilion, Pelittera's Fitness & All WNY Rinks</span>
              </li>
            </ul>
          </div>

          {/* Direct Booking Box */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
              Ready to Train?
            </h4>
            <p className="text-xs text-slate-400 mb-4">
              Book an upcoming open ice slot or submit a custom training inquiry.
            </p>
            <button
              onClick={() => onOpenInquiry()}
              className="w-full py-2.5 bg-hockey-blue hover:bg-hockey-ice hover:text-hockey-navy text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md text-center"
            >
              Book / Contact Us
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} Harris Hockey. All rights reserved. Buffalo & Niagara, NY.
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onOpenWaiver}
              className="hover:text-slate-300 underline transition-colors"
            >
              Liability Waiver & Terms
            </button>
            <span>&bull;</span>
            <button
              onClick={() => setIsAdminOpen(true)}
              className="hover:text-hockey-ice flex items-center gap-1 transition-colors"
            >
              <Shield className="w-3.5 h-3.5" /> Admin Portal
            </button>
            <span>&bull;</span>
            <button
              onClick={scrollToTop}
              className="hover:text-white flex items-center gap-1 transition-colors p-1"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-3.5 h-3.5" /> Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
