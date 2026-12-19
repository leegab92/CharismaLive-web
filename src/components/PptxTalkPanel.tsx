import React, { useState } from 'react';
import {
  FileSliders,
  ListPlus,
  Play,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import type { PptxDeck, SlidePayload } from '../types/worship';
import { parsePptxFile } from '../utils/pptxParser';
import { deckToSlides } from '../utils/slideConverters';

interface PptxTalkPanelProps {
  decks: PptxDeck[];
  onUpdateDecks: (decks: PptxDeck[]) => void;
  onPreviewSlides: (slides: SlidePayload[], index?: number) => void;
  onGoLiveSlides: (slides: SlidePayload[], index?: number, label?: string) => void;
  onQueueDeck: (slides: SlidePayload[], label: string) => void;
}

export const PptxTalkPanel: React.FC<PptxTalkPanelProps> = ({
  decks,
  onUpdateDecks,
  onPreviewSlides,
  onGoLiveSlides,
  onQueueDeck,
}) => {
  const [activeDeckId, setActiveDeckId] = useState<string>(decks[0]?.id ?? '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const activeDeck = decks.find((d) => d.id === activeDeckId) ?? decks[0] ?? null;

  const handleUploadPptx = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    setError('');
    try {
      const parsed = await parsePptxFile(file);
      // Uploaded PowerPoint becomes the primary/default deck immediately
      const next = [parsed, ...decks];
      onUpdateDecks(next);
      setActiveDeckId(parsed.id);
      onPreviewSlides(deckToSlides(parsed), 0);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to read PowerPoint file.');
    } finally {
      setLoading(false);
      e.target.value = '';
    }
  };

  const handleAddQuickTalkSlide = () => {
    if (!activeDeck) return;
    const nextSlideNum = activeDeck.slides.length + 1;
    const updatedDecks = decks.map((d) =>
      d.id === activeDeck.id
        ? {
            ...d,
            slides: [
              ...d.slides,
              {
                id: `custom-s-${Date.now()}`,
                index: nextSlideNum,
                title: `Talk Point ${nextSlideNum}`,
                paragraphs: ['Enter key homily or talk bullet point here.'],
                notes: '',
                images: [],
              },
            ],
          }
        : d
    );
    onUpdateDecks(updatedDecks);
  };

  const handleDeleteDeck = (id: string) => {
    const next = decks.filter((d) => d.id !== id);
    onUpdateDecks(next);
    if (activeDeckId === id) {
      setActiveDeckId(next[0]?.id ?? '');
    }
  };

  return (
    <div className="flex flex-col gap-3 h-full">
      {/* Upload Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-stone-50 border border-stone-200 rounded-2xl p-3">
        <div className="flex items-center gap-2.5">
          <FileSliders className="w-5 h-5 text-amber-700" />
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              PowerPoint (.pptx) Talk &amp; Homily Integration
            </h3>
            <p className="text-[11px] text-slate-500 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Uploaded .pptx becomes default and preserves your PowerPoint background &amp; colors unchanged
            </p>
          </div>
        </div>

        <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-sm cursor-pointer">
          <Upload className="w-4 h-4" />
          {loading ? 'Reading .pptx...' : 'Upload PowerPoint (.pptx)'}
          <input
            type="file"
            accept=".pptx"
            onChange={handleUploadPptx}
            className="hidden"
          />
        </label>
      </div>

      {error && (
        <div className="px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
          {error}
        </div>
      )}

      {/* Decks + Slides */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-3 min-h-0">
        {/* Left: Uploaded Decks */}
        <div className="md:col-span-4 bg-white border border-stone-200 rounded-2xl p-2.5 space-y-1.5 overflow-y-auto max-h-[410px]">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 py-1">
            Uploaded Presentations ({decks.length})
          </div>
          {decks.length === 0 ? (
            <div className="p-4 text-center text-xs text-slate-400">
              No PowerPoint uploaded yet. Click <strong>Upload PowerPoint (.pptx)</strong> above.
            </div>
          ) : (
            decks.map((d) => (
              <div
                key={d.id}
                onClick={() => {
                  setActiveDeckId(d.id);
                  onPreviewSlides(deckToSlides(d), 0);
                }}
                className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border cursor-pointer ${
                  activeDeck?.id === d.id
                    ? 'bg-amber-50 border-amber-300'
                    : 'bg-white border-transparent hover:bg-stone-50'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-800 truncate">{d.fileName}</div>
                  <div className="text-[11px] text-slate-500">{d.slides.length} slides</div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteDeck(d.id);
                  }}
                  className="p-1 rounded-lg text-rose-500 hover:bg-rose-50 cursor-pointer"
                  title="Remove presentation"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Right: Slide Thumbnails + Speaker Notes */}
        <div className="md:col-span-8 bg-white border border-stone-200 rounded-2xl p-3 overflow-y-auto max-h-[410px] space-y-2.5">
          {activeDeck ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-2.5">
                <div className="font-bold text-sm text-slate-900 truncate">
                  {activeDeck.fileName}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={handleAddQuickTalkSlide}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-stone-300 hover:bg-stone-50 text-xs font-semibold text-slate-700 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Slide
                  </button>
                  <button
                    onClick={() =>
                      onQueueDeck(deckToSlides(activeDeck), activeDeck.fileName)
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    <ListPlus className="w-3.5 h-3.5" />
                    Queue All Slides
                  </button>
                </div>
              </div>

              {activeDeck.slides.map((s, idx) => {
                const slides = deckToSlides(activeDeck);
                return (
                  <div
                    key={s.id}
                    onClick={() => onPreviewSlides(slides, idx)}
                    className="p-3 rounded-xl bg-stone-50/80 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 cursor-pointer space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-xs font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded truncate">
                          Slide {s.index}: {s.title}
                        </span>
                        {s.background && (
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                            PPTX BG
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onGoLiveSlides(slides, idx, activeDeck.fileName);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer shrink-0"
                      >
                        <Play className="w-3 h-3" />
                        Go Live
                      </button>
                    </div>
                    {s.paragraphs.length > 0 && (
                      <p className="text-xs text-slate-700 whitespace-pre-line">
                        {s.paragraphs.join('\n')}
                      </p>
                    )}
                    {s.images.length > 0 && (
                      <div className="flex gap-2 pt-1">
                        {s.images.map((src, i) => (
                          <img
                            key={i}
                            src={src}
                            alt="PPTX embedded graphic"
                            className="h-14 rounded-lg border border-stone-200 object-contain bg-white"
                          />
                        ))}
                      </div>
                    )}
                    {s.notes && (
                      <div className="text-[11px] text-sky-900 bg-sky-50 border border-sky-100 rounded-lg px-2.5 py-1">
                        <span className="font-bold">Speaker Notes: </span>
                        {s.notes}
                      </div>
                    )}
                  </div>
                );
              })}
            </>
          ) : (
            <div className="py-12 text-center space-y-3">
              <FileSliders className="w-10 h-10 text-amber-400 mx-auto" />
              <p className="text-sm font-semibold text-slate-700">
                Upload your PowerPoint (.pptx) presentation
              </p>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Your uploaded slides, images, and original PowerPoint background will appear here as
                the default without being altered by the worship background.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
