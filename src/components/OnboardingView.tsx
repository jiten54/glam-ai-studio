/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, Star, Image, Video, Palette } from 'lucide-react';
const glamPortrait = '/src/assets/images/glam_model_portrait_1779946889409.png';

interface OnboardingViewProps {
  onComplete: () => void;
}

const ONBOARDING_SLIDES = [
  {
    title: 'Flawless AI Beauty Filters',
    subtitle: 'Tap to instantly erase blemishes, smooth skin, and illuminate facial depth with high-fashion portrait gradients.',
    icon: Sparkles,
    badge: 'NEW GENERATION',
    accentColor: 'text-pink-400 border-pink-500/30 bg-pink-500/10',
    mockContent: (
      <div className="relative w-full h-[185px] bg-zinc-900/60 rounded-2xl border border-zinc-800 flex flex-col justify-center items-center overflow-hidden">
        {/* Glow lighting */}
        <div className="absolute top-2 right-4 w-12 h-12 rounded-full bg-pink-500/20 blur-md animate-ping" />
        <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2 px-3 relative z-10 w-full">
          <div className="bg-black/80 backdrop-blur border border-pink-400 px-3 py-1.5 rounded-xl text-[10px] text-pink-300 font-semibold flex items-center gap-1">
            <span>✨ Smooth: 95%</span>
          </div>
          <div className="bg-black/80 backdrop-blur border border-indigo-400 px-3 py-1.5 rounded-xl text-[10px] text-indigo-300 font-semibold flex items-center gap-1">
            <span>💖 Face Glow: 80%</span>
          </div>
        </div>
        <div className="text-zinc-500 font-mono text-[10px] uppercase tracking-widest text-center mt-2">
          Portrait Scanner Active
        </div>
      </div>
    ),
  },
  {
    title: 'Aesthetic Studio BG Swapper',
    subtitle: 'Extract subjects with pinpoint AI accuracy. Instantly swap backdrops with studio neon lights, liquid metallics, or dynamic gradients.',
    icon: Palette,
    badge: '1-TAP EXTRACTION',
    accentColor: 'text-purple-400 border-purple-500/30 bg-purple-500/10',
    mockContent: (
      <div className="relative w-full h-[185px] bg-zinc-900/60 rounded-2xl border border-zinc-800 flex flex-col justify-center items-center overflow-hidden p-3 text-center">
        {/* Swapping background visual mini layer */}
        <div className="grid grid-cols-4 gap-2.5 w-full mt-2">
          {['Transparent', 'Cyber Tokyo', 'Sunset Pastel', 'Aesthetic Gold'].map((bg, index) => (
            <div
              key={bg}
              className={`p-1.5 rounded-xl border text-[9px] font-medium leading-tight flex flex-col items-center justify-center h-14 ${
                index === 1 
                  ? 'border-fuchsia-500 bg-gradient-to-tr from-fuchsia-950 to-indigo-950 text-fuchsia-300' 
                  : 'border-zinc-800 bg-zinc-900 text-zinc-500'
              }`}
            >
              <div className={`w-4 h-4 rounded-full mb-1 ${
                index === 0 ? 'bg-zinc-700' : index === 1 ? 'bg-fuchsia-500' : index === 2 ? 'bg-rose-400' : 'bg-amber-400'
              }`} />
              <span className="truncate w-full">{bg}</span>
            </div>
          ))}
        </div>
        <p className="text-[9px] text-[#db2777] font-mono tracking-widest uppercase mt-4 animate-pulse">
          Matched Studio lighting automatically!
        </p>
      </div>
    ),
  },
  {
    title: 'Cinematic Reel Trim & Glow Effects',
    subtitle: 'Trim raw video footage, overlay neon starbursts or VHS light leaks, and trigger transition blurs optimized for rapid social media exports.',
    icon: Video,
    badge: 'SOCIALS OPTIMIZED',
    accentColor: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10',
    mockContent: (
      <div className="relative w-full h-[185px] bg-zinc-900/60 rounded-2xl border border-zinc-800 flex flex-col justify-between overflow-hidden p-3">
        {/* Timeline representation */}
        <div className="flex justify-between items-center text-[10px] text-zinc-400 font-mono">
          <span>0:00</span>
          <span className="text-indigo-400 animate-pulse">0:07 CUT APPLIED</span>
          <span>0:15</span>
        </div>
        {/* Video bars mock */}
        <div className="h-10 bg-zinc-950 rounded-lg flex items-center p-0.5 border border-zinc-800">
          <div className="w-1/6 h-full bg-zinc-800 rounded font-mono text-[8px] flex items-center justify-center opacity-45">TRIMMED</div>
          <div className="flex-1 h-full bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-500 rounded relative">
            <div className="absolute left-2 top-1.5 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">▶</div>
            <div className="absolute right-2 bottom-1 bg-black/70 px-1 rounded text-[8px] font-mono text-zinc-300">GLOW ON</div>
          </div>
          <div className="w-1/6 h-full bg-zinc-800 rounded font-mono text-[8px] flex items-center justify-center opacity-45">TRIMMED</div>
        </div>
        <div id="video-footer-ratio" className="flex justify-between items-center text-[9px] text-zinc-500 text-center font-semibold">
          <span className="border border-green-500/30 text-green-400 px-1.5 rounded-full bg-green-500/10">9:16 REEL</span>
          <span className="border border-indigo-500/30 text-indigo-400 px-1.5 rounded-full bg-indigo-500/10">1080P PRO</span>
        </div>
      </div>
    ),
  },
];

