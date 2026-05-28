/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ScreenId =
  | 'splash'
  | 'onboarding'
  | 'home'
  | 'photo_editor'
  | 'video_editor'
  | 'bg_remover'
  | 'export'
  | 'gallery'
  | 'premium';

export interface GalleryItem {
  id: string;
  type: 'photo' | 'video' | 'bg_removed';
  title: string;
  timestamp: string;
  originalSrc: string;
  processedSrc: string;
  settings: {
    photo?: PhotoEditorSettings;
    video?: VideoEditorSettings;
    bgRemover?: BgRemoverSettings;
  };
  exportFormat?: string;
}

export interface PhotoEditorSettings {
  skinSmooth: number; // 0-100
  faceGlow: number; // 0-100
  acneRemovedCount: number; // Click-to-remove acne tracking
  eyeEnhancement: number; // 0-100
  preset: string; // 'none' | 'sunset' | 'cyberpunk' | 'angelic' | 'dreamy'
}

export interface VideoEditorSettings {
  trimStart: number; // percentage 0-100
  trimEnd: number; // percentage 0-100
  effect: 'none' | 'neon_glow' | 'cyber_heart' | 'retro_film' | 'starburst';
  transition: 'none' | 'blur_fade' | 'zoom_in' | 'light_leak';
  audioTrack: string; // audio name or 'none'
  speed: number; // 0.5x, 1x, 1.5x, 2x
}

export interface BgRemoverSettings {
  selectedBgId: string; // 'transparent' | 'gradient_sunset' | 'studio_glow' | 'tokyo_neon' | 'marble'
  revealPercent: number; // before/after slider 0-100
}

export interface AppState {
  currentScreen: ScreenId;
  isPremium: boolean;
  completedOnboarding: boolean;
  gallery: GalleryItem[];
  activeEditingItem: {
    id: string;
    type: 'photo' | 'video' | 'bg_removed';
    originalSrc: string;
    processedSrc: string;
  } | null;
}

// Beauty Presets Metadata
export const BEAUTY_PRESETS = [
  { id: 'none', label: 'Natural', smooth: 0, glow: 0, eye: 0, color: 'bg-zinc-800' },
  { id: 'cyberpunk', label: 'Neon Cyber', smooth: 70, glow: 85, eye: 60, color: 'bg-gradient-to-tr from-pink-500 to-indigo-500' },
  { id: 'angelic', label: 'Angelic Glow', smooth: 90, glow: 80, eye: 90, color: 'bg-gradient-to-tr from-yellow-200 via-pink-300 to-purple-400' },
  { id: 'glam', label: 'Ultra Glam', smooth: 95, glow: 90, eye: 80, color: 'bg-gradient-to-tr from-fuchsia-600 to-pink-500' },
  { id: 'dreamy', label: 'Soft Dream', smooth: 85, glow: 50, eye: 70, color: 'bg-gradient-to-tr from-blue-400 to-purple-500' },
];

// Video Editing Effects Metadata
export const VIDEO_EFFECTS = [
  { id: 'none', label: 'None', previewClass: 'bg-zinc-800' },
  { id: 'neon_glow', label: '✨ Neon Edge', previewClass: 'bg-rose-500 border border-rose-300 animate-pulse' },
  { id: 'cyber_heart', label: '👾 Retro Synth', previewClass: 'bg-purple-600 border border-purple-400' },
  { id: 'retro_film', label: '🍿 Vintage 90s', previewClass: 'bg-amber-600 border border-yellow-200' },
  { id: 'starburst', label: '⭐ Cosmic Star', previewClass: 'bg-indigo-600 border border-cyan-300' },
];

// Video Transitions Metadata
export const VIDEO_TRANSITIONS = [
  { id: 'none', label: 'None' },
  { id: 'blur_fade', label: '🫧 Blur Transition' },
  { id: 'zoom_in', label: '⚡ Hyper Zoom' },
  { id: 'light_leak', label: '🔥 Light Leak' },
];

export const AUDIO_TRACKS = [
  { id: 'none', label: 'No Music' },
  { id: 'synth_wave', label: '🎵 Synthwave Pulse' },
  { id: 'tiktok_viral', label: '🎵 viral-energy.mp3' },
  { id: 'lofi_vibes', label: '🎵 Late Night Lo-Fi' },
  { id: 'future_bass', label: '🎵 Future Cyber Bass' },
];

// Custom backgrounds for Background Remover
export const BACKGROUND_PRESETS = [
  { id: 'transparent', label: 'Grid PNG', value: 'transparent', style: 'bg-transparent border-2 border-dashed border-zinc-700' },
  { id: 'purple_nebula', label: 'Cosmic Nebula', value: 'linear-gradient(135deg, #1d0136 0%, #4b0082 50%, #800080 100%)', style: 'bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-800' },
  { id: 'cyber_neon', label: 'Cyber Tokyo', value: 'neon-studio', style: 'bg-gradient-to-tr from-black via-fuchsia-950 to-indigo-900' },
  { id: 'glow_studio', label: 'Muted Studio', value: 'linear-gradient(180deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)', style: 'bg-gradient-to-tr from-rose-400 via-pink-300 to-fuchsia-100' },
  { id: 'aesthetic_gold', label: 'Liquid Gold', value: 'gold-mesh', style: 'bg-gradient-to-tr from-yellow-700 via-amber-900 to-amber-950' },
];
