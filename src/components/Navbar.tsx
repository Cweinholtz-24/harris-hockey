import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, Shield, Phone, Sparkles, ChevronRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';

interface NavbarProps {
  onOpenInquiry: (progName?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenInquiry }) => {
  const { announcement, setIsAdminOpen } = useSite();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showBanner, setShowBanner] = useState(announcement.isActive);

  useEffect(() => {
    setShowBanner(announcement.isActive);
  }, [announcement.isActive]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Programs', href: '#programs' },
    { label: 'Clinics & Schedule', href: '#schedule' },
    { label: 'Video Hub', href: '#videos' },
    { label: 'Locations', href: '#locations' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300">
      {/* Top Announcement Bar */}
      {showBanner && announcement.text && (
        <div className="bg-gradient-to-r from-hockey-navy via-hockey-blue to-hockey-navy text-white text-xs py-2 px-4 border-b border-hockey-ice/20 flex items-center justify-between shadow-md">
          <div className="flex-1 flex items-center justify-center gap-2 text-center">
            {announcement.badge && (
              <span className="hidden sm:inline-block px-2 py-0.5 bg-hockey-ice text-hockey-navy font-black rounded-full text-[10px] uppercase tracking-wider">
                {announcement.badge}
              </span>
            )}
            <span className="font-medium text-slate-200">
              {announcement.text}
            </span>
            {announcement.linkText && (
              <a
                href={announcement.linkTarget || '#schedule'}
                className="font-bold text-hockey-ice hover:text-white underline ml-1 inline-flex items-center gap-0.5"
              >
                {announcement.linkText} &rarr;
              </a>
            )}
          </div>
          <button
            onClick={() => setShowBanner(false)}
            aria-label="Close Banner"
            className="text-slate-400 hover:text-white p-1 rounded transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Navbar */}
      <nav className={`transition-all duration-300 bg-hockey-navy/95 backdrop-blur-md border-b border-slate-800 shadow-2xl ${
        isScrolled ? 'py-2 sm:py-2.5' : 'py-3 sm:py-3.5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3.5 group py-1">
            <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden bg-white border-2 border-hockey-ice/60 group-hover:border-hockey-ice transition-all shadow-xl shadow-hockey-ice/20 flex items-center justify-center p-1 group-hover:scale-105 shrink-0">
              <img 
                src="/logo.png" 
                alt="Harris Hockey" 
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-xl sm:text-2xl tracking-wider text-white group-hover:text-hockey-ice transition-colors leading-tight">
                HARRIS <span className="text-hockey-ice">HOCKEY</span>
              </span>
              <span className="text-[10px] sm:text-[11px] tracking-widest text-slate-300 font-bold uppercase mt-0.5">
                Elite Skill Development
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-semibold text-slate-300 hover:text-hockey-ice transition-colors uppercase tracking-wider"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Action CTAs & Admin Portal Trigger */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => onOpenInquiry()}
              className="px-4 py-2 bg-gradient-to-r from-hockey-blue to-hockey-ice hover:from-blue-600 hover:to-cyan-400 text-hockey-navy font-black tracking-wider uppercase rounded-xl transition-all shadow-lg shadow-hockey-ice/20 flex items-center gap-2 text-xs"
            >
              <Calendar className="w-3.5 h-3.5" />
              Book Ice / Clinics
            </button>

            <button
              onClick={() => setIsAdminOpen(true)}
              title="Admin Portal"
              className="p-2 bg-hockey-dark hover:bg-slate-800 text-slate-400 hover:text-hockey-ice border border-slate-700/60 rounded-xl transition-all"
            >
              <Shield className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setIsAdminOpen(true)}
              title="Admin Portal"
              className="p-2 bg-hockey-dark text-slate-400 hover:text-hockey-ice border border-slate-700 rounded-lg"
            >
              <Shield className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 bg-hockey-card text-slate-300 hover:text-white rounded-xl border border-slate-700"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-hockey-dark/95 backdrop-blur-lg border-b border-slate-800 px-4 py-6 mt-3 animate-fade-in">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base font-bold text-slate-200 hover:text-hockey-ice transition-colors uppercase tracking-wider py-1 flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-600" />
                </a>
              ))}
              <div className="pt-4 border-t border-slate-800">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenInquiry();
                  }}
                  className="w-full py-3 bg-gradient-to-r from-hockey-blue to-hockey-ice text-hockey-navy font-black tracking-wider uppercase rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 text-sm"
                >
                  <Calendar className="w-4 h-4" />
                  Book Ice / Clinics
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
