/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  ArrowLeft,
  Check,
  Eye,
  Sliders,
  Maximize2,
  Brush,
  Zap,
  RotateCcw,
  Sparkle
} from 'lucide-react';
import { ScreenId, PhotoEditorSettings, BEAUTY_PRESETS } from '../types';
const modelPortrait = '/src/assets/images/glam_model_portrait_1779946889409.png';

interface PhotoEditorViewProps {
  onBack: () => void;
  onSave: (processedSrc: string, settings: any) => void;
  isPremium: boolean;
  onNavigate: (screen: ScreenId) => void;
}

export default function PhotoEditorView({
  onBack,
  onSave,
  isPremium,
  onNavigate,
}: PhotoEditorViewProps) {
  const [settings, setSettings] = useState<PhotoEditorSettings>({
    skinSmooth: 45,
    faceGlow: 50,
    acneRemovedCount: 0,
    eyeEnhancement: 30,
    preset: 'none',
  });

  const [activeTab, setActiveTab] = useState<'presets' | 'beauty'>('presets');
  const [showComparison, setShowComparison] = useState(false);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage for before/after split
  const [clickedBlemishes, setClickedBlemishes] = useState<{ x: number; y: number; id: number }[]>([]);
  const [acneActive, setAcneActive] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Apply beauty presets
  const handlePresetSelect = (presetId: string) => {
    const selected = BEAUTY_PRESETS.find((p) => p.id === presetId);
    if (!selected) return;

    if (presetId !== 'none' && !isPremium && presetId !== 'cyberpunk') {
      // Prompt upgrade for premium presets (keep cyberpunk free as a teasing preview!)
      onNavigate('premium');
      return;
    }

    setSettings((prev) => ({
      ...prev,
      preset: presetId,
      skinSmooth: selected.smooth,
      faceGlow: selected.glow,
      eyeEnhancement: selected.eye,
    }));
  };

  // Click on the image to erase direct acne spots
  const handleImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!acneActive) return;
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    const newBlemish = { x, y, id: Date.now() };
    setClickedBlemishes((prev) => [...prev, newBlemish]);
    setSettings((prev) => ({ ...prev, acneRemovedCount: prev.acneRemovedCount + 1 }));

    // Auto remove indicator pulse after a second
    setTimeout(() => {
      setClickedBlemishes((prev) => prev.filter((b) => b.id !== newBlemish.id));
    }, 1200);
  };

  const resetAll = () => {
    setSettings({
      skinSmooth: 0,
      faceGlow: 50,
      acneRemovedCount: 0,
      eyeEnhancement: 0,
      preset: 'none',
    });
    setClickedBlemishes([]);
  };

  // Save changes handler with mock processor delay
  const handleExportClick = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onSave(modelPortrait, { photo: settings });
    }, 1800);
  };

  // Dynamic filter application configurations based on slider state
  // Using brightness, contrast, and drop-shadows to simulate beauty filters
  const getFilterStyle = (isAfterSide: boolean) => {
    if (!isAfterSide) return {}; // Before side is completely raw

    const glowFactor = 1 + (settings.faceGlow - 50) / 150; // default 1
    const contrastFactor = 1 + (settings.faceGlow - 50) / 300; // soft contrast boost
    const blurSetting = settings.skinSmooth / 120; // max ~0.8px soft filter for high quality look

    let hueRotate = '0deg';
    if (settings.preset === 'cyberpunk') hueRotate = '15deg';
    if (settings.preset === 'dreamy') hueRotate = '-10deg';

    return {
      filter: `brightness(${glowFactor}) contrast(${contrastFactor}) blur(${blurSetting}px) hue-rotate(${hueRotate})`,
      transition: 'filter 0.2s ease',
    };
  };

  return (
    <div id="photo-editor-viewport" className="absolute inset-0 bg-[#050505] flex flex-col justify-between overflow-hidden font-sans">
      
      {/* Upper Navigation Row */}
      <div id="photo-header" className="px-5 pt-3 pb-1.5 flex justify-between items-center bg-[#050505] shrink-0 border-b border-white/10 z-10">
        <button
          id="btn-photo-back"
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 active:scale-95 transition-transform cursor-pointer"
        >
          <ArrowLeft size={14} />
        </button>
        <span className="text-[10px] font-black text-[#00E5FF] tracking-[0.2em] uppercase">
          AI Beauty Studio
        </span>
        <button
          id="btn-photo-export"
          onClick={handleExportClick}
          className="px-3.5 py-1.5 bg-[#FF00CC] hover:bg-[#FF00CC]/90 rounded-xl text-[10px] font-black text-white active:scale-95 transition-transform shadow-[0_4px_12px_rgba(255,0,204,0.3)] cursor-pointer tracking-widest uppercase"
        >
          EXPORT
        </button>
      </div>

      {/* Editor Main Preview Stage */}
      <div id="photo-canvas-wrapper" className="flex-1 relative bg-[#050505] flex items-center justify-center p-3 select-none overflow-hidden">
        
        {/* Real-time Processing Loader */}
        {isProcessing && (
          <div id="photo-mock-loader" className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center z-50 text-center p-5">
            <div className="relative w-16 h-16 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#FF00CC] via-[#8A2BE2] to-[#00E5FF] rounded-full blur-[10px] opacity-70 animate-pulse" />
              <div className="absolute inset-0 border-2 border-t-[#FF00CC] border-r-white border-b-transparent border-l-transparent rounded-full animate-spin" />
              <Sparkles className="text-[#FF00CC] animate-pulse" size={24} />
            </div>
            <h4 className="text-sm font-black text-white mt-4 font-mono tracking-widest animate-pulse uppercase">
              SCANNING DERMIS MESH...
            </h4>
            <p className="text-[10px] text-zinc-400 mt-1.5 max-w-[200px] font-medium leading-relaxed">
              Smoothing pore mesh structure, adjusting microglow highlights, & optimizing eye volume.
            </p>
          </div>
        )}

        {/* Core Model Portrait container */}
        <div
          id="photo-image-frame"
          ref={containerRef}
          onClick={handleImageClick}
          className={`relative w-full max-w-[290px] h-[340px] rounded-3xl overflow-hidden shadow-2xl bg-zinc-950 border border-white/10 ${
            acneActive ? 'cursor-crosshair' : ''
          }`}
        >
          {/* BASE BEFORE LAYER */}
          <img
            src={modelPortrait}
            alt="Base filter design"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none grayscale opacity-30 origin-center filter sepia(40%)"
          />

          {/* DYNAMIC GLOW AFTER LAYER (With real-time CSS rendering) */}
          <div
            id="photo-glam-layer"
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: showComparison ? `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` : 'none' }}
          >
            <img
              src={modelPortrait}
              alt="Processed beauty portrait clone"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover select-none pointer-events-none origin-center"
              style={getFilterStyle(true)}
            />
            {/* Ambient lighting overlays */}
            {settings.preset === 'cyberpunk' && (
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 via-transparent to-pink-500/20 mix-blend-color-dodge pointer-events-none" />
            )}
            {settings.preset === 'glam' && (
              <div className="absolute inset-0 bg-gradient-to-tr from-fuchsia-500/20 via-purple-500/10 to-transparent mix-blend-screen pointer-events-none" />
            )}
            {settings.preset === 'angelic' && (
              <div className="absolute inset-0 bg-gradient-to-b from-amber-300/10 via-pink-400/10 to-transparent mix-blend-color-dodge pointer-events-none" />
            )}
          </div>

          {/* Before/After Horizontal slider controls overlay */}
          {showComparison && (
            <div
              className="absolute inset-y-0 w-1 bg-white flex items-center justify-center cursor-ew-resize pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-6 h-6 rounded-full bg-white text-black border-2 border-zinc-950 flex items-center justify-center text-[8px] font-extrabold shadow-lg">
                ↔
              </div>
            </div>
          )}

          {/* Dynamic Clicked Acne Heal Spots indicators */}
          {clickedBlemishes.map((b) => (
            <div
              key={b.id}
              className="absolute w-6 h-6 -translate-x-1/2 -translate-y-1/2 border border-green-400 bg-emerald-500/30 rounded-full flex items-center justify-center pointer-events-none animate-ping z-30"
              style={{ left: `${b.x}%`, top: `${b.y}%` }}
            >
              <Sparkle size={8} className="text-green-300 fill-green-300" />
            </div>
          ))}

          {/* Label status overlays inside frame */}
          <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur px-2.5 py-1 rounded-xl text-[9px] text-zinc-300 border border-zinc-800 flex items-center gap-1">
            <Sliders size={9} />
            <span>Before & After Active</span>
          </div>

          {acneActive && (
            <div className="absolute top-3 inset-x-3 bg-[#db2777]/90 backdrop-blur-md px-2.5 py-1.5 rounded-xl text-[9px] text-white font-mono tracking-wide text-center uppercase animate-pulse">
              🎯 Tap directly on blemishes to erase!
            </div>
          )}
        </div>

        {/* Slider interactive handle overlays for Comparison Mode */}
        {showComparison && (
          <div className="absolute bottom-1 w-full max-w-[290px] px-4 shrink-0 flex items-center gap-2">
            <span className="text-[9px] font-mono text-zinc-500 shrink-0">RAW</span>
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="flex-1 accent-pink-500 h-1 bg-zinc-800 rounded-lg cursor-ew-resize"
            />
            <span className="text-[9px] font-mono text-zinc-500 shrink-0">GLOW</span>
          </div>
        )}
      </div>

      {/* Control sliders & preset panel (Toggles on Active Tab) */}
      <div id="photo-controls-base" className="bg-[#050505]/95 border-t border-white/10 px-5 pt-3.5 pb-5 space-y-3 relative z-10 shrink-0">
        
        {/* Toggle navigation bar */}
        <div className="flex justify-between items-center gap-2 bg-white/5 p-1 rounded-xl border border-white/10">
          <button
            onClick={() => {
              setActiveTab('presets');
              setAcneActive(false);
            }}
            className={`flex-1 py-2 text-[9px] uppercase font-bold tracking-widest rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'presets' ? 'bg-[#FF00CC] text-white font-black shadow-md' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Sparkles size={11} />
            <span>Beauty Presets</span>
          </button>
          
          <button
            onClick={() => {
              setActiveTab('beauty');
            }}
            className={`flex-1 py-2 text-[9px] uppercase font-bold tracking-widest rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'beauty' ? 'bg-[#FF00CC] text-white font-black shadow-md' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Sliders size={11} />
            <span>Manual Tuning</span>
          </button>
        </div>

        {activeTab === 'presets' ? (
          <div id="presets-scroller" className="space-y-2">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
              {BEAUTY_PRESETS.map((preset) => {
                const isSelected = settings.preset === preset.id;
                const isItemPremium = preset.id !== 'none' && preset.id !== 'cyberpunk';
                return (
                  <button
                    key={preset.id}
                    onClick={() => handlePresetSelect(preset.id)}
                    className={`shrink-0 flex flex-col items-center justify-between p-2 rounded-xl border w-[72px] h-[72px] transition-all duration-300 cursor-pointer ${
                      isSelected 
                        ? 'border-[#FF00CC] bg-[#FF00CC]/15 shadow-sm' 
                        : 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full ${preset.color} flex items-center justify-center`}>
                      {isSelected && <Check size={11} className="text-white drop-shadow font-black" />}
                    </div>
                    <span className="text-[9px] font-bold text-zinc-300 truncate w-full text-center">
                      {preset.label}
                    </span>
                    {isItemPremium && !isPremium && (
                      <span className="text-[7px] text-yellow-400 font-bold tracking-wide scale-90">PRO</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div id="manual-sliders" className="space-y-2.5">
            {/* Skin Smoothing slide */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-zinc-400">
                <span className="flex items-center gap-1 text-zinc-300 font-bold">
                  <Brush size={11} className="text-pink-400" />
                  <span>Skin Smoothing</span>
                </span>
                <span className="font-mono text-zinc-400 font-semibold">{settings.skinSmooth}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.skinSmooth}
                onChange={(e) => setSettings({ ...settings, skinSmooth: Number(e.target.value) })}
                className="w-full accent-pink-500 h-1 bg-zinc-900 rounded-lg cursor-pointer"
              />
            </div>

            {/* Face Glow slide */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-zinc-400">
                <span className="flex items-center gap-1 text-zinc-300 font-bold">
                  <Zap size={11} className="text-yellow-400 animate-pulse" />
                  <span>Ambient Face Glow</span>
                </span>
                <span className="font-mono text-zinc-400 font-semibold">{settings.faceGlow}%</span>
              </div>
              <input
                type="range"
                min="20"
                max="100"
                value={settings.faceGlow}
                onChange={(e) => setSettings({ ...settings, faceGlow: Number(e.target.value) })}
                className="w-full accent-pink-500 h-1 bg-zinc-900 rounded-lg cursor-pointer"
              />
            </div>

            {/* Click-to-Heal Acne Removal trigger and count indicator */}
            <div className="flex justify-between items-center bg-white/5 p-2.5 rounded-xl border border-white/10">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setAcneActive(!acneActive)}
                  className={`px-3 py-1.5 rounded-lg text-[9px] uppercase font-bold tracking-wider transition-all duration-300 cursor-pointer ${
                    acneActive
                      ? 'bg-red-600 text-white font-black animate-pulse shadow-sm'
                      : 'bg-[#050505] text-zinc-400 border border-white/10 hover:text-white'
                  }`}
                >
                  {acneActive ? 'Acne Brush ON' : 'Trigger Acne Brush'}
                </button>
                {settings.acneRemovedCount > 0 && (
                  <span className="text-[10px] text-emerald-400 font-mono font-black animate-bounce">
                    ✨ {settings.acneRemovedCount} HEALED!
                  </span>
                )}
              </div>
              
              <button
                onClick={resetAll}
                className="w-6 h-6 rounded bg-white/5 text-zinc-400 flex items-center justify-center hover:text-white border border-white/10 cursor-pointer"
                title="Reset manual sliders"
              >
                <RotateCcw size={11} />
              </button>
            </div>
          </div>
        )}

        {/* Global toggles - Compare Mode */}
        <div id="compare-row" className="flex justify-between items-center text-xs text-zinc-400 pt-2 border-t border-white/10">
          <button
            onClick={() => setShowComparison(!showComparison)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[9px] tracking-widest font-sans uppercase transition-all duration-300 cursor-pointer ${
              showComparison 
                ? 'bg-[#8A2BE2]/20 border border-purple-500/35 text-purple-300 font-extrabold shadow-sm' 
                : 'text-zinc-400 bg-white/5 border border-white/10 hover:text-white'
            }`}
          >
            <Eye size={12} />
            <span>Before & After Split</span>
          </button>
          
          <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">
            PRO SUBS GET 4K FX
          </span>
        </div>
      </div>
    </div>
  );
}
