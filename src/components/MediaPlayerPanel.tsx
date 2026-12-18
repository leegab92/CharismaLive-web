import React, { useEffect, useRef, useState } from 'react';
import {
  Film,
  Link2,
  MonitorPlay,
  Music,
  Pause,
  Play,
  Repeat,
  Square,
  Trash2,
  Upload,
  Volume2,
} from 'lucide-react';
import type { MediaAsset, VideoPlaybackSync } from '../types/worship';
import { deleteBlobAsset, saveBlobAsset } from '../utils/storage';

interface MediaPlayerPanelProps {
  mediaAssets: MediaAsset[];
  onUpdateMediaAssets: (items: MediaAsset[]) => void;
  onProjectVideo: (sync: VideoPlaybackSync | null, assetName?: string) => void;
}

function formatDuration(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const MediaPlayerPanel: React.FC<MediaPlayerPanelProps> = ({
  mediaAssets,
  onUpdateMediaAssets,
  onProjectVideo,
}) => {
  const [selectedId, setSelectedId] = useState<string>(mediaAssets[0]?.id ?? '');
  const [remoteUrl, setRemoteUrl] = useState('');
  const [remoteName, setRemoteName] = useState('');
  const [remoteKind, setRemoteKind] = useState<'audio' | 'video'>('audio');

  const [isPlaying, setIsPlaying] = useState(false);
  const [loop, setLoop] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [projectingToScreen, setProjectingToScreen] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeAsset = mediaAssets.find((m) => m.id === selectedId) ?? mediaAssets[0] ?? null;

  const getActiveElement = (): HTMLMediaElement | null => {
    if (!activeAsset) return null;
    return activeAsset.kind === 'video' ? videoRef.current : audioRef.current;
  };

  useEffect(() => {
    const el = activeAsset
      ? activeAsset.kind === 'video'
        ? videoRef.current
        : audioRef.current
      : null;
    if (el) {
      el.volume = volume;
      el.loop = loop;
    }
  }, [volume, loop, activeAsset]);

  const syncProjection = (playingState: boolean, timeVal: number) => {
    if (!activeAsset || activeAsset.kind !== 'video' || !projectingToScreen) return;
    onProjectVideo(
      {
        url: activeAsset.url,
        name: activeAsset.name,
        playing: playingState,
        mutedOnProjection: false,
        currentTime: timeVal,
        loop,
        updatedAt: Date.now(),
      },
      activeAsset.name
    );
  };

  const handleUploadMedia = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    const added: MediaAsset[] = [];
    for (const file of files) {
      const id = `media-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const isVideo = file.type.startsWith('video/') || /\.(mp4|webm|mov)$/i.test(file.name);
      await saveBlobAsset(id, file);
      const url = URL.createObjectURL(file);
      added.push({
        id,
        name: file.name,
        kind: isVideo ? 'video' : 'audio',
        mimeType: file.type || (isVideo ? 'video/mp4' : 'audio/mpeg'),
        url,
        storedInIdb: true,
      });
    }

    const next = [...added, ...mediaAssets];
    onUpdateMediaAssets(next);
    setSelectedId(added[0].id);
    e.target.value = '';
  };

  const handleAddRemoteUrl = () => {
    if (!remoteUrl.trim()) return;
    const item: MediaAsset = {
      id: `media-url-${Date.now()}`,
      name: remoteName.trim() || remoteUrl.trim(),
      kind: remoteKind,
      mimeType: remoteKind === 'video' ? 'video/mp4' : 'audio/mpeg',
      url: remoteUrl.trim(),
      storedInIdb: false,
    };
    onUpdateMediaAssets([item, ...mediaAssets]);
    setSelectedId(item.id);
    setRemoteUrl('');
    setRemoteName('');
  };

  const handleDeleteAsset = async (asset: MediaAsset) => {
    if (asset.storedInIdb) {
      await deleteBlobAsset(asset.id).catch(() => {});
    }
    const next = mediaAssets.filter((m) => m.id !== asset.id);
    onUpdateMediaAssets(next);
    if (selectedId === asset.id) {
      setIsPlaying(false);
      setProjectingToScreen(false);
      onProjectVideo(null);
      setSelectedId(next[0]?.id ?? '');
    }
  };

  const togglePlay = async () => {
    const el = getActiveElement();
    if (!el) return;
    if (el.paused) {
      await el.play().catch(() => {});
      setIsPlaying(true);
      syncProjection(true, el.currentTime);
    } else {
      el.pause();
      setIsPlaying(false);
      syncProjection(false, el.currentTime);
    }
  };

  const stopMedia = () => {
    const el = getActiveElement();
    if (el) {
      el.pause();
      el.currentTime = 0;
    }
    setIsPlaying(false);
    setCurrentTime(0);
    if (projectingToScreen) {
      syncProjection(false, 0);
    }
  };

  const toggleProjectVideo = () => {
    if (!activeAsset || activeAsset.kind !== 'video') return;
    const nextProj = !projectingToScreen;
    setProjectingToScreen(nextProj);
    if (nextProj) {
      const el = videoRef.current;
      onProjectVideo(
        {
          url: activeAsset.url,
          name: activeAsset.name,
          playing: isPlaying,
          mutedOnProjection: false,
          currentTime: el?.currentTime ?? 0,
          loop,
          updatedAt: Date.now(),
        },
        activeAsset.name
      );
    } else {
      onProjectVideo(null);
    }
  };

  return (
    <div className="flex flex-col gap-3 h-full">
      {/* Upload & URL Bar */}
      <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Media Player (MP3 Audio &amp; MP4/WebM Video)
            </h3>
            <p className="text-[11px] text-slate-500">
              Play MP3 music in the background or project videos live to the Congregation screen
            </p>
          </div>
          <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-sm cursor-pointer">
            <Upload className="w-4 h-4" />
            Upload MP3 / Video
            <input
              type="file"
              accept="audio/*,video/*,.mp3,.wav,.ogg,.mp4,.webm"
              multiple
              onChange={handleUploadMedia}
              className="hidden"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link2 className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={remoteName}
            onChange={(e) => setRemoteName(e.target.value)}
            placeholder="Track title"
            className="w-36 px-2.5 py-1.5 rounded-xl border border-stone-300 bg-white text-xs"
          />
          <input
            type="url"
            value={remoteUrl}
            onChange={(e) => setRemoteUrl(e.target.value)}
            placeholder="Or paste direct MP3 / MP4 URL..."
            className="flex-1 min-w-[180px] px-2.5 py-1.5 rounded-xl border border-stone-300 bg-white text-xs"
          />
          <select
            value={remoteKind}
            onChange={(e) => setRemoteKind(e.target.value as 'audio' | 'video')}
            className="px-2.5 py-1.5 rounded-xl border border-stone-300 bg-white text-xs"
          >
            <option value="audio">Audio (MP3)</option>
            <option value="video">Video (MP4)</option>
          </select>
          <button
            onClick={handleAddRemoteUrl}
            className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold cursor-pointer"
          >
            Add URL
          </button>
        </div>
      </div>

      {/* Playlist + Active Player */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-3 min-h-0">
        <div className="md:col-span-5 bg-white border border-stone-200 rounded-2xl p-2 space-y-1 overflow-y-auto max-h-[360px]">
          {mediaAssets.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-400">
              No MP3 or video files loaded yet. Upload files above to begin.
            </div>
          ) : (
            mediaAssets.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  stopMedia();
                  setSelectedId(item.id);
                }}
                className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border cursor-pointer ${
                  activeAsset?.id === item.id
                    ? 'bg-amber-50 border-amber-300'
                    : 'bg-white border-transparent hover:bg-stone-50'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  {item.kind === 'video' ? (
                    <Film className="w-4 h-4 text-sky-600 shrink-0" />
                  ) : (
                    <Music className="w-4 h-4 text-amber-600 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-800 truncate">{item.name}</div>
                    <div className="text-[10px] text-slate-500 uppercase">{item.kind}</div>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteAsset(item);
                  }}
                  className="p-1 text-rose-500 hover:bg-rose-50 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="md:col-span-7 bg-white border border-stone-200 rounded-2xl p-4 flex flex-col justify-between gap-3">
          {activeAsset ? (
            <>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900 truncate">
                    {activeAsset.name}
                  </span>
                  {activeAsset.kind === 'video' && (
                    <button
                      onClick={toggleProjectVideo}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                        projectingToScreen
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-sky-50 text-sky-800 border border-sky-200 hover:bg-sky-100'
                      }`}
                    >
                      <MonitorPlay className="w-3.5 h-3.5" />
                      {projectingToScreen
                        ? 'Video Live on Screen (Click to Stop)'
                        : 'Project Video to Congregation'}
                    </button>
                  )}
                </div>

                {activeAsset.kind === 'video' ? (
                  <video
                    ref={videoRef}
                    src={activeAsset.url}
                    muted={projectingToScreen}
                    onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                    onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                    onEnded={() => setIsPlaying(false)}
                    className="w-full max-h-48 rounded-xl bg-stone-100 border border-stone-200 object-contain"
                  />
                ) : (
                  <div className="h-32 rounded-2xl bg-gradient-to-br from-amber-50 to-sky-50 border border-amber-200 flex flex-col items-center justify-center gap-2">
                    <Music className={`w-10 h-10 text-amber-600 ${isPlaying ? 'animate-pulse' : ''}`} />
                    <span className="text-xs font-semibold text-slate-600">
                      {isPlaying ? 'Playing Audio Track...' : 'Audio Ready (MP3 / WAV)'}
                    </span>
                    <audio
                      ref={audioRef}
                      src={activeAsset.url}
                      onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                      onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                      onEnded={() => setIsPlaying(false)}
                    />
                  </div>
                )}
              </div>

              {/* Transport & Volume Controls */}
              <div className="space-y-2 pt-2 border-t border-stone-100">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                  <span>{formatDuration(currentTime)}</span>
                  <input
                    type="range"
                    min={0}
                    max={duration || 100}
                    value={currentTime}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      const el = getActiveElement();
                      if (el) el.currentTime = val;
                      setCurrentTime(val);
                      syncProjection(isPlaying, val);
                    }}
                    className="flex-1 accent-amber-600"
                  />
                  <span>{formatDuration(duration)}</span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={togglePlay}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold cursor-pointer"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      {isPlaying ? 'Pause' : 'Play'}
                    </button>
                    <button
                      onClick={stopMedia}
                      className="p-2 rounded-xl border border-stone-300 hover:bg-stone-100 text-slate-700 cursor-pointer"
                      title="Stop"
                    >
                      <Square className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setLoop((l) => !l)}
                      className={`p-2 rounded-xl border cursor-pointer ${
                        loop
                          ? 'bg-amber-100 border-amber-300 text-amber-900'
                          : 'border-stone-300 text-slate-500 hover:bg-stone-100'
                      }`}
                      title="Loop playback"
                    >
                      <Repeat className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-slate-500" />
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={volume}
                      onChange={(e) => setVolume(Number(e.target.value))}
                      className="w-24 accent-amber-600"
                    />
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="py-14 text-center text-sm text-slate-400">
              Select or upload an MP3 or Video file to play.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
