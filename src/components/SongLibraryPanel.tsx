import React, { useMemo, useState } from 'react';
import {
  CheckSquare,
  Edit3,
  ListPlus,
  Music2,
  Play,
  Plus,
  Search,
  Square,
  Trash2,
  X,
} from 'lucide-react';
import type { SlidePayload, Song, SongCategory, SongSection } from '../types/worship';
import { songToSlides } from '../utils/slideConverters';

interface SongLibraryPanelProps {
  songs: Song[];
  onUpdateSongs: (songs: Song[]) => void;
  onPreviewSlides: (slides: SlidePayload[], index?: number) => void;
  onGoLiveSlides: (slides: SlidePayload[], index?: number, label?: string) => void;
  onAddSongsToQueue: (songs: Song[]) => void;
}

const ALPHABET_RANGES = [
  'All',
  'A-B',
  'C-D',
  'E-F',
  'G-H',
  'I-J',
  'K-L',
  'M-N',
  'O-P',
  'Q-R',
  'S-T',
  'U-V',
  'W-X',
  'Y-Z',
  '#',
];

const CATEGORIES: SongCategory[] = [
  'Entrance',
  'Kyrie / Gloria',
  'Psalm / Acclamation',
  'Offertory',
  'Holy / Communion',
  'Recessional',
  'Praise & Worship',
  'Marian',
];


