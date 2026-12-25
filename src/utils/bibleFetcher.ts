import { CATHOLIC_BIBLE_BOOKS, STARTER_BIBLE_VERSES } from '../data/catholicBible';
import type { BibleBookMeta, BibleVerseEntry } from '../types/worship';
import { loadJsonStore, saveJsonStore } from './storage';

const CHAPTER_CACHE_PREFIX = 'bible_ch_v2_';
const BIBLE_EDITS_KEY = 'bible_edits_v1';
const OFFLINE_INDEX_KEY = 'bible_offline_downloaded_v1';

interface BollsVerseRaw {
  pk?: number;
  verse: number;
  text: string;
  book?: number;
  chapter?: number;
}

export function cleanBibleHtmlText(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/<sup[^>]*>.*?<\/sup>/gi, '') // remove footnote markers like <sup>[7]</sup>
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '') // strip any remaining HTML tags
    .replace(/\s+/g, ' ')
    .trim();
}

export async function loadBibleEdits(): Promise<Record<string, BibleVerseEntry>> {
  const saved = await loadJsonStore<Record<string, BibleVerseEntry>>(BIBLE_EDITS_KEY);
  return saved ?? {};
}

export async function saveBibleVerseEdit(entry: BibleVerseEntry): Promise<Record<string, BibleVerseEntry>> {
  const edits = await loadBibleEdits();
  const key = `${entry.bookId}:${entry.chapter}:${entry.verse}`;
  const updated = { ...edits, [key]: entry };
  await saveJsonStore(BIBLE_EDITS_KEY, updated);
  return updated;
}

export async function isFullBibleDownloaded(): Promise<boolean> {
  const flag = await loadJsonStore<boolean>(OFFLINE_INDEX_KEY);
  return Boolean(flag);
}

export async function fetchChapterVerses(
  book: BibleBookMeta,
  chapter: number,
  editsMap: Record<string, BibleVerseEntry>,
  translation: string = 'NABRE'
): Promise<BibleVerseEntry[]> {
  const cacheKey = `${CHAPTER_CACHE_PREFIX}${translation}_${book.id}_${chapter}`;
  let baseVerses = await loadJsonStore<BibleVerseEntry[]>(cacheKey);

  if (!baseVerses || baseVerses.length === 0) {
    const enTranslation = translation && translation !== 'TB' ? translation : 'NABRE';
    const enUrl = `https://bolls.life/get-text/${encodeURIComponent(enTranslation)}/${book.bollsBookId}/${chapter}/`;
    const tbUrl =
      book.bollsBookId <= 66
        ? `https://bolls.life/get-text/TB/${book.bollsBookId}/${chapter}/`
        : null;

    const [enRes, idRes] = await Promise.allSettled([
      fetch(enUrl).then((r) => (r.ok ? (r.json() as Promise<BollsVerseRaw[]>) : [])),
      tbUrl
        ? fetch(tbUrl).then((r) => (r.ok ? (r.json() as Promise<BollsVerseRaw[]>) : []))
        : Promise.resolve([] as BollsVerseRaw[]),
    ]);

    const enList = enRes.status === 'fulfilled' ? enRes.value : [];
    const idList = idRes.status === 'fulfilled' ? idRes.value : [];

    const idByVerse = new Map<number, string>();
    for (const item of idList) {
      idByVerse.set(item.verse, cleanBibleHtmlText(item.text));
    }

    const enByVerse = new Map<number, string>();
    for (const item of enList) {
      enByVerse.set(item.verse, cleanBibleHtmlText(item.text));
    }

    // Merge starter curated verses (helpful for Indonesian Deuterocanonicals & offline fallback)
    const starterMap = new Map<number, BibleVerseEntry>();
    for (const s of STARTER_BIBLE_VERSES) {
      if (s.bookId === book.id && s.chapter === chapter) {
        starterMap.set(s.verse, s);
      }
    }

    const allVerseNums = new Set<number>([
      ...enByVerse.keys(),
      ...idByVerse.keys(),
      ...starterMap.keys(),
    ]);

    if (allVerseNums.size > 0) {
      const sorted = Array.from(allVerseNums).sort((a, b) => a - b);
      baseVerses = sorted.map((vNum) => {
        const starter = starterMap.get(vNum);
        return {
          bookId: book.id,
          chapter,
          verse: vNum,
          textEn:
            enByVerse.get(vNum) ||
            starter?.textEn ||
            '(English fallback unavailable — click Edit to add text)',
          textId:
            idByVerse.get(vNum) ||
            starter?.textId ||
            '(Bahasa ID fallback: belum tersedia otomatis — klik Edit untuk menambah teks)',
        };
      });
      await saveJsonStore(cacheKey, baseVerses);
    } else {
      baseVerses = [];
    }
  }

  // Overlay any user-edited English or Bahasa Indonesia verses
  const merged = baseVerses.map((v) => {
    const key = `${v.bookId}:${v.chapter}:${v.verse}`;
    return editsMap[key] ?? v;
  });

  // Also include any newly added custom verses in this book+chapter that weren't in baseVerses
  const existingNums = new Set(merged.map((v) => v.verse));
  for (const edit of Object.values(editsMap)) {
    if (edit.bookId === book.id && edit.chapter === chapter && !existingNums.has(edit.verse)) {
      merged.push(edit);
    }
  }

  return merged.sort((a, b) => a.verse - b.verse);
}

