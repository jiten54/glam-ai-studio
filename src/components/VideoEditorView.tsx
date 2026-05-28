/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  ArrowLeft,
  Check,
  Play,
  Pause,
  Scissors,
  Music,
  Sliders,
  Volume2,
  Tv,
  Film,
  Flame,
  Zap
} from 'lucide-react';
import { ScreenId, VideoEditorSettings, VIDEO_EFFECTS, VIDEO_TRANSITIONS, AUDIO_TRACKS } from '../types';
const modelPortrait = '/src/assets/images/glam_model_portrait_1779946889409.png';
const neonBackdrop = '/src/assets/images/neon_studio_backdrop_1779946915286.png';

interface VideoEditorProps {
  onBack: () => void;
  onSave: (processedSrc: string, settings: any) => void;
  isPremium: boolean;
  onNavigate: (screen: ScreenId) => void;
}

export default function VideoEditorView({
  onBack,
  onSave,
  isPremium,
  onNavigate,
}: VideoEditorProps) {
  const [settings, setSettings] = useState<VideoEditorSettings>({
    trimStart: 15,
    trimEnd: 85,
    effect: 'none',
    transition: 'none',
    audioTrack: 'none',
    speed: 1.0,
  });

  const [activeTab, setActiveTab] = useState<'effects' | 'audio' | 'trim'>('effects');
  const [isPlaying, setIsPlaying] = useState(false);
  const [playProgress, setPlayProgress] = useState(15); // Starts at trimStart
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Equalizer visual bars heights state
  const [eqHeights, setEqHeights] = useState<number[]>([10, 20, 15, 30, 8, 25, 18, 12, 5, 22]);

  // Video playback loop simulation
  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setInterval(() => {
        setPlayProgress((prev) => {
          const next = prev + 1.5 * settings.speed;
          if (next >= settings.trimEnd) {
            return settings.trimStart; // loop back to start cut!
          }
          return next;
        });

        // Loop bounce equalizer heights
        setEqHeights(Array.from({ length: 10 }, () => Math.floor(Math.random() * 35) + 5));
      }, 100);
    } else {
      setEqHeights([5, 5, 5, 5, 5, 5, 5, 5, 5, 5]);
    }

    return () => clearInterval(timer);
  }, [isPlaying, settings.trimStart, settings.trimEnd, settings.speed]);

  const handleEffectSelect = (effectId: string) => {
    const isEffectPremium = effectId !== 'none' && effectId !== 'neon_glow';
    if (isEffectPremium && !isPremium) {
      onNavigate('premium');
      return;
    }
    setSettings((prev) => ({ ...prev, effect: effectId as any }));
  };

  const handleAudioSelect = (audioId: string) => {
    if (audioId !== 'none' && !isPremium && audioId !== 'synth_wave') {
      onNavigate('premium');
      return;
    }
    setSettings((prev) => ({ ...prev, audioTrack: audioId }));
  };

  const handleSaveVideo = () => {
    setIsProcessing(true);
    // simulated API call to FFmpeg processing / replicate
    setTimeout(() => {
      setIsProcessing(false);
      onSave(modelPortrait, { video: settings });
    }, 2000);
  };

  const getOverlayEffectStyle = () => {
    switch (settings.effect) {
      case 'neon_glow':
        return 'border-[6px] border-pink-500 shadow-[inset_0_0_40px_rgba(239,68,68,0.7)] animate-pulse';
      case 'cyber_heart':
        return 'border-[6px] border-purple-500 shadow-[inset_0_0_40px_rgba(168,85,247,0.7)] brightness-110 hue-rotate-15';
      case 'retro_film':
        return 'contrast-125 sepia(30%) brightness-95 grain-overlay';
      case 'starburst':
        return 'brightness-125 contrast-110 shadow-[inset_0_0_50px_rgba(59,130,246,0.6)] animate-pulse';
      default:
        return '';
    }
  };

  return (
    <div id="video-editor-viewport" className="absolute inset-0 bg-[#050505] flex flex-col justify-between overflow-hidden font-sans">
      
      {/* Header Row */}
      <div id="video-header" className="px-5 pt-3 pb-1.5 flex justify-between items-center bg-[#050505] shrink-0 border-b border-white/10 z-10">
        <button
          id="btn-video-back"
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 active:scale-95 transition-transform cursor-pointer"
        >
          <ArrowLeft size={14} />
        </button>
        <span className="text-[10px] font-black text-[#00E5FF] tracking-[0.2em] uppercase">
          AI Video Glow
        </span>
        <button
          id="btn-video-export"
          onClick={handleSaveVideo}
          className="px-3.5 py-1.5 bg-[#FF00CC] hover:bg-[#FF00CC]/90 rounded-xl text-[10px] font-black text-white active:scale-95 transition-transform shadow-[0_4px_12px_rgba(255,0,204,0.3)] cursor-pointer tracking-widest uppercase"
        >
          EXPORT
        </button>
      </div>

      {/* Main Video Viewport Stage */}
      <div id="video-stage-wrapper" className="flex-1 relative bg-[#050505] flex flex-col items-center justify-center p-3 select-none overflow-hidden">
        
        {/* Mock Export Processing Overlay */}
        {isProcessing && (
          <div id="video-loading" className="absolute inset-0 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center z-50 text-center p-5 font-sans">
            <div className="relative w-16 h-16 flex items-center justify-center mb-4">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#FF00CC] via-[#8A2BE2] to-[#00E5FF] rounded-full blur-[10px] opacity-70 animate-pulse" />
              <div className="absolute inset-0 border-2 border-t-[#FF00CC] border-r-white border-b-transparent border-l-transparent rounded-full animate-spin" />
              <Film className="text-[#FF00CC] animate-pulse" size={24} />
            </div>
            <h4 className="text-sm font-black text-white tracking-widest animate-pulse uppercase italic">
              FFMPEG PIPELINE ASSEMBLING...
            </h4>
            <div className="w-[180px] h-1.5 bg-zinc-950 rounded-full mt-2.5 overflow-hidden border border-white/10 p-[1px]">
              <div className="h-full rounded-full bg-gradient-to-r from-[#FF00CC] to-[#8A2BE2] animate-pulse w-4/5" />
            </div>
            <p className="text-[9px] text-zinc-400 mt-2 font-mono uppercase tracking-widest font-bold">
              Rendering audio mux • Embedding overlay frame 1.05x rate
            </p>
          </div>
        )}

        {/* Video Canvas Phone */}
        <div id="video-canvas-stage" className="relative w-full max-w-[275px] h-[330px] rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-zinc-950 flex items-center justify-center">
          
          {/* Dynamic Video background layer */}
          <div className="absolute inset-0">
            {/* Displaying moving backdrops to simulate video playing back */}
            <img
              src={isPlaying ? neonBackdrop : modelPortrait}
              alt="Video dynamic viewport scene"
              referrerPolicy="no-referrer"
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                isPlaying ? 'scale-105 rotate-1 animate-pulse' : 'scale-100'
              }`}
            />
            
            {/* Glow light leak styling */}
            {settings.transition === 'light_leak' && isPlaying && (
              <div className="absolute inset-0 bg-amber-500/20 mix-blend-color-dodge animate-pulse" />
            )}
            {settings.transition === 'blur_fade' && isPlaying && (
              <div className="absolute inset-0 bg-zinc-900/40 backdrop-blur-[2px]" />
            )}
          </div>

          {/* AI Effect overlay border frame */}
          <div className={`absolute inset-0 pointer-events-none transition-all duration-300 ${getOverlayEffectStyle()}`} />

          {/* Interactive Equalizer Overlay if audioTrack chosen */}
          {settings.audioTrack !== 'none' && (
            <div className="absolute bottom-3 left-3 right-3 bg-black/60 backdrop-blur border border-zinc-800 rounded-xl p-2 flex items-center justify-between z-30 animate-fadeIn">
              <div className="flex items-center gap-1.5 text-pink-300">
                <Volume2 size={11} className="animate-bounce" />
                <span className="text-[8.5px] font-mono font-semibold truncate max-w-[120px]">
                  {AUDIO_TRACKS.find((a) => a.id === settings.audioTrack)?.label}
                </span>
              </div>
              <div className="flex items-end gap-0.5 h-6">
                {eqHeights.map((h, i) => (
                  <div
                    key={i}
                    className="w-[2px] bg-gradient-to-t from-pink-500 to-purple-400 rounded-full transition-all duration-100"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Screen Flash Transition trigger */}
          {settings.transition !== 'none' && isPlaying && (
            <div className="absolute top-3 right-3 bg-purple-900/80 border border-purple-500/30 px-2.5 py-1 rounded-lg text-[8.5px] text-purple-300 font-mono flex items-center gap-1 animate-pulse">
              <Zap size={9} className="fill-purple-300" />
              <span>TRANSITION READY</span>
            </div>
          )}

          {/* Center Play Button Overlay */}
          <button
            id="btn-video-playback-toggle"
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 rounded-full bg-black/55 backdrop-blur border border-white/20 flex items-center justify-center text-white active:scale-90 transition-transform hover:scale-105 hover:bg-black/75 z-20"
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} className="translate-x-[1.5px]" />}
          </button>
        </div>

        {/* Video progress duration tracking */}
        <div className="w-full max-w-[275px] mt-2 flex justify-between items-center text-[9px] font-mono text-zinc-500 font-bold uppercase tracking-wider">
          <span>0:{String(Math.floor(playProgress / 10)).padStart(2, '0')}</span>
          <span className="text-[#FF00CC]">SPEED: {settings.speed}x</span>
          <span>0:{String(Math.floor(settings.trimEnd / 10)).padStart(2, '0')}</span>
        </div>
      </div>

      {/* Editor footer controls */}
      <div id="video-controls-base" className="bg-[#050505]/95 border-t border-white/10 px-5 pt-3.5 pb-5 space-y-3 shrink-0 relative z-10">
        
        {/* Tri-tab navigation slider */}
        <div className="flex justify-between items-center gap-1.5 bg-white/5 p-1 rounded-xl border border-white/10 font-sans">
          <button
            onClick={() => setActiveTab('effects')}
            className={`flex-1 py-2 text-[9px] uppercase font-bold tracking-widest rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'effects' ? 'bg-[#FF00CC] text-white font-black shadow-md' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Tv size={11} />
            <span>AI Effects</span>
          </button>

          <button
            onClick={() => setActiveTab('audio')}
            className={`flex-1 py-2 text-[9px] uppercase font-bold tracking-widest rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'audio' ? 'bg-[#FF00CC] text-white font-black shadow-md' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Music size={11} />
            <span>Audio</span>
          </button>

          <button
            onClick={() => setActiveTab('trim')}
            className={`flex-1 py-2 text-[9px] uppercase font-bold tracking-widest rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'trim' ? 'bg-[#FF00CC] text-white font-black shadow-md' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Scissors size={11} />
            <span>Trimmer</span>
          </button>
        </div>

        {/* Tab content screens */}
        {activeTab === 'effects' && (
          <div id="video-effects-drawer" className="space-y-2">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-0.5">
              {VIDEO_EFFECTS.map((eff) => {
                const isSelected = settings.effect === eff.id;
                const isEffPremium = eff.id !== 'none' && eff.id !== 'neon_glow';

                return (
                  <button
                    key={eff.id}
                    onClick={() => handleEffectSelect(eff.id)}
                    className={`shrink-0 flex flex-col items-center justify-between p-1.5 rounded-xl border w-[68px] h-[68px] transition-all relative cursor-pointer ${
                      isSelected
                        ? 'border-[#FF00CC] bg-[#FF00CC]/15 shadow-sm'
                        : 'border-white/10 bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded ${eff.previewClass} flex items-center justify-center`} />
                    <span className="text-[8.5px] font-bold text-zinc-300 truncate w-full text-center">
                      {eff.label}
                    </span>
                    {isEffPremium && !isPremium && (
                      <div className="absolute top-0 right-0 p-0.5 bg-[#FF00CC] text-white rounded-bl text-[6px] font-black scale-90 tracking-widest leading-none">
                        PRO
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'audio' && (
          <div id="video-audio-drawer" className="space-y-2">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-0.5">
              {AUDIO_TRACKS.map((aud) => {
                const isSelected = settings.audioTrack === aud.id;
                const isAudPremium = aud.id !== 'none' && aud.id !== 'synth_wave';

                return (
                  <button
                    key={aud.id}
                    onClick={() => handleAudioSelect(aud.id)}
                    className={`shrink-0 flex flex-col items-center justify-center p-2 rounded-xl border w-[85px] h-[64px] transition-all relative cursor-pointer ${
                      isSelected
                        ? 'border-[#FF00CC] bg-[#FF00CC]/15 shadow-sm'
                        : 'border-white/10 bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <Music size={12} className={isSelected ? 'text-[#FF00CC]' : 'text-zinc-500'} />
                    <span className="text-[8.5px] font-bold text-zinc-300 truncate w-full text-center mt-1">
                      {aud.label}
                    </span>
                    {isAudPremium && !isPremium && (
                      <div className="absolute top-0 right-0 p-0.5 bg-[#FF00CC] text-white rounded-bl text-[6px] font-black scale-90 tracking-widest leading-none">
                        PRO
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'trim' && (
          <div id="video-trim-drawer" className="space-y-3 p-1">
            {/* Double slider trim simulation */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[9px] font-mono text-zinc-400 font-bold">
                <span>CUT START: {settings.trimStart}%</span>
                <span>CUT END: {settings.trimEnd}%</span>
              </div>
              <div className="relative h-6 bg-zinc-950 border border-zinc-900 rounded-lg flex items-center px-1 overflow-hidden">
                <div
                  className="absolute top-0 bottom-0 bg-pink-500/20 border-x border-pink-500 z-10"
                  style={{ left: `${settings.trimStart}%`, right: `${100 - settings.trimEnd}%` }}
                />
                
                {/* Trim filmstrip thumbnails simulation */}
                <div className="flex-1 grid grid-cols-5 gap-0.5 opacity-40 h-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="bg-zinc-800 rounded h-full" />
                  ))}
                </div>
              </div>
              {/* Range inputs for trim controls */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-[8px] font-mono text-zinc-500">Trim Handle Start</span>
                  <input
                    type="range"
                    min="0"
                    max="45"
                    value={settings.trimStart}
                    onChange={(e) => setSettings({ ...settings, trimStart: Number(e.target.value) })}
                    className="w-full accent-pink-500 h-1 bg-zinc-900 rounded-lg"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[8px] font-mono text-zinc-500">Trim Handle End</span>
                  <input
                    type="range"
                    min="55"
                    max="100"
                    value={settings.trimEnd}
                    onChange={(e) => setSettings({ ...settings, trimEnd: Number(e.target.value) })}
                    className="w-full accent-pink-500 h-1 bg-zinc-900 rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Speed adjustment indicators */}
        <div className="flex justify-between items-center text-xs text-zinc-400 pt-1.5 border-t border-zinc-900">
          <div className="flex gap-1.5 bg-zinc-950 border border-zinc-900 p-0.5 rounded-lg">
            {[0.5, 1.0, 1.5, 2.0].map((sp) => (
              <button
                key={sp}
                onClick={() => setSettings({ ...settings, speed: sp })}
                className={`px-2 py-0.5 text-[8.5px] font-mono rounded-md font-bold ${
                  settings.speed === sp ? 'bg-[#ff007f] text-white' : 'text-zinc-500 hover:text-white'
                }`}
              >
                {sp}x
              </button>
            ))}
          </div>

          <span className="text-[8.5px] font-mono text-zinc-500 flex items-center gap-1">
            <Sliders size={11} />
            <span>FFMPEG Kit Audio Mux</span>
          </span>
        </div>

      </div>
    </div>
  );
}
