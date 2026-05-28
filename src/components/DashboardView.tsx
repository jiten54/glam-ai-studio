/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Sparkles,
  Zap,
  Flame,
  User,
  Image as ImageIcon,
  Video as VideoIcon,
  Palette,
  Clock,
  ChevronRight,
  TrendingUp,
  Sliders,
  Play
} from 'lucide-react';
import { ScreenId } from '../types';
const glamPortrait = '/src/assets/images/glam_model_portrait_1779946889409.png';

interface DashboardViewProps {
  onNavigate: (screen: ScreenId) => void;
  isPremium: boolean;
  onNavigateHome: () => void;
  savedCount: number;
}

const DISCOVER_FEED = [
  {
    id: 'f1',
    user: '@charli_glow',
    likes: '48.9K',
    title: 'Aura Glow V4 Preset',
    effectName: 'Angelic Glow',
    imgUrl: glamPortrait,
  },
  {
    id: 'f2',
    user: '@cyberist_ae',
    likes: '104.2K',
    title: 'Tokyo Cyber Synthwave',
    effectName: 'Neon Cyber',
    imgUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'f3',
    user: '@minimal_chic',
    likes: '23.1K',
    title: 'Warm Studio Portrait',
    effectName: 'None (Natural)',
    imgUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
  },
];