export async function downloadFullBibleOffline(
  onProgress: (msg: string) => void
): Promise<number> {
  onProgress('Downloading English Catholic Bible (NABRE - 73 books)...');
  const enResp = await fetch('https://bolls.life/static/translations/NABRE.json');
  if (!enResp.ok) throw new Error('Failed to download NABRE Bible dataset.');
  const enRaw = (await enResp.json()) as BollsVerseRaw[];

  onProgress('Downloading Bahasa Indonesia Bible (TB - 66 books)...');
  const idResp = await fetch('https://bolls.life/static/translations/TB.json');
  if (!idResp.ok) throw new Error('Failed to download Indonesian TB dataset.');
  const idRaw = (await idResp.json()) as BollsVerseRaw[];

  onProgress('Indexing & caching all chapters offline...');
  const bookByBollsId = new Map<number, BibleBookMeta>();
  for (const b of CATHOLIC_BIBLE_BOOKS) {
    bookByBollsId.set(b.bollsBookId, b);
  }

  const chapterMap = new Map<string, Map<number, BibleVerseEntry>>();

  const ensureChapter = (bookId: string, chap: number) => {
    const k = `${bookId}_${chap}`;
    let m = chapterMap.get(k);
    if (!m) {
      m = new Map<number, BibleVerseEntry>();
      chapterMap.set(k, m);
    }
    return m;
  };

  for (const v of enRaw) {
    if (!v.book || !v.chapter) continue;
    const meta = bookByBollsId.get(v.book);
    if (!meta) continue;
    const ch = ensureChapter(meta.id, v.chapter);
    ch.set(v.verse, {
      bookId: meta.id,
      chapter: v.chapter,
      verse: v.verse,
      textEn: cleanBibleHtmlText(v.text),
      textId: '',
    });
  }

  for (const v of idRaw) {
    if (!v.book || !v.chapter) continue;
    const meta = bookByBollsId.get(v.book);
    if (!meta) continue;
    const ch = ensureChapter(meta.id, v.chapter);
    const existing = ch.get(v.verse);
    const cleanedId = cleanBibleHtmlText(v.text);
    if (existing) {
      existing.textId = cleanedId;
    } else {
      ch.set(v.verse, {
        bookId: meta.id,
        chapter: v.chapter,
        verse: v.verse,
        textEn: '',
        textId: cleanedId,
      });
    }
  }

  // Merge starter Indonesian Deuterocanonical verses where TB doesn't have them
  for (const s of STARTER_BIBLE_VERSES) {
    const ch = ensureChapter(s.bookId, s.chapter);
    const existing = ch.get(s.verse);
    if (existing && !existing.textId) {
      existing.textId = s.textId;
    } else if (!existing) {
      ch.set(s.verse, { ...s });
    }
  }

  let totalVerses = 0;
  let savedCount = 0;
  const entries = Array.from(chapterMap.entries());
  for (const [k, verseMap] of entries) {
    const list = Array.from(verseMap.values())
      .map((item) => ({
        ...item,
        textId:
          item.textId ||
          '(Belum tersedia otomatis — klik Edit untuk menambah teks Bahasa Indonesia)',
      }))
      .sort((a, b) => a.verse - b.verse);
    totalVerses += list.length;
    // Save with both NABRE and TB prefixes so both translation lookups hit the offline cache
    await saveJsonStore(`${CHAPTER_CACHE_PREFIX}NABRE_${k}`, list);
    await saveJsonStore(`${CHAPTER_CACHE_PREFIX}TB_${k}`, list);
    savedCount++;
    if (savedCount % 100 === 0) {
      onProgress(`Cached ${savedCount}/${entries.length} chapters offline...`);
    }
  }

  await saveJsonStore(OFFLINE_INDEX_KEY, true);
  onProgress(`Ready offline! Cached ${totalVerses} verses across ${entries.length} chapters.`);
  return totalVerses;
}

