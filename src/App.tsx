/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ScreenId, GalleryItem, PhotoEditorSettings, VideoEditorSettings, BgRemoverSettings } from './types';
import DeviceFrame from './components/DeviceFrame';
import SplashView from './components/SplashView';
import OnboardingView from './components/OnboardingView';
import DashboardView from './components/DashboardView';
import PhotoEditorView from './components/PhotoEditorView';
import BgRemoverView from './components/BgRemoverView';
import VideoEditorView from './components/VideoEditorView';
import ExportView from './components/ExportView';
import GalleryView from './components/GalleryView';
import PremiumView from './components/PremiumView';
import DemoControlPanel from './components/DemoControlPanel';

const modelPortrait = '/src/assets/images/glam_model_portrait_1779946889409.png';

// Fallback high quality seeds
const SEED_GALLERY: GalleryItem[] = [
  {
    id: 'seed-1',
    type: 'photo',
    title: 'Aura Glow Face',
    timestamp: '2026-05-28 04:30',
    originalSrc: modelPortrait,
    processedSrc: modelPortrait,
    settings: {
      photo: {
        skinSmooth: 85,
        faceGlow: 75,
        acneRemovedCount: 3,
        eyeEnhancement: 50,
        preset: 'angelic',
      },
    },
    exportFormat: '9:16 Insta Story',
  },
  {
    id: 'seed-2',
    type: 'bg_removed',
    title: 'Tokyo Street Extract',
    timestamp: '2026-05-28 05:01',
    originalSrc: modelPortrait,
    processedSrc: modelPortrait,
    settings: {
      bgRemover: {
        selectedBgId: 'cyber_neon',
        revealPercent: 100,
      },
    },
    exportFormat: '9:16 Reel ratio',
  },
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('splash');
  const [isPremium, setIsPremium] = useState<boolean>(false);
  const [completedOnboarding, setCompletedOnboarding] = useState<boolean>(false);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [activeMediaFile, setActiveMediaFile] = useState<string>(modelPortrait);
  const [currentProcessingMsg, setCurrentProcessingMsg] = useState<string | null>(null);

  // Hydrate configurations on startup
  useEffect(() => {
    const savedOnboarding = localStorage.getItem('glam_completed_onboarding');
    const savedPremium = localStorage.getItem('glam_is_premium');
    const savedGallery = localStorage.getItem('glam_gallery_archive');

    if (savedOnboarding === 'true') {
      setCompletedOnboarding(true);
      setCurrentScreen('home');
    }
    if (savedPremium === 'true') {
      setIsPremium(true);
    }
    if (savedGallery) {
      try {
        setGallery(JSON.parse(savedGallery));
      } catch (e) {
        setGallery(SEED_GALLERY);
      }
    } else {
      setGallery(SEED_GALLERY);
      localStorage.setItem('glam_gallery_archive', JSON.stringify(SEED_GALLERY));
    }
  }, []);

  const handleTogglePremium = () => {
    setIsPremium((prev) => {
      const next = !prev;
      localStorage.setItem('glam_is_premium', String(next));
      return next;
    });
  };

  const handleResetApp = () => {
    localStorage.removeItem('glam_completed_onboarding');
    localStorage.removeItem('glam_is_premium');
    localStorage.setItem('glam_gallery_archive', JSON.stringify(SEED_GALLERY));
    setIsPremium(false);
    setCompletedOnboarding(false);
    setGallery(SEED_GALLERY);
    setCurrentScreen('splash');
  };

  const handlePopulateDemoGallery = () => {
    setGallery((prev) => {
      const updated = [...SEED_GALLERY, ...prev].filter((v, i, a) => a.findIndex(t => t.id === v.id) === i);
      localStorage.setItem('glam_gallery_archive', JSON.stringify(updated));
      return updated;
    });
  };

  const handleUploadMockFile = (fileUrl: string, type: 'photo' | 'video') => {
    setActiveMediaFile(fileUrl);
    // Route to appropriate editor screen
    if (type === 'video') {
      setCurrentScreen('video_editor');
    } else {
      setCurrentScreen('photo_editor');
    }
    
    // Trigger temporary processing status bar notification
    setCurrentProcessingMsg('MOCK DECODER LOADED');
    setTimeout(() => {
      setCurrentProcessingMsg(null);
    }, 2000);
  };

  const navigateTo = (screen: ScreenId) => {
    setCurrentScreen(screen);
  };

  // Callback when a user clicks export on any Editor stage
  const handleEditorSave = (processedSrc: string, settingsApplied: any) => {
    // Generate new item
    const newItem: GalleryItem = {
      id: `glam-edit-${Date.now()}`,
      type: currentScreen === 'photo_editor' ? 'photo' : currentScreen === 'video_editor' ? 'video' : 'bg_removed',
      title: currentScreen === 'photo_editor' ? 'Face Glam' : currentScreen === 'video_editor' ? 'Aura Loop' : 'Isolated PNG',
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      originalSrc: activeMediaFile,
      processedSrc: processedSrc,
      settings: settingsApplied,
    };

    // Temporarily save this to global state which we will finalize in the exporter screen
    localStorage.setItem('glam_pending_render_item', JSON.stringify(newItem));
    setCurrentScreen('export');
  };

  // Final confirmation to commit item after format is selected
  const handleFinalizeExport = (formatName: string) => {
    const rawPending = localStorage.getItem('glam_pending_render_item');
    if (!rawPending) {
      setCurrentScreen('home');
      return;
    }

    try {
      const pending: GalleryItem = JSON.parse(rawPending);
      pending.exportFormat = formatName;

      setGallery((prev) => {
        const next = [pending, ...prev];
        localStorage.setItem('glam_gallery_archive', JSON.stringify(next));
        return next;
      });
      
      setCurrentProcessingMsg('SAVED TO ARCHIVE');
      setTimeout(() => {
        setCurrentProcessingMsg(null);
      }, 1500);

      setCurrentScreen('gallery');
    } catch (e) {
      setCurrentScreen('home');
    }
  };

  const handleDeleteItem = (id: string) => {
    setGallery((prev) => {
      const next = prev.filter((item) => item.id !== id);
      localStorage.setItem('glam_gallery_archive', JSON.stringify(next));
      return next;
    });
  };

  const handleReeditItem = (item: GalleryItem) => {
    setActiveMediaFile(item.originalSrc);
    if (item.type === 'photo') {
      setCurrentScreen('photo_editor');
    } else if (item.type === 'video') {
      setCurrentScreen('video_editor');
    } else {
      setCurrentScreen('bg_remover');
    }

    setCurrentProcessingMsg('RELOADING PARAMS');
    setTimeout(() => {
      setCurrentProcessingMsg(null);
    }, 1200);
  };

  const renderActiveViewport = () => {
    switch (currentScreen) {
      case 'splash':
        return (
          <SplashView
            onComplete={() => {
              setCompletedOnboarding(true);
              localStorage.setItem('glam_completed_onboarding', 'true');
              setCurrentScreen('onboarding');
            }}
          />
        );
      case 'onboarding':
        return (
          <OnboardingView
            onComplete={() => {
              setCurrentScreen('home');
            }}
          />
        );
      case 'home':
        return (
          <DashboardView
            onNavigate={navigateTo}
            isPremium={isPremium}
            onNavigateHome={() => setCurrentScreen('home')}
            savedCount={gallery.length}
          />
        );
      case 'photo_editor':
        return (
          <PhotoEditorView
            onBack={() => setCurrentScreen('home')}
            onSave={handleEditorSave}
            isPremium={isPremium}
            onNavigate={navigateTo}
          />
        );
      case 'bg_remover':
        return (
          <BgRemoverView
            onBack={() => setCurrentScreen('home')}
            onSave={handleEditorSave}
            isPremium={isPremium}
            onNavigate={navigateTo}
          />
        );
      case 'video_editor':
        return (
          <VideoEditorView
            onBack={() => setCurrentScreen('home')}
            onSave={handleEditorSave}
            isPremium={isPremium}
            onNavigate={navigateTo}
          />
        );
      case 'export':
        return (
          <ExportView
            onBack={() => setCurrentScreen('home')}
            onFinishExport={handleFinalizeExport}
            isPremium={isPremium}
            onNavigate={navigateTo}
            savedItemSrc={activeMediaFile}
          />
        );
      case 'gallery':
        return (
          <GalleryView
            onBack={() => setCurrentScreen('home')}
            galleryItems={gallery}
            onDelete={handleDeleteItem}
            onReedit={handleReeditItem}
            onNavigate={navigateTo}
          />
        );
      case 'premium':
        return (
          <PremiumView
            onBack={() => setCurrentScreen('home')}
            onUpgradeSuccess={() => {
              setIsPremium(true);
              localStorage.setItem('glam_is_premium', 'true');
              setCurrentProcessingMsg('PRO ACTIVATED');
              setTimeout(() => {
                setCurrentProcessingMsg(null);
              }, 1500);
            }}
            isAlreadyPremium={isPremium}
          />
        );
      default:
        return <div className="p-3 text-center text-zinc-500">Screen not found</div>;
    }
  };

  return (
    <div id="app-root-wrapper" className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-start p-4 lg:p-8 overflow-y-auto selection:bg-[#FF00CC] selection:text-white font-sans relative">
      
      {/* Decorative blurred backdrop glow vector layers */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-[#8A2BE2]/10 via-[#FF00CC]/5 to-transparent blur-3xl pointer-events-none" />
      
      {/* GLAM AI Desktop Header */}
      <header className="w-full max-w-5xl flex flex-col sm:flex-row justify-between items-center mb-8 lg:mb-12 gap-4 mt-2 relative z-10">
        <div className="flex flex-col text-center sm:text-left">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none italic uppercase bg-gradient-to-r from-[#FF00CC] via-[#8A2BE2] to-[#00E5FF] bg-clip-text text-transparent">
            GLAM AI
          </h1>
          <p className="text-[10px] md:text-xs tracking-[0.4em] uppercase font-bold text-zinc-500 mt-2">
            Visual Intelligence Studio
          </p>
        </div>
        <div className="flex gap-4 items-center">
          <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-full flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse"></div>
            <span className="text-xs md:text-sm font-medium text-zinc-300">GPU Node Active</span>
          </div>
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-tr from-[#FF00CC] to-[#8A2BE2] p-[2px]">
            <div className="w-full h-full rounded-full bg-[#050505] flex items-center justify-center text-xs font-bold text-white font-mono">
              JD
            </div>
          </div>
        </div>
      </header>

      {/* Dynamic landscape arrangement: Side-by-side on desktop */}
      <div id="desktop-grid-layout" className="w-full max-w-5xl flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-14 relative z-10 py-4">
        
        {/* Interactive Cellphone Device */}
        <div className="shrink-0 flex items-center justify-center font-sans">
          <DeviceFrame
            activeScreen={currentScreen}
            isPremium={isPremium}
            onNavigateHome={() => setCurrentScreen('home')}
            onTogglePremium={handleTogglePremium}
            currentProcessingMsg={currentProcessingMsg}
          >
            {renderActiveViewport()}
          </DeviceFrame>
        </div>

        {/* Hackathon Auxiliary Control Panel */}
        <div id="control-panel-wrapper" className="w-full lg:w-auto flex items-center justify-center shrink-0">
          <DemoControlPanel
            currentScreen={currentScreen}
            onNavigate={navigateTo}
            isPremium={isPremium}
            onTogglePremium={handleTogglePremium}
            onResetApp={handleResetApp}
            onPopulateDemoGallery={handlePopulateDemoGallery}
            onUploadMockFile={handleUploadMockFile}
          />
        </div>

      </div>
    </div>
  );
}
