import React, { useEffect } from 'react';
import { useLiveSync } from '../hooks/useLiveSync';

export const LowerThirdView: React.FC = () => {
  const { liveState } = useLiveSync({ role: 'lower-third' });

  // Ensure true alpha transparency on html/body for OBS & vMix Browser Sources
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlBg = html.style.background;
    const prevBodyBg = body.style.background;
    const prevBodyBgColor = body.style.backgroundColor;

    html.style.background = 'transparent';
    body.style.background = 'transparent';
    body.style.backgroundColor = 'transparent';

    return () => {
      html.style.background = prevHtmlBg;
      body.style.background = prevBodyBg;
      body.style.backgroundColor = prevBodyBgColor;
    };
  }, []);

  const hasText = Boolean(liveState.lyrics?.trim());
  const isVisible = !liveState.isBlank && hasText;

  return (
    <div className="w-screen h-screen bg-transparent overflow-hidden pointer-events-none flex flex-col justify-end items-center pb-8 px-6 sm:px-12 select-none">
      {isVisible && (
        <div className="max-w-5xl w-full rounded-2xl bg-slate-950/85 backdrop-blur-md border border-amber-400/40 px-7 py-4 shadow-[0_12px_40px_rgba(0,0,0,0.6)] transition-all duration-300">
          {(liveState.sectionLabel || liveState.title) && (
            <div className="flex items-center justify-center gap-2 mb-1.5">
              {liveState.sectionLabel && (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[11px] font-bold uppercase tracking-widest">
                  {liveState.sectionLabel}
                </span>
              )}
              {liveState.title && (
                <span className="text-xs font-semibold text-slate-300/90 truncate max-w-md">
                  {liveState.title}
                </span>
              )}
            </div>
          )}

          <div className="text-white text-2xl sm:text-3xl lg:text-4xl font-semibold leading-snug text-center whitespace-pre-line drop-shadow-sm">
            {liveState.lyrics}
          </div>

          {liveState.secondaryText && (
            <div className="mt-1.5 text-amber-200/95 text-base sm:text-xl italic leading-snug text-center whitespace-pre-line">
              {liveState.secondaryText}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
