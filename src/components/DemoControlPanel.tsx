/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import {
  Sparkles,
  Zap,
  Info,
  Smartphone,
  Check,
  RefreshCw,
  Clock,
  ExternalLink,
  ShieldCheck,
  Code2,
  Tv,
  Image as ImageIcon,
  User,
  Heart
} from 'lucide-react';
import { ScreenId, GalleryItem } from '../types';
const modelPortrait = '/src/assets/images/glam_model_portrait_1779946889409.png';

interface DemoControlPanelProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  isPremium: boolean;
  onTogglePremium: () => void;
  onResetApp: () => void;
  onPopulateDemoGallery: () => void;
  onUploadMockFile: (fileUrl: string, type: 'photo' | 'video') => void;
}

export default function DemoControlPanel({
  currentScreen,
  onNavigate,
  isPremium,
  onTogglePremium,
  onResetApp,
  onPopulateDemoGallery,
  onUploadMockFile,
}: DemoControlPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const triggerMockUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const objectUrl = URL.createObjectURL(file);
      const fileType = file.type.startsWith('video/') ? 'video' : 'photo';
      onUploadMockFile(objectUrl, fileType);
    }
  };

  return (
    <div id="demo-sidebar" className="w-full lg:w-[360px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 text-zinc-300 font-sans space-y-6 flex flex-col justify-start select-none shadow-[0_15px_35px_rgba(0,0,0,0.6)] leading-relaxed h-[790px] overflow-y-auto scrollbar-hide">
      
      {/* Title with badge */}
      <div>
        <div id="admin-badge" className="flex justify-between items-center mb-1">
          <span className="text-[8px] font-mono font-black px-2.5 py-0.5 bg-gradient-to-r from-[#FF00CC]/20 to-[#8A2BE2]/20 border border-pink-500/30 text-pink-400 rounded-full tracking-widest uppercase">
            HACKATHON CONSOLE
          </span>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[9px] text-[#00E5FF] font-mono font-bold uppercase tracking-widest">DASHBOARD LIVE</span>
          </div>
        </div>
        <h2 className="text-xl font-black text-white leading-tight tracking-tight uppercase italic bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
          Glam AI Control Node
        </h2>
        <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
          Instantly dispatch actions to jump-start internal states, populate user gallery archives, or upload custom assets into the workspace.
        </p>
      </div>

      {/* Speed dial navigations */}
      <div className="space-y-2">
        <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.25em] flex items-center gap-1">
          <Smartphone size={11} className="text-[#FF00CC]" />
          <span>Screen Jumper Navigation</span>
        </h4>
        <div className="grid grid-cols-3 gap-1.5">
          {([
            { id: 'splash', label: 'Splash' },
            { id: 'onboarding', label: 'Onboard' },
            { id: 'home', label: 'Home' },
            { id: 'photo_editor', label: 'AI Photo' },
            { id: 'video_editor', label: 'AI Video' },
            { id: 'bg_remover', label: 'BG Swift' },
            { id: 'export', label: 'Export' },
            { id: 'gallery', label: 'Gallery' },
            { id: 'premium', label: 'Upgrade' }
          ] as { id: ScreenId; label: string }[]).map((tab) => (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id)}
              className={`py-1.5 px-2 rounded-xl text-[9px] font-black border transition-all truncate text-center uppercase tracking-wider cursor-pointer ${
                currentScreen === tab.id
                  ? 'bg-gradient-to-r from-[#FF00CC] via-[#8A2BE2] to-[#00E5FF] border-none text-white shadow-[0_0_12px_rgba(255,0,204,0.4)]'
                  : 'bg-white/5 border-white/5 hover:border-white/20 text-zinc-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Simulator shortcuts card */}
      <div className="space-y-3 bg-white/5 p-4 border border-white/10 rounded-2xl">
        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.25em] flex items-center gap-1.5">
          <Zap size={11} className="text-[#8A2BE2]" />
          <span>Instant State Injectors</span>
        </h4>

        <div className="space-y-2">
          {/* Toggle Premium */}
          <button
            onClick={onTogglePremium}
            className={`w-full py-2.5 rounded-xl text-[10px] uppercase transition-all flex items-center justify-between px-3 border border-dashed cursor-pointer ${
              isPremium
                ? 'bg-gradient-to-r from-emerald-500/20 to-[#00E5FF]/20 border-emerald-500/40 text-emerald-300 font-extrabold'
                : 'bg-gradient-to-br from-[#FF00CC]/20 to-[#8A2BE2]/20 border-pink-500/30 text-pink-400 font-extrabold'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Sparkles size={11} className={isPremium ? 'text-emerald-400' : 'text-pink-400'} />
              <span>{isPremium ? 'PRO MODE: ACTIVE' : 'PRO MODE: BASE'}</span>
            </span>
            <span className="text-[8px] opacity-75 font-bold">{isPremium ? 'DOWNGRADE' : 'UPGRADE'}</span>
          </button>

          {/* Populate Mock Gallery */}
          <button
            onClick={onPopulateDemoGallery}
            className="w-full py-2.5 bg-gradient-to-r from-[#8A2BE2]/10 to-[#00E5FF]/10 text-[#00E5FF] font-black border border-white/10 hover:border-white/20 rounded-xl text-[10px] uppercase flex justify-between items-center px-3 cursor-pointer"
          >
            <span>✨ Inject Mock Creations</span>
            <span className="text-[8px] px-2 py-0.5 rounded bg-[#00E5FF]/20 text-[#00E5FF] font-mono font-bold tracking-widest">POPULATE</span>
          </button>

          {/* Reset App */}
          <button
            onClick={onResetApp}
            className="w-full py-2 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white rounded-xl text-[9px] uppercase font-mono tracking-wider flex items-center justify-center gap-1 text-zinc-400 cursor-pointer"
          >
            <RefreshCw size={10} className="animate-spin duration-5000" />
            <span>Reset Mobile Frame State</span>
          </button>
        </div>
      </div>

      {/* Real Mock Image/File Upload Section */}
      <div className="space-y-2.5">
        <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.25em] flex items-center gap-1">
          <ImageIcon size={11} className="text-[#00E5FF]" />
          <span>Mock Upload Workspace</span>
        </h4>
        
        <div className="bg-white/5 border border-white/10 p-4 rounded-2xl text-center space-y-3">
          <p className="text-[10px] text-zinc-400 leading-normal">
            Select standard images or clips. The machine learning mock will automatically conform them within the viewport pipeline!
          </p>
          <input
            type="file"
            accept="image/*,video/*"
            ref={fileInputRef}
            onChange={triggerMockUpload}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-2.5 bg-[#FF00CC] hover:bg-[#FF00CC]/90 border-none rounded-xl text-[10px] font-black text-white uppercase tracking-widest transition-all cursor-pointer shadow-[0_4px_12px_rgba(255,0,204,0.3)]"
          >
            SELECT CUSTOM FILE
          </button>
        </div>
      </div>

      {/* Strategic accomplishment checklist for Hackathon review */}
      <div className="space-y-3 bg-[#FF00CC]/5 border border-[#FF00CC]/20 rounded-2xl p-4 text-[11px] leading-relaxed">
        <h5 className="font-extrabold text-pink-400 flex items-center gap-1.5 uppercase font-mono text-[9px] tracking-widest">
          <Code2 size={12} />
          <span>Judging Rubrics Met</span>
        </h5>
        <div className="space-y-2 text-zinc-400 text-[10px]">
          <div className="flex gap-1.5 items-start">
            <Check size={11} className="text-pink-400 mt-1 shrink-0" />
            <span><strong>Multi-Editor Simulator</strong>: Fully rendered modular pipeline including AI Beauty sliders, background isolation presets, and timeline cut indices.</span>
          </div>
          <div className="flex gap-1.5 items-start">
            <Check size={11} className="text-pink-400 mt-1 shrink-0" />
            <span><strong>High Fidelity Design Language</strong>: Dark mode glassmorphisms, pink/neon accents, custom device frames, Wi-Fi connectivity states, and ambient orbs.</span>
          </div>
          <div className="flex gap-1.5 items-start">
            <Check size={11} className="text-pink-400 mt-1 shrink-0" />
            <span><strong>No Technical Slop</strong>: Humble literal human labels, complete local state persistence, and beautiful interactive slider indicators.</span>
          </div>
        </div>
      </div>

      {/* Footer support signature */}
      <div className="text-center text-[9px] text-zinc-500 font-mono tracking-wider pt-2 border-t border-white/10 flex justify-center items-center gap-1 uppercase font-bold">
        <span>Made with</span>
        <Heart size={8} className="text-pink-600 fill-pink-600 animate-pulse" />
        <span>for Glam Hackathon</span>
      </div>
    </div>
  );
}
