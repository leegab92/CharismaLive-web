import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  CheckSquare,
  DownloadCloud,
  Edit3,
  ExternalLink,
  ListPlus,
  Loader2,
  Play,
  Plus,
  Save,
  Search,
  Square,
  Upload,
  X,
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
import {
  downloadFullBibleOffline,
  fetchChapterVerses,
  isFullBibleDownloaded,
  loadBibleEdits,
  saveBibleVerseEdit,
  searchBibleOnlineKeywords,
} from '../utils/bibleFetcher';
import { getDailyReadingGuide, getLiturgicalDayInfo } from '../utils/liturgicalCalendar';
import {
  fetchUniversalisForLiturgicalDay,
  getUniversalisUrl,
} from '../utils/universalis';

interface BiblePanelProps {
  customImportedVerses: BibleVerseEntry[];
  onImportBibleVerses: (entries: BibleVerseEntry[]) => void;
  onPreviewSlides: (slides: SlidePayload[], index?: number) => void;
  onGoLiveSlides: (slides: SlidePayload[], index?: number, label?: string) => void;
  onQueueScriptureSlides: (slides: SlidePayload[], label: string) => void;
}

export const BiblePanel: React.FC<BiblePanelProps> = ({
  customImportedVerses,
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

  const [chapterVerses, setChapterVerses] = useState<BibleVerseEntry[]>([]);
  const [loadedChapterKey, setLoadedChapterKey] = useState<string>('');
  const [keywordResults, setKeywordResults] = useState<BibleVerseEntry[] | null>(null);
  const [searchingOnline, setSearchingOnline] = useState(false);
  const [editsMap, setEditsMap] = useState<Record<string, BibleVerseEntry>>({});
  const [offlineReady, setOfflineReady] = useState(false);
  const [downloadMsg, setDownloadMsg] = useState('');
  const [downloadingOffline, setDownloadingOffline] = useState(false);
  const [editingVerse, setEditingVerse] = useState<BibleVerseEntry | null>(null);

  // Universalis Mass readings (citations & date heading only under asia.malaysia)
  const [universalisCitations, setUniversalisCitations] = useState<string[]>([]);
  const [universalisTitle, setUniversalisTitle] = useState<string>('');
  const [universalisDateLabel, setUniversalisDateLabel] = useState<string>('');
  const [universalisUrl, setUniversalisUrl] = useState<string>(
    'https://universalis.com/asia.malaysia/mass.htm'
  );
  const [universalisLoading, setUniversalisLoading] = useState(false);
  const [universalisError, setUniversalisError] = useState<string | null>(null);

  const activeTranslation = langMode === 'id' ? 'TB' : 'NABRE';

  // Fetch Universalis citations & date heading when calendar date changes
  useEffect(() => {
    let cancelled = false;
    setUniversalisLoading(true);
    setUniversalisError(null);

    fetchUniversalisForLiturgicalDay(liturgical, 'asia.malaysia')
      .then(({ massData, citations, universalisUrl: nextUrl }) => {
        if (!cancelled) {
          const fallbackGuide = getDailyReadingGuide(liturgical.isoDate);
          setUniversalisCitations(
            massData && citations.length > 0 ? citations : fallbackGuide
          );
          setUniversalisTitle(massData?.title ?? '');
          setUniversalisDateLabel(massData?.date ?? '');
          setUniversalisUrl(nextUrl || 'https://universalis.com/asia.malaysia/mass.htm');
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setUniversalisError(err instanceof Error ? err.message : String(err));
          setUniversalisCitations(getDailyReadingGuide(liturgical.isoDate));
          setUniversalisTitle('');
          setUniversalisDateLabel('');
          setUniversalisUrl(getUniversalisUrl(liturgical.isoDate, 'asia.malaysia'));
        }
      })
      .finally(() => {
        if (!cancelled) setUniversalisLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [liturgical]);

  const selectedBook =
    CATHOLIC_BIBLE_BOOKS.find((b) => b.id === selectedBookId) ?? CATHOLIC_BIBLE_BOOKS[0];
  const currentChapterKey = `${activeTranslation}:${selectedBook.id}:${selectedChapter}`;
  const loadingVerses =
    searchingOnline || (keywordResults === null && loadedChapterKey !== currentChapterKey);

  // Hydrate saved edits + offline flag
  useEffect(() => {
    (async () => {
      const [edits, ready] = await Promise.all([loadBibleEdits(), isFullBibleDownloaded()]);
      setEditsMap(edits);
      setOfflineReady(ready);
    })();
  }, []);

  // Load full chapter verses whenever book, chapter, translation, or edits change
  useEffect(() => {
    let cancelled = false;
    fetchChapterVerses(selectedBook, selectedChapter, editsMap, activeTranslation).then((list) => {
      if (cancelled) return;
      const importedMap = new Map<number, BibleVerseEntry>();
      for (const imp of customImportedVerses) {
        if (imp.bookId === selectedBook.id && imp.chapter === selectedChapter) {
          importedMap.set(imp.verse, imp);
        }
      }
      const merged = list.map((v) => {
        const editKey = `${v.bookId}:${v.chapter}:${v.verse}`;
        return editsMap[editKey] ?? importedMap.get(v.verse) ?? v;
      });
      setChapterVerses(merged);
      setLoadedChapterKey(`${activeTranslation}:${selectedBook.id}:${selectedChapter}`);
    });
    return () => {
      cancelled = true;
    };
  }, [selectedBook, selectedChapter, editsMap, customImportedVerses, activeTranslation]);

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

  // Run search (used on Enter press, suggested reading click, or Search button)
  const executeSearch = async (queryOverride?: string) => {
    const raw = (queryOverride ?? quickRef).trim();
    if (!raw) {
      setKeywordResults(null);
      setVerseFilter('');
      return;
    }

    const parsed = parseScriptureQuery(raw, CATHOLIC_BIBLE_BOOKS);
    if (parsed.book) {
      setKeywordResults(null);
      const targetBook = parsed.book;
      const targetChap = Math.min(
        targetBook.chapters,
        Math.max(1, parsed.chapter ?? 1)
      );
      setSelectedBookId(targetBook.id);
      setSelectedChapter(targetChap);
      if (parsed.verseStart) {
        setVerseFilter(
          parsed.verseEnd && parsed.verseEnd !== parsed.verseStart
            ? `${parsed.verseStart}-${parsed.verseEnd}`
            : String(parsed.verseStart)
        );
      } else {
        setVerseFilter('');
      }

      // Immediately fetch & preview first matching verse
      setSearchingOnline(true);
      const list = await fetchChapterVerses(targetBook, targetChap, editsMap, activeTranslation);
      setChapterVerses(list);
      setLoadedChapterKey(`${activeTranslation}:${targetBook.id}:${targetChap}`);
      setSearchingOnline(false);
      const firstMatch = parsed.verseStart
        ? list.find((v) => v.verse >= parsed.verseStart!)
        : list[0];
      if (firstMatch) {
        onPreviewSlides([verseToSlide(firstMatch)], 0);
      }
      return;
    }

    // Keyword / phrase search across English & Bahasa Indonesia verses
    setSearchingOnline(true);
    const hits = await searchBibleOnlineKeywords(raw, editsMap, activeTranslation);
    setKeywordResults(hits);
    setSearchingOnline(false);
    if (hits.length > 0) {
      onPreviewSlides([verseToSlide(hits[0])], 0);
    }
  };

  const displayedVerses = useMemo(() => {
    if (keywordResults !== null) return keywordResults;
    if (!verseFilter.trim()) return chapterVerses;

    const rangeMatch = verseFilter.trim().match(/^(\d+)\s*-\s*(\d+)$/);
    if (rangeMatch) {
      const start = Number(rangeMatch[1]);
      const end = Number(rangeMatch[2]);
      return chapterVerses.filter((v) => v.verse >= start && v.verse <= end);
    }
    const single = Number(verseFilter.trim());
    if (!Number.isNaN(single)) {
      return chapterVerses.filter((v) => v.verse === single);
    }
    return chapterVerses;
  }, [chapterVerses, keywordResults, verseFilter]);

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

  const handleDownloadOffline = async () => {
    setDownloadingOffline(true);
    setDownloadMsg('Starting full 73-book Bible download...');
    try {
      await downloadFullBibleOffline((msg) => setDownloadMsg(msg));
      setOfflineReady(true);
    } catch {
      setDownloadMsg('Download paused or failed. Please check internet connection and retry.');
    } finally {
      setDownloadingOffline(false);
    }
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
        setDownloadMsg(`Imported ${valid.length} custom verses from ${file.name}`);
      } else {
        setDownloadMsg('JSON must be an array of { bookId, chapter, verse, textEn, textId }.');
      }
    } catch {
      setDownloadMsg('Could not parse Bible JSON file.');
    }
    e.target.value = '';
  };

  const handleSaveEditedVerse = async () => {
    if (!editingVerse) return;
    const updated = await saveBibleVerseEdit(editingVerse);
    setEditsMap(updated);
    setEditingVerse(null);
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
                  {universalisTitle || liturgical.celebrationTitle}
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
                <span className="font-medium">
                  {universalisDateLabel || liturgical.malaysiaDateStr}
                </span>
              </p>
              <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                <span className="text-[11px] font-semibold text-slate-500">Lectionary:</span>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-900 border border-amber-200">
                  Universalis (Asia-Malaysia) — citations &amp; date heading only
                </span>
                <a
                  href={universalisUrl || 'https://universalis.com/asia.malaysia/mass.htm'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-sky-300 hover:border-sky-500 text-[11px] font-semibold text-sky-700 hover:underline"
                  title="Open exact Jerusalem Bible Mass readings on Universalis (Asia-Malaysia)"
                >
                  <ExternalLink className="w-3 h-3" />
                  Open in Universalis
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 mt-1">
                <span className="text-[11px] font-semibold text-slate-500">Calendar:</span>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-sky-50 text-sky-900 border border-sky-200">
                  Asia-Malaysia (UTC+8)
                </span>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-stone-100 text-slate-700 border border-stone-200">
                  Active text: {activeTranslation}
                  {langMode === 'bilingual' ? ' + TB' : ''}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                <span className="text-[11px] font-semibold text-slate-500">
                  {universalisLoading ? 'Loading readings...' : 'Reading Guide:'}
                </span>
                {(universalisLoading ? [] : universalisCitations).map((ref) => (
                  <button
                    key={ref}
                    onClick={() => {
                      setQuickRef(ref);
                      void executeSearch(ref);
                    }}
                    className="px-2 py-0.5 rounded-md bg-white border border-stone-200 hover:border-amber-400 text-[11px] font-semibold text-amber-800 cursor-pointer"
                  >
                    {ref}
                  </button>
                ))}
                {!universalisLoading && universalisCitations.length === 0 && (
                  <a
                    href={universalisUrl || 'https://universalis.com/asia.malaysia/mass.htm'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-sky-200 hover:border-sky-400 text-[11px] font-medium text-sky-700 hover:underline"
                  >
                    <ExternalLink className="w-3 h-3" />
                    No local guide for this date — Open Universalis
                  </a>
                )}
                {universalisLoading && (
                  <span className="px-2 py-0.5 rounded-md bg-stone-100 text-stone-500 text-[11px] animate-pulse">Loading…</span>
                )}
              </div>
              {universalisError && (
                <p className="text-xs text-rose-600 mt-1">
                  Universalis fetch failed: {universalisError}. Using local calendar.
                </p>
              )}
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

      {/* Scripture Search (Press Enter!) & Book/Chapter/Verse Selector */}
      <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3 space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[230px]">
            <Search className="w-4 h-4 text-amber-600 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={quickRef}
              onChange={(e) => setQuickRef(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  void executeSearch();
                }
              }}
              placeholder='Type book/chapter/verse or keyword & press Enter (e.g. "Yohanes 3:16", "Sirakh 2", "kasih")'
              className="w-full pl-9 pr-16 py-2 rounded-xl bg-white border border-stone-300 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
            <button
              type="button"
              onClick={() => void executeSearch()}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-bold cursor-pointer"
            >
              Go
            </button>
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

          <button
            type="button"
            onClick={handleDownloadOffline}
            disabled={downloadingOffline}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer ${
              offlineReady
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                : 'bg-sky-600 hover:bg-sky-700 border-sky-700 text-white'
            }`}
            title="Cache all 73 books & chapters offline in browser"
          >
            {downloadingOffline ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : offlineReady ? (
              <CheckCircle2 className="w-3.5 h-3.5" />
            ) : (
              <DownloadCloud className="w-3.5 h-3.5" />
            )}
            {offlineReady ? 'Full Bible Offline' : 'Download Full Bible'}
          </button>

          <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-stone-300 hover:bg-stone-100 text-xs font-semibold text-slate-700 cursor-pointer">
            <Upload className="w-3.5 h-3.5 text-sky-600" />
            Import JSON
            <input type="file" accept=".json" onChange={handleImportJson} className="hidden" />
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedBookId}
            onChange={(e) => {
              setKeywordResults(null);
              setQuickRef('');
              setVerseFilter('');
              setSelectedBookId(e.target.value);
              setSelectedChapter(1);
            }}
            className="px-3 py-1.5 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-slate-800 max-w-[270px]"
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
              setKeywordResults(null);
              setQuickRef('');
              setVerseFilter('');
              setSelectedChapter(Number(e.target.value));
            }}
            className="px-3 py-1.5 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-slate-800"
          >
            {Array.from({ length: selectedBook.chapters }, (_, i) => i + 1).map((ch) => (
              <option key={ch} value={ch}>
                Chapter {ch}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={verseFilter}
            onChange={(e) => setVerseFilter(e.target.value)}
            placeholder="Verse (e.g. 16 or 1-5)"
            className="w-32 px-2.5 py-1.5 rounded-xl border border-stone-300 bg-white text-xs"
          />

          <button
            type="button"
            onClick={() =>
              setEditingVerse({
                bookId: selectedBook.id,
                chapter: selectedChapter,
                verse: (chapterVerses[chapterVerses.length - 1]?.verse ?? 0) + 1,
                textEn: '',
                textId: '',
              })
            }
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-stone-300 hover:bg-stone-100 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-amber-600" />
            Add / Edit Verse
          </button>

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

        {downloadMsg && (
          <div className="text-xs text-sky-900 bg-sky-50 border border-sky-200 rounded-xl px-3 py-1.5 flex items-center justify-between">
            <span>{downloadMsg}</span>
            <button onClick={() => setDownloadMsg('')} className="cursor-pointer">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Verse Results List */}
      <div className="flex-1 bg-white border border-stone-200 rounded-2xl p-3 overflow-y-auto max-h-[340px] space-y-2">
        {loadingVerses ? (
          <div className="py-12 text-center space-y-2">
            <Loader2 className="w-7 h-7 text-amber-600 animate-spin mx-auto" />
            <p className="text-xs font-semibold text-slate-500">
              Loading {selectedBook.nameEn} / {selectedBook.nameId} Chapter {selectedChapter}...
            </p>
          </div>
        ) : displayedVerses.length === 0 ? (
          <div className="py-10 px-4 text-center space-y-2">
            <BookOpen className="w-8 h-8 text-amber-400 mx-auto" />
            <p className="text-sm font-semibold text-slate-700">
              No verses found for this filter.
            </p>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Clear the verse filter or press <strong>Enter</strong> in the search bar to load any
              book, chapter, or keyword across all 73 Catholic books.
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
                          setEditingVerse({ ...v });
                        }}
                        className="p-1 rounded-lg text-slate-500 hover:bg-white hover:text-slate-900 cursor-pointer"
                        title="Edit English / Bahasa Indonesia verse"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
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

      {/* Edit English & Bahasa Indonesia Verse Modal */}
      {editingVerse && (
        <div className="fixed inset-0 z-50 bg-slate-900/30 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-stone-200 rounded-3xl shadow-2xl w-full max-w-lg p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h4 className="font-bold text-base text-slate-900">
                Edit Scripture Verse (English &amp; Bahasa Indonesia)
              </h4>
              <button onClick={() => setEditingVerse(null)} className="cursor-pointer">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs">
              <div>
                <label className="font-semibold text-slate-600">Book</label>
                <select
                  value={editingVerse.bookId}
                  onChange={(e) =>
                    setEditingVerse({ ...editingVerse, bookId: e.target.value })
                  }
                  className="w-full mt-1 px-2 py-1.5 rounded-xl border border-stone-300 bg-white"
                >
                  {CATHOLIC_BIBLE_BOOKS.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.nameEn}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-semibold text-slate-600">Chapter</label>
                <input
                  type="number"
                  min={1}
                  value={editingVerse.chapter}
                  onChange={(e) =>
                    setEditingVerse({ ...editingVerse, chapter: Number(e.target.value) || 1 })
                  }
                  className="w-full mt-1 px-2.5 py-1.5 rounded-xl border border-stone-300"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-600">Verse #</label>
                <input
                  type="number"
                  min={1}
                  value={editingVerse.verse}
                  onChange={(e) =>
                    setEditingVerse({ ...editingVerse, verse: Number(e.target.value) || 1 })
                  }
                  className="w-full mt-1 px-2.5 py-1.5 rounded-xl border border-stone-300"
                />
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-600">English Text</label>
                <textarea
                  rows={3}
                  value={editingVerse.textEn}
                  onChange={(e) =>
                    setEditingVerse({ ...editingVerse, textEn: e.target.value })
                  }
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-stone-300 text-sm"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-600">
                  Bahasa Indonesia / Malaysia Text
                </label>
                <textarea
                  rows={3}
                  value={editingVerse.textId}
                  onChange={(e) =>
                    setEditingVerse({ ...editingVerse, textId: e.target.value })
                  }
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-stone-300 text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setEditingVerse(null)}
                className="px-4 py-2 rounded-xl border border-stone-300 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEditedVerse}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Save Verse
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
