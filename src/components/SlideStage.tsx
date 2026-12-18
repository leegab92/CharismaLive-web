import React, { useEffect, useRef } from 'react';
import type {
  BackgroundConfig,
  SlidePayload,
  TextSettings,
  ThemePoster,
  ToggleMode,
  VideoPlaybackSync,
} from '../types/worship';
import { buildTextStyle, formatTextCase } from '../utils/textFormat';
import { LiveBackground } from './LiveBackground';

interface SlideStageProps {
  toggleMode: ToggleMode;
  slide: SlidePayload | null;
  textSettings: TextSettings;
  background: BackgroundConfig;
  activeThemePoster: ThemePoster;
  videoSync?: VideoPlaybackSync | null;
  scale?: number; // 1 for fullscreen congregation, ~0.32 for presenter preview thumbnails
  isCongregationScreen?: boolean;
}

export const SlideStage: React.FC<SlideStageProps> = ({
  toggleMode,
  slide,
  textSettings,
  background,
  activeThemePoster,
  videoSync,
  scale = 1,
  isCongregationScreen = false,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !videoSync) return;
    if (Math.abs(el.currentTime - videoSync.currentTime) > 1.2) {
      el.currentTime = videoSync.currentTime;
    }
    el.muted = isCongregationScreen ? videoSync.mutedOnProjection : true;
    el.loop = videoSync.loop;
    if (videoSync.playing) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [videoSync, isCongregationScreen]);

  // 1. THEME / SCREENSAVER POSTER MODE
  if (toggleMode === 'theme') {
    return (
      <div className="relative w-full h-full overflow-hidden flex items-center justify-center bg-amber-50">
        {activeThemePoster.kind === 'image' && activeThemePoster.imageUrl ? (
          <img
            src={activeThemePoster.imageUrl}
            alt={activeThemePoster.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center px-10 text-center"
            style={{ background: activeThemePoster.presetStyle }}
          >
            <div
              className="bg-white/80 backdrop-blur-md border border-amber-200/80 shadow-lg rounded-3xl px-10 py-8 max-w-4xl"
              style={{ transform: `scale(${scale < 0.5 ? 0.55 : 1})` }}
            >
              <div
                className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-100 text-amber-900 font-semibold tracking-wider uppercase text-xs mb-4"
              >
                CharismaLive Welcome
              </div>
              <h1
                className="font-serif font-bold tracking-tight mb-3"
                style={{
                  color: activeThemePoster.accentColor ?? '#92400E',
                  fontSize: `${Math.round(52 * Math.max(scale, 0.55))}px`,
                  lineHeight: 1.15,
                }}
              >
                {activeThemePoster.title}
              </h1>
              <p
                className="text-slate-700 font-medium"
                style={{
                  fontSize: `${Math.round(24 * Math.max(scale, 0.55))}px`,
                  lineHeight: 1.4,
                }}
              >
                {activeThemePoster.subtitle}
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 2. BLANK MODE (Background only, zero text)
  if (toggleMode === 'blank') {
    return (
      <div className="relative w-full h-full overflow-hidden">
        <LiveBackground background={background} compact={scale < 0.6} />
      </div>
    );
  }

  // 3. LIVE VIDEO PROJECTION (when media player sends video to Congregation screen)
  if (videoSync && videoSync.url && slide?.sourceType === 'video') {
    return (
      <div className="relative w-full h-full overflow-hidden bg-stone-100 flex items-center justify-center">
        <video
          ref={videoRef}
          src={videoSync.url}
          playsInline
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  // 4. LIVE OR PAUSED SLIDE CONTENT
  const mainStyle = buildTextStyle(textSettings, scale);
  const subtitleSize = Math.max(11, Math.round(textSettings.fontSize * 0.44 * scale));
  const secondarySize = Math.max(12, Math.round(textSettings.fontSize * 0.72 * scale));

  const formattedMain = slide ? formatTextCase(slide.mainText, textSettings.textCase) : '';
  const formattedSecondary = slide?.secondaryText
    ? formatTextCase(slide.secondaryText, textSettings.textCase)
    : '';

  return (
    <div className="relative w-full h-full overflow-hidden flex items-center justify-center">
      <LiveBackground background={background} compact={scale < 0.6} />

      {slide ? (
        <div
          className="relative z-10 w-full h-full flex flex-col justify-center items-center"
          style={{
            padding: `${Math.round(36 * scale)}px ${Math.round(56 * scale)}px`,
          }}
        >
          <div
            className={`w-full max-w-[92%] transition-all ${
              textSettings.backdropCard
                ? 'bg-white/80 backdrop-blur-md border border-white/90 shadow-xl rounded-3xl'
                : ''
            }`}
            style={{
              padding: textSettings.backdropCard
                ? `${Math.round(28 * scale)}px ${Math.round(40 * scale)}px`
                : '0px',
            }}
          >
            {/* Header / Reference tag */}
            {(slide.title || slide.subtitle) && (
              <div
                className="mb-2 font-semibold tracking-wide"
                style={{
                  fontSize: `${subtitleSize}px`,
                  color: textSettings.secondaryColor,
                  textAlign: textSettings.align,
                }}
              >
                {slide.title}
                {slide.subtitle ? ` • ${slide.subtitle}` : ''}
              </div>
            )}

            {/* Embedded PPTX slide image(s) if present */}
            {slide.images && slide.images.length > 0 && (
              <div className="flex justify-center gap-3 mb-3 flex-wrap">
                {slide.images.slice(0, 2).map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt={`Slide visual ${idx + 1}`}
                    className="rounded-xl shadow-sm object-contain border border-stone-200 bg-white"
                    style={{ maxHeight: `${Math.round(260 * scale)}px` }}
                  />
                ))}
              </div>
            )}

            {/* Main Lyrics / Scripture / Mass / Talk text */}
            {formattedMain && (
              <div
                className="whitespace-pre-line font-semibold break-words"
                style={mainStyle}
              >
                {formattedMain}
              </div>
            )}

            {/* Bilingual / Secondary translation */}
            {formattedSecondary && (
              <div
                className="whitespace-pre-line mt-3 pt-3 border-t border-amber-200/70 italic font-medium break-words"
                style={{
                  fontSize: `${secondarySize}px`,
                  color: textSettings.secondaryColor,
                  fontFamily: mainStyle.fontFamily,
                  textAlign: textSettings.align,
                  lineHeight: textSettings.lineHeight,
                }}
              >
                {formattedSecondary}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div
          className="relative z-10 text-center px-6 py-4 rounded-2xl bg-white/75 border border-amber-200/70 shadow-sm"
          style={{ transform: `scale(${scale < 0.5 ? 0.6 : 1})` }}
        >
          <p className="text-slate-600 font-medium text-lg">
            Ready to Present • Select a Song, Scripture, Mass Part, or Slide
          </p>
        </div>
      )}
    </div>
  );
};