export default function DashboardView({
  onNavigate,
  isPremium,
  onNavigateHome,
  savedCount,
}: DashboardViewProps) {
  const [activeCategoryTab, setActiveCategoryTab] = useState<'trends' | 'presets'>('trends');

  return (
    <div id="dashboard-container" className="flex-1 bg-[#050505] flex flex-col overflow-y-auto scrollbar-hide select-none font-sans">
      
      {/* Top Profile & Welcome Greeting */}
      <div id="dash-top-header" className="px-5 pt-4 pb-2 flex justify-between items-center bg-gradient-to-b from-[#FF00CC]/15 to-transparent shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#FF00CC] to-[#8A2BE2] p-[1.5px]">
            <div className="w-full h-full bg-[#050505] rounded-full flex items-center justify-center">
              <User size={16} className="text-zinc-300" />
            </div>
          </div>
          <div>
            <h3 className="text-sm font-black text-white flex items-center gap-1 uppercase italic tracking-tight">
              <span>PRO NODE ACTIVE</span>
              <span className="text-xs">👋</span>
            </h3>
            <p className="text-[9px] text-[#FF00CC] font-mono font-bold flex items-center gap-1 select-none tracking-widest uppercase">
              <Flame size={10} className="fill-[#FF00CC] text-[#FF00CC] animate-pulse" />
              <span>5 DAY STREAK</span>
            </p>
          </div>
        </div>

        {/* Pro Banner Button or Diamond Header Accent */}
        <button
          id="btn-dash-upgrade"
          onClick={() => onNavigate('premium')}
          className={`px-3 py-1.5 rounded-xl text-[9px] font-black tracking-widest uppercase flex items-center gap-1 border transition-all duration-300 cursor-pointer ${
            isPremium
              ? 'bg-[#00E5FF]/10 border-[#00E5FF]/40 text-[#00E5FF]'
              : 'bg-gradient-to-r from-[#FF00CC] to-[#8A2BE2] border-none text-white shadow-[0_4px_12px_rgba(255,0,204,0.4)] hover:scale-[1.03]'
          }`}
        >
          <Sparkles size={11} className={isPremium ? 'text-[#00E5FF]' : 'text-white animate-spin duration-3000'} />
          <span>{isPremium ? 'PRO ACTIVE' : 'GO PREMIUM'}</span>
        </button>
      </div>

      {/* Main Core Editor Quick Actions Grid */}
      <div id="dash-quick-actions" className="px-5 py-4 shrink-0">
        <h4 className="text-[10px] font-black tracking-[0.25em] text-[#FF00CC] uppercase mb-2">
          AI Creation Tools
        </h4>
        
        {/* Tri-Column Launchers for Photo, Video & Background Removal */}
        <div className="grid grid-cols-3 gap-2.5">
          <button
            id="tool-photo"
            onClick={() => onNavigate('photo_editor')}
            className="bg-white/5 hover:bg-[#FF00CC]/5 border border-white/10 hover:border-[#FF00CC]/35 rounded-2xl p-3 flex flex-col items-center text-center transition-all duration-300 group hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#FF00CC]/10 border border-[#FF00CC]/20 flex items-center justify-center text-[#FF00CC] mb-2 group-hover:scale-110 transition-transform">
              <ImageIcon size={18} />
            </div>
            <span className="text-[11px] font-black tracking-tight text-white uppercase italic">AI Beauty</span>
            <span className="text-[7px] text-zinc-500 font-mono mt-1 tracking-wider">PORTRAIT FX</span>
          </button>

          <button
            id="tool-video"
            onClick={() => onNavigate('video_editor')}
            className="bg-white/5 hover:bg-[#8A2BE2]/5 border border-white/10 hover:border-[#8A2BE2]/35 rounded-2xl p-3 flex flex-col items-center text-center transition-all duration-300 group hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#8A2BE2]/10 border border-[#8A2BE2]/20 flex items-center justify-center text-[#8A2BE2] mb-2 group-hover:scale-110 transition-transform">
              <VideoIcon size={18} />
            </div>
            <span className="text-[11px] font-black tracking-tight text-white uppercase italic">Video Glow</span>
            <span className="text-[7px] text-zinc-500 font-mono mt-1 tracking-wider">TRIM & FX</span>
          </button>

          <button
            id="tool-bg-remover"
            onClick={() => onNavigate('bg_remover')}
            className="bg-white/5 hover:bg-[#00E5FF]/5 border border-white/10 hover:border-[#00E5FF]/35 rounded-2xl p-3 flex flex-col items-center text-center transition-all duration-300 group hover:-translate-y-0.5 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/20 flex items-center justify-center text-[#00E5FF] mb-2 group-hover:scale-110 transition-transform">
              <Palette size={18} />
            </div>
            <span className="text-[11px] font-black tracking-tight text-white uppercase italic">BG REMOVER</span>
            <span className="text-[7px] text-zinc-500 font-mono mt-1 tracking-wider">SWAP MATTE</span>
          </button>
        </div>
      </div>

      {/* Mini Banner Option: History & Saved exports indicator */}
      <div id="dash-history-banner" className="px-5 py-1 justify-between items-center flex shrink-0">
        <button
          id="btn-goto-gallery"
          onClick={() => onNavigate('gallery')}
          className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-zinc-300 flex justify-between items-center text-[9px] font-mono hover:text-white hover:border-white/25 transition-all cursor-pointer font-bold tracking-widest uppercase"
        >
          <div className="flex items-center gap-2">
            <Clock size={13} className="text-[#00E5FF]" />
            <span>MY EDITING ARCHIVE</span>
          </div>
          <div className="flex items-center gap-1 text-[#FF00CC] font-black">
            <span>{savedCount} SAVED</span>
            <ChevronRight size={12} />
          </div>
        </button>
      </div>

      {/* discover layout styled as a TikTok scrollable feed matching the guidelines */}
      <div id="dash-feed-block" className="flex-1 px-5 py-4 pb-8">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <TrendingUp size={14} className="text-[#FF00CC]" />
            <h4 className="text-xs font-black tracking-tight text-white uppercase">
              Trending Reels & Presets
            </h4>
          </div>
          <div className="flex gap-1 bg-white/5 p-0.5 rounded-lg border border-white/5">
            <button
              onClick={() => setActiveCategoryTab('trends')}
              className={`px-3 py-1 text-[8.5px] font-mono font-bold rounded uppercase tracking-wider transition-all cursor-pointer ${
                activeCategoryTab === 'trends' ? 'bg-[#FF00CC] text-white font-black' : 'text-zinc-500'
              }`}
            >
              Feed
            </button>
            <button
              onClick={() => setActiveCategoryTab('presets')}
              className={`px-3 py-1 text-[8.5px] font-mono font-bold rounded uppercase tracking-wider transition-all cursor-pointer ${
                activeCategoryTab === 'presets' ? 'bg-[#FF00CC] text-white font-black' : 'text-zinc-500'
              }`}
            >
              Templates
            </button>
          </div>
        </div>

        {activeCategoryTab === 'trends' ? (
          <div id="tiktok-feed" className="space-y-3.5">
            {DISCOVER_FEED.map((feed) => (
              <div
                key={feed.id}
                className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-lg group relative"
              >
                {/* Simulated vertical TikTok-style image aspect ratios */}
                <div className="w-full h-48 bg-zinc-950 relative overflow-hidden">
                  <img
                    src={feed.imgUrl}
                    alt={feed.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-80"
                  />
                  {/* Neon vignette edges for mood first aesthetics */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#FF00CC]/10 via-transparent to-[#8A2BE2]/10" />

                  {/* Play Video Simulated Overlay tag */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play size={14} className="text-white fill-white translate-x-[1px]" />
                  </div>

                  {/* Bottom TikTok Style Title Overlays */}
                  <div className="absolute bottom-2.5 left-3 right-3 text-left">
                    <span className="text-[11px] font-extrabold text-[#fecdd3] tracking-wide">
                      {feed.user}
                    </span>
                    <h5 className="text-[11px] text-white font-medium truncate">
                      {feed.title}
                    </h5>
                    <div className="flex items-center gap-1 px-1.5 py-0.5 w-max bg-black/50 border border-fuchsia-500/40 rounded-full mt-1">
                      <Sparkles size={7} className="text-fuchsia-400" />
                      <span className="text-[7.5px] font-mono text-fuchsia-300 font-semibold">{feed.effectName} filter</span>
                    </div>
                  </div>

                  {/* Top Quality tag */}
                  <div className="absolute top-2 left-2.5 bg-black/60 backdrop-blur border border-zinc-800 text-zinc-300 px-2 py-0.5 rounded-md text-[8px] font-semibold flex items-center gap-1.5">
                    <Sliders size={8} />
                    <span>USE TEMPLATE</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div id="templates-grid" className="grid grid-cols-2 gap-2.5">
            {[
              { id: 't1', title: 'Cyberpunk Glow', ratio: '9:16', used: '4.1k edits' },
              { id: 't2', title: 'Glow Studio Smooth', ratio: '9:16', used: '8.8k edits' },
              { id: 't3', title: 'Neon Frame Slider', ratio: '4:5', used: '1.2k edits' },
              { id: 't4', title: 'Liquid Holographic', ratio: '9:16', used: '12k edits' },
            ].map((t) => (
              <div
                key={t.id}
                className="bg-zinc-950 border border-zinc-900 rounded-xl p-3 flex flex-col justify-between h-[120px] hover:border-purple-500/40 hover:bg-[#0e041d] transition-all cursor-pointer"
              >
                <div>
                  <span className="text-[8px] font-mono bg-zinc-900 border border-zinc-800 text-pink-400 px-1.5 py-0.5 rounded-full">
                    {t.ratio} ratio
                  </span>
                  <h5 className="text-[11px] font-bold text-zinc-100 mt-2">{t.title}</h5>
                </div>
                <div className="flex justify-between items-center text-[8.5px] font-mono text-zinc-500">
                  <span>{t.used}</span>
                  <span className="text-pink-400">Apply ▶</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
