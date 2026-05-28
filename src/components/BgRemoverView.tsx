/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Sparkles,
  ArrowLeft,
  Check,
  Eye,
  Sliders,
  Maximize2,
  Trash2,
  Lock,
  Scissors
} from 'lucide-react';
import { ScreenId, BgRemoverSettings, BACKGROUND_PRESETS } from '../types';
const modelPortrait = '/src/assets/images/glam_model_portrait_1779946889409.png';
const neonBackdrop = '/src/assets/images/neon_studio_backdrop_1779946915286.png';

interface BgRemoverProps {
  onBack: () => void;
  onSave: (processedSrc: string, settings: any) => void;
  isPremium: boolean;
  onNavigate: (screen: ScreenId) => void;
}

export default function BgRemoverView({
  onBack,
  onSave,
  isPremium,
  onNavigate,
}: BgRemoverProps) {
  const [settings, setSettings] = useState<BgRemoverSettings>({
    selectedBgId: 'transparent',
    revealPercent: 80,
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [showComparison, setShowComparison] = useState(true);
  const [sliderPosition, setSliderPosition] = useState(60);

  const handleBgSelect = (bgId: string) => {
    const isBgPremium = bgId !== 'transparent' && bgId !== 'purple_nebula';
    if (isBgPremium && !isPremium) {
      onNavigate('premium');
      return;
    }
    setSettings((prev) => ({ ...prev, selectedBgId: bgId }));
  };

  const handleSaveRemover = () => {
    setIsProcessing(true);
    // simulated API call to remove.bg / replicate
    setTimeout(() => {
      setIsProcessing(false);
      onSave(modelPortrait, { bgRemover: settings });
    }, 1700);
  };

  const getBackdropStyle = () => {
    switch (settings.selectedBgId) {
      case 'transparent':
        return 'bg-[linear-gradient(45deg,#2e2e30_25%,transparent_25%),linear-gradient(-45deg,#2e2e30_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#2e2e30_75%),linear-gradient(-45deg,transparent_75%,#2e2e30_75%)] bg-[size:16px_16px] bg-[position:0_0,0_8px,8px_-8px,-8px_0] bg-zinc-950';
      case 'purple_nebula':
        return 'bg-gradient-to-br from-[#120024] via-[#40005a] to-[#730058]';
      case 'cyber_neon':
        return 'bg-gradient-to-tr from-black via-[#3a0c55] to-[#120530]';
      case 'glow_studio':
        // Our high-fidelity generated backdrop is embedded behind!
        return 'neon-studio-bg'; 
      case 'aesthetic_gold':
        return 'bg-gradient-to-tr from-yellow-700 via-amber-900 to-zinc-950';
      default:
        return 'bg-[#222]';
    }
  };

  return (
    <div id="remover-viewport" className="absolute inset-0 bg-[#050505] flex flex-col justify-between overflow-hidden font-sans">
      
      {/* Header Bar */}
      <div id="remover-header" className="px-5 pt-3 pb-1.5 flex justify-between items-center bg-[#050505] shrink-0 border-b border-white/10 z-10 font-sans">
        <button
          id="btn-remover-back"
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 active:scale-95 transition-transform cursor-pointer"
        >
          <ArrowLeft size={14} />
        </button>
        <span className="text-[10px] font-black text-[#00E5FF] tracking-[0.2em] uppercase">
          AI Background Swap
        </span>
        <button
          id="btn-remover-export"
          onClick={handleSaveRemover}
          className="px-3.5 py-1.5 bg-[#FF00CC] hover:bg-[#FF00CC]/90 rounded-xl text-[10px] font-black text-white active:scale-95 transition-transform shadow-[0_4px_12px_rgba(255,0,204,0.3)] cursor-pointer tracking-widest uppercase"
        >
          EXPORT
        </button>
      </div>

      {/* Main Canvas Workspace */}
      <div id="remover-canvas-wrapper" className="flex-1 relative bg-[#050505] flex flex-col items-center justify-center p-3.5 select-none overflow-hidden">
        
        {/* Mock AI Processor Loader */}
        {isProcessing && (
          <div id="remover-loading" className="absolute inset-0 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center z-50 text-center p-5 font-sans">
            <div className="relative w-16 h-16 flex items-center justify-center mb-4">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#FF00CC] via-[#8A2BE2] to-[#00E5FF] rounded-full blur-[10px] opacity-70 animate-pulse" />
              <div className="absolute inset-0 border-2 border-t-[#00E5FF] border-r-white border-b-transparent border-l-transparent rounded-full animate-spin" />
              <Scissors className="text-[#00E5FF] animate-pulse" size={24} />
            </div>
            <h4 className="text-sm font-black text-white tracking-widest animate-pulse uppercase italic">
              MATTING SUBJECT PHASES...
            </h4>
            <p className="text-[9px] text-zinc-400 mt-2 max-w-[210px] uppercase leading-relaxed font-bold tracking-widest">
              Extracting hair geometry • Refining shadow vectors • Neutralizing backdrop channels
            </p>
          </div>
        )}

        {/* Visual Frame display */}
        <div id="remover-frame-card" className="relative w-full max-w-[280px] h-[340px] rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-zinc-950 flex items-center justify-center">
          
          {/* BACKGROUND MAT / COMPOSITOR */}
          <div className={`absolute inset-0 ${getBackdropStyle()} transition-all duration-300`}>
            {/* If studio style is chosen, fit the custom prompt model generated backdrop! */}
            {settings.selectedBgId === 'glow_studio' && (
              <img
                src={neonBackdrop}
                alt="Studio glow dynamic background preset"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none opacity-90 animate-fadeIn"
              />
            )}
          </div>

          {/* DYNAMIC COMPOSITING - RAW BEFORE SIDE LAYER (Shows original prompt image) */}
          {showComparison && (
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `polygon(${sliderPosition}% 0, 100% 0, 100% 100%, ${sliderPosition}% 100%)` }}
            >
              {/* Original image with backdrop intact */}
              <img
                src={modelPortrait}
                alt="Original model portrait input"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover select-none pointer-events-none"
              />
            </div>
          )}

          {/* DYNAMIC SUBJECT FOREGROUND ONLY LAYER (Erase/Alpha isolated model) */}
          {/* This applies a transparent background look or transparent masking */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{ clipPath: showComparison ? `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` : 'none' }}
          >
            {/* Cutout rendering of the portrait using transparent blend levels */}
            <img
              src={modelPortrait}
              alt="Isolated portrait foreground model"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover select-none mix-blend-normal transform scale-[1.01]"
              style={{
                filter: 'drop-shadow(0px 4px 15px rgba(0,0,0,0.5))',
              }}
            />
          </div>

          {/* comparison handle line */}
          {showComparison && (
            <div
              className="absolute inset-y-0 w-1 bg-cyan-400 flex items-center justify-center pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-6 h-6 rounded-full bg-cyan-400 text-black border-2 border-zinc-950 flex items-center justify-center text-[8px] font-black shadow-lg">
                ↔
              </div>
            </div>
          )}

          {/* Floating diagnostic indicators matching design polish */}
          <div className="absolute top-3 left-3 bg-black/60 backdrop-blur px-2.5 py-1 rounded-lg text-[8.5px] font-mono border border-zinc-800 flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            <span>AI SEGMENTATION HIGH</span>
          </div>
        </div>

        {/* Double check slider positioner */}
        {showComparison && (
          <div className="absolute bottom-1 w-full max-w-[280px] px-4 shrink-0 flex items-center gap-2">
            <span className="text-[9px] font-mono text-cyan-400 shrink-0 uppercase font-bold">Cutout</span>
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="flex-1 accent-cyan-400 h-1 bg-zinc-800 rounded-lg cursor-ew-resize"
            />
            <span className="text-[9px] font-mono text-zinc-500 shrink-0 uppercase">Raw</span>
          </div>
        )}
      </div>

      {/* Backdrop preset chooser drawer */}
      <div id="remover-presets-base" className="bg-[#050505]/95 border-t border-white/10 px-5 pt-3.5 pb-5 space-y-3.5 shrink-0 relative z-10 font-sans">
        <div>
          <h4 className="text-[10px] font-black tracking-[0.25em] text-[#FF00CC] uppercase mb-1 flex items-center gap-1">
            <Sparkles size={11} className="text-[#FF00CC]" />
            <span>Select Aesthetic Backdrop</span>
          </h4>
          <p className="text-[9px] text-zinc-400 font-semibold leading-relaxed">
            Choose background replacements. Standard transparent PNG, cosmic nebula, or glowing studio look.
          </p>
        </div>

        {/* Categories picker grid */}
        <div className="grid grid-cols-5 gap-2 pb-1 overflow-x-auto scrollbar-hide">
          {BACKGROUND_PRESETS.map((bg) => {
            const isSelected = settings.selectedBgId === bg.id;
            const isBgPremium = bg.id !== 'transparent' && bg.id !== 'purple_nebula';

            return (
              <button
                key={bg.id}
                onClick={() => handleBgSelect(bg.id)}
                className={`shrink-0 flex flex-col items-center justify-between p-1.5 rounded-xl border w-[64px] h-[64px] transition-all relative overflow-hidden cursor-pointer ${
                  isSelected
                    ? 'border-[#00E5FF] bg-[#00E5FF]/15 shadow-sm'
                    : 'border-white/10 bg-white/5 hover:bg-white/10'
                }`}
              >
                {/* Backdrop representation inside miniature bubble */}
                <div className={`w-7 h-7 rounded-lg overflow-hidden flex items-center justify-center ${bg.style}`}>
                  {bg.id === 'glow_studio' && (
                    <img src={neonBackdrop} referrerPolicy="no-referrer" alt="Studio dot" className="w-full h-full object-cover" />
                  )}
                  {isSelected && <Check size={11} className="text-[#00E5FF] font-black" />}
                </div>
                
                <span className="text-[8px] font-bold text-zinc-300 truncate w-full text-center mt-1">
                  {bg.label}
                </span>

                {isBgPremium && !isPremium && (
                  <div className="absolute top-0 right-0 p-0.5 bg-[#FF00CC] text-white rounded-bl text-[7px] font-black scale-90 tracking-widest leading-none">
                    PRO
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Slider triggers */}
        <div className="flex justify-between items-center text-xs text-zinc-400 pt-2 border-t border-white/10">
          <button
            onClick={() => setShowComparison(!showComparison)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[9px] tracking-widest font-sans uppercase transition-all cursor-pointer ${
              showComparison 
                ? 'bg-[#00E5FF]/15 border border-[#00E5FF]/35 text-[#00E5FF] font-black shadow-sm' 
                : 'text-zinc-400 bg-white/5 border border-white/10 hover:text-white'
            }`}
          >
            <Eye size={12} />
            <span>Separation Split View</span>
          </button>

          <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">
            AUTO-LIGHT ALIGNMENT ENABLED
          </span>
        </div>
      </div>
    </div>
  );
}
