/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Smartphone, Battery, Wifi, Signal, Sparkles, RefreshCw, Smartphone as PhoneIcon } from 'lucide-react';

interface DeviceFrameProps {
  children: React.ReactNode;
  activeScreen: string;
  isPremium: boolean;
  onNavigateHome?: () => void;
  onTogglePremium?: () => void;
  currentProcessingMsg?: string | null;
}

export default function DeviceFrame({
  children,
  activeScreen,
  isPremium,
  onNavigateHome,
  onTogglePremium,
  currentProcessingMsg,
}: DeviceFrameProps) {
  const [time, setTime] = useState('09:41');
  const [batteryLevel, setBatteryLevel] = useState(88);
  const [deviceColor, setDeviceColor] = useState<'obsidian' | 'deep_purple' | 'sunset_pink'>('deep_purple');

  useEffect(() => {
    // Current simulated time loop
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      setTime(`${hours}:${minutes} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  const getBorderColor = () => {
    switch (deviceColor) {
      case 'obsidian':
        return 'border-[#151515] bg-[#050505] shadow-[0_0_50px_rgba(0,0,0,0.95)]';
      case 'deep_purple':
        return 'border-[#18021c] bg-[#050505] shadow-[0_0_60px_rgba(255,0,204,0.35)]';
      case 'sunset_pink':
        return 'border-[#220111] bg-[#050505] shadow-[0_0_60px_rgba(0,229,255,0.35)]';
    }
  };

  const getBezelColor = () => {
    switch (deviceColor) {
      case 'obsidian':
        return 'ring-[#26262b]';
      case 'deep_purple':
        return 'ring-[#FF00CC]/80';
      case 'sunset_pink':
        return 'ring-[#00E5FF]/80';
    }
  };

  return (
    <div id="device-wrapper" className="flex flex-col items-center justify-center p-2 relative lg:p-6 select-none animate-fadeIn font-sans">
      {/* Device Color Switcher Accent Bubble */}
      <div id="style-selector" className="absolute -top-1 right-2 lg:right-6 bg-black/95 backdrop-blur-md border border-white/10 rounded-full px-4 py-1.5 text-[8px] tracking-widest text-[#00E5FF] font-black flex items-center gap-2.5 z-10 shadow-lg uppercase">
        <span>Frame Shell:</span>
        <button
          id="theme-obsidian"
          onClick={() => setDeviceColor('obsidian')}
          className={`w-3.5 h-3.5 rounded-full bg-zinc-805 transition-all cursor-pointer ${
            deviceColor === 'obsidian' ? 'ring-2 ring-white scale-110' : 'opacity-40'
          }`}
          title="Obsidian Black"
        />
        <button
          id="theme-purple"
          onClick={() => setDeviceColor('deep_purple')}
          className={`w-3.5 h-3.5 rounded-full bg-[#FF00CC] transition-all cursor-pointer ${
            deviceColor === 'deep_purple' ? 'ring-2 ring-white scale-110' : 'opacity-40'
          }`}
          title="Mystic Amethyst"
        />
        <button
          id="theme-pink"
          onClick={() => setDeviceColor('sunset_pink')}
          className={`w-3.5 h-3.5 rounded-full bg-[#00E5FF] transition-all cursor-pointer ${
            deviceColor === 'sunset_pink' ? 'ring-2 ring-white scale-110' : 'opacity-40'
          }`}
          title="Neon Sunset"
        />
      </div>

      {/* Main Smartphone Shell Container */}
      <div
        id="phone-shell"
        className={`relative w-[385px] h-[790px] border-[12px] rounded-[52px] ${getBorderColor()} ${getBezelColor()} ring-[3px] ring-offset-1 ring-offset-black flex flex-col overflow-hidden transition-all duration-500 ease-out`}
      >
        {/* Anti-Glare reflection overlay effect */}
        <div id="glare-effect" className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent z-40 rounded-[40px]" />

        {/* Dynamic Island / Device Notch overlay */}
        <div id="dynamic-island-anchor" className="absolute top-3 left-1/2 -translate-x-1/2 w-[114px] h-[32px] bg-black rounded-3xl flex items-center justify-center z-50 shadow-inner px-2 overflow-hidden transition-all duration-300 hover:w-[220px]">
          {currentProcessingMsg ? (
            <div id="island-processing" className="flex items-center gap-1 text-[8px] text-[#FF00CC] font-black tracking-widest animate-pulse w-full justify-center uppercase">
              <RefreshCw size={8} className="animate-spin text-[#FF00CC] shrink-0" />
              <span className="truncate max-w-[170px]">{currentProcessingMsg}</span>
            </div>
          ) : (
            <div id="island-status" className="flex items-center justify-between w-full px-2 text-[9px] text-zinc-500 font-bold tracking-wider">
              <div className="w-2.5 h-2.5 rounded-full bg-zinc-900 flex items-center justify-center">
                <div className="w-1.2 h-1.2 rounded-full bg-[#00E5FF] animate-pulse" />
              </div>
              {isPremium ? (
                <div id="island-premium" className="flex items-center gap-0.5 text-[#FF00CC] font-extrabold scale-90 tracking-widest">
                  <Sparkles size={10} className="fill-[#FF00CC] text-[#FF00CC]" />
                  <span>GLAM PRO</span>
                </div>
              ) : (
                <span className="text-zinc-650 text-[8px] font-black uppercase">GLAM BASE</span>
              )}
            </div>
          )}
        </div>

        {/* Hardware buttons visually behind the overlay borders */}
        <div id="btn-volume-up" className="absolute left-[-15px] top-[140px] w-1 h-[50px] bg-zinc-800 rounded-r border-r border-zinc-700 z-10" />
        <div id="btn-volume-down" className="absolute left-[-15px] top-[200px] w-1 h-[50px] bg-zinc-800 rounded-r border-r border-zinc-700 z-10" />
        <div id="btn-power" className="absolute right-[-15px] top-[170px] w-1 h-[70px] bg-zinc-800 rounded-l border-l border-zinc-700 z-10" />

        {/* Dynamic Status Bar - Left side (Time) */}
        <div id="status-bar-wrapper" className="h-[44px] shrink-0 px-7 flex items-end justify-between select-none relative z-40 bg-transparent text-white text-xs font-semibold pb-1.5">
          <div id="status-time" className="flex items-center gap-0.5 select-none font-medium tracking-tight text-[11px] drop-shadow">
            {time}
          </div>

          {/* Dynamic Status Bar - Right side (Signals, Wifi, Battery) */}
          <div id="status-icons" className="flex items-center gap-1.5 text-white drop-shadow">
            <Signal size={12} className="text-zinc-300" />
            <Wifi size={12} className="text-zinc-300" />
            <div className="flex items-center gap-0.5 text-zinc-300 font-mono text-[9px]">
              <span>{batteryLevel}%</span>
              <Battery size={13} className="text-emerald-400 fill-emerald-400/20" />
            </div>
          </div>
        </div>

        {/* Core Mobile Viewport Screen */}
        <div id="mobile-viewport" className="flex-1 overflow-hidden relative bg-black flex flex-col text-white">
          {children}
        </div>

        {/* Simulated iOS Dynamic Home Indicator bar */}
        <div id="home-indicator-area" className="h-[21px] shrink-0 bg-transparent flex justify-center items-center relative z-40 pointer-events-none">
          <div id="home-indicator-pill" className="w-[120px] h-1.5 bg-white/40 rounded-full" />
        </div>
      </div>
    </div>
  );
}
