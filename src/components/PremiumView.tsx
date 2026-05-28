/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Sparkles,
  ArrowLeft,
  Check,
  Star,
  Users,
  ShieldAlert,
  Crown,
  Lock,
  Flame,
  Zap
} from 'lucide-react';
import { ScreenId } from '../types';

interface PremiumViewProps {
  onBack: () => void;
  onUpgradeSuccess: () => void;
  isAlreadyPremium: boolean;
}

const BENEFIT_LIST = [
  'Unlimited 4K Video Exports & Muxing',
  'All Premium Beauty Filters (Angelic, Glam)',
  'Access to AI Generated Studio Backdrops',
  'No Watermarks on Reels & Carousels',
  'Ad-Free Ultra High Speed Matting',
];

export default function PremiumView({
  onBack,
  onUpgradeSuccess,
  isAlreadyPremium,
}: PremiumViewProps) {
  const [selectedPlan, setSelectedPlan] = useState<'yearly' | 'monthly'>('yearly');
  const [successUpgrade, setSuccessUpgrade] = useState(false);
  const [isUpgrading, setIsUpgrading] = useState(false);

  const triggerUpgradeMux = () => {
    setIsUpgrading(true);
    setTimeout(() => {
      setIsUpgrading(false);
      setSuccessUpgrade(true);
      onUpgradeSuccess();
    }, 1300);
  };

  return (
    <div id="premium-viewport" className="absolute inset-0 bg-[#050505] flex flex-col justify-between overflow-hidden relative font-sans">
      
      {/* Dynamic atmospheric lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-[#FF00CC]/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-12 right-2 w-48 h-48 bg-[#00E5FF]/10 rounded-full blur-[80px] pointer-events-none" />

      {/* Header Row */}
      <div id="premium-header" className="px-5 pt-3 pb-1.5 flex justify-between items-center bg-[#050505] shrink-0 border-b border-white/10 z-20">
        <button
          id="btn-premium-back"
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 active:scale-95 transition-transform cursor-pointer"
        >
          <ArrowLeft size={14} />
        </button>
        <span className="text-[10px] font-black text-[#00E5FF] tracking-[0.2em] uppercase flex items-center gap-1">
          <Crown size={12} className="text-[#FF00CC] fill-[#FF00CC]" />
          <span>GLAM PRO ACCESS</span>
        </span>
        <div className="w-8" /> {/* Spacer */}
      </div>

      <div id="premium-stage" className="flex-1 p-5 space-y-4 overflow-y-auto scrollbar-hide flex flex-col justify-start relative z-10 select-none">
        
        {/* Glowing Head Emblem */}
        <div className="flex flex-col items-center text-center space-y-2 py-3 shrink-0">
          <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#FF00CC] via-[#8A2BE2] to-[#00E5FF] p-[1.5px] flex items-center justify-center animate-bounce duration-3000">
            <div className="w-full h-full bg-[#050505] rounded-2xl flex items-center justify-center">
              <Crown size={24} className="text-[#FF00CC] fill-[#FF00CC]" />
            </div>
            <div className="absolute -inset-1 rounded-3xl bg-[#FF00CC]/25 blur-sm opacity-50 animate-pulse" />
          </div>

          <div>
            <h2 className="text-xl font-black text-white leading-tight uppercase tracking-tight">
              Unlock the Ultimate Glow
            </h2>
            <p className="text-[9px] uppercase tracking-widest text-[#FF00CC] font-bold mt-1">
              Join 40,000+ top content creators
            </p>
          </div>
        </div>

        {/* Benefits list */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2.5 shrink-0">
          {BENEFIT_LIST.map((benefit, i) => (
            <div key={i} className="flex items-center gap-2.5 text-zinc-350 text-[10px] font-bold">
              <div className="w-4 h-4 rounded-full bg-[#FF00CC]/20 text-[#FF00CC] flex items-center justify-center shrink-0">
                <Check size={9} className="font-extrabold" />
              </div>
              <span>{benefit}</span>
            </div>
          ))}
        </div>

        {/* Pricing Selection Tiers */}
        {isAlreadyPremium || successUpgrade ? (
          <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-2xl text-center space-y-2 animate-fadeIn relative shrink-0">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-1 animate-pulse">
              <Star size={18} className="fill-emerald-400" />
            </div>
            <h4 className="text-sm font-black text-emerald-300 uppercase tracking-wider">YOU ARE A PRO MEMBER!</h4>
            <p className="text-[10px] text-zinc-400 leading-relaxed font-semibold">
              All tools, templates, video filters, background presets, and full 4K pipelines are completely unlocked. Go create something legendary!
            </p>
          </div>
        ) : (
          <div className="space-y-2 flex-1 shrink-0">
            {/* Yearly subscription pill card - best value */}
            <button
              onClick={() => setSelectedPlan('yearly')}
              className={`w-full p-4 rounded-2xl text-left border relative flex justify-between items-center transition-all cursor-pointer ${
                selectedPlan === 'yearly'
                  ? 'border-[#FF00CC] bg-[#FF00CC]/10 shadow-md'
                  : 'border-white/10 bg-white/5'
              }`}
            >
              <div>
                <span className="absolute -top-2 left-3 bg-[#FF00CC] text-white font-black text-[7px] px-2.5 py-0.5 rounded-full tracking-wider uppercase shadow">
                  BEST VALUE • SAVE 60%
                </span>
                <h4 className="text-[11px] font-black text-white leading-tight uppercase tracking-tight">Yearly Membership</h4>
                <p className="text-[8.5px] text-zinc-400 font-semibold">Unlocks everything. Just $3.99/mo equivalent.</p>
              </div>
              <div className="text-right flex flex-col items-end shrink-0">
                <span className="text-[11px] font-black text-white">$47.99/year</span>
                <span className="text-[7.5px] font-bold text-zinc-500 uppercase">Billed Decennially</span>
              </div>
            </button>

            {/* Monthly tier card */}
            <button
              onClick={() => setSelectedPlan('monthly')}
              className={`w-full p-4 rounded-2xl text-left border relative flex justify-between items-center transition-all cursor-pointer ${
                selectedPlan === 'monthly'
                  ? 'border-[#FF00CC] bg-[#FF00CC]/10 shadow-md'
                  : 'border-white/10 bg-white/5'
              }`}
            >
              <div>
                <h4 className="text-[11px] font-black text-white leading-tight uppercase tracking-tight">Monthly Subscription</h4>
                <p className="text-[8.5px] text-zinc-400 font-semibold">Cancel standard plan at any time safely.</p>
              </div>
              <div className="text-right flex flex-col items-end shrink-0">
                <span className="text-[11px] font-black text-white">$9.99/month</span>
                <span className="text-[7.5px] font-bold text-zinc-500 uppercase">TRIAL FIRST</span>
              </div>
            </button>
          </div>
        )}

      </div>

      {/* Button controls bottom */}
      <div id="premium-footer" className="bg-[#050505]/95 border-t border-white/10 px-5 pt-3.5 pb-6 space-y-4 shrink-0 relative z-10">
        
        {isUpgrading ? (
          <div className="w-full py-4 text-center">
            <div className="w-5 h-5 border-2 border-[#FF00CC] border-t-transparent rounded-full animate-spin mx-auto mb-1.5" />
            <span className="text-[9px] font-bold text-zinc-400 animate-pulse uppercase tracking-widest leading-none">
              Connecting Checkout Portal ...
            </span>
          </div>
        ) : !isAlreadyPremium && !successUpgrade ? (
          <button
            id="btn-trigger-pro-buy"
            onClick={triggerUpgradeMux}
            className="w-full py-3.5 bg-gradient-to-r from-[#FF00CC] via-[#8A2BE2] to-[#00E5FF] hover:opacity-95 active:scale-95 text-white font-black text-[11px] tracking-widest rounded-2xl flex items-center justify-center gap-1.5 transition-transform shadow-[0_4px_25px_rgba(255,0,204,0.35)] cursor-pointer uppercase"
          >
            <Sparkles size={13} className="animate-spin duration-3000 text-white" />
            <span>UNLOCK {selectedPlan === 'yearly' ? 'YEARLY' : 'MONTHLY'} PREMIUM STARTER SPECIAL</span>
          </button>
        ) : (
          <button
            id="btn-return-pro"
            onClick={onBack}
            className="w-full py-3 bg-white/5 border border-white/10 hover:border-white/20 text-zinc-300 rounded-xl text-[10px] font-bold uppercase cursor-pointer"
          >
            Return to Creation Hub
          </button>
        )}

        <div className="flex justify-between items-center text-[8px] font-black text-zinc-600 tracking-widest uppercase">
          <span>SECURED STRIPE CHANNELS</span>
          <span>RESTORE PURCHASE</span>
          <span>PRIVACY POLICIES</span>
        </div>
      </div>
    </div>
  );
}
