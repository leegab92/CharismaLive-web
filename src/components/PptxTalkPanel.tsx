import React, { useEffect, useState } from 'react';
import {
  Download,
  ExternalLink,
  Eye,
  FileSliders,
  FileText,
  LayoutTemplate,
  ListPlus,
  MonitorPlay,
  Play,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import type { PptxDeck, PptxMode, SlidePayload } from '../types/worship';
import { parsePptxFile } from '../utils/pptxParser';
import { deckToSlides } from '../utils/slideConverters';
import { getBlobAsset, saveBlobAsset, deleteBlobAsset } from '../utils/storage';

interface PptxTalkPanelProps {
  decks: PptxDeck[];
  onUpdateDecks: (decks: PptxDeck[]) => void;
  onPreviewSlides: (slides: SlidePayload[], index?: number) => void;
  onGoLiveSlides: (slides: SlidePayload[], index?: number, label?: string) => void;
  onQueueDeck: (slides: SlidePayload[], label: string) => void;
}

const PPTX_MIME =
  'application/vnd.openxmlformats-officedocument.presentationml.presentation';

function isPdfDeck(deck: Pick<PptxDeck, 'mimeType' | 'fileName'>): boolean {
  return (
    deck.mimeType === 'application/pdf' ||
    deck.fileName.toLowerCase().endsWith('.pdf')
  );
}

export const PptxTalkPanel: React.FC<PptxTalkPanelProps> = ({
  decks,
  onUpdateDecks,
  onPreviewSlides,
  onGoLiveSlides,
  onQueueDeck,
}) => {
  const [activeDeckId, setActiveDeckId] = useState<string>(decks[0]?.id ?? '');
  const [uploadMode, setUploadMode] = useState<PptxMode>('convert');
  const [loading, setLoading] = useState(false);
  const [convertingDeckId, setConvertingDeckId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [passthroughUrl, setPassthroughUrl] = useState<string>('');
  const [blobLoading, setBlobLoading] = useState(false);

  const activeDeck = decks.find((d) => d.id === activeDeckId) ?? decks[0] ?? null;
  const activeMode: PptxMode = activeDeck?.passthroughMode ?? 'convert';
  const activeIsPdf = activeDeck ? isPdfDeck(activeDeck) : false;

  // Hydrate passthrough blob URL when active deck, mode, or blobKey changes
  useEffect(() => {
    let cancelled = false;
    let createdUrl = '';

    setPassthroughUrl('');

    if (activeDeck?.passthroughMode === 'passthrough' && activeDeck.blobKey) {
      setBlobLoading(true);
      getBlobAsset(activeDeck.blobKey)
        .then((blob) => {
          if (cancelled) return;
          if (blob) {
            createdUrl = URL.createObjectURL(blob);
            setPassthroughUrl(createdUrl);
          }
        })
        .catch(() => {
          if (!cancelled) {
            setError('Unable to load original file from local storage.');
          }
        })
        .finally(() => {
          if (!cancelled) setBlobLoading(false);
        });
    } else {
      setBlobLoading(false);
    }

    return () => {
      cancelled = true;
      if (createdUrl) URL.revokeObjectURL(createdUrl);
    };
  }, [activeDeck?.id, activeDeck?.passthroughMode, activeDeck?.blobKey]);

  const handleUploadPptx = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    setError('');

    const isPdf =
      file.type === 'application/pdf' ||
      file.name.toLowerCase().endsWith('.pdf');

    try {
      const blobKey = `pptx-blob-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

      if (isPdf) {
        await saveBlobAsset(blobKey, file);

        const deck: PptxDeck = {
          id: `pptx-${Date.now()}`,
          fileName: file.name,
          uploadedAt: new Date().toISOString(),
          slides: [],
          passthroughMode: 'passthrough',
          blobKey,
          mimeType: file.type || 'application/pdf',
        };

        const next = [deck, ...decks];
        onUpdateDecks(next);
        setActiveDeckId(deck.id);
      } else if (uploadMode === 'passthrough') {
        await saveBlobAsset(blobKey, file);

        const deck: PptxDeck = {
          id: `pptx-${Date.now()}`,
          fileName: file.name,
          uploadedAt: new Date().toISOString(),
          slides: [],
          passthroughMode: 'passthrough',
          blobKey,
          mimeType: file.type || PPTX_MIME,
        };

        const next = [deck, ...decks];
        onUpdateDecks(next);
        setActiveDeckId(deck.id);
      } else {
        const parsed = await parsePptxFile(file);
        await saveBlobAsset(blobKey, file);

        const deck: PptxDeck = {
          ...parsed,
          passthroughMode: 'convert',
          blobKey,
          mimeType: file.type || PPTX_MIME,
        };

        const next = [deck, ...decks];
        onUpdateDecks(next);
        setActiveDeckId(deck.id);
        onPreviewSlides(deckToSlides(deck), 0);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to read file.');
    } finally {
      setLoading(false);
      e.target.value = '';
    }
  };

  const handleToggleMode = async (deck: PptxDeck, mode: PptxMode) => {
    setError('');
    if (mode === 'convert' && isPdfDeck(deck)) {
      return;
    }

    if (mode === 'convert' && deck.slides.length === 0 && deck.blobKey) {
      setConvertingDeckId(deck.id);
      try {
        const blob = await getBlobAsset(deck.blobKey);
        if (!blob) {
          throw new Error('Original file not found in local storage. Please re-upload the .pptx file.');
        }
        const file = new File([blob], deck.fileName, {
          type: deck.mimeType || PPTX_MIME,
        });
        const parsed = await parsePptxFile(file);
        const updatedDeck: PptxDeck = {
          ...deck,
          slides: parsed.slides,
          passthroughMode: 'convert',
        };
        const updated = decks.map((d) => (d.id === deck.id ? updatedDeck : d));
        onUpdateDecks(updated);
        onPreviewSlides(deckToSlides(updatedDeck), 0);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to convert .pptx to slides.');
      } finally {
        setConvertingDeckId(null);
      }
      return;
    }

    const updated = decks.map((d) =>
      d.id === deck.id ? { ...d, passthroughMode: mode } : d
    );
    onUpdateDecks(updated);
    if (mode === 'convert' && deck.slides.length > 0) {
      onPreviewSlides(deckToSlides({ ...deck, passthroughMode: 'convert' }), 0);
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

  const handleDeleteDeck = async (id: string) => {
    const deck = decks.find((d) => d.id === id);
    const next = decks.filter((d) => d.id !== id);
    onUpdateDecks(next);
    if (activeDeckId === id) {
      setActiveDeckId(next[0]?.id ?? '');
    }
    // Clean up stored blob
    if (deck?.blobKey) {
      try { await deleteBlobAsset(deck.blobKey); } catch { /* ignore */ }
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
              PowerPoint (.pptx) &amp; PDF Upload
            </h3>
            <p className="text-[11px] text-slate-500 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Convert to editable slides or preserve original file for external projector player
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl border border-stone-300 bg-white p-0.5 shadow-xs">
            <button
              type="button"
              onClick={() => setUploadMode('convert')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                uploadMode === 'convert'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-stone-50'
              }`}
              title="Parse slides into internal text/JSON"
            >
              Convert Mode
            </button>
            <button
              type="button"
              onClick={() => setUploadMode('passthrough')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                uploadMode === 'passthrough'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-stone-50'
              }`}
              title="Keep raw .pptx / .pdf file intact"
            >
              Passthrough Mode
            </button>
          </div>

          <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-sm cursor-pointer">
            <Upload className="w-4 h-4" />
            {loading ? 'Reading...' : 'Upload File'}
            <input
              type="file"
              accept=".pptx,.pdf"
              onChange={handleUploadPptx}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {error && (
        <div className="px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
          {error}
        </div>
      )}

      {/* Decks + Slides */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-3 min-h-0">
        {/* Left: Uploaded Decks */}
        <div className="md:col-span-4 bg-white border border-stone-200 rounded-2xl p-2.5 space-y-1.5 overflow-y-auto max-h-[440px]">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 py-1">
            Uploaded Presentations ({decks.length})
          </div>
          {decks.length === 0 ? (
            <div className="p-4 text-center text-xs text-slate-400">
              No file uploaded yet. Choose mode and click <strong>Upload File</strong> above.
            </div>
          ) : (
            decks.map((d) => {
              const isPdf = isPdfDeck(d);
              const mode = d.passthroughMode ?? 'convert';
              return (
                <div
                  key={d.id}
                  onClick={() => {
                    setActiveDeckId(d.id);
                    if (mode === 'convert' && d.slides.length > 0) {
                      onPreviewSlides(deckToSlides(d), 0);
                    }
                  }}
                  className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border cursor-pointer ${
                    activeDeck?.id === d.id
                      ? 'bg-amber-50 border-amber-300'
                      : 'bg-white border-transparent hover:bg-stone-50'
                  }`}
                >
                  <div className="min-w-0 flex items-center gap-1.5">
                    <div>
                      <div className="text-xs font-bold text-slate-800 truncate">{d.fileName}</div>
                      <div className="text-[11px] text-slate-500">
                        {isPdf ? 'PDF Document' : `${d.slides.length} slide${d.slides.length !== 1 ? 's' : ''}`}
                        {' • '}
                        {mode === 'passthrough' ? 'Passthrough' : 'Converted'}
                      </div>
                    </div>
                    {mode === 'passthrough' && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800 border border-purple-200 shrink-0">
                        ORIG
                      </span>
                    )}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      void handleDeleteDeck(d.id);
                    }}
                    className="p-1 rounded-lg text-rose-500 hover:bg-rose-50 cursor-pointer"
                    title="Remove presentation"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Right: Mode Toggle + Slides or Passthrough Viewer */}
        <div className="md:col-span-8 bg-white border border-stone-200 rounded-2xl p-3 overflow-y-auto max-h-[440px] space-y-3">
          {activeDeck ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-2.5">
                <div className="font-bold text-sm text-slate-900 truncate">
                  {activeDeck.fileName}
                </div>
                <div className="flex items-center gap-1.5">
                  {/* Mode Toggle */}
                  <div className="inline-flex rounded-lg border border-stone-300 bg-stone-50 p-0.5">
                    {!activeIsPdf && (
                      <button
                        type="button"
                        onClick={() => void handleToggleMode(activeDeck, 'convert')}
                        disabled={convertingDeckId === activeDeck.id}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold cursor-pointer ${
                          activeMode === 'convert'
                            ? 'bg-amber-600 text-white shadow-sm'
                            : 'text-slate-600 hover:bg-white'
                        }`}
                        title="Parse slides into internal text/JSON (simplified layout, no transitions)"
                      >
                        <LayoutTemplate className="w-3 h-3" />
                        {convertingDeckId === activeDeck.id ? 'Converting...' : 'Convert to Slides'}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => void handleToggleMode(activeDeck, 'passthrough')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold cursor-pointer ${
                        activeMode === 'passthrough'
                          ? 'bg-purple-600 text-white shadow-sm'
                          : 'text-slate-600 hover:bg-white'
                      }`}
                      title="Keep original file for external player (full fonts, transitions, animations)"
                    >
                      <MonitorPlay className="w-3 h-3" />
                      Passthrough
                    </button>
                  </div>

                  {activeMode === 'convert' && (
                    <>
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
                    </>
                  )}
                </div>
              </div>

              {/* PASSTHROUGH MODE — PDF or PPTX */}
              {activeMode === 'passthrough' && (
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-purple-50 border border-purple-200 text-xs text-purple-900 space-y-2">
                    <p className="font-bold flex items-center gap-1.5">
                      <MonitorPlay className="w-4 h-4 text-purple-700" />
                      Preserve Original File (Passthrough Mode)
                    </p>
                    <p>
                      The original presentation or PDF file is preserved untouched. Open it in a desktop app (PowerPoint / Impress / PDF Reader) on your extended projector screen for 100% faithful fonts, custom layouts, animations, and transitions.
                    </p>
                    <p className="text-[11px] text-purple-700">
                      <strong>Operator Tip:</strong> Press <kbd className="px-1 py-0.5 rounded bg-purple-200 text-purple-900 font-mono">Win + P → Extend</kbd>, then drag the desktop app window to the projector screen.
                    </p>
                  </div>

                  {!activeDeck.blobKey ? (
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                      No original raw file is stored for this sample or legacy deck. Re-upload your <strong>.pptx</strong> or <strong>.pdf</strong> file to use Passthrough mode.
                    </div>
                  ) : blobLoading ? (
                    <div className="flex items-center justify-center h-32 text-xs text-slate-400">
                      Preparing file from storage…
                    </div>
                  ) : activeIsPdf ? (
                    <div className="space-y-2">
                      <div className="rounded-xl border border-stone-200 overflow-hidden bg-stone-50">
                        {passthroughUrl ? (
                          <object
                            data={passthroughUrl}
                            type="application/pdf"
                            className="w-full h-[360px]"
                          >
                            <iframe
                              src={passthroughUrl}
                              title={activeDeck.fileName}
                              className="w-full h-[360px] border-0"
                            />
                          </object>
                        ) : (
                          <div className="flex items-center justify-center h-36 text-xs text-slate-400">
                            Unable to load PDF preview.
                          </div>
                        )}
                      </div>
                      {passthroughUrl && (
                        <div className="flex flex-wrap items-center gap-2">
                          <a
                            href={passthroughUrl}
                            download={activeDeck.fileName}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold shadow-xs no-underline"
                          >
                            <Download className="w-3.5 h-3.5" />
                            Download PDF
                          </a>
                          <a
                            href={passthroughUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-purple-300 hover:bg-purple-50 text-purple-800 text-xs font-semibold no-underline"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Open in New Tab
                          </a>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {passthroughUrl ? (
                          <>
                            <a
                              href={passthroughUrl}
                              download={activeDeck.fileName}
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold shadow-xs cursor-pointer no-underline"
                            >
                              <Download className="w-4 h-4" />
                              Download &amp; Open in PowerPoint
                            </a>
                            <a
                              href={passthroughUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-purple-300 hover:bg-purple-50 text-purple-800 text-sm font-semibold cursor-pointer no-underline"
                            >
                              <ExternalLink className="w-4 h-4" />
                              Open in New Tab
                            </a>
                          </>
                        ) : (
                          <div className="text-xs text-slate-400 py-3">
                            Unable to load stored file — re-upload <strong>{activeDeck.fileName}</strong> if needed.
                          </div>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500">
                        <strong>Alternative Presentation Apps:</strong> Upload this file to{' '}
                        <a
                          href="https://www.office.com/launch/powerpoint"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sky-700 underline font-medium"
                        >
                          Office.com/PowerPoint
                        </a>{' '}
                        (PowerPoint for the Web) or open it locally in{' '}
                        <strong>Microsoft PowerPoint</strong> or <strong>LibreOffice Impress</strong> for full motion animations &amp; transitions.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* CONVERT MODE — Slide Thumbnails + Speaker Notes */}
              {activeMode === 'convert' && (
                <div className="space-y-3">
                  <p className="text-[10px] text-slate-400 italic px-1">
                    Fonts, animations &amp; transitions may be simplified in convert mode.
                    Switch to <strong>Passthrough</strong> above to keep original file fidelity.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeDeck.slides.map((s, idx) => (
                      <div
                        key={s.id}
                        className="p-3 rounded-xl border border-stone-200 bg-stone-50/70 hover:bg-stone-50 space-y-2 flex flex-col justify-between"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-amber-800">
                              Slide {s.index}
                            </span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => onPreviewSlides(deckToSlides(activeDeck), idx)}
                                className="p-1 rounded-md bg-white border border-stone-300 text-stone-700 hover:bg-amber-50 cursor-pointer"
                                title="Preview slide"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  onGoLiveSlides(
                                    deckToSlides(activeDeck),
                                    idx,
                                    `${activeDeck.fileName} • Slide ${s.index}`
                                  )
                                }
                                className="p-1 rounded-md bg-amber-600 text-white hover:bg-amber-700 cursor-pointer"
                                title="Go Live on projector"
                              >
                                <Play className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                          <div className="text-xs font-bold text-slate-900 truncate">
                            {s.title}
                          </div>
                          <div className="text-[11px] text-slate-600 line-clamp-2 whitespace-pre-line">
                            {s.paragraphs.join('\n')}
                          </div>
                        </div>

                        {s.notes && (
                          <div className="mt-1 pt-2 border-t border-stone-200 text-[10px] text-slate-500 italic flex items-start gap-1">
                            <FileText className="w-3 h-3 text-amber-700 shrink-0 mt-0.5" />
                            <span className="line-clamp-2">Notes: {s.notes}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="py-12 text-center space-y-3">
              <FileSliders className="w-10 h-10 text-amber-400 mx-auto" />
              <p className="text-sm font-semibold text-slate-700">
                Upload your PowerPoint (.pptx) or PDF presentation
              </p>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Choose between <strong>Convert Mode</strong> (editable text slides) and{' '}
                <strong>Passthrough Mode</strong> (original file for external projector player).
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