export const SongLibraryPanel: React.FC<SongLibraryPanelProps> = ({
  songs,
  onUpdateSongs,
  onPreviewSlides,
  onGoLiveSlides,
  onAddSongsToQueue,
}) => {
  const [titleQuery, setTitleQuery] = useState('');
  const [searchLyricsToo, setSearchLyricsToo] = useState(true);
  const [alphabetFilter, setAlphabetFilter] = useState<string>('All');
  const [selectedSongIds, setSelectedSongIds] = useState<string[]>([]);
  const [activeSongId, setActiveSongId] = useState<string>(songs[0]?.id ?? '');
  const [editingSong, setEditingSong] = useState<Song | null>(null);

  const filteredSongs = useMemo(() => {
    const q = titleQuery.trim().toLowerCase();
    const matches = songs.filter((song) => {
      const trimmedTitle = song.title.trim();
      const firstChar = trimmedTitle.charAt(0).toUpperCase();

      if (alphabetFilter !== 'All') {
        if (alphabetFilter === '#') {
          if (/^[A-Z]$/.test(firstChar)) return false;
        } else {
          const [startChar, endChar] = alphabetFilter.split('-');
          if (firstChar < startChar || firstChar > endChar) return false;
        }
      }

      if (!q) return true;
      const inTitle = song.title.toLowerCase().includes(q);
      if (inTitle) return true;
      if (searchLyricsToo) {
        return song.sections.some((s) => s.lyrics.toLowerCase().includes(q));
      }
      return false;
    });

    return matches.sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: 'accent', numeric: true }));
  }, [songs, titleQuery, searchLyricsToo, alphabetFilter]);


  const activeSong = songs.find((s) => s.id === activeSongId) ?? filteredSongs[0] ?? null;

  const toggleSelect = (id: string) => {
    setSelectedSongIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleQueueSelected = () => {
    const chosen = songs.filter((s) => selectedSongIds.includes(s.id));
    if (chosen.length === 0) return;
    onAddSongsToQueue(chosen);
    setSelectedSongIds([]);
  };

  const handleCreateNewSong = () => {
    const fresh: Song = {
      id: `song-${Date.now()}`,
      title: 'New Worship Song',
      author: '',
      language: 'EN',
      category: 'Praise & Worship',
      musicalKey: 'C',
      tempoBpm: 80,
      choirNotes: '',
      sections: [
        { id: `sec-${Date.now()}-1`, label: 'Verse 1', chords: '', lyrics: 'Enter verse 1 lyrics here...' },
        { id: `sec-${Date.now()}-2`, label: 'Chorus', chords: '', lyrics: 'Enter chorus lyrics here...' },
      ],
    };
    setEditingSong(fresh);
  };

  const handleSaveEditedSong = (saved: Song) => {
    const exists = songs.some((s) => s.id === saved.id);
    const next = exists
      ? songs.map((s) => (s.id === saved.id ? saved : s))
      : [saved, ...songs];
    onUpdateSongs(next);
    setActiveSongId(saved.id);
    setEditingSong(null);
  };

  const handleDeleteSong = (id: string) => {
    const next = songs.filter((s) => s.id !== id);
    onUpdateSongs(next);
    setSelectedSongIds((prev) => prev.filter((x) => x !== id));
    if (activeSongId === id) {
      setActiveSongId(next[0]?.id ?? '');
    }
  };

  return (
    <div className="flex flex-col h-full gap-3">
      {/* Fast Search & Multi-select Toolbar */}
      <div className="flex flex-wrap items-center gap-2 bg-stone-50 border border-stone-200 rounded-2xl p-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-amber-600 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={titleQuery}
            onChange={(e) => setTitleQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && filteredSongs.length > 0) {
                e.preventDefault();
                const first = filteredSongs[0];
                setActiveSongId(first.id);
                if (e.shiftKey) {
                  onGoLiveSlides(songToSlides(first), 0, first.title);
                } else {
                  onPreviewSlides(songToSlides(first), 0);
                }
              }
            }}
            placeholder="Search songs by title or lyrics & press Enter..."
            className="w-full pl-9 pr-8 py-2 rounded-xl bg-white border border-stone-300 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          {titleQuery && (
            <button
              onClick={() => setTitleQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 px-2 cursor-pointer">
          <input
            type="checkbox"
            checked={searchLyricsToo}
            onChange={(e) => setSearchLyricsToo(e.target.checked)}
            className="rounded border-stone-300 text-amber-600 focus:ring-amber-500"
          />
          Also search lyrics
        </label>

        <button
          onClick={handleCreateNewSong}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-sm cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Song
        </button>

        {selectedSongIds.length > 0 && (
          <button
            onClick={handleQueueSelected}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold shadow-sm cursor-pointer"
          >
            <ListPlus className="w-4 h-4" />
            Queue Selected ({selectedSongIds.length})
          </button>
        )}
      </div>

      {/* Alphabetical Title Filter Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {ALPHABET_RANGES.map((range) => (
          <button
            key={range}
            onClick={() => setAlphabetFilter(range)}
            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer ${
              alphabetFilter === range
                ? 'bg-amber-100 text-amber-900 border-amber-300'
                : 'bg-white text-slate-600 border-stone-200 hover:bg-stone-50'
            }`}
          >
            {range}
          </button>
        ))}
      </div>

      {/* Two-column Song List + Sections */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-3 min-h-0">
        {/* Left: Searchable Song List with Multi-select Checkboxes */}
        <div className="md:col-span-5 bg-white border border-stone-200 rounded-2xl overflow-y-auto p-2 space-y-1 max-h-[430px]">
          {filteredSongs.length === 0 ? (
            <div className="p-6 text-center text-sm text-slate-400">
              No songs match “{titleQuery}”.
            </div>
          ) : (
            filteredSongs.map((song) => {
              const checked = selectedSongIds.includes(song.id);
              const isActive = activeSong?.id === song.id;
              return (
                <div
                  key={song.id}
                  onClick={() => {
                    setActiveSongId(song.id);
                    onPreviewSlides(songToSlides(song), 0);
                  }}
                  className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer transition-all ${
                    isActive
                      ? 'bg-amber-50 border-amber-300 shadow-xs'
                      : 'bg-white border-transparent hover:bg-stone-50 hover:border-stone-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSelect(song.id);
                    }}
                    className="text-amber-600 hover:text-amber-800 shrink-0 cursor-pointer"
                    title="Select to queue multiple songs"
                  >
                    {checked ? (
                      <CheckSquare className="w-4 h-4" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-300" />
                    )}
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm text-slate-800 truncate">
                      {song.title}
                    </div>
                    <div className="text-[11px] text-slate-500 flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded bg-stone-100 text-slate-600 font-medium">
                        {song.language}
                      </span>
                      <span>{song.category}</span>
                      {song.musicalKey && <span>• Key {song.musicalKey}</span>}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddSongsToQueue([song]);
                    }}
                    className="p-1.5 rounded-lg text-sky-600 hover:bg-sky-50 cursor-pointer"
                    title="Add song to Service Queue"
                  >
                    <ListPlus className="w-4 h-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Right: Active Song Sections (Click to Preview / Go Live) */}
        <div className="md:col-span-7 bg-white border border-stone-200 rounded-2xl p-3.5 overflow-y-auto max-h-[430px] flex flex-col gap-3">
          {activeSong ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-stone-100 pb-3">
                <div>
                  <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
                    <Music2 className="w-4 h-4 text-amber-600" />
                    {activeSong.title}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {activeSong.author || 'Traditional'} • {activeSong.sections.length} slides
                    {activeSong.musicalKey ? ` • Key ${activeSong.musicalKey}` : ''}
                    {activeSong.tempoBpm ? ` • ${activeSong.tempoBpm} BPM` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => onAddSongsToQueue([activeSong])}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-semibold border border-sky-200 cursor-pointer"
                  >
                    <ListPlus className="w-3.5 h-3.5" />
                    Queue
                  </button>
                  <button
                    onClick={() => setEditingSong(activeSong)}
                    className="p-1.5 rounded-lg border border-stone-200 hover:bg-stone-50 text-slate-600 cursor-pointer"
                    title="Edit song"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDeleteSong(activeSong.id)}
                    className="p-1.5 rounded-lg border border-stone-200 hover:bg-rose-50 text-rose-600 cursor-pointer"
                    title="Delete song"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                {activeSong.sections.map((sec, idx) => {
                  const slides = songToSlides(activeSong);
                  return (
                    <div
                      key={sec.id}
                      onClick={() => onPreviewSlides(slides, idx)}
                      className="group p-3 rounded-xl bg-stone-50/80 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 transition-all cursor-pointer"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                          {sec.label}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {sec.chords && (
                            <span className="text-[11px] font-mono text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                              {sec.chords}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onGoLiveSlides(slides, idx, activeSong.title);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs cursor-pointer"
                          >
                            <Play className="w-3 h-3" />
                            Go Live
                          </button>
                        </div>
                      </div>
                      <p className="text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                        {sec.lyrics}
                      </p>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="text-center text-sm text-slate-400 py-12">
              Select a song to view verses and go live.
            </div>
          )}
        </div>
      </div>

      {/* Song Editor Modal */}
      {editingSong && (
        <SongEditorModal
          song={editingSong}
          onClose={() => setEditingSong(null)}
          onSave={handleSaveEditedSong}
        />
      )}
    </div>
  );
};

const SongEditorModal: React.FC<{
  song: Song;
  onClose: () => void;
  onSave: (song: Song) => void;
}> = ({ song, onClose, onSave }) => {
  const [draft, setDraft] = useState<Song>(() => JSON.parse(JSON.stringify(song)));

  const updateSection = (idx: number, patch: Partial<SongSection>) => {
    setDraft((prev) => ({
      ...prev,
      sections: prev.sections.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    }));
  };

  const addSection = () => {
    setDraft((prev) => ({
      ...prev,
      sections: [
        ...prev.sections,
        {
          id: `sec-${Date.now()}`,
          label: `Verse ${prev.sections.length + 1}`,
          chords: '',
          lyrics: '',
        },
      ],
    }));
  };

  const removeSection = (idx: number) => {
    setDraft((prev) => ({
      ...prev,
      sections: prev.sections.filter((_, i) => i !== idx),
    }));
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/30 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-stone-200 rounded-3xl shadow-2xl w-full max-w-2xl max-h-[88vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 bg-amber-50/60">
          <h3 className="font-bold text-lg text-slate-900">Edit Song Lyrics &amp; Chords</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-stone-200/70 cursor-pointer">
            <X className="w-5 h-5 text-slate-600" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Song Title</label>
              <input
                type="text"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Author / Source</label>
              <input
                type="text"
                value={draft.author ?? ''}
                onChange={(e) => setDraft({ ...draft, author: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Category</label>
              <select
                value={draft.category}
                onChange={(e) => setDraft({ ...draft, category: e.target.value as SongCategory })}
                className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm bg-white"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Lang</label>
                <select
                  value={draft.language}
                  onChange={(e) =>
                    setDraft({ ...draft, language: e.target.value as Song['language'] })
                  }
                  className="w-full px-2 py-2 rounded-xl border border-stone-300 text-sm bg-white"
                >
                  <option value="EN">EN</option>
                  <option value="BM/ID">BM/ID</option>
                  <option value="Bilingual">Bilingual</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Key</label>
                <input
                  type="text"
                  value={draft.musicalKey ?? ''}
                  onChange={(e) => setDraft({ ...draft, musicalKey: e.target.value })}
                  placeholder="G"
                  className="w-full px-2 py-2 rounded-xl border border-stone-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">BPM</label>
                <input
                  type="number"
                  value={draft.tempoBpm ?? 80}
                  onChange={(e) => setDraft({ ...draft, tempoBpm: Number(e.target.value) })}
                  className="w-full px-2 py-2 rounded-xl border border-stone-300 text-sm"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Musician / Choir Notes
            </label>
            <input
              type="text"
              value={draft.choirNotes ?? ''}
              onChange={(e) => setDraft({ ...draft, choirNotes: e.target.value })}
              placeholder="e.g., Piano intro 4 bars, choir enters on chorus"
              className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-800">Sections / Slides</span>
              <button
                type="button"
                onClick={addSection}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-100 text-amber-900 text-xs font-semibold hover:bg-amber-200 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Section
              </button>
            </div>

            {draft.sections.map((sec, idx) => (
              <div key={sec.id} className="p-3 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={sec.label}
                    onChange={(e) => updateSection(idx, { label: e.target.value })}
                    placeholder="Verse 1 / Chorus"
                    className="w-36 px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white text-xs font-semibold"
                  />
                  <input
                    type="text"
                    value={sec.chords ?? ''}
                    onChange={(e) => updateSection(idx, { chords: e.target.value })}
                    placeholder="Chords (e.g. G  C  D  G)"
                    className="flex-1 px-2.5 py-1.5 rounded-lg border border-stone-300 bg-white text-xs font-mono"
                  />
                  {draft.sections.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeSection(idx)}
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <textarea
                  rows={3}
                  value={sec.lyrics}
                  onChange={(e) => updateSection(idx, { lyrics: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-sm"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="px-6 py-4 border-t border-stone-200 bg-stone-50 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-stone-300 text-sm font-semibold text-slate-700 hover:bg-stone-100 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onSave(draft)}
            className="px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold cursor-pointer"
          >
            Save Song
          </button>
        </div>
      </div>
    </div>
  );
};