export async function searchBibleOnlineKeywords(
  keyword: string,
  editsMap: Record<string, BibleVerseEntry>,
  translation: string = 'NABRE'
): Promise<BibleVerseEntry[]> {
  const q = keyword.trim();
  if (!q) return [];

  const bookByBollsId = new Map<number, BibleBookMeta>();
  for (const b of CATHOLIC_BIBLE_BOOKS) {
    bookByBollsId.set(b.bollsBookId, b);
  }

  const enTranslation = translation && translation !== 'TB' ? translation : 'NABRE';
  const [enRes, idRes] = await Promise.allSettled([
    fetch(
      `https://bolls.life/v2/find/${encodeURIComponent(enTranslation)}?search=${encodeURIComponent(q)}&limit=30`
    ).then((r) => (r.ok ? (r.json() as Promise<{ results: BollsVerseRaw[] }>) : { results: [] })),
    fetch(`https://bolls.life/v2/find/TB?search=${encodeURIComponent(q)}&limit=30`).then((r) =>
      r.ok ? (r.json() as Promise<{ results: BollsVerseRaw[] }>) : { results: [] }
    ),
  ]);

  const combined = new Map<string, BibleVerseEntry>();

  const enItems = enRes.status === 'fulfilled' ? enRes.value.results ?? [] : [];
  for (const item of enItems) {
    if (!item.book || !item.chapter) continue;
    const meta = bookByBollsId.get(item.book);
    if (!meta) continue;
    const key = `${meta.id}:${item.chapter}:${item.verse}`;
    combined.set(key, {
      bookId: meta.id,
      chapter: item.chapter,
      verse: item.verse,
      textEn: cleanBibleHtmlText(item.text),
      textId: '',
    });
  }

  const idItems = idRes.status === 'fulfilled' ? idRes.value.results ?? [] : [];
  for (const item of idItems) {
    if (!item.book || !item.chapter) continue;
    const meta = bookByBollsId.get(item.book);
    if (!meta) continue;
    const key = `${meta.id}:${item.chapter}:${item.verse}`;
    const existing = combined.get(key);
    if (existing) {
      existing.textId = cleanBibleHtmlText(item.text);
    } else {
      combined.set(key, {
        bookId: meta.id,
        chapter: item.chapter,
        verse: item.verse,
        textEn: '',
        textId: cleanBibleHtmlText(item.text),
      });
    }
  }

  // Apply user edits
  const results = Array.from(combined.values()).map((v) => {
    const key = `${v.bookId}:${v.chapter}:${v.verse}`;
    return editsMap[key] ?? v;
  });

  // Also search user edits & starter verses locally
  const lower = q.toLowerCase();
  for (const v of [...Object.values(editsMap), ...STARTER_BIBLE_VERSES]) {
    if (v.textEn.toLowerCase().includes(lower) || v.textId.toLowerCase().includes(lower)) {
      const key = `${v.bookId}:${v.chapter}:${v.verse}`;
      if (!combined.has(key)) {
        results.unshift(editsMap[key] ?? v);
      }
    }
  }

  return results.slice(0, 40);
}
