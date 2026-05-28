/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Sparkles, Zap, ArrowRight, Music, Volume2 } from 'lucide-react';

interface SplashViewProps {
  onComplete: () => void;
}

export default function SplashView({ onComplete }: SplashViewProps) {
  const [loadedPercent, setLoadedPercent] = useState(0);
  const [showButton, setShowButton] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    // Elegant incremental progress loader
    const duration = 2500; // 2.5 seconds
    const intervalTime = 30;
    const step = 100 / (duration / intervalTime);
    
    const timer = setInterval(() => {
      setLoadedPercent((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          setShowButton(true);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <div id="splash-container" className="absolute inset-0 bg-[#07020d] flex flex-col justify-between p-6 items-center overflow-hidden relative">
      {/* Background radial atmosphere glow circles */}
      <div id="bg-glow-pink" className="absolute top-1/4 -left-20 w-80 h-80 bg-pink-600/20 rounded-full blur-[80px] pointer-events-none animate-pulse" />
      <div id="bg-glow-purple" className="absolute bottom-1/4 -right-20 w-80 h-80 bg-purple-700/20 rounded-full blur-[90px] pointer-events-none animate-pulse duration-4000" />
      
      {/* Sound toggle floating button */}
      <div id="audio-toggle-wrapper" className="w-full flex justify-end pt-4 relative z-20">
        <button
          id="btn-toggle-sound"
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={`px-3 py-1.5 rounded-full border text-[10px] flex items-center gap-1.5 transition-all duration-300 ${
            soundEnabled 
              ? 'bg-pink-500/20 border-pink-400 text-pink-300' 
              : 'bg-zinc-900/60 border-zinc-800 text-zinc-500'
          }`}
        >
          {soundEnabled ? <Volume2 size={11} className="animate-bounce" /> : <Music size={11} />}
          <span>{soundEnabled ? 'Hype Audio On' : 'Tap for Sound'}</span>
        </button>
      </div>

      {/* Center Branded Section */}
      <div id="brand-center" className="flex-1 flex flex-col items-center justify-center relative z-10 select-none">
        
        {/* Glow pulsing ring behind emblem */}
        <div id="logo-radar" className="relative w-28 h-28 flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#FF00CC] via-[#8A2BE2] to-[#00E5FF] rounded-[32px] blur-md opacity-70 animate-pulse" />
          <div className="absolute -inset-1.5 bg-gradient-to-tr from-[#FF00CC] via-[#8A2BE2] to-[#00E5FF] rounded-[36px] opacity-35 animate-spin duration-10000" />
          
          {/* Main Glass Emblem */}
          <div id="logo-glass" className="w-24 h-24 bg-[#050505]/80 backdrop-blur-xl rounded-[30px] border border-white/10 flex flex-col items-center justify-center shadow-2xl relative">
            <Sparkles className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF00CC] to-[#00E5FF] w-12 h-12 animate-pulse" size={44} />
            <div className="absolute -bottom-1 px-3 py-0.5 bg-gradient-to-r from-[#FF00CC] to-[#8A2BE2] rounded-full text-[8px] font-mono tracking-widest text-white font-black uppercase shadow-md">
              PRO 2.0
            </div>
          </div>
        </div>

        {/* Brand Text Header */}
        <div id="brand-text" className="text-center mt-6">
          <h1 className="text-4xl font-black italic tracking-tighter uppercase leading-none bg-gradient-to-r from-[#FF00CC] via-[#8A2BE2] to-[#00E5FF] bg-clip-text text-transparent">
            GLAM AI
          </h1>
          <p className="text-[10px] font-bold text-zinc-500 tracking-[0.4em] font-mono uppercase mt-1">
            Visual Studio
          </p>
          <p className="text-xs text-zinc-400 mt-3 max-w-[240px] leading-relaxed select-none">
            Unleash visual brilliance with instant AI filters and glowing studio backdrops.
          </p>
        </div>
      </div>

      {/* Bottom Progress & Welcome Entry Trigger */}
      <div id="welcome-action-bottom" className="w-full max-w-xs flex flex-col items-center pb-8 relative z-10">
        {!showButton ? (
          <div id="loading-meter" className="w-full space-y-2">
            <div id="tracking-stats" className="flex justify-between text-[10px] text-zinc-500 font-mono">
              <span className="font-bold tracking-widest animate-pulse">LOADING CODES...</span>
              <span>{Math.round(loadedPercent)}%</span>
            </div>
            {/* Glossy gradient progress bar */}
            <div id="progress-container" className="h-1.5 w-full bg-zinc-950 rounded-full overflow-hidden p-[1px] border border-zinc-900">
              <div
                id="progress-fill"
                className="h-full rounded-full bg-gradient-to-r from-[#FF00CC] via-[#8A2BE2] to-[#00E5FF] transition-all duration-75 relative"
                style={{ width: `${loadedPercent}%` }}
              >
                <div className="absolute right-0 top-0 bottom-0 w-2 bg-white blur-[1px] opacity-80" />
              </div>
            </div>
          </div>
        ) : (
          <button
            id="btn-start"
            onClick={onComplete}
            className="w-full group bg-[#FF00CC] hover:bg-[#FF00CC]/90 text-white font-black py-4 px-6 rounded-2xl shadow-[0_4px_25px_rgba(255,0,204,0.3)] flex items-center justify-between transition-all duration-300 hover:scale-[1.02] active:scale-95 text-xs tracking-widest uppercase cursor-pointer"
          >
            <span>GET GLOWING NOW</span>
            <div className="w-7 h-7 bg-white/20 rounded-xl flex items-center justify-center shrink-0 group-hover:translate-x-1 transition-transform">
              <ArrowRight size={14} className="text-white" />
            </div>
          </button>
        )}

        {/* Disclaimer signature line matching "Anti-AI-Slop" policy - humbler representation */}
        <div id="app-credit" className="text-[9px] text-zinc-600 font-mono mt-4 font-medium tracking-wider">
          v2.4.0 • HACKATHON EDITION
        </div>
      </div>
    </div>
  );
}
