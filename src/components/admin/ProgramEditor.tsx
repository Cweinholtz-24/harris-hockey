import React, { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { ProgramItem } from '../../types';
import { Edit2, Plus, Trash2, Check, Eye, EyeOff, X } from 'lucide-react';
import { ConfirmModal } from '../modals/ConfirmModal';

export const ProgramEditor: React.FC = () => {
  const { programs, updateProgram, deleteProgram } = useSite();
  const [editingProg, setEditingProg] = useState<ProgramItem | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const handleFeatureChange = (index: number, val: string) => {
    if (!editingProg) return;
    const nextFeats = [...editingProg.features];
    nextFeats[index] = val;
    setEditingProg({ ...editingProg, features: nextFeats });
  };

  const handleAddFeature = () => {
    if (!editingProg) return;
    setEditingProg({ ...editingProg, features: [...editingProg.features, 'New focus area'] });
  };

  const handleRemoveFeature = (index: number) => {
    if (!editingProg) return;
    setEditingProg({
      ...editingProg,
      features: editingProg.features.filter((_, i) => i !== index)
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProg) {
      updateProgram(editingProg);
      setEditingProg(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-white">Programs & Offerings CMS</h3>
          <p className="text-xs text-slate-400">Edit titles, descriptions, pricing rules, bullet points, and video teaser links.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {programs.map(prog => (
          <div key={prog.id} className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <span className="text-[10px] font-bold text-hockey-ice uppercase tracking-wider">{prog.subtitle}</span>
                  <h4 className="text-lg font-bold text-white">{prog.title}</h4>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => updateProgram({ ...prog, active: !prog.active })}
                    title={prog.active ? 'Hide from site' : 'Show on site'}
                    className={`p-1.5 rounded-lg border text-xs ${
                      prog.active ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' : 'bg-slate-800 text-slate-500 border-slate-700'
                    }`}
                  >
                    {prog.active ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={() => setEditingProg(prog)}
                    className="p-1.5 bg-hockey-blue/20 hover:bg-hockey-blue border border-hockey-ice/30 text-hockey-ice hover:text-white rounded-lg transition-colors text-xs flex items-center gap-1 font-bold px-2.5"
                  >
                    <Edit2 className="w-3.5 h-3.5" /> Edit
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-300 line-clamp-2 mb-3">{prog.description}</p>
              
              <div className="p-2.5 bg-hockey-navy/70 rounded-xl border border-slate-800 text-xs mb-3 space-y-1">
                <div><strong className="text-white">Pricing:</strong> <span className="text-emerald-400 font-bold">{prog.pricing}</span></div>
                {prog.pricingDetails && <div className="text-[11px] text-slate-400">{prog.pricingDetails}</div>}
              </div>

              <div className="space-y-1">
                {prog.features.slice(0, 3).map((f, i) => (
                  <div key={i} className="text-[11px] text-slate-400 flex items-center gap-1.5 truncate">
                    <Check className="w-3 h-3 text-hockey-ice flex-shrink-0" />
                    <span className="truncate">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 mt-4 flex items-center justify-between">
              <span>{prog.location}</span>
              <span className="text-slate-500">{prog.availability}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Program Drawer / Modal */}
      {editingProg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="fixed inset-0 bg-hockey-navy/85 backdrop-blur-md" onClick={() => setEditingProg(null)} />
          <div className="relative w-full max-w-2xl bg-hockey-dark border border-hockey-ice/30 rounded-2xl shadow-2xl z-10 overflow-hidden my-8">
            <div className="px-6 py-4 bg-hockey-card border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Edit Program: {editingProg.title}</h3>
              <button onClick={() => setEditingProg(null)} className="p-2 text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Title</label>
                  <input
                    type="text"
                    value={editingProg.title}
                    onChange={(e) => setEditingProg({ ...editingProg, title: e.target.value })}
                    className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Subtitle / Badge</label>
                  <input
                    type="text"
                    value={editingProg.subtitle}
                    onChange={(e) => setEditingProg({ ...editingProg, subtitle: e.target.value })}
                    className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Description</label>
                <textarea
                  rows={3}
                  value={editingProg.description}
                  onChange={(e) => setEditingProg({ ...editingProg, description: e.target.value })}
                  className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Pricing Display</label>
                  <input
                    type="text"
                    value={editingProg.pricing}
                    onChange={(e) => setEditingProg({ ...editingProg, pricing: e.target.value })}
                    placeholder="$125 instruction fee"
                    className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Pricing Details (Subtext)</label>
                  <input
                    type="text"
                    value={editingProg.pricingDetails || ''}
                    onChange={(e) => setEditingProg({ ...editingProg, pricingDetails: e.target.value })}
                    placeholder="Plus cost of ice"
                    className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Location</label>
                  <input
                    type="text"
                    value={editingProg.location}
                    onChange={(e) => setEditingProg({ ...editingProg, location: e.target.value })}
                    className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Availability</label>
                  <input
                    type="text"
                    value={editingProg.availability}
                    onChange={(e) => setEditingProg({ ...editingProg, availability: e.target.value })}
                    className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Video Teaser URL (YouTube / Vimeo / MP4)</label>
                <input
                  type="text"
                  value={editingProg.videoUrl || ''}
                  onChange={(e) => setEditingProg({ ...editingProg, videoUrl: e.target.value })}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="w-full px-3 py-2 bg-hockey-card border border-slate-700 rounded-xl text-white text-xs"
                />
              </div>

              {/* Features List */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold text-slate-300 uppercase">Curriculum & Feature Bullets</label>
                  <button
                    type="button"
                    onClick={handleAddFeature}
                    className="text-xs text-hockey-ice font-bold hover:underline flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Point
                  </button>
                </div>
                <div className="space-y-2">
                  {editingProg.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={f}
                        onChange={(e) => handleFeatureChange(i, e.target.value)}
                        className="flex-1 px-3 py-1.5 bg-hockey-card border border-slate-700 rounded-lg text-white text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveFeature(i)}
                        className="p-1.5 text-slate-500 hover:text-red-400 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingProg(null)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 text-xs font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-hockey-blue hover:bg-hockey-ice hover:text-hockey-navy text-white text-xs font-bold rounded-xl shadow-lg"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
