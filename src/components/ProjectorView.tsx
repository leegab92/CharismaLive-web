import React, { useEffect, useState } from 'react';
import { Maximize2, Minimize2, Monitor } from 'lucide-react';
import {
  DEFAULT_BACKGROUND,
  DEFAULT_TEXT_SETTINGS,
  DEFAULT_THEME_POSTERS,
} from '../data/defaults';
import type { BroadcastSnapshot } from '../types/worship';
import { createScreenChannel, readLastSnapshot } from '../utils/broadcast';
import { SlideStage } from './SlideStage';

/**
 * ProjectorView — standalone popup window view for 'extend' screen mode.
 * Identical to CongregationView in behaviour (sync via BroadcastChannel +
 * localStorage snapshot) but intended to be opened via window.open and
 * dragged to a second monitor / projector.
 */
export const ProjectorView: React.FC = () => {
  const [snapshot, setSnapshot] = useState<BroadcastSnapshot>(() => {
    return (
      readLastSnapshot() ?? {
        toggleMode: 'theme',
        liveSlide: null,
        nextSlide: null,
        textSettings: DEFAULT_TEXT_SETTINGS,
        background: DEFAULT_BACKGROUND,
        activeThemePoster: DEFAULT_THEME_POSTERS[0],
        videoSync: null,
        updatedAt: Date.now(),
      }
    );
  });
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const channel = createScreenChannel((msg) => {
      if (msg.type === 'STATE_UPDATE') {
        setSnapshot(msg.payload);
      }
    });
    channel.post({ type: 'REQUEST_STATE' });

    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);

    return () => {
      channel.close();
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if browser blocks automatic fullscreen
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-amber-50 select-none group">
      <SlideStage
        toggleMode={snapshot.toggleMode}
        slide={snapshot.liveSlide}
        textSettings={snapshot.textSettings}
        background={snapshot.background}
        activeThemePoster={snapshot.activeThemePoster}
        videoSync={snapshot.videoSync}
        scale={1}
        isCongregationScreen
      />

      {/* Hover‑only controls so the congregation sees a completely clean projection */}
      <div className="absolute top-4 right-4 z-30 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 border border-amber-200 text-xs font-semibold text-slate-700 shadow-sm">
          <Monitor className="w-3.5 h-3.5 text-emerald-600" />
          Projector Screen • {snapshot.toggleMode.toUpperCase()}
        </span>
        <button
          onClick={toggleFullscreen}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-md cursor-pointer"
        >
          {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          {isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
        </button>
      </div>
    </div>
  );
};
