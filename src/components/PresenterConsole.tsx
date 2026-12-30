import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BookHeart,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Download,
  ExternalLink,
  EyeOff,
  FileSliders,
  HelpCircle,
  Image as ImageIcon,
  Info,
  Layers,
  ListOrdered,
  Lock,
  Monitor,
  Music,
  Music2,
  PauseCircle,
  PlayCircle,
  Radio,
  RotateCcw,
  Sliders,
  Sparkles,
  Trash2,
  Tv,
  Unlock,
  Upload,
  X,
} from 'lucide-react';
import {
  DEFAULT_BACKGROUND,
  DEFAULT_SONGS,
  DEFAULT_TEXT_SETTINGS,
  DEFAULT_THEME_POSTERS,
} from '../data/defaults';
import { DEFAULT_ORDER_OF_MASS } from '../data/orderOfMass';
import type {
  BackgroundConfig,
  BibleVerseEntry,
  BroadcastSnapshot,
  MassPart,
  MediaAsset,
  PptxDeck,
  QueueItem,
  SlidePayload,
  Song,
  TextSettings,
  ThemePoster,
  ToggleMode,
  VideoPlaybackSync,
} from '../types/worship';
import { createScreenChannel } from '../utils/broadcast';
import { useLiveSync } from '../hooks/useLiveSync';
import type { LiveSlideState } from '../types/liveSync';
import { getLiturgicalDayInfo, getMalaysiaDateParts } from '../utils/liturgicalCalendar';
import {
  getBlobAsset,
  loadJsonStore,
  loadLocalJson,
  saveJsonStore,
  saveLocalJson,
} from '../utils/storage';
import { AppearancePanel } from './AppearancePanel';
import { BiblePanel } from './BiblePanel';
import { MassPanel } from './MassPanel';
import { MediaPlayerPanel } from './MediaPlayerPanel';
import { PptxTalkPanel } from './PptxTalkPanel';
import { SlideStage } from './SlideStage';
import { SongLibraryPanel } from './SongLibraryPanel';
import {
  type ProjectorMode,
  applyProjectorMode,
  disposeProjector,
  loadProjectorMode,
} from '../utils/projectorWindow';
import { songToSlides } from '../utils/slideConverters';

type ActiveTab = 'songs' | 'bible' | 'mass' | 'pptx' | 'media' | 'appearance';

