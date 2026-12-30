import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Clock,
  EyeOff,
  FileText,
  Maximize2,
  Minimize2,
  Minus,
  Music,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { useLiveSync } from '../hooks/useLiveSync';
import { transposeChords, transposeKeyLabel } from '../utils/chordTranspose';
import { getMalaysiaDateParts } from '../utils/liturgicalCalendar';

export const StageView: React.FC = () => {
  const { liveState } = useLiveSync({ role: 'stage' });
  const [transposeSemitones, setTransposeSemitones] = useState(0);
  const [showChords, setShowChords] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [clock, setClock] = useState(() => getMalaysiaDateParts());

  useEffect(() => {
    const timer = setInterval(() => setClock(getMalaysiaDateParts()), 1000);
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      clearInterval(timer);
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, []);

  const transposedChords = useMemo(() => {
    if (!liveState.chords) return '';
    return transposeChords(liveState.chords, transposeSemitones);
  }, [liveState.chords, transposeSemitones]);

  const transposedNextChords = useMemo(() => {
    if (!liveState.nextChords) return '';
    return transposeChords(liveState.nextChords, transposeSemitones);
  }, [liveState.nextChords, transposeSemitones]);

  const transposedKey = useMemo(() => {
    if (!liveState.musicalKey) return '';
    return transposeKeyLabel(liveState.musicalKey, transposeSemitones);
  }, [liveState.musicalKey, transposeSemitones]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // ignore fullscreen restrictions
    }
  };

  const transposeLabel =
    transposeSemitones === 0
      ? 'Original'
      : transposeSemitones > 0
        ? `+${transposeSemitones}`
        : `${transposeSemitones}`;

  const statusBadge =
    liveState.toggleMode === 'blank'
      ? { label: 'BLANK', classes: 'bg-rose-500/20 text-rose-300 border-rose-500/40' }
      : liveState.toggleMode === 'pause'
        ? { label: 'PAUSED', classes: 'bg-amber-500/20 text-amber-300 border-amber-500/40' }
        : liveState.toggleMode === 'theme'
          ? { label: 'THEME', classes: 'bg-purple-500/20 text-purple-300 border-purple-500/40' }
          : { label: 'LIVE', classes: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' };

  const hasContent = Boolean(liveState.lyrics?.trim() || liveState.title?.trim());
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-between p-4 sm:p-6 lg:p-8 select-none">
      {/* Stage Top Bar */}
      <header className="flex flex-wrap items-center justify-between gap-3 bg-zinc-900/90 border border-zinc-800 rounded-2xl px-4 sm:px-6 py-3.5 shadow-lg">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0">
            <Music className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-lg sm:text-xl font-bold text-white truncate">
                {liveState.title || 'Stage Confidence Monitor'}
              </h1>
              {liveState.sectionLabel && (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  {liveState.sectionLabel}
                </span>
              )}
            </div>
            <p className="text-xs text-zinc-400 truncate">
              {liveState.activeQueueLabel
                ? `Queue: ${liveState.activeQueueLabel}`
                : 'Synced via BroadcastChannel • Local Transpose'}
            </p>
          </div>
        </div>

        {/* Right Controls: Key, BPM, Local Transpose, Status, Clock */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {transposedKey && (
            <span className="px-3 py-1.5 rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-bold">
              Key: {transposedKey}
            </span>
          )}
          {liveState.tempoBpm && (
            <span className="px-3 py-1.5 rounded-xl bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-bold">
              {liveState.tempoBpm} BPM
            </span>
          )}

          {/* Local-only Transpose Controls */}
          <div className="inline-flex items-center rounded-xl bg-zinc-950 border border-zinc-700 p-0.5">
            <button
              type="button"
              onClick={() => setTransposeSemitones((s) => (s <= -11 ? 0 : s - 1))}
              className="px-2.5 py-1 rounded-lg hover:bg-zinc-800 text-zinc-200 text-xs font-bold flex items-center gap-1 cursor-pointer"
              title="Transpose down 1 semitone (local only)"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setTransposeSemitones(0)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold flex items-center gap-1 cursor-pointer ${
                transposeSemitones !== 0
                  ? 'text-amber-300 hover:bg-zinc-800'
                  : 'text-zinc-400 hover:bg-zinc-800'
              }`}
              title="Reset local transpose"
            >
              {transposeSemitones !== 0 && <RotateCcw className="w-3 h-3" />}
              {transposeLabel}
            </button>
            <button
              type="button"
              onClick={() => setTransposeSemitones((s) => (s >= 11 ? 0 : s + 1))}
              className="px-2.5 py-1 rounded-lg hover:bg-zinc-800 text-zinc-200 text-xs font-bold flex items-center gap-1 cursor-pointer"
              title="Transpose up 1 semitone (local only)"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowChords((c) => !c)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
              showChords
                ? 'bg-sky-500/15 border-sky-400/40 text-sky-300'
                : 'bg-zinc-800 border-zinc-700 text-zinc-400'
            }`}
          >
            Chords: {showChords ? 'ON' : 'OFF'}
          </button>

          <span
            className={`px-3 py-1.5 rounded-full border text-xs font-bold uppercase tracking-wider ${statusBadge.classes}`}
          >
            {statusBadge.label}
          </span>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-950 border border-zinc-800 font-mono text-sm font-semibold text-zinc-200">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            {clock.timeStr}
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-200 cursor-pointer"
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </header>
      {/* Main Confidence Display */}
      <main className="flex-1 flex flex-col justify-center py-6 sm:py-8">
        {liveState.isBlank && (
          <div className="mb-5 flex items-center justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/15 border border-rose-500/35 text-rose-300 text-xs font-bold uppercase tracking-widest">
              <EyeOff className="w-4 h-4" />
              {liveState.toggleMode === 'theme'
                ? 'Congregation Screen Showing Theme Poster'
                : 'Congregation Screen Blanked'}
            </div>
          </div>
        )}

        {hasContent ? (
          <div
            className={`max-w-6xl w-full mx-auto bg-zinc-900/75 border border-zinc-800 rounded-3xl p-6 sm:p-10 shadow-2xl transition-opacity duration-200 ${
              liveState.isBlank ? 'opacity-55' : 'opacity-100'
            }`}
          >
            {liveState.sectionLabel && (
              <div className="mb-4 text-sm sm:text-base font-extrabold uppercase tracking-widest text-amber-400">
                {liveState.sectionLabel}
              </div>
            )}

            {showChords && transposedChords && (
              <div className="mb-6 px-4 py-3 rounded-2xl bg-sky-950/60 border border-sky-500/30 font-mono text-xl sm:text-2xl lg:text-3xl font-bold text-sky-300 tracking-wide whitespace-pre-wrap">
                {transposedChords}
              </div>
            )}

            {liveState.lyrics ? (
              <div className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-snug text-white whitespace-pre-line">
                {liveState.lyrics}
              </div>
            ) : (
              <div className="text-2xl sm:text-4xl font-semibold text-zinc-400">
                {liveState.title}
              </div>
            )}

            {liveState.secondaryText && (
              <div className="mt-6 pt-5 border-t border-zinc-800 text-xl sm:text-2xl lg:text-3xl text-amber-200/90 italic leading-snug whitespace-pre-line">
                {liveState.secondaryText}
              </div>
            )}

            {liveState.choirNotes && (
              <div className="mt-6 flex items-start gap-2.5 text-sm sm:text-base text-amber-200 bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4">
                <FileText className="w-4 h-4 text-amber-400 mt-1 shrink-0" />
                <div>
                  <span className="font-bold text-amber-300">Stage Note: </span>
                  {liveState.choirNotes}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="max-w-3xl w-full mx-auto text-center py-20 bg-zinc-900/40 border border-dashed border-zinc-800 rounded-3xl px-6">
            <p className="text-2xl sm:text-3xl font-semibold text-zinc-400">
              Waiting for Presenter...
            </p>
            <p className="text-sm text-zinc-500 mt-2">
              Push any song, scripture, or Mass slide live in the Presenter Console to display it here.
            </p>
          </div>
        )}
      </main>

      {/* Bottom Next Slide Preview */}
      <footer className="bg-zinc-900/90 border border-zinc-800 rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-800 text-sky-300 text-xs font-bold uppercase tracking-wider shrink-0 mt-0.5">
            <ArrowRight className="w-3.5 h-3.5" />
            Next
          </div>
          {liveState.nextLyrics || liveState.nextTitle ? (
            <div className="min-w-0">
              <div className="text-xs font-bold text-zinc-400">
                {liveState.nextTitle}
                {liveState.nextSectionLabel ? ` • ${liveState.nextSectionLabel}` : ''}
              </div>
              {showChords && transposedNextChords && (
                <div className="font-mono text-xs sm:text-sm font-bold text-sky-300 mt-0.5">
                  {transposedNextChords}
                </div>
              )}
              <div className="text-sm sm:text-base text-zinc-200 line-clamp-2 whitespace-pre-line mt-0.5">
                {liveState.nextLyrics}
              </div>
            </div>
          ) : (
            <span className="text-sm text-zinc-500">End of current item</span>
          )}
        </div>
        <div className="text-xs text-zinc-500 font-mono shrink-0">
          {clock.dateStr} • MYT
        </div>
      </footer>
    </div>
  );
};

