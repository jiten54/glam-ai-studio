/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Sparkles,
  ArrowLeft,
  Check,
  Instagram,
  Clapperboard,
  Tv,
  Users,
  CheckCircle,
  Share2,
  Download,
  Flame,
  FileVideo
} from 'lucide-react';
import { ScreenId } from '../types';
const modelPortrait = '/src/assets/images/glam_model_portrait_1779946889409.png';

interface ExportViewProps {
  onBack: () => void;
  onFinishExport: (format: string) => void;
  isPremium: boolean;
  onNavigate: (screen: ScreenId) => void;
  savedItemSrc: string;
}

const EXPORT_FORMATS = [
  { id: 'ig_reel', label: 'Instagram Reel', ratio: '9:16', desc: 'Saturate neon overlays', icon: Clapperboard, border: 'border-pink-500' },
  { id: 'ig_story', label: 'Insta Story', ratio: '9:16', desc: 'Direct portrait crop', icon: Instagram, border: 'border-fuchsia-500' },
  { id: 'carousel', label: '1:1 Carousel', ratio: '1:1', desc: 'Smooth square grids', icon: Users, border: 'border-indigo-500' },
  { id: 'tiktok_ratio', label: 'TikTok Feed', ratio: '9:16', desc: 'Mobile-first compression', icon: Tv, border: 'border-cyan-500' },
];

