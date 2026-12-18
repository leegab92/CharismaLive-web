import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Calendar,
  CheckSquare,
  ListPlus,
  Play,
  Search,
  Square,
  Upload,
} from 'lucide-react';
import {
  CATHOLIC_BIBLE_BOOKS,
  parseScriptureQuery,
} from '../data/catholicBible';
import type {
  BibleLanguageDisplay,
  BibleVerseEntry,
  SlidePayload,
} from '../types/worship';
import { getLiturgicalDayInfo } from '../utils/liturgicalCalendar';

interface BiblePanelProps {
  verses: BibleVerseEntry[];
  onImportBibleVerses: (entries: BibleVerseEntry[]) => void;
  onPreviewSlides: (slides: SlidePayload[], index?: number) => void;
  onGoLiveSlides: (slides: SlidePayload[], index?: number, label?: string) => void;
  onQueueScriptureSlides: (slides: SlidePayload[], label: string) => void;
}

export const BiblePanel: React.FC<BiblePanelProps> = ({
  verses,
  onImportBibleVerses,
  onPreviewSlides,
  onGoLiveSlides,
  onQueueScriptureSlides,
}) => {
  const [calendarDate, setCalendarDate] = useState<string>(() => getLiturgicalDayInfo().isoDate);
  const liturgical = useMemo(() => getLiturgicalDayInfo(calendarDate), [calendarDate]);

  const [langMode, setLangMode] = useState<BibleLanguageDisplay>('bilingual');
  const [quickRef, setQuickRef] = useState('');
  const [selectedBookId, setSelectedBookId] = useState('JHN');
  const [selectedChapter, setSelectedChapter] = useState<number>(3);
  const [verseFilter, setVerseFilter] = useState<string>('');
  const [selectedVerseKeys, setSelectedVerseKeys] = useState<string[]>([]);
  const [importStatus, setImportStatus] = useState<string>('');

  const selectedBook =
    CATHOLIC_BIBLE_BOOKS.find((b) => b.id === selectedBookId) ?? CATHOLIC_BIBLE_BOOKS[0];

  const availableChaptersForBook = useMemo(() => {
    const chaps = new Set<number>();
    verses.filter((v) => v.bookId === selectedBookId).forEach((v) => chaps.add(v.chapter));
    if (chaps.size === 0) {
      return Array.from({ length: selectedBook.chapters }, (_, i) => i + 1);
    }
    return Array.from(chaps).sort((a, b) => a - b);
  }, [verses, selectedBookId, selectedBook.chapters]);

  const displayedVerses = useMemo(() => {
    const parsed = parseScriptureQuery(quickRef, CATHOLIC_BIBLE_BOOKS);
    if (quickRef.trim() && parsed.book) {
      return verses.filter((v) => {
        if (v.bookId !== parsed.book!.id) return false;
        if (parsed.chapter && v.chapter !== parsed.chapter) return false;
        if (parsed.verseStart && v.verse < parsed.verseStart) return false;
        if (parsed.verseEnd && v.verse > parsed.verseEnd) return false;
        return true;
      });
    }

    const q = quickRef.trim().toLowerCase();
    if (q) {
      // Fallback keyword search across verses + book names
      return verses.filter((v) => {
        const b = CATHOLIC_BIBLE_BOOKS.find((bk) => bk.id === v.bookId);
        return (
          v.textEn.toLowerCase().includes(q) ||
          v.textId.toLowerCase().includes(q) ||
          b?.nameEn.toLowerCase().includes(q) ||
          b?.nameId.toLowerCase().includes(q)
        );
      });
    }

    return verses.filter((v) => {
      if (v.bookId !== selectedBookId) return false;
      if (v.chapter !== selectedChapter) return false;
      if (verseFilter.trim()) {
        return String(v.verse) === verseFilter.trim();
      }
      return true;
    });
  }, [verses, quickRef, selectedBookId, selectedChapter, verseFilter]);

  const verseToSlide = (v: BibleVerseEntry): SlidePayload => {
    const book = CATHOLIC_BIBLE_BOOKS.find((b) => b.id === v.bookId);
    const refEn = `${book?.nameEn ?? v.bookId} ${v.chapter}:${v.verse}`;
    const refId = `${book?.nameId ?? v.bookId} ${v.chapter}:${v.verse}`;

    if (langMode === 'en') {
      return {
        id: `bible-${v.bookId}-${v.chapter}-${v.verse}-en`,
        sourceType: 'scripture',
        title: refEn,
        subtitle: 'Catholic Bible (English)',
        mainText: `${v.verse}. ${v.textEn}`,
      };
    }
    if (langMode === 'id') {
      return {
        id: `bible-${v.bookId}-${v.chapter}-${v.verse}-id`,
        sourceType: 'scripture',
        title: refId,
        subtitle: 'Alkitab Katolik (Bahasa Indonesia)',
        mainText: `${v.verse}. ${v.textId}`,
      };
    }
    return {
      id: `bible-${v.bookId}-${v.chapter}-${v.verse}-bi`,
      sourceType: 'scripture',
      title: `${refEn} / ${refId}`,
      subtitle: 'Bilingual Catholic Scripture',
      mainText: `${v.verse}. ${v.textEn}`,
      secondaryText: `${v.verse}. ${v.textId}`,
    };
  };

  const makeKey = (v: BibleVerseEntry) => `${v.bookId}:${v.chapter}:${v.verse}`;

  const toggleVerse = (v: BibleVerseEntry) => {
    const k = makeKey(v);
    setSelectedVerseKeys((prev) =>
      prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]
    );
  };

  const handleQueueSelected = (combineIntoOneSlide: boolean) => {
    const chosen = displayedVerses.filter((v) => selectedVerseKeys.includes(makeKey(v)));
    if (chosen.length === 0) return;

    if (!combineIntoOneSlide) {
      const slides = chosen.map(verseToSlide);
      const firstBook = CATHOLIC_BIBLE_BOOKS.find((b) => b.id === chosen[0].bookId);
      onQueueScriptureSlides(
        slides,
        `${firstBook?.nameEn ?? chosen[0].bookId} ${chosen[0].chapter}:${chosen[0].verse}${
          chosen.length > 1 ? `-${chosen[chosen.length - 1].verse}` : ''
        }`
      );
    } else {
      const first = chosen[0];
      const last = chosen[chosen.length - 1];
      const book = CATHOLIC_BIBLE_BOOKS.find((b) => b.id === first.bookId);
      const refEn = `${book?.nameEn ?? first.bookId} ${first.chapter}:${first.verse}${
        chosen.length > 1 ? `-${last.verse}` : ''
      }`;
      const refId = `${book?.nameId ?? first.bookId} ${first.chapter}:${first.verse}${
        chosen.length > 1 ? `-${last.verse}` : ''
      }`;
      const joinedEn = chosen.map((c) => `${c.verse}. ${c.textEn}`).join(' ');
      const joinedId = chosen.map((c) => `${c.verse}. ${c.textId}`).join(' ');
      const slide: SlidePayload = {
        id: `bible-comb-${Date.now()}`,
        sourceType: 'scripture',
        title: langMode === 'id' ? refId : langMode === 'en' ? refEn : `${refEn} / ${refId}`,
        subtitle: 'Combined Scripture Reading',
        mainText: langMode === 'id' ? joinedId : joinedEn,
        secondaryText: langMode === 'bilingual' ? joinedId : undefined,
      };
      onQueueScriptureSlides([slide], refEn);
    }
    setSelectedVerseKeys([]);
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed)) {
        const valid = parsed.filter(
          (x) => x.bookId && typeof x.chapter === 'number' && typeof x.verse === 'number'
        ) as BibleVerseEntry[];
        onImportBibleVerses(valid);
        setImportStatus(`Imported ${valid.length} verses from ${file.name}`);
      } else {
        setImportStatus('JSON must be an array of { bookId, chapter, verse, textEn, textId }.');
      }
    } catch {
      setImportStatus('Could not parse Bible JSON file.');
    }
    e.target.value = '';
  };

  const colorPillMap: Record<string, string> = {
    green: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    purple: 'bg-purple-100 text-purple-900 border-purple-300',
    white: 'bg-amber-50 text-amber-900 border-amber-300',
    red: 'bg-rose-100 text-rose-900 border-rose-300',
    rose: 'bg-pink-100 text-pink-900 border-pink-300',
  };

  return (
    <div className="flex flex-col gap-3 h-full">
      {/* Malaysia Catholic Liturgical Calendar Banner */}
      <div className="bg-gradient-to-r from-amber-50 via-white to-sky-50 border border-amber-200 rounded-2xl p-3.5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-sm text-slate-900">
                  {liturgical.celebrationTitle}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                    colorPillMap[liturgical.color]
                  }`}
                >
                  {liturgical.colorLabel}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-sky-100 text-sky-900 border border-sky-200">
                  {liturgical.sundayCycle} • {liturgical.weekdayCycle}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                {liturgical.celebrationTitleBm} • {liturgical.season} ({liturgical.seasonBm}) •{' '}
                <span className="font-medium">{liturgical.malaysiaDateStr}</span>
              </p>
              <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                <span className="text-[11px] font-semibold text-slate-500">Suggested:</span>
                {liturgical.suggestedReadings.map((ref) => (
                  <button
                    key={ref}
                    onClick={() => setQuickRef(ref)}
                    className="px-2 py-0.5 rounded-md bg-white border border-stone-200 hover:border-amber-400 text-[11px] font-semibold text-amber-800 cursor-pointer"
                  >
                    {ref}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-slate-600">Malaysia Date:</label>
            <input
              type="date"
              value={calendarDate}
              onChange={(e) => setCalendarDate(e.target.value)}
              className="px-2.5 py-1.5 rounded-xl border border-stone-300 bg-white text-xs font-medium text-slate-800"
            />
          </div>
        </div>
      </div>

      {/* Scripture Search & Book/Chapter/Verse Selector */}
      <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3 space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-amber-600 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={quickRef}
              onChange={(e) => setQuickRef(e.target.value)}
              placeholder='Search by book, chapter & verse (e.g. "John 3:16-18", "Sirakh 2:1", "Mazmur 23")'
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-stone-300 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div className="inline-flex rounded-xl border border-stone-300 bg-white p-0.5">
            {(['bilingual', 'en', 'id'] as BibleLanguageDisplay[]).map((m) => (
              <button
                key={m}
                onClick={() => setLangMode(m)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  langMode === m
                    ? 'bg-amber-600 text-white'
                    : 'text-slate-600 hover:bg-stone-100'
                }`}
              >
                {m === 'bilingual' ? 'EN + ID' : m === 'en' ? 'English' : 'Bahasa ID'}
              </button>
            ))}
          </div>

          <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-stone-300 hover:bg-stone-100 text-xs font-semibold text-slate-700 cursor-pointer">
            <Upload className="w-3.5 h-3.5 text-sky-600" />
            Import Bible JSON
            <input type="file" accept=".json" onChange={handleImportJson} className="hidden" />
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedBookId}
            onChange={(e) => {
              const id = e.target.value;
              setSelectedBookId(id);
              setQuickRef('');
              const firstChap =
                verses.find((v) => v.bookId === id)?.chapter ?? 1;
              setSelectedChapter(firstChap);
            }}
            className="px-3 py-1.5 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-slate-800 max-w-[260px]"
          >
            {CATHOLIC_BIBLE_BOOKS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.order}. {b.nameEn} / {b.nameId}
                {b.testament === 'Deutero' ? ' ★ (Deuterocanonical)' : ''}
              </option>
            ))}
          </select>

          <select
            value={selectedChapter}
            onChange={(e) => {
              setQuickRef('');
              setSelectedChapter(Number(e.target.value));
            }}
            className="px-3 py-1.5 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-slate-800"
          >
            {availableChaptersForBook.map((ch) => (
              <option key={ch} value={ch}>
                Chapter {ch}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={verseFilter}
            onChange={(e) => {
              setQuickRef('');
              setVerseFilter(e.target.value);
            }}
            placeholder="Verse #"
            className="w-20 px-2.5 py-1.5 rounded-xl border border-stone-300 bg-white text-xs"
          />

          {selectedVerseKeys.length > 0 && (
            <div className="flex items-center gap-1.5 ml-auto">
              <button
                onClick={() => handleQueueSelected(false)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold cursor-pointer"
              >
                <ListPlus className="w-3.5 h-3.5" />
                Queue Slides ({selectedVerseKeys.length})
              </button>
              <button
                onClick={() => handleQueueSelected(true)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold cursor-pointer"
              >
                Combine &amp; Queue
              </button>
            </div>
          )}
        </div>

        {importStatus && (
          <div className="text-xs text-sky-800 bg-sky-50 border border-sky-200 rounded-xl px-3 py-1.5">
            {importStatus}
          </div>
        )}
      </div>

      {/* Verse Results List */}
      <div className="flex-1 bg-white border border-stone-200 rounded-2xl p-3 overflow-y-auto max-h-[340px] space-y-2">
        {displayedVerses.length === 0 ? (
          <div className="py-10 px-4 text-center space-y-2">
            <BookOpen className="w-8 h-8 text-amber-400 mx-auto" />
            <p className="text-sm font-semibold text-slate-700">
              No verses loaded for this specific chapter yet.
            </p>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Curated Sunday &amp; Deuterocanonical passages (Genesis 1, Tobit 12, Psalm 23/51/118,
              Wisdom 3, Sirach 2, Isaiah 9/40, Matthew 5/28, Luke 1-2, John 1/3/6/14/15, Acts 2,
              Romans 8, 1 Cor 13, Philippians 4, Revelation 21) are preloaded. You can import your
              parish’s full 73-book English &amp; Bahasa Indonesia Bible JSON using the button above.
            </p>
          </div>
        ) : (
          displayedVerses.map((v) => {
            const book = CATHOLIC_BIBLE_BOOKS.find((b) => b.id === v.bookId);
            const key = makeKey(v);
            const checked = selectedVerseKeys.includes(key);
            const slide = verseToSlide(v);
            return (
              <div
                key={key}
                onClick={() => onPreviewSlides([slide], 0)}
                className="flex items-start gap-2.5 p-3 rounded-xl bg-stone-50/70 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 cursor-pointer transition-all"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleVerse(v);
                  }}
                  className="mt-0.5 text-amber-600 cursor-pointer shrink-0"
                  title="Select verse to queue"
                >
                  {checked ? (
                    <CheckSquare className="w-4 h-4" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-300" />
                  )}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded">
                      {book?.nameEn} / {book?.nameId} {v.chapter}:{v.verse}
                      {book?.testament === 'Deutero' ? ' • Deuterocanonical' : ''}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onQueueScriptureSlides([slide], slide.title);
                        }}
                        className="p-1 rounded-lg text-sky-700 hover:bg-sky-100 cursor-pointer"
                        title="Add verse to Queue"
                      >
                        <ListPlus className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onGoLiveSlides([slide], 0, slide.title);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                      >
                        <Play className="w-3 h-3" />
                        Go Live
                      </button>
                    </div>
                  </div>
                  {(langMode === 'en' || langMode === 'bilingual') && (
                    <p className="text-sm text-slate-800 leading-relaxed">{v.textEn}</p>
                  )}
                  {(langMode === 'id' || langMode === 'bilingual') && (
                    <p className="text-sm text-amber-900/90 italic leading-relaxed mt-1">
                      {v.textId}
                    </p>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
