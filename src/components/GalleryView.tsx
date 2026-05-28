/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  ArrowLeft,
  Trash2,
  FolderOpen,
  Sparkles,
  ExternalLink,
  Sliders,
  Play,
  Share2,
  Lock,
  Scissors
} from 'lucide-react';
import { ScreenId, GalleryItem } from '../types';
const modelPortrait = '/src/assets/images/glam_model_portrait_1779946889409.png';

interface GalleryViewProps {
  onBack: () => void;
  galleryItems: GalleryItem[];
  onDelete: (id: string) => void;
  onReedit: (item: GalleryItem) => void;
  onNavigate: (screen: ScreenId) => void;
}

export default function GalleryView({
  onBack,
  galleryItems,
  onDelete,
  onReedit,
  onNavigate,
}: GalleryViewProps) {
  return (
    <div id="gallery-viewport" className="absolute inset-0 bg-[#050505] flex flex-col justify-between overflow-hidden font-sans">
      
      {/* Upper Navigation Header */}
      <div id="gallery-header" className="px-5 pt-3 pb-1.5 flex justify-between items-center bg-[#050505] shrink-0 border-b border-white/10 z-10">
        <button
          id="btn-gallery-back"
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 active:scale-95 transition-transform cursor-pointer"
        >
          <ArrowLeft size={14} />
        </button>
        <span className="text-[10px] font-black text-[#00E5FF] tracking-[0.2em] uppercase">
          My Creations
        </span>
        <div className="w-8" /> {/* Spacer */}
      </div>

      {/* Main Grid Content */}
      <div id="gallery-scroller" className="flex-1 p-5 overflow-y-auto scrollbar-hide space-y-4 bg-[#050505]">
        
        {galleryItems.length === 0 ? (
          <div id="gallery-empty" className="flex flex-col items-center justify-center text-center py-20 space-y-4">
            <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 border-dashed flex items-center justify-center text-zinc-400 animate-pulse">
              <FolderOpen size={24} />
            </div>
            <div>
              <h4 className="text-xs font-black text-white uppercase tracking-wider">Archive completely empty</h4>
              <p className="text-[10px] text-zinc-450 mt-2 max-w-[200px] leading-relaxed font-semibold">
                You have not saved any edits yet. Head to AI Beauty, Background Removal or Video to trigger and export projects.
              </p>
            </div>
            <button
              onClick={() => onNavigate('home')}
              className="px-4 py-2 bg-[#FF00CC] hover:bg-[#FF00CC]/95 hover:scale-102 transition-all rounded-xl text-[10px] uppercase font-bold tracking-widest text-white shadow-[0_4px_12px_rgba(255,0,204,0.3)] cursor-pointer"
            >
              Start Creating Now
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex justify-between items-center text-[8px] font-black tracking-widest text-zinc-500 pl-1 uppercase">
              <span>SAVED ARCHIVES ({galleryItems.length})</span>
              <span>UTC TIMESTAMP</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {galleryItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between group h-[220px]"
                >
                  {/* Media Content Box */}
                  <div className="relative flex-1 bg-zinc-950 overflow-hidden">
                    <img
                      src={item.processedSrc || modelPortrait}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-300"
                    />
                    
                    {/* Media Type Badges and Triggers */}
                    <div className="absolute top-2 left-2 bg-[#FF00CC] text-white border border-white/10 px-2 py-0.5 rounded-md text-[7px] font-black uppercase tracking-widest">
                      {item.type}
                    </div>

                    {/* Quick indicator overlay indicators */}
                    <div className="absolute bottom-2 inset-x-2 flex justify-between items-end">
                      {item.type === 'video' && (
                        <div className="w-6 h-6 rounded-full bg-black/80 border border-white/20 flex items-center justify-center text-white">
                          <Play size={10} className="fill-white translate-x-[0.5px]" />
                        </div>
                      )}
                      
                      {item.type === 'photo' && (
                        <div className="bg-black/80 px-1.5 py-0.5 rounded text-[7px] font-bold text-fuchsia-300 border border-fuchsia-500/20 uppercase tracking-widest">
                          GLOW ON
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="p-2 bg-black/40 border-t border-white/10 flex justify-between items-center gap-1 shrink-0">
                    <div className="truncate text-left w-3/5">
                      <h5 className="text-[9.5px] font-bold text-zinc-100 truncate leading-tight">
                        {item.title}
                      </h5>
                      <span className="text-[7.5px] font-bold text-zinc-450 leading-none truncate block">
                        {item.exportFormat || 'Aesthetic Export'}
                      </span>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      {/* Re-edit trigger */}
                      <button
                        onClick={() => onReedit(item)}
                        className="p-1.5 bg-white/5 border border-white/10 rounded text-zinc-400 hover:text-[#FF00CC] hover:bg-[#FF00CC]/10 hover:border-[#FF00CC]/20 cursor-pointer"
                        title="Reload in Editor to adjust values"
                      >
                        <Sliders size={11} />
                      </button>

                      {/* Delete */}
                      <button
                        onClick={() => onDelete(item.id)}
                        className="p-1.5 bg-white/5 border border-white/10 rounded text-zinc-400 hover:text-red-500 hover:bg-red-500/10 hover:border-red-500/20 cursor-pointer"
                        title="Remove creation"
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Gallery stats summary footer */}
      <div id="gallery-footer" className="bg-[#050505]/95 border-t border-white/10 px-5 pt-3.5 pb-5 text-center text-[9px] font-bold text-zinc-500 uppercase tracking-widest shrink-0 relative z-10">
        ACTIVE PERSISTENCE ENGINE • SECURED LOCALSTORAGE
      </div>
    </div>
  );
}