export default function ExportView({
  onBack,
  onFinishExport,
  isPremium,
  onNavigate,
  savedItemSrc,
}: ExportViewProps) {
  const [selectedFormat, setSelectedFormat] = useState('ig_reel');
  const [resolution, setResolution] = useState<'1080p' | '4k'>('1080p');
  const [exportComplete, setExportComplete] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isExporting, setIsExporting] = useState(false);

  const handleFormatSelect = (id: string) => {
    setSelectedFormat(id);
  };

  const startExportMux = () => {
    if (resolution === '4k' && !isPremium) {
      onNavigate('premium');
      return;
    }

    setIsExporting(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 12;
        if (next >= 100) {
          clearInterval(interval);
          setIsExporting(false);
          setExportComplete(true);
          return 100;
        }
        return next;
      });
    }, 200);
  };

  const handleFinalFinish = () => {
    const formatName = EXPORT_FORMATS.find((f) => f.id === selectedFormat)?.label || 'Aesthetic Reel';
    onFinishExport(formatName);
  };

  return (
    <div id="export-viewport" className="absolute inset-0 bg-[#050505] flex flex-col justify-between overflow-hidden font-sans">
      
      {/* Header */}
      <div id="export-header" className="px-5 pt-3 pb-1.5 flex justify-between items-center bg-[#050505] shrink-0 border-b border-white/10 z-10">
        <button
          id="btn-export-back"
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 active:scale-95 transition-transform cursor-pointer"
        >
          <ArrowLeft size={14} />
        </button>
        <span className="text-[10px] font-black text-[#00E5FF] tracking-[0.2em] uppercase">
          Ready to Publish
        </span>
        <div className="w-8" /> {/* Spacer */}
      </div>

      <div id="export-stage" className="flex-1 p-5 space-y-4 overflow-y-auto scrollbar-hide flex flex-col justify-start">
        
        {/* Output thumbnail preview frame */}
        <div id="export-output-frame" className="relative w-max mx-auto p-1 bg-white/5 border border-white/10 rounded-3xl shrink-0">
          <div className="relative w-36 h-48 rounded-2xl overflow-hidden shadow-lg">
            <img
              src={savedItemSrc || modelPortrait}
              alt="Final model export"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {/* Aspect Ratio grid lines simulations */}
            <div className="absolute inset-x-2 inset-y-2 border border-white/10 rounded-xl pointer-events-none" />
            <div className="absolute inset-x-0 inset-y-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            
            {/* Live active ratio indicators inside preview */}
            <div className="absolute bottom-2 left-2 bg-[#FF00CC] text-white rounded-full px-2.5 py-0.5 text-[7.5px] font-bold uppercase tracking-wider">
              {EXPORT_FORMATS.find((f) => f.id === selectedFormat)?.ratio} RENDERED
            </div>
          </div>
        </div>

        {/* Mux Quality Selectors */}
        <div className="flex justify-between items-center bg-white/5 p-2.5 rounded-2xl border border-white/10 shrink-0">
          <span className="text-[9px] uppercase tracking-widest text-[#00E5FF] font-black">Export Quality:</span>
          <div className="flex gap-1.5 p-0.5 bg-white/5 rounded-xl border border-white/5">
            <button
              onClick={() => setResolution('1080p')}
              className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest cursor-pointer ${
                resolution === '1080p' ? 'bg-[#FF00CC] text-white font-black' : 'text-zinc-505'
              }`}
            >
              1085p
            </button>
            <button
              onClick={() => setResolution('4k')}
              className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest flex items-center gap-1 cursor-pointer ${
                resolution === '4k' ? 'bg-[#FF00CC] text-white font-black' : 'text-zinc-505'
              }`}
            >
              <span>4K Pro</span>
              {!isPremium && <Sparkles size={10} className="text-yellow-400 fill-yellow-400" />}
            </button>
          </div>
        </div>

        {/* Carousel formats checklist choice */}
        <div id="export-formats-panel" className="space-y-2 shrink-0">
          <h4 className="text-[10px] font-black tracking-[0.25em] text-[#FF00CC] uppercase">
            Select Feed Platform
          </h4>
          
          <div className="grid grid-cols-2 gap-2">
            {EXPORT_FORMATS.map((form) => {
              const isSelected = selectedFormat === form.id;
              const Icon = form.icon;

              return (
                <button
                  key={form.id}
                  onClick={() => handleFormatSelect(form.id)}
                  className={`p-3 rounded-2xl border flex items-center justify-between text-left transition-all hover:bg-white/10 cursor-pointer ${
                    isSelected
                      ? 'border-[#FF00CC] bg-[#FF00CC]/15 shadow-sm'
                      : 'border-white/10 bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2 max-w-[85%]">
                    <div className={`w-8 h-8 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-zinc-400 shrink-0 ${isSelected ? 'text-[#FF00CC]' : ''}`}>
                      <Icon size={14} />
                    </div>
                    <div className="truncate">
                      <h5 className="text-[10px] font-black text-white leading-tight">{form.label}</h5>
                      <span className="text-[7.5px] font-medium text-zinc-450 leading-none">{form.desc}</span>
                    </div>
                  </div>
                  {isSelected ? (
                    <div className="w-4 h-4 rounded-full bg-[#FF00CC] flex items-center justify-center shrink-0">
                      <Check size={9} className="text-white font-black" />
                    </div>
                  ) : (
                    <span className="text-[9px] font-bold text-zinc-500 shrink-0">{form.ratio}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* Footer trigger area containing interactive progressions */}
      <div id="export-footer" className="bg-[#050505]/95 border-t border-white/10 px-5 pt-3.5 pb-5 space-y-3.5 relative z-10 shrink-0">
        
        {!isExporting && !exportComplete && (
          <button
            id="btn-trigger-export"
            onClick={startExportMux}
            className="w-full py-3.5 bg-gradient-to-r from-[#FF00CC] via-[#8A2BE2] to-[#00E5FF] hover:opacity-95 active:scale-95 text-white font-black text-[11px] tracking-widest rounded-2xl flex items-center justify-center gap-2 transition-transform shadow-[0_4px_20px_rgba(255,0,204,0.3)] cursor-pointer uppercase"
          >
            <Download size={14} />
            <span>RENDER & SAVE CLONE ({resolution.toUpperCase()})</span>
          </button>
        )}

        {isExporting && (
          <div id="export-progress" className="space-y-2">
            <div className="flex justify-between items-center text-[9px] text-[#00E5FF] font-black tracking-widest uppercase">
              <span className="animate-pulse">EXPORT MUX PIPELINE ACTIVE...</span>
              <span>{progress}%</span>
            </div>
            {/* Glowing progress slider track */}
            <div className="h-1.5 w-full bg-zinc-950 rounded-full overflow-hidden p-[1px] border border-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#FF00CC] via-[#8A2BE2] to-[#00E5FF] transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {exportComplete && (
          <div id="export-success-indicator" className="space-y-3 animate-fadeIn">
            <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-2xl flex items-center gap-2.5">
              <CheckCircle size={20} className="text-emerald-400 shrink-0" />
              <div>
                <h5 className="text-[11px] font-black text-emerald-300">Successfully Rendered!</h5>
                <p className="text-[8.5px] text-zinc-400 leading-tight">
                  Applied beauty layers, cropped to {EXPORT_FORMATS.find((f) => f.id === selectedFormat)?.ratio} aspect ratio, and saved to My Archives.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                id="btn-final-share"
                onClick={handleFinalFinish}
                className="py-3 bg-white/5 border border-white/10 hover:border-white/20 hover:text-white rounded-xl text-[10px] font-bold text-zinc-300 flex items-center justify-center gap-1.5 hover:bg-white/10 cursor-pointer uppercase tracking-widest"
              >
                <Share2 size={12} />
                <span>Publish Reel</span>
              </button>
              
              <button
                id="btn-export-repeat"
                onClick={() => setExportComplete(false)}
                className="py-3 bg-[#FF00CC] hover:bg-[#FF00CC]/90 rounded-xl text-[10px] font-black text-white flex items-center justify-center gap-1.5 cursor-pointer uppercase tracking-widest"
              >
                <span>Format Again</span>
              </button>
            </div>
          </div>
        )}

        <p className="text-[8px] text-zinc-650 font-bold tracking-widest text-center uppercase">
          AUTOMATED COMPRESSION • READY FOR REMOTES
        </p>
      </div>
    </div>
  );
}