export default function OnboardingView({ onComplete }: OnboardingViewProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < ONBOARDING_SLIDES.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const activeSlide = ONBOARDING_SLIDES[currentStep];

  return (
    <div id="onboarding-viewport" className="absolute inset-0 bg-[#050505] flex flex-col justify-between p-5 overflow-hidden">
      
      {/* Wave shape ornaments for depth */}
      <div id="glow-mesh-radial" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Top Header Controls */}
      <div id="onboarding-header" className="flex justify-between items-center relative z-10 pt-4 font-sans">
        <span className="text-[10px] font-mono text-[#FF00CC] font-black tracking-widest">
          STEP {currentStep + 1} OF {ONBOARDING_SLIDES.length}
        </span>
        <button
          id="btn-skip"
          onClick={onComplete}
          className="text-xs text-zinc-400 font-bold hover:text-white transition-colors cursor-pointer uppercase tracking-wider"
        >
          Skip
        </button>
      </div>

      {/* Slide Visual Demo Content */}
      <div id="onboarding-graphic" className="flex-1 flex flex-col justify-center gap-4 relative z-10 my-1 font-sans">
        <div className="flex flex-col items-center w-full">
          {/* Badge */}
          <span className={`text-[9px] font-black tracking-widest px-2.5 py-1 rounded-full border mb-4 font-mono ${activeSlide.accentColor}`}>
            {activeSlide.badge}
          </span>
          
          <h2 className="text-xl font-black text-center text-white leading-tight uppercase italic tracking-tighter">
            {activeSlide.title}
          </h2>
        </div>

        {/* Dynamic Frame simulation */}
        <div id="preview-frame" className="w-full relative px-2">
          {activeSlide.mockContent}
          <div className="absolute -bottom-2 right-4 flex items-center gap-1 bg-gradient-to-r from-[#FF00CC] to-[#8A2BE2] text-white rounded-full px-2.5 py-0.5 text-[8px] font-black font-mono tracking-widest uppercase">
            <Star size={7} className="fill-white" /> DEMO RENDER
          </div>
        </div>

        <p className="text-xs text-zinc-400 text-center px-4 leading-relaxed font-semibold">
          {activeSlide.subtitle}
        </p>
      </div>

      {/* Footer Navigation Area */}
      <div id="onboarding-footer" className="flex flex-col gap-4 pb-6 relative z-10 font-sans">
        
        {/* Step Indicator dots */}
        <div id="step-dots" className="flex justify-center gap-2">
          {ONBOARDING_SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentStep(index)}
              className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                index === currentStep ? 'w-6 bg-[#FF00CC]' : 'w-2 bg-zinc-800'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Dynamic Action Button */}
        <button
          id="btn-next"
          onClick={handleNext}
          className="w-full py-3.5 bg-[#FF00CC] hover:bg-[#FF00CC]/95 active:scale-95 text-white font-black rounded-xl flex items-center justify-center gap-2 transition-all shadow-[0_4px_15px_rgba(255,0,204,0.3)] text-xs uppercase tracking-widest cursor-pointer"
        >
          <span>{currentStep === ONBOARDING_SLIDES.length - 1 ? 'GET STARTED NOW' : 'NEXT STEP'}</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
