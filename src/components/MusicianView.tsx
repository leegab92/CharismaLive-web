import React, { useEffect, useState } from 'react';
import { Clock, Maximize2, Music, ArrowRight, FileText } from 'lucide-react';
import {
  DEFAULT_BACKGROUND,
  DEFAULT_TEXT_SETTINGS,
  DEFAULT_THEME_POSTERS,
} from '../data/defaults';
import type { BroadcastSnapshot } from '../types/worship';
import { createScreenChannel, readLastSnapshot } from '../utils/broadcast';
import { getMalaysiaDateParts } from '../utils/liturgicalCalendar';

export const MusicianView: React.FC = () => {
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
  const [clock, setClock] = useState(() => getMalaysiaDateParts());

  useEffect(() => {
    const timer = setInterval(() => setClock(getMalaysiaDateParts()), 1000);
    const channel = createScreenChannel((msg) => {
      if (msg.type === 'STATE_UPDATE') {
        setSnapshot(msg.payload);
      }
    });
    channel.post({ type: 'REQUEST_STATE' });
    return () => {
      clearInterval(timer);
      channel.close();
    };
  }, []);

  const current = snapshot.liveSlide;
  const next = snapshot.nextSlide;

  const badgeColors: Record<string, string> = {
    live: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    pause: 'bg-amber-100 text-amber-800 border-amber-300',
    blank: 'bg-sky-100 text-sky-800 border-sky-300',
    theme: 'bg-purple-100 text-purple-800 border-purple-300',
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-slate-800 flex flex-col p-6 gap-5">
      {/* Top Musician & Choir Header */}
      <header className="flex flex-wrap items-center justify-between gap-4 bg-white border border-stone-200 rounded-2xl px-6 py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <Music className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Musician &amp; Choir Stage Monitor</h1>
            <p className="text-sm text-slate-500">
              {current?.title ?? 'Waiting for Live Selection'}
              {current?.subtitle ? ` — ${current.subtitle}` : ''}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {current?.musicianMeta?.musicalKey && (
            <span className="px-3.5 py-1.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-900 font-bold text-sm">
              Key: {current.musicianMeta.musicalKey}
            </span>
          )}
          {current?.musicianMeta?.tempoBpm && (
            <span className="px-3.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 font-bold text-sm">
              Tempo: {current.musicianMeta.tempoBpm} BPM
            </span>
          )}
          <span
            className={`px-3.5 py-1.5 rounded-full border text-xs font-bold uppercase tracking-wider ${
              badgeColors[snapshot.toggleMode]
            }`}
          >
            Output: {snapshot.toggleMode}
          </span>
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-xl bg-stone-50 border border-stone-200 font-mono text-base font-semibold text-slate-800">
            <Clock className="w-4 h-4 text-amber-600" />
            {clock.timeStr}
          </div>
          <button
            onClick={() => document.documentElement.requestFullscreen?.().catch(() => {})}
            className="p-2 rounded-xl border border-stone-200 hover:bg-stone-100 text-slate-600 cursor-pointer"
            title="Fullscreen"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Two-Column Stage Grid: Current Slide + Next Cue */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Current Active Lyrics / Liturgy */}
        <section className="lg:col-span-2 bg-white border-2 border-amber-300 rounded-3xl p-7 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-5">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full">
                Current on Screen
              </span>
              {snapshot.activeQueueLabel && (
                <span className="text-sm font-medium text-slate-500">
                  Item: {snapshot.activeQueueLabel}
                </span>
              )}
            </div>

            {current?.musicianMeta?.chords && (
              <div className="mb-4 px-4 py-2.5 rounded-xl bg-sky-50 border border-sky-200 font-mono text-base font-bold text-sky-900">
                Chords: {current.musicianMeta.chords}
              </div>
            )}

            {current ? (
              <div className="space-y-4">
                <div className="text-3xl md:text-4xl font-semibold leading-snug text-slate-900 whitespace-pre-line">
                  {current.mainText}
                </div>
                {current.secondaryText && (
                  <div className="text-xl md:text-2xl text-amber-800 italic whitespace-pre-line pt-3 border-t border-stone-100">
                    {current.secondaryText}
                  </div>
                )}
              </div>
            ) : (
              <p className="text-2xl text-slate-400 font-medium py-16 text-center">
                No active slide yet. Awaiting Presenter...
              </p>
            )}
          </div>

          {(current?.musicianMeta?.choirNotes || current?.musicianMeta?.speakerNotes) && (
            <div className="mt-6 pt-4 border-t border-stone-200 flex items-start gap-2.5 text-sm text-slate-700 bg-amber-50/70 rounded-xl p-3.5">
              <FileText className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" />
              <div>
                <span className="font-bold text-amber-900">Choir / Stage Note: </span>
                {current.musicianMeta.choirNotes ?? current.musicianMeta.speakerNotes}
              </div>
            </div>
          )}
        </section>

        {/* Next Slide Preview for Choir & Musicians */}
        <aside className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm flex flex-col">
          <div className="flex items-center gap-2 border-b border-stone-100 pb-3 mb-4">
            <ArrowRight className="w-4 h-4 text-sky-600" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-sky-800">
              Coming Up Next
            </h2>
          </div>

          {next ? (
            <div className="flex-1 flex flex-col gap-3">
              <div className="text-sm font-bold text-slate-700">
                {next.title} {next.subtitle ? `• ${next.subtitle}` : ''}
              </div>
              {next.musicianMeta?.chords && (
                <div className="px-3 py-1.5 rounded-lg bg-sky-50 border border-sky-100 font-mono text-xs font-bold text-sky-900">
                  {next.musicianMeta.chords}
                </div>
              )}
              <div className="text-xl leading-relaxed text-slate-700 whitespace-pre-line bg-stone-50 rounded-2xl p-4 border border-stone-200/70 flex-1">
                {next.mainText}
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-slate-400 text-center text-sm px-4">
              End of current item or queue.
            </div>
          )}

          <div className="mt-4 pt-3 border-t border-stone-100 text-xs text-slate-500 flex justify-between">
            <span>{clock.dateStr}</span>
            <span>MYT (Asia/KL)</span>
          </div>
        </aside>
      </div>
    </div>
  );
};
