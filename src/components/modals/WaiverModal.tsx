import React, { useEffect } from 'react';
import { X, ShieldCheck, FileText } from 'lucide-react';

interface WaiverModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WaiverModal: React.FC<WaiverModalProps> = ({
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-hockey-navy/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl bg-hockey-dark border border-hockey-ice/30 rounded-2xl shadow-2xl z-10 overflow-hidden my-8">
        {/* Header */}
        <div className="px-6 py-4 bg-hockey-card border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-hockey-blue/20 border border-hockey-ice/40 rounded-xl text-hockey-ice">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white tracking-wide">
                Harris Hockey Liability Waiver
              </h3>
              <p className="text-xs text-slate-400">
                Participation Terms & Release of Liability
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[65vh] overflow-y-auto space-y-4 text-xs text-slate-300 leading-relaxed">
          <p className="font-semibold text-white text-sm uppercase">
            Harris Hockey Club Waiver & Release of Liability
          </p>
          <p>
            I, the undersigned participant and/or parent or legal guardian of the participating minor, acknowledge the inherent risks involved in ice hockey, power skating, off-ice conditioning, and all activities relating thereto. In consideration of being permitted to participate in training sessions, clinics, camps, and lessons conducted by Harris Hockey, I agree to the following:
          </p>
          
          <div className="space-y-3 pl-2 border-l-2 border-hockey-ice/40">
            <div>
              <strong className="text-white">1. Assumption of Risk:</strong> I acknowledge and fully understand that hockey is a dynamic, high-speed contact sport involving risk of serious injury, disability, property damage, and loss. I accept personal responsibility for all damages following any such injury or property loss.
            </div>
            <div>
              <strong className="text-white">2. Equipment & Facility Inspection:</strong> I agree that prior to participating in any activity with Harris Hockey, the participant will inspect the ice surface, dryland training area, and all equipment to ensure proper fit and safety compliance.
            </div>
            <div>
              <strong className="text-white">3. Release & Indemnification:</strong> I release, waive, discharge, and covenant not to sue Harris Hockey, Coach Harris, partner facilities (including Hyde Park Ice Pavilion, Pelittera’s Fitness), agents, coaches, and staff from any and all claims, demands, losses, or damages on account of injury or property loss.
            </div>
            <div>
              <strong className="text-white">4. Refund & Cancellation Policy:</strong> Due to committed ice rental reservations and limited roster slots, clinic and private session registrations are non-refundable unless cancelled by Harris Hockey due to facility emergencies.
            </div>
            <div>
              <strong className="text-white">5. Media Authorization:</strong> I agree to permit Harris Hockey to photograph or record video during sessions for instructional evaluation, analysis, and promotional/social media purposes.
            </div>
          </div>

          <p className="text-[11px] text-slate-400 pt-2">
            By checking the agreement box during session booking, you certify that you are the player (if 18+) or legal parent/guardian with the authority to agree to these terms.
          </p>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-hockey-card border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-hockey-blue hover:bg-hockey-ice hover:text-hockey-navy font-bold rounded-xl transition-all shadow-lg text-xs tracking-wider uppercase"
          >
            I Understand & Close
          </button>
        </div>
      </div>
    </div>
  );
};
