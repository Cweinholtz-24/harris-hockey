import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { parseVideoUrl } from '../../utils/videoUtils';

interface VideoPlayerModalProps {
  isOpen: boolean;
  videoUrl: string;
  title: string;
  description?: string;
  onClose: () => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  isOpen,
  videoUrl,
  title,
  description,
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

  const parsed = parseVideoUrl(videoUrl);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-hockey-navy/90 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Video Dialog */}
      <div className="relative w-full max-w-4xl bg-hockey-dark border border-hockey-ice/30 rounded-2xl overflow-hidden shadow-2xl z-10">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-hockey-card">
          <h3 className="text-lg font-bold text-white truncate pr-4">
            {title}
          </h3>
          <button
            onClick={onClose}
            aria-label="Close Video"
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player Frame */}
        <div className="relative aspect-video w-full bg-black">
          {parsed.isDirectVideo ? (
            <video 
              src={parsed.embedUrl} 
              controls 
              autoPlay 
              className="w-full h-full object-contain"
            />
          ) : parsed.embedUrl ? (
            <iframe
              src={parsed.embedUrl}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-slate-400 text-sm">
              Video preview link not configured yet.
            </div>
          )}
        </div>

        {/* Description */}
        {description && (
          <div className="px-6 py-4 bg-hockey-card text-sm text-slate-300 border-t border-slate-800">
            {description}
          </div>
        )}
      </div>
    </div>
  );
};
