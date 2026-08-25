import React, { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { VideoItem } from '../../types';
import { Play, Plus, Trash2, Edit2, Sparkles, Check, Film } from 'lucide-react';
import { parseVideoUrl } from '../../utils/videoUtils';
import { ConfirmModal } from '../modals/ConfirmModal';

export const VideoManager: React.FC = () => {
  const { videos, settings, updateHeroVideo, updateVideo, addVideo, deleteVideo } = useSite();
  const [heroInput, setHeroInput] = useState(settings.heroVideoUrl);
  const [heroSaved, setHeroSaved] = useState(false);
  const [editingVideo, setEditingVideo] = useState<VideoItem | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCat, setNewCat] = useState<VideoItem['category']>('Skating');
  const [newDesc, setNewDesc] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const handleSaveHero = (e: React.FormEvent) => {
    e.preventDefault();
    updateHeroVideo(heroInput);
    setHeroSaved(true);
    setTimeout(() => setHeroSaved(false), 2500);
  };

  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newUrl) return;
    addVideo({
      title: newTitle,
      category: newCat,
      description: newDesc,
      videoUrl: newUrl,
      duration: '1:00'
    });
    setNewTitle('');
    setNewDesc('');
    setNewUrl('');
    setIsAdding(false);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingVideo) {
      updateVideo(editingVideo);
      setEditingVideo(null);
    }
  };

  const heroParsed = parseVideoUrl(heroInput);

  return (
    <div className="space-y-8">
      {/* Hero Video Management */}
      <div className="glass-panel p-6 rounded-2xl border border-hockey-ice/30">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-hockey-blue/20 border border-hockey-ice/40 rounded-xl text-hockey-ice">
            <Film className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Hero & Main Showcase Reel</h3>
            <p className="text-xs text-slate-400">Update the primary video reel displayed across the website hero header.</p>
          </div>
        </div>

        <form onSubmit={handleSaveHero} className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={heroInput}
              onChange={(e) => setHeroInput(e.target.value)}
              placeholder="Paste YouTube, Vimeo, or direct MP4 link..."
              className="flex-1 px-4 py-2.5 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-hockey-ice"
            />
            <button
              type="submit"
              className="px-6 py-2.5 bg-hockey-blue hover:bg-hockey-ice hover:text-hockey-navy text-white text-xs font-bold uppercase rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
            >
              {heroSaved ? <Check className="w-4 h-4 text-emerald-400" /> : null}
              {heroSaved ? 'Saved!' : 'Update Hero Video'}
            </button>
          </div>

          {/* Live Preview Box */}
          {heroParsed.embedUrl && (
            <div className="p-3 bg-hockey-navy/80 rounded-xl border border-slate-800">
              <div className="text-[11px] font-bold text-slate-400 uppercase mb-2">Live Embed Preview:</div>
              <div className="aspect-video max-w-md rounded-lg overflow-hidden border border-slate-700 bg-black">
                {heroParsed.isDirectVideo ? (
                  <video src={heroParsed.embedUrl} controls className="w-full h-full object-cover" />
                ) : (
                  <iframe src={heroParsed.embedUrl} title="Hero preview" className="w-full h-full border-0" />
                )}
              </div>
            </div>
          )}
        </form>
      </div>

      {/* Video Gallery CMS */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-white">Training Video Hub Gallery</h3>
            <p className="text-xs text-slate-400">Add or modify categorized drill footage (Skating, Stickhandling, Shooting, Tactics, Analysis).</p>
          </div>
          <button
            onClick={() => setIsAdding(true)}
            className="px-4 py-2 bg-hockey-blue hover:bg-hockey-ice hover:text-hockey-navy text-white text-xs font-bold uppercase rounded-xl transition-all flex items-center gap-1.5 shadow-md"
          >
            <Plus className="w-4 h-4" /> Add Video Clip
          </button>
        </div>

        {/* Add New Form */}
        {isAdding && (
          <form onSubmit={handleAddVideo} className="glass-panel p-5 rounded-2xl border border-hockey-ice/40 mb-6 space-y-3">
            <h4 className="text-sm font-bold text-white">Add New Video</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                placeholder="Video Title (e.g. Edgework Mechanics)"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="sm:col-span-2 px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs"
              />
              <select
                value={newCat}
                onChange={(e) => setNewCat(e.target.value as any)}
                className="px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs"
              >
                <option value="Skating">Skating</option>
                <option value="Stickhandling">Stickhandling</option>
                <option value="Shooting">Shooting</option>
                <option value="Tactics">Tactics</option>
                <option value="Video Analysis">Video Analysis</option>
              </select>
            </div>
            <input
              type="text"
              required
              placeholder="Video URL (YouTube / Vimeo / MP4)"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs"
            />
            <textarea
              rows={2}
              placeholder="Short drill description..."
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs resize-none"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="px-3 py-1.5 bg-slate-800 text-slate-300 text-xs font-bold rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-1.5 bg-hockey-blue hover:bg-hockey-ice text-white hover:text-hockey-navy text-xs font-bold rounded-lg shadow"
              >
                Save Video
              </button>
            </div>
          </form>
        )}

        {/* Video Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {videos.map(vid => {
            const parsed = parseVideoUrl(vid.videoUrl);
            return (
              <div key={vid.id} className="glass-panel p-4 rounded-2xl border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-hockey-blue/30 text-hockey-ice rounded uppercase">
                      {vid.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setEditingVideo(vid)}
                        className="p-1 text-slate-400 hover:text-white"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setDeleteTargetId(vid.id)}
                        className="p-1 text-slate-400 hover:text-red-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">{vid.title}</h4>
                  <p className="text-xs text-slate-400 line-clamp-2 mb-3">{vid.description}</p>
                </div>

                <div className="text-[10px] text-slate-500 truncate pt-2 border-t border-slate-800 font-mono">
                  {vid.videoUrl}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Edit Video Modal */}
      {editingVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-hockey-navy/85 backdrop-blur-md" onClick={() => setEditingVideo(null)} />
          <div className="relative w-full max-w-lg bg-hockey-dark border border-hockey-ice/30 rounded-2xl p-6 shadow-2xl z-10 space-y-4">
            <h3 className="text-base font-bold text-white">Edit Video</h3>
            <input
              type="text"
              value={editingVideo.title}
              onChange={(e) => setEditingVideo({ ...editingVideo, title: e.target.value })}
              className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs"
            />
            <select
              value={editingVideo.category}
              onChange={(e) => setEditingVideo({ ...editingVideo, category: e.target.value as any })}
              className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs"
            >
              <option value="Skating">Skating</option>
              <option value="Stickhandling">Stickhandling</option>
              <option value="Shooting">Shooting</option>
              <option value="Tactics">Tactics</option>
              <option value="Video Analysis">Video Analysis</option>
            </select>
            <input
              type="text"
              value={editingVideo.videoUrl}
              onChange={(e) => setEditingVideo({ ...editingVideo, videoUrl: e.target.value })}
              className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs"
            />
            <textarea
              rows={2}
              value={editingVideo.description}
              onChange={(e) => setEditingVideo({ ...editingVideo, description: e.target.value })}
              className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs resize-none"
            />
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setEditingVideo(null)}
                className="px-4 py-2 bg-slate-800 text-slate-300 text-xs font-bold rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="px-5 py-2 bg-hockey-blue hover:bg-hockey-ice text-white hover:text-hockey-navy text-xs font-bold rounded-xl shadow"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal (no-browser-dialogs.md) */}
      <ConfirmModal
        isOpen={deleteTargetId !== null}
        title="Delete Video"
        message="Are you sure you want to remove this video from the hub?"
        confirmLabel="Delete"
        variant="danger"
        onConfirm={() => {
          if (deleteTargetId) deleteVideo(deleteTargetId);
          setDeleteTargetId(null);
        }}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
};
