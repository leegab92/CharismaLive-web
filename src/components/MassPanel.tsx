import React, { useState } from 'react';
import { BookHeart, Edit3, ListPlus, Play, RotateCcw, Save, X } from 'lucide-react';
import { DEFAULT_ORDER_OF_MASS } from '../data/orderOfMass';
import type { MassPart, SlidePayload } from '../types/worship';

interface MassPanelProps {
  massParts: MassPart[];
  onUpdateMassParts: (parts: MassPart[]) => void;
  onPreviewSlides: (slides: SlidePayload[], index?: number) => void;
  onGoLiveSlides: (slides: SlidePayload[], index?: number, label?: string) => void;
  onQueueMassPart: (slides: SlidePayload[], label: string) => void;
}

type MassLang = 'bilingual' | 'en' | 'bm';

export const MassPanel: React.FC<MassPanelProps> = ({
  massParts,
  onUpdateMassParts,
  onPreviewSlides,
  onGoLiveSlides,
  onQueueMassPart,
}) => {
  const [lang, setLang] = useState<MassLang>('bilingual');
  const [activeStage, setActiveStage] = useState<string>('All');
  const [editingSlide, setEditingSlide] = useState<{
    partId: string;
    slideId: string;
    leaderEn: string;
    responseEn: string;
    leaderBm: string;
    responseBm: string;
  } | null>(null);

  const stages = [
    'All',
    'Introductory Rites',
    'Liturgy of the Word',
    'Liturgy of the Eucharist',
    'Communion Rite',
    'Concluding Rites',
  ];

  const toSlidePayload = (part: MassPart): SlidePayload[] =>
    part.slides.map((s) => {
      const enFull = [s.leaderEn, s.responseEn].filter(Boolean).join('\n\n');
      const bmFull = [s.leaderBm, s.responseBm].filter(Boolean).join('\n\n');
      if (lang === 'en') {
        return {
          id: `${part.id}-${s.id}-en`,
          sourceType: 'mass',
          title: part.titleEn,
          subtitle: s.label,
          mainText: enFull,
        };
      }
      if (lang === 'bm') {
        return {
          id: `${part.id}-${s.id}-bm`,
          sourceType: 'mass',
          title: part.titleBm,
          subtitle: s.label,
          mainText: bmFull,
        };
      }
      return {
        id: `${part.id}-${s.id}-bi`,
        sourceType: 'mass',
        title: `${part.titleEn} / ${part.titleBm}`,
        subtitle: s.label,
        mainText: enFull,
        secondaryText: bmFull,
      };
    });

  const visibleParts = massParts.filter(
    (p) => activeStage === 'All' || p.stage === activeStage
  );

  const handleSaveEdit = () => {
    if (!editingSlide) return;
    const updated = massParts.map((part) => {
      if (part.id !== editingSlide.partId) return part;
      return {
        ...part,
        slides: part.slides.map((s) =>
          s.id === editingSlide.slideId
            ? {
                ...s,
                leaderEn: editingSlide.leaderEn || undefined,
                responseEn: editingSlide.responseEn,
                leaderBm: editingSlide.leaderBm || undefined,
                responseBm: editingSlide.responseBm,
              }
            : s
        ),
      };
    });
    onUpdateMassParts(updated);
    setEditingSlide(null);
  };

  return (
    <div className="flex flex-col gap-3 h-full">
      {/* Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-stone-50 border border-stone-200 rounded-2xl p-3">
        <div className="flex items-center gap-2">
          <BookHeart className="w-5 h-5 text-amber-700" />
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Holy Order of Mass (Malaysia Standard EN &amp; BM)
            </h3>
            <p className="text-[11px] text-slate-500">
              Tata Perayaan Ekaristi • Click any prayer to Preview, Go Live, Queue, or Edit
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl border border-stone-300 bg-white p-0.5">
            {(['bilingual', 'en', 'bm'] as MassLang[]).map((m) => (
              <button
                key={m}
                onClick={() => setLang(m)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  lang === m ? 'bg-amber-600 text-white' : 'text-slate-600 hover:bg-stone-100'
                }`}
              >
                {m === 'bilingual' ? 'EN + BM' : m === 'en' ? 'English' : 'Bahasa MY'}
              </button>
            ))}
          </div>

          <button
            onClick={() => onUpdateMassParts(DEFAULT_ORDER_OF_MASS)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-xs font-medium text-slate-600 cursor-pointer"
            title="Reset to default Malaysia Mass texts"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Liturgical Stage Filter */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {stages.map((st) => (
          <button
            key={st}
            onClick={() => setActiveStage(st)}
            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap border cursor-pointer ${
              activeStage === st
                ? 'bg-amber-100 text-amber-900 border-amber-300'
                : 'bg-white text-slate-600 border-stone-200 hover:bg-stone-50'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Mass Parts List */}
      <div className="flex-1 overflow-y-auto max-h-[420px] space-y-3 pr-1">
        {visibleParts.map((part) => {
          const partSlides = toSlidePayload(part);
          return (
            <div
              key={part.id}
              className="bg-white border border-stone-200 rounded-2xl p-3.5 shadow-xs space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full">
                    {part.stage}
                  </span>
                  <h4 className="font-bold text-sm text-slate-900 mt-1">
                    {part.order}. {part.titleEn} •{' '}
                    <span className="text-amber-800">{part.titleBm}</span>
                  </h4>
                </div>
                <button
                  onClick={() =>
                    onQueueMassPart(partSlides, `${part.titleEn} (${part.titleBm})`)
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 text-xs font-semibold cursor-pointer"
                >
                  <ListPlus className="w-3.5 h-3.5" />
                  Queue Part
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {part.slides.map((s, idx) => (
                  <div
                    key={s.id}
                    onClick={() => onPreviewSlides(partSlides, idx)}
                    className="p-2.5 rounded-xl bg-stone-50/80 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 cursor-pointer transition-all"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-bold text-amber-900">{s.label}</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingSlide({
                              partId: part.id,
                              slideId: s.id,
                              leaderEn: s.leaderEn ?? '',
                              responseEn: s.responseEn,
                              leaderBm: s.leaderBm ?? '',
                              responseBm: s.responseBm,
                            });
                          }}
                          className="p-1 rounded-lg hover:bg-white text-slate-500 hover:text-slate-800 cursor-pointer"
                          title="Customize wording"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onGoLiveSlides(partSlides, idx, part.titleEn);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                        >
                          <Play className="w-3 h-3" />
                          Go Live
                        </button>
                      </div>
                    </div>

                    {(lang === 'en' || lang === 'bilingual') && (
                      <div className="text-xs text-slate-800 whitespace-pre-line">
                        {s.leaderEn && (
                          <div className="text-slate-500 font-medium mb-0.5">{s.leaderEn}</div>
                        )}
                        <div className="font-semibold">{s.responseEn}</div>
                      </div>
                    )}
                    {(lang === 'bm' || lang === 'bilingual') && (
                      <div className="text-xs text-amber-900 whitespace-pre-line mt-1.5 pt-1.5 border-t border-stone-200/70">
                        {s.leaderBm && (
                          <div className="text-amber-700/80 font-medium mb-0.5">{s.leaderBm}</div>
                        )}
                        <div className="font-semibold italic">{s.responseBm}</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Inline Wording Editor Modal */}
      {editingSlide && (
        <div className="fixed inset-0 z-50 bg-slate-900/30 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-stone-200 rounded-3xl shadow-2xl w-full max-w-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-base text-slate-900">Customize Mass Wording</h4>
              <button onClick={() => setEditingSlide(null)} className="cursor-pointer">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-600">Leader / Priest (English)</label>
                <input
                  value={editingSlide.leaderEn}
                  onChange={(e) =>
                    setEditingSlide({ ...editingSlide, leaderEn: e.target.value })
                  }
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-stone-300"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-600">People’s Response (English)</label>
                <textarea
                  rows={3}
                  value={editingSlide.responseEn}
                  onChange={(e) =>
                    setEditingSlide({ ...editingSlide, responseEn: e.target.value })
                  }
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-stone-300"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-600">Paderi / Pemimpin (Bahasa Malaysia)</label>
                <input
                  value={editingSlide.leaderBm}
                  onChange={(e) =>
                    setEditingSlide({ ...editingSlide, leaderBm: e.target.value })
                  }
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-stone-300"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-600">Umat (Bahasa Malaysia)</label>
                <textarea
                  rows={3}
                  value={editingSlide.responseBm}
                  onChange={(e) =>
                    setEditingSlide({ ...editingSlide, responseBm: e.target.value })
                  }
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-stone-300"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setEditingSlide(null)}
                className="px-4 py-2 rounded-xl border border-stone-300 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-semibold cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