export const PresenterConsole: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('songs');
  const [showHelpModal, setShowHelpModal] = useState(false);

  // Persistent Libraries & Settings
  const [songs, setSongs] = useState<Song[]>(() =>
    loadLocalJson<Song[]>('sp_songs_v1', DEFAULT_SONGS)
  );
  const [bibleVerses, setBibleVerses] = useState<BibleVerseEntry[]>([]);
  const [massParts, setMassParts] = useState<MassPart[]>(() =>
    loadLocalJson<MassPart[]>('sp_mass_v1', DEFAULT_ORDER_OF_MASS)
  );
  const [pptxDecks, setPptxDecks] = useState<PptxDeck[]>([]);
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>([]);
  const [queue, setQueue] = useState<QueueItem[]>(() =>
    loadLocalJson<QueueItem[]>('sp_queue_v1', [])
  );

  const [textSettings, setTextSettings] = useState<TextSettings>(() =>
    loadLocalJson<TextSettings>('sp_text_v1', DEFAULT_TEXT_SETTINGS)
  );
  const [background, setBackground] = useState<BackgroundConfig>(() => {
    const loaded = loadLocalJson<BackgroundConfig>('sp_bg_v1', DEFAULT_BACKGROUND);
    return { ...DEFAULT_BACKGROUND, ...loaded, enabled: loaded.enabled ?? true };
  });
  const [posters, setPosters] = useState<ThemePoster[]>(() =>
    loadLocalJson<ThemePoster[]>('sp_posters_v1', DEFAULT_THEME_POSTERS)
  );
  const [activePosterId, setActivePosterId] = useState<string>(() =>
    loadLocalJson<string>('sp_poster_id_v1', DEFAULT_THEME_POSTERS[0].id)
  );

  // Live & Preview Deck State
  const [toggleMode, setToggleMode] = useState<ToggleMode>('theme');
  const [previewSlides, setPreviewSlides] = useState<SlidePayload[]>(() =>
    songToSlides(DEFAULT_SONGS[0])
  );
  const [previewIndex, setPreviewIndex] = useState(0);

  const [liveSlides, setLiveSlides] = useState<SlidePayload[]>([]);
  const [liveIndex, setLiveIndex] = useState(0);
  const [activeQueueLabel, setActiveQueueLabel] = useState<string>('');
  const [videoSync, setVideoSync] = useState<VideoPlaybackSync | null>(null);

  // Malaysia Clock & Service Timer
  const [clock, setClock] = useState(() => getMalaysiaDateParts());
  const liturgicalToday = getLiturgicalDayInfo();
  const [serviceSeconds, setServiceSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  // Projector / Screen Mode
  const [projectorMode, setProjectorMode] = useState<ProjectorMode>(loadProjectorMode);
  const [projectorBlocked, setProjectorBlocked] = useState(false);
  const [showProjectorHelp, setShowProjectorHelp] = useState(false);

  const channelRef = useRef<ReturnType<typeof createScreenChannel> | null>(null);
  const restoredSessionRef = useRef(false);

  const {
    liveState: syncedLiveState,
    recoveredFromStorage,
    broadcastState: broadcastLiveSyncState,
    isLockOwner,
    isLockedByOther,
    claimLock,
    releaseLock,
  } = useLiveSync({ role: 'presenter' });

  // Session Recovery: restore last live slide from localStorage on Presenter reload
  useEffect(() => {
    if (restoredSessionRef.current) return;
    restoredSessionRef.current = true;
    if (recoveredFromStorage && syncedLiveState.slideId && liveSlides.length === 0) {
      const recoveredSlide: SlidePayload = {
        id: syncedLiveState.slideId,
        sourceType: syncedLiveState.sourceType ?? 'song',
        title: syncedLiveState.title,
        subtitle: syncedLiveState.sectionLabel || undefined,
        mainText: syncedLiveState.lyrics,
        secondaryText: syncedLiveState.secondaryText,
        musicianMeta: {
          musicalKey: syncedLiveState.musicalKey,
          tempoBpm: syncedLiveState.tempoBpm,
          chords: syncedLiveState.chords,
          choirNotes: syncedLiveState.choirNotes,
        },
      };
      setLiveSlides([recoveredSlide]);
      setLiveIndex(0);
      setToggleMode(syncedLiveState.toggleMode);
      if (syncedLiveState.activeQueueLabel) {
        setActiveQueueLabel(syncedLiveState.activeQueueLabel);
      }
    }
  }, [recoveredFromStorage, syncedLiveState, liveSlides.length]);

  // Cleanup projector popup on unmount
  useEffect(() => {
    return () => disposeProjector();
  }, []);

  // Hydrate large IndexedDB stores (imported Bible, PPTX decks, media blobs, custom bg blobs)
  useEffect(() => {
    (async () => {
      const savedBible = await loadJsonStore<BibleVerseEntry[]>('imported_bible_v1');
      if (savedBible && savedBible.length > 0) {
        setBibleVerses(savedBible);
      }
      const savedDecks = await loadJsonStore<PptxDeck[]>('pptx_decks_v1');
      if (savedDecks && savedDecks.length > 0) {
        setPptxDecks(
          savedDecks.map((d) => ({
            ...d,
            passthroughMode: d.passthroughMode ?? 'convert',
          }))
        );
      }
      const savedMediaMeta = loadLocalJson<MediaAsset[]>('sp_media_meta_v1', []);
      if (savedMediaMeta.length > 0) {
        const hydrated: MediaAsset[] = [];
        for (const m of savedMediaMeta) {
          if (m.storedInIdb) {
            const blob = await getBlobAsset(m.id);
            if (blob) {
              hydrated.push({ ...m, url: URL.createObjectURL(blob) });
            }
          } else {
            hydrated.push(m);
          }
        }
        setMediaAssets(hydrated);
      }

      // Re-hydrate custom background blob if needed
      const bgSaved = loadLocalJson<BackgroundConfig>('sp_bg_v1', DEFAULT_BACKGROUND);
      if (bgSaved.kind !== 'animation') {
        const blob = await getBlobAsset(`custom-bg-${bgSaved.kind}`);
        if (blob) {
          setBackground({
            ...DEFAULT_BACKGROUND,
            ...bgSaved,
            enabled: bgSaved.enabled ?? true,
            customUrl: URL.createObjectURL(blob),
          });
        } else {
          setBackground(DEFAULT_BACKGROUND);
        }
      }
    })();
  }, []);

  // Persist local settings cleanly
  useEffect(() => saveLocalJson('sp_songs_v1', songs), [songs]);
  useEffect(() => saveLocalJson('sp_mass_v1', massParts), [massParts]);
  useEffect(() => saveLocalJson('sp_queue_v1', queue), [queue]);
  useEffect(() => saveLocalJson('sp_text_v1', textSettings), [textSettings]);
  useEffect(() => saveLocalJson('sp_bg_v1', background), [background]);
  useEffect(() => saveLocalJson('sp_posters_v1', posters), [posters]);
  useEffect(() => saveLocalJson('sp_poster_id_v1', activePosterId), [activePosterId]);
  useEffect(() => {
    saveLocalJson(
      'sp_media_meta_v1',
      mediaAssets.map((m) => ({ ...m, url: m.storedInIdb ? '' : m.url }))
    );
  }, [mediaAssets]);

  const activeThemePoster =
    posters.find((p) => p.id === activePosterId) ?? posters[0] ?? DEFAULT_THEME_POSTERS[0];

  const currentPreviewSlide = previewSlides[previewIndex] ?? null;
  const currentLiveSlide = liveSlides[liveIndex] ?? null;
  const nextLiveSlide = liveSlides[liveIndex + 1] ?? null;

  const buildSnapshot = useCallback((): BroadcastSnapshot => {
    return {
      toggleMode,
      liveSlide: currentLiveSlide,
      nextSlide: nextLiveSlide,
      textSettings,
      background,
      activeThemePoster,
      videoSync,
      activeQueueLabel,
      updatedAt: Date.now(),
    };
  }, [
    toggleMode,
    currentLiveSlide,
    nextLiveSlide,
    textSettings,
    background,
    activeThemePoster,
    videoSync,
    activeQueueLabel,
  ]);

  // Broadcast state whenever live state changes
  useEffect(() => {
    const channel = createScreenChannel((msg) => {
      if (msg.type === 'REQUEST_STATE') {
        channel.post({ type: 'STATE_UPDATE', payload: buildSnapshot() });
      }
    });
    channelRef.current = channel;
    channel.post({ type: 'STATE_UPDATE', payload: buildSnapshot() });
    return () => channel.close();
  }, [buildSnapshot]);

  // Broadcast live slide updates to Stage View & Lower-Third via useLiveSync
  useEffect(() => {
    if (recoveredFromStorage && syncedLiveState.slideId && liveSlides.length === 0) {
      return;
    }
    const nextState: LiveSlideState = {
      slideId: currentLiveSlide?.id ?? null,
      title: currentLiveSlide?.title ?? '',
      sectionLabel: currentLiveSlide?.subtitle ?? '',
      lyrics: currentLiveSlide?.mainText ?? '',
      secondaryText: currentLiveSlide?.secondaryText,
      chords: currentLiveSlide?.musicianMeta?.chords,
      musicalKey: currentLiveSlide?.musicianMeta?.musicalKey,
      tempoBpm: currentLiveSlide?.musicianMeta?.tempoBpm,
      choirNotes:
        currentLiveSlide?.musicianMeta?.choirNotes ??
        currentLiveSlide?.musicianMeta?.speakerNotes,
      nextTitle: nextLiveSlide?.title,
      nextSectionLabel: nextLiveSlide?.subtitle,
      nextLyrics: nextLiveSlide?.mainText,
      nextChords: nextLiveSlide?.musicianMeta?.chords,
      sourceType: currentLiveSlide?.sourceType,
      toggleMode,
      isBlank: toggleMode === 'blank' || toggleMode === 'theme' || !currentLiveSlide,
      activeQueueLabel: activeQueueLabel || undefined,
      updatedAt: Date.now(),
    };
    broadcastLiveSyncState(nextState);
  }, [
    currentLiveSlide,
    nextLiveSlide,
    toggleMode,
    activeQueueLabel,
    broadcastLiveSyncState,
    recoveredFromStorage,
    syncedLiveState.slideId,
    liveSlides.length,
  ]);

  // Clock & service timer ticks
  useEffect(() => {
    const id = setInterval(() => {
      setClock(getMalaysiaDateParts());
      if (timerRunning) {
        setServiceSeconds((s) => s + 1);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const handlePreviewSlides = (slides: SlidePayload[], index = 0) => {
    setPreviewSlides(slides);
    setPreviewIndex(index);
  };

  // Go Live: updates live deck unless currently PAUSED (Pause freezes live screen!)
  const handleGoLiveSlides = (slides: SlidePayload[], index = 0, label = '') => {
    setPreviewSlides(slides);
    setPreviewIndex(index);
    setVideoSync(null);
    setLiveSlides(slides);
    setLiveIndex(index);
    if (label) setActiveQueueLabel(label);
    setToggleMode('live');
  };

  const handlePushPreviewLive = () => {
    if (previewSlides.length === 0) return;
    setVideoSync(null);
    setLiveSlides(previewSlides);
    setLiveIndex(previewIndex);
    setToggleMode('live');
  };

  const handleStepLive = (delta: number) => {
    if (toggleMode === 'pause') return; // Pause freezes current slide on congregation screen
    if (liveSlides.length === 0) return;
    const nextIdx = Math.max(0, Math.min(liveSlides.length - 1, liveIndex + delta));
    setLiveIndex(nextIdx);
  };

  // Keyboard shortcuts for fast live worship operation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        handleStepLive(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        handleStepLive(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // Queue Helpers
  const addQueueItem = (item: Omit<QueueItem, 'queueId'>) => {
    setQueue((prev) => [
      ...prev,
      { ...item, queueId: `q-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` },
    ]);
  };

  const handleAddSongsToQueue = (chosen: Song[]) => {
    const items: QueueItem[] = chosen.map((s) => ({
      queueId: `q-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      label: s.title,
      categoryLabel: `Song • ${s.category}`,
      sourceType: 'song',
      slides: songToSlides(s),
    }));
    setQueue((prev) => [...prev, ...items]);
  };

  const moveQueueItem = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= queue.length) return;
    const copy = [...queue];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setQueue(copy);
  };

  const openScreenWindow = (mode: 'congregation' | 'musician') => {
    const url = `${window.location.origin}${window.location.pathname}?screen=${mode}`;
    window.open(url, `charismalive_${mode}`, 'noopener,width=1280,height=720');
  };

  const openCompanionView = (view: 'stage' | 'lower-third') => {
    const url = `${window.location.origin}${window.location.pathname}?view=${view}`;
    window.open(url, `charismalive_${view}`, 'noopener,width=1280,height=720');
  };

  const handleProjectVideo = (sync: VideoPlaybackSync | null, assetName?: string) => {
    setVideoSync(sync);
    if (sync) {
      const videoSlide: SlidePayload = {
        id: `video-${sync.updatedAt}`,
        sourceType: 'video',
        title: assetName ?? sync.name,
        mainText: '',
        videoUrl: sync.url,
      };
      setLiveSlides([videoSlide]);
      setLiveIndex(0);
      setToggleMode('live');
    }
  };

  const handleImportBible = async (entries: BibleVerseEntry[]) => {
    await saveJsonStore('imported_bible_v1', entries);
    setBibleVerses(entries);
  };

  const handleUpdatePptxDecks = async (decks: PptxDeck[]) => {
    setPptxDecks(decks);
    await saveJsonStore('pptx_decks_v1', decks);
  };

  const handleExportQueue = () => {
    const blob = new Blob([JSON.stringify(queue, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `charismalive-schedule-${liturgicalToday.isoDate}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportQueue = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (Array.isArray(parsed)) setQueue(parsed);
    } catch {
      // ignore invalid JSON
    }
    e.target.value = '';
  };

  const formatTimer = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return h > 0
      ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
      : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const tabs: { id: ActiveTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'songs', label: 'Songs & Lyrics', icon: Music2 },
    { id: 'bible', label: 'Bible & MY Calendar', icon: BookOpen },
    { id: 'mass', label: 'Order of Mass', icon: BookHeart },
    { id: 'pptx', label: 'PowerPoint Talks', icon: FileSliders },
    { id: 'media', label: 'Media Player', icon: Music },
    { id: 'appearance', label: 'Text & Backgrounds', icon: Sliders },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-slate-800 flex flex-col">
      {/* TOP BAR — Bright, warm, clear */}
      <header className="bg-white border-b border-stone-200 px-4 lg:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 text-white flex items-center justify-center font-serif font-bold text-xl shadow-sm">
            ✝
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 leading-tight">
              CharismaLive
            </h1>
            <p className="text-xs text-slate-500">
              {liturgicalToday.celebrationTitle} •{' '}
              <span className="text-amber-700 font-semibold">{liturgicalToday.season}</span>
            </p>
          </div>
        </div>

        {/* Malaysia Clock & Service Timer */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-950">
            <Clock className="w-4 h-4 text-amber-600" />
            <span className="font-mono text-sm">{clock.timeStr}</span>
            <span className="text-amber-700 hidden sm:inline">MYT</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-xs">
            <span className="text-slate-500 font-semibold">Timer:</span>
            <span className="font-mono font-bold text-slate-800">{formatTimer(serviceSeconds)}</span>
            <button
              onClick={() => setTimerRunning((r) => !r)}
              className="px-2 py-0.5 rounded bg-white border border-stone-300 hover:bg-stone-100 font-semibold cursor-pointer"
            >
              {timerRunning ? 'Pause' : 'Start'}
            </button>
            <button
              onClick={() => {
                setTimerRunning(false);
                setServiceSeconds(0);
              }}
              className="p-1 text-slate-500 hover:text-slate-800 cursor-pointer"
              title="Reset timer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Multi-Screen Window Launchers */}
          <button
            onClick={() => openScreenWindow('congregation')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold shadow-sm cursor-pointer"
          >
            <Monitor className="w-4 h-4" />
            Congregation Screen
          </button>
          <button
            onClick={() => openScreenWindow('musician')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-sm cursor-pointer"
          >
            <Music className="w-4 h-4" />
            Musician / Choir
          </button>
          <button
            onClick={() => openCompanionView('stage')}
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-amber-300 text-xs font-semibold shadow-sm cursor-pointer"
            title="Open dark Stage Confidence Monitor (?view=stage)"
          >
            <Tv className="w-3.5 h-3.5" />
            Stage View
          </button>
          <button
            onClick={() => openCompanionView('lower-third')}
            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm cursor-pointer"
            title="Open transparent OBS/vMix Lower-Third Overlay (?view=lower-third)"
          >
            <Layers className="w-3.5 h-3.5" />
            Lower-Third
          </button>
          <button
            type="button"
            onClick={() => (isLockOwner ? releaseLock() : claimLock())}
            className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
              isLockOwner
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                : isLockedByOther
                  ? 'bg-rose-50 border-rose-300 text-rose-800 hover:bg-rose-100'
                  : 'bg-stone-50 border-stone-200 text-slate-700 hover:bg-stone-100'
            }`}
            title={
              isLockOwner
                ? 'Operator Lock active on this tab — click to release'
                : isLockedByOther
                  ? 'Locked by another presenter tab — click to take over Operator Lock'
                  : 'Click to claim Operator Lock for this tab'
            }
          >
            {isLockOwner || isLockedByOther ? (
              <Lock className="w-3.5 h-3.5" />
            ) : (
              <Unlock className="w-3.5 h-3.5" />
            )}
            {isLockOwner ? 'Lock: ON' : isLockedByOther ? 'Locked (Take)' : 'Lock: OFF'}
          </button>

          <button
            onClick={() => setShowHelpModal(true)}
            className="p-2 rounded-xl border border-stone-200 hover:bg-stone-100 text-slate-600 cursor-pointer"
            title="How to use Multi-Screen & Guide"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* PROJECTOR / SCREEN MODE TOGGLE BAR */}
      <div className="bg-white border-b border-stone-200 px-4 lg:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Screen Mode
          </span>
          <div className="inline-flex rounded-lg border border-stone-300 bg-stone-50 p-0.5">
            {(['single', 'duplicate', 'extend'] as ProjectorMode[]).map((mode) => {
              const label =
                mode === 'single'
                  ? 'PC Only'
                  : mode === 'duplicate'
                    ? 'Duplicate'
                    : 'Extend';
              const isActive = projectorMode === mode;
              return (
                <button
                  key={mode}
                  onClick={() => {
                    const result = applyProjectorMode(mode);
                    setProjectorMode(result.mode);
                    setProjectorBlocked(result.blocked);
                  }}
                  className={`px-3 py-1.5 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Popup blocker warning */}
          {projectorBlocked && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-rose-50 border border-rose-200 text-[11px] font-semibold text-rose-700">
              <Info className="w-3 h-3" />
              Popup blocked! Allow popups for this site, then click Extend again.
            </span>
          )}

          {/* Duplicate mode mirror indicator */}
          {projectorMode === 'duplicate' && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-800">
              <Copy className="w-3 h-3" />
              Mirror Active
            </span>
          )}

          {/* Extend mode active indicator */}
          {projectorMode === 'extend' && !projectorBlocked && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-purple-50 border border-purple-200 text-[11px] font-semibold text-purple-800">
              <ExternalLink className="w-3 h-3" />
              Projector Popup Active
            </span>
          )}
        </div>

        {/* Help popover toggle */}
        <button
          onClick={() => setShowProjectorHelp((p) => !p)}
          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold text-slate-500 hover:text-slate-800 hover:bg-stone-100 cursor-pointer"
          title="How does Screen Mode work?"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">?</span>
        </button>
      </div>

      {/* PROJECTOR HELP POPOVER */}
      {showProjectorHelp && (
        <div className="bg-sky-50 border-b border-sky-200 px-4 lg:px-6 py-3">
          <div className="flex items-start justify-between gap-3 max-w-2xl">
            <div className="text-xs text-sky-900 space-y-1.5">
              <p className="font-bold text-sm">Screen Mode Help</p>
              <ul className="list-disc pl-4 space-y-1">
                <li>
                  <strong>PC Only</strong> — Presenter view only. No external window. Use this when
                  you do not have a second monitor or projector connected.
                </li>
                <li>
                  <strong>Duplicate</strong> — Sync is active (BroadcastChannel). Open{' '}
                  <strong>Congregation Screen</strong> manually and drag it to your projector.
                </li>
                <li>
                  <strong>Extend</strong> — Opens a dedicated projector popup window automatically.
                  Drag it to your second monitor / projector and click "Enter Fullscreen".
                </li>
              </ul>
              <p className="text-[11px] text-sky-700 mt-2 pt-1.5 border-t border-sky-200">
                <strong>Windows shortcut:</strong> Press <kbd className="px-1 py-0.5 rounded bg-sky-200 text-sky-900 font-mono">Win + P</kbd> to choose
                PC screen only, Duplicate, or Extend. Browsers cannot invoke <code>Win+P</code> directly — you
                must set up your displays in Windows first, then use the toggle above to manage the
                projector window.
              </p>
            </div>
            <button
              onClick={() => setShowProjectorHelp(false)}
              className="shrink-0 p-1 text-sky-500 hover:text-sky-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* MAIN PRESENTER WORKSPACE */}
      <main className="flex-1 grid grid-cols-1 xl:grid-cols-12 gap-4 p-4 lg:p-5 max-w-[1700px] w-full mx-auto">
        {/* LEFT COLUMN: Feature Tabs & Content */}
        <div className="xl:col-span-7 flex flex-col gap-3 min-h-[600px]">
          <nav className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition-all cursor-pointer ${
                  activeTab === id
                    ? 'bg-white text-amber-900 border-amber-300 shadow-sm ring-1 ring-amber-200'
                    : 'bg-stone-100/80 text-slate-600 border-transparent hover:bg-white hover:border-stone-200'
                }`}
              >
                <Icon className="w-4 h-4 text-amber-600" />
                {label}
              </button>
            ))}
          </nav>

          <div className="flex-1 bg-white/85 border border-stone-200 rounded-3xl p-4 shadow-xs">
            {activeTab === 'songs' && (
              <SongLibraryPanel
                songs={songs}
                onUpdateSongs={setSongs}
                onPreviewSlides={handlePreviewSlides}
                onGoLiveSlides={handleGoLiveSlides}
                onAddSongsToQueue={handleAddSongsToQueue}
              />
            )}
            {activeTab === 'bible' && (
              <BiblePanel
                customImportedVerses={bibleVerses}
                onImportBibleVerses={handleImportBible}
                onPreviewSlides={handlePreviewSlides}
                onGoLiveSlides={handleGoLiveSlides}
                onQueueScriptureSlides={(slides, label) =>
                  addQueueItem({
                    label,
                    categoryLabel: 'Scripture',
                    sourceType: 'scripture',
                    slides,
                  })
                }
              />
            )}
            {activeTab === 'mass' && (
              <MassPanel
                massParts={massParts}
                onUpdateMassParts={setMassParts}
                onPreviewSlides={handlePreviewSlides}
                onGoLiveSlides={handleGoLiveSlides}
                onQueueMassPart={(slides, label) =>
                  addQueueItem({
                    label,
                    categoryLabel: 'Order of Mass',
                    sourceType: 'mass',
                    slides,
                  })
                }
              />
            )}
            {activeTab === 'pptx' && (
              <PptxTalkPanel
                decks={pptxDecks}
                onUpdateDecks={handleUpdatePptxDecks}
                onPreviewSlides={handlePreviewSlides}
                onGoLiveSlides={handleGoLiveSlides}
                onQueueDeck={(slides, label) =>
                  addQueueItem({
                    label,
                    categoryLabel: 'PowerPoint Talk',
                    sourceType: 'pptx',
                    slides,
                  })
                }
              />
            )}
            {activeTab === 'media' && (
              <MediaPlayerPanel
                mediaAssets={mediaAssets}
                onUpdateMediaAssets={setMediaAssets}
                onProjectVideo={handleProjectVideo}
              />
            )}
            {activeTab === 'appearance' && (
              <AppearancePanel
                textSettings={textSettings}
                onUpdateTextSettings={setTextSettings}
                background={background}
                onUpdateBackground={setBackground}
                posters={posters}
                activePosterId={activePosterId}
                onSelectPoster={(id) => {
                  setActivePosterId(id);
                  setToggleMode('theme');
                }}
                onAddPoster={(poster) => setPosters((p) => [poster, ...p])}
              />
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Master Toggles, Dual Monitors & Service Queue */}
        <div className="xl:col-span-5 flex flex-col gap-3">
          {/* 4 MASTER OUTPUT TOGGLES: LIVE, PAUSE, BLANK, THEME */}
          <section className="bg-white border border-stone-200 rounded-3xl p-3.5 shadow-xs space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Screen Output Controls
              </span>
              <button
                type="button"
                onClick={() =>
                  setBackground((prev) => ({ ...prev, enabled: !prev.enabled }))
                }
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer ${
                  background.enabled
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                    : 'bg-stone-100 border-stone-300 text-slate-600 hover:bg-stone-200'
                }`}
                title="Toggle live worship background animation/media ON or OFF"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Live Background: {background.enabled ? 'ON' : 'OFF'}
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2">
              <button
                onClick={() => {
                  if (liveSlides.length === 0 && previewSlides.length > 0) {
                    handlePushPreviewLive();
                  } else {
                    setToggleMode('live');
                  }
                }}
                className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 rounded-2xl border-2 text-xs font-bold transition-all cursor-pointer ${
                  toggleMode === 'live'
                    ? 'bg-emerald-600 border-emerald-700 text-white shadow-md'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                }`}
              >
                <Radio className="w-4 h-4" />
                LIVE
              </button>

              <button
                onClick={() => setToggleMode('pause')}
                className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 rounded-2xl border-2 text-xs font-bold transition-all cursor-pointer ${
                  toggleMode === 'pause'
                    ? 'bg-amber-500 border-amber-600 text-white shadow-md'
                    : 'bg-amber-50 border-amber-200 text-amber-900 hover:bg-amber-100'
                }`}
              >
                <PauseCircle className="w-4 h-4" />
                PAUSE
              </button>

              <button
                onClick={() => setToggleMode('blank')}
                className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 rounded-2xl border-2 text-xs font-bold transition-all cursor-pointer ${
                  toggleMode === 'blank'
                    ? 'bg-sky-600 border-sky-700 text-white shadow-md'
                    : 'bg-sky-50 border-sky-200 text-sky-900 hover:bg-sky-100'
                }`}
              >
                <EyeOff className="w-4 h-4" />
                BLANK
              </button>

              <button
                onClick={() => setToggleMode('theme')}
                className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 rounded-2xl border-2 text-xs font-bold transition-all cursor-pointer ${
                  toggleMode === 'theme'
                    ? 'bg-purple-600 border-purple-700 text-white shadow-md'
                    : 'bg-purple-50 border-purple-200 text-purple-900 hover:bg-purple-100'
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                THEME
              </button>
            </div>
          </section>

          {/* DUAL STAGE MONITORS: PREVIEW + LIVE OUTPUT */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Preview Pane */}
            <div className="bg-white border border-stone-200 rounded-2xl p-2.5 shadow-xs flex flex-col gap-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Preview ({previewSlides.length ? `${previewIndex + 1}/${previewSlides.length}` : '0/0'})
                </span>
                <button
                  onClick={handlePushPreviewLive}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold cursor-pointer"
                >
                  <PlayCircle className="w-3.5 h-3.5" />
                  Send Live
                </button>
              </div>
              <div className="aspect-video w-full rounded-xl overflow-hidden border border-stone-200 bg-amber-50">
                <SlideStage
                  toggleMode="live"
                  slide={currentPreviewSlide}
                  textSettings={textSettings}
                  background={background}
                  activeThemePoster={activeThemePoster}
                  scale={0.28}
                />
              </div>
              <div className="flex items-center justify-between gap-1">
                <button
                  onClick={() => setPreviewIndex((i) => Math.max(0, i - 1))}
                  disabled={previewIndex <= 0}
                  className="flex-1 py-1 rounded-lg border border-stone-200 hover:bg-stone-50 disabled:opacity-40 text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Prev
                </button>
                <button
                  onClick={() =>
                    setPreviewIndex((i) => Math.min(previewSlides.length - 1, i + 1))
                  }
                  disabled={previewIndex >= previewSlides.length - 1}
                  className="flex-1 py-1 rounded-lg border border-stone-200 hover:bg-stone-50 disabled:opacity-40 text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer"
                >
                  Next <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Live Congregation Monitor */}
            <div className="bg-white border-2 border-emerald-300 rounded-2xl p-2.5 shadow-xs flex flex-col gap-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                  Live Screen ({toggleMode.toUpperCase()})
                </span>
                <span className="text-[11px] text-slate-500 font-semibold">
                  {liveSlides.length ? `${liveIndex + 1}/${liveSlides.length}` : 'Idle'}
                </span>
              </div>
              <div className="aspect-video w-full rounded-xl overflow-hidden border border-stone-200 bg-amber-50">
                <SlideStage
                  toggleMode={toggleMode}
                  slide={currentLiveSlide}
                  textSettings={textSettings}
                  background={background}
                  activeThemePoster={activeThemePoster}
                  videoSync={videoSync}
                  scale={0.28}
                />
              </div>
              <div className="flex items-center justify-between gap-1">
                <button
                  onClick={() => handleStepLive(-1)}
                  disabled={liveIndex <= 0 || toggleMode === 'pause'}
                  className="flex-1 py-1 rounded-lg border border-stone-200 hover:bg-stone-50 disabled:opacity-40 text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Prev Live
                </button>
                <button
                  onClick={() => handleStepLive(1)}
                  disabled={liveIndex >= liveSlides.length - 1 || toggleMode === 'pause'}
                  className="flex-1 py-1 rounded-lg border border-stone-200 hover:bg-stone-50 disabled:opacity-40 text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer"
                >
                  Next Live <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* SERVICE QUEUE (SCHEDULE) */}
          <section className="flex-1 bg-white border border-stone-200 rounded-3xl p-3.5 shadow-xs flex flex-col gap-2.5 min-h-[240px]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-2">
              <div className="flex items-center gap-2">
                <ListOrdered className="w-4 h-4 text-amber-600" />
                <h2 className="text-sm font-bold text-slate-900">
                  Service Queue ({queue.length})
                </h2>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleExportQueue}
                  disabled={queue.length === 0}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-stone-200 hover:bg-stone-50 disabled:opacity-40 text-[11px] font-semibold cursor-pointer"
                  title="Save schedule JSON"
                >
                  <Download className="w-3 h-3" /> Save
                </button>
                <label className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-stone-200 hover:bg-stone-50 text-[11px] font-semibold cursor-pointer">
                  <Upload className="w-3 h-3" /> Load
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImportQueue}
                    className="hidden"
                  />
                </label>
                {queue.length > 0 && (
                  <button
                    onClick={() => setQueue([])}
                    className="px-2 py-1 rounded-lg text-[11px] font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto max-h-[260px] space-y-1.5 pr-1">
              {queue.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-400">
                  Your service queue is empty. Select multiple songs, scripture verses, Mass parts,
                  or PowerPoint slides and click <strong>Queue</strong>.
                </div>
              ) : (
                queue.map((item, idx) => (
                  <div
                    key={item.queueId}
                    onClick={() => handlePreviewSlides(item.slides, 0)}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-stone-50/90 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 cursor-pointer"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-slate-800 truncate">
                        {idx + 1}. {item.label}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {item.categoryLabel} • {item.slides.length} slide(s)
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleGoLiveSlides(item.slides, 0, item.label);
                        }}
                        className="px-2 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold cursor-pointer"
                      >
                        Go Live
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          moveQueueItem(idx, -1);
                        }}
                        className="p-1 text-slate-500 hover:bg-white rounded cursor-pointer"
                        title="Move up"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          moveQueueItem(idx, 1);
                        }}
                        className="p-1 text-slate-500 hover:bg-white rounded cursor-pointer"
                        title="Move down"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setQueue((q) => q.filter((x) => x.queueId !== item.queueId));
                        }}
                        className="p-1 text-rose-500 hover:bg-rose-50 rounded cursor-pointer"
                        title="Remove from queue"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </main>

      {/* USER-FRIENDLY MULTI-SCREEN & QUICK GUIDE MODAL */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/30 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-stone-200 rounded-3xl shadow-2xl max-w-xl w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="font-bold text-lg text-slate-900">
                Multi-Screen Setup &amp; Quick Guide
              </h3>
              <button onClick={() => setShowHelpModal(false)} className="cursor-pointer">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-700">
              <li>
                <strong>Connect your Projector &amp; Choir Monitor</strong> using Extended Display mode
                in Windows/macOS.
              </li>
              <li>
                Click <strong>Congregation Screen</strong> in the top bar, drag that window onto the
                church projector screen, hover top-right, and click <strong>Enter Fullscreen</strong>.
              </li>
              <li>
                Click <strong>Musician / Choir Screen</strong> and drag it to the choir/band display so
                they see chords, tempo, current lyrics, and <em>Coming Up Next</em>.
              </li>
              <li>
                Use <strong>LIVE</strong>, <strong>PAUSE</strong> (freezes projector while you search),{' '}
                <strong>BLANK</strong> (background only), and <strong>THEME</strong> (welcome poster).
              </li>
              <li>
                Use <strong>← / →</strong> arrow keys anytime on the Presenter window to advance
                slides during Mass or Worship.
              </li>
            </ol>
            <div className="flex justify-end pt-2">
              <button
                onClick={() => setShowHelpModal(false)}
                className="px-5 py-2 rounded-xl bg-amber-600 text-white text-sm font-semibold cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
