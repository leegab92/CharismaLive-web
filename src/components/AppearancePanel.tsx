import React from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Image as ImageIcon,
  Palette,
  Sparkles,
  Type,
  Upload,
  Video,
} from 'lucide-react';
import { ANIMATION_PRESETS } from '../data/defaults';
import type {
  BackgroundConfig,
  FontFamilyMode,
  TextCaseMode,
  TextSettings,
  ThemePoster,
} from '../types/worship';
import { saveBlobAsset } from '../utils/storage';

interface AppearancePanelProps {
  textSettings: TextSettings;
  onUpdateTextSettings: (next: TextSettings) => void;
  background: BackgroundConfig;
  onUpdateBackground: (next: BackgroundConfig) => void;
  posters: ThemePoster[];
  activePosterId: string;
  onSelectPoster: (id: string) => void;
  onAddPoster: (poster: ThemePoster) => void;
}

const BRIGHT_INK_PRESETS = [
  { label: 'Deep Slate', hex: '#1E293B' },
  { label: 'Midnight Navy', hex: '#0F172A' },
  { label: 'Warm Espresso', hex: '#451A03' },
  { label: 'Royal Blue', hex: '#1E3A8A' },
  { label: 'Burgundy Wine', hex: '#7F1D1D' },
  { label: 'Crisp White', hex: '#FFFFFF' },
];

export const AppearancePanel: React.FC<AppearancePanelProps> = ({
  textSettings,
  onUpdateTextSettings,
  background,
  onUpdateBackground,
  posters,
  activePosterId,
  onSelectPoster,
  onAddPoster,
}) => {
  const handleUploadBgMedia = async (
    e: React.ChangeEvent<HTMLInputElement>,
    kind: 'image' | 'video'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const key = `custom-bg-${kind}`;
    await saveBlobAsset(key, file);
    const url = URL.createObjectURL(file);
    onUpdateBackground({
      ...background,
      kind,
      customUrl: url,
      customName: file.name,
    });
    e.target.value = '';
  };

  const handleUploadPoster = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const id = `poster-${Date.now()}`;
    await saveBlobAsset(id, file);
    const url = URL.createObjectURL(file);
    const poster: ThemePoster = {
      id,
      title: file.name.replace(/\.[^.]+$/, ''),
      subtitle: 'Custom CharismaLive Theme Poster',
      kind: 'image',
      imageUrl: url,
    };
    onAddPoster(poster);
    onSelectPoster(poster.id);
    e.target.value = '';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 overflow-y-auto max-h-[470px] pr-1">
      {/* TEXT SETTINGS CARD */}
      <section className="bg-white border border-stone-200 rounded-2xl p-4 space-y-3.5">
        <div className="flex items-center gap-2 border-b border-stone-100 pb-2">
          <Type className="w-4 h-4 text-amber-600" />
          <h3 className="text-sm font-bold text-slate-900">
            Text Settings (Size, Colour, Capitalisation)
          </h3>
        </div>

        {/* Font Size & Line Height */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
              <span>Font Size</span>
              <span>{textSettings.fontSize}px</span>
            </div>
            <input
              type="range"
              min={24}
              max={84}
              value={textSettings.fontSize}
              onChange={(e) =>
                onUpdateTextSettings({ ...textSettings, fontSize: Number(e.target.value) })
              }
              className="w-full accent-amber-600"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
              <span>Line Spacing</span>
              <span>{textSettings.lineHeight.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={1.1}
              max={1.8}
              step={0.05}
              value={textSettings.lineHeight}
              onChange={(e) =>
                onUpdateTextSettings({ ...textSettings, lineHeight: Number(e.target.value) })
              }
              className="w-full accent-amber-600"
            />
          </div>
        </div>

        {/* Capitalisation */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">
            Capitalisation Mode
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {(
              [
                { id: 'normal', label: 'Normal' },
                { id: 'uppercase', label: 'UPPER' },
                { id: 'lowercase', label: 'lower' },
                { id: 'capitalize', label: 'Title Case' },
              ] as { id: TextCaseMode; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                onClick={() => onUpdateTextSettings({ ...textSettings, textCase: opt.id })}
                className={`py-1.5 px-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                  textSettings.textCase === opt.id
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-stone-50 text-slate-700 border-stone-200 hover:bg-stone-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Font Family & Alignment */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Font Style</label>
            <select
              value={textSettings.fontFamily}
              onChange={(e) =>
                onUpdateTextSettings({
                  ...textSettings,
                  fontFamily: e.target.value as FontFamilyMode,
                })
              }
              className="w-full px-2.5 py-1.5 rounded-xl border border-stone-300 bg-white text-xs font-medium"
            >
              <option value="sans">Modern Sans (Clean)</option>
              <option value="serif">Liturgical Serif</option>
              <option value="classic">Classic Palatino</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Alignment</label>
            <div className="grid grid-cols-3 gap-1">
              {(
                [
                  { id: 'left', icon: AlignLeft },
                  { id: 'center', icon: AlignCenter },
                  { id: 'right', icon: AlignRight },
                ] as const
              ).map(({ id, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => onUpdateTextSettings({ ...textSettings, align: id })}
                  className={`py-1.5 flex items-center justify-center rounded-xl border cursor-pointer ${
                    textSettings.align === id
                      ? 'bg-amber-100 border-amber-400 text-amber-900'
                      : 'bg-stone-50 border-stone-200 text-slate-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Text Colors */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-600">Main Text Colour</span>
            <div className="flex items-center gap-1.5">
              {BRIGHT_INK_PRESETS.map((c) => (
                <button
                  key={c.hex}
                  onClick={() => onUpdateTextSettings({ ...textSettings, color: c.hex })}
                  title={c.label}
                  className={`w-5 h-5 rounded-full border cursor-pointer ${
                    textSettings.color === c.hex
                      ? 'ring-2 ring-amber-500 border-white'
                      : 'border-stone-300'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
              <input
                type="color"
                value={textSettings.color}
                onChange={(e) =>
                  onUpdateTextSettings({ ...textSettings, color: e.target.value })
                }
                className="w-6 h-6 rounded border-0 cursor-pointer"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-600">
              Translation / Subtitle Colour
            </span>
            <input
              type="color"
              value={textSettings.secondaryColor}
              onChange={(e) =>
                onUpdateTextSettings({ ...textSettings, secondaryColor: e.target.value })
              }
              className="w-7 h-6 rounded border-0 cursor-pointer"
            />
          </div>
        </div>

        {/* Readability Enhancements */}
        <div className="flex flex-wrap gap-4 pt-1">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={textSettings.backdropCard}
              onChange={(e) =>
                onUpdateTextSettings({ ...textSettings, backdropCard: e.target.checked })
              }
              className="rounded border-stone-300 text-amber-600"
            />
            Bright Frosted Card (Anti-dampen clarity)
          </label>
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={textSettings.textShadow}
              onChange={(e) =>
                onUpdateTextSettings({ ...textSettings, textShadow: e.target.checked })
              }
              className="rounded border-stone-300 text-amber-600"
            />
            Soft Glow Shadow
          </label>
        </div>
      </section>

      {/* BACKGROUND ANIMATIONS, UPLOADS & THEME POSTERS */}
      <section className="bg-white border border-stone-200 rounded-2xl p-4 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <h3 className="text-sm font-bold text-slate-900">
              Live Backgrounds &amp; Theme Posters
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                onUpdateBackground({ ...background, enabled: !background.enabled })
              }
              className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                background.enabled
                  ? 'bg-emerald-600 text-white border-emerald-700'
                  : 'bg-stone-100 text-slate-700 border-stone-300'
              }`}
            >
              Live BG: {background.enabled ? 'ON' : 'OFF'}
            </button>
            <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-xs font-semibold text-slate-700 cursor-pointer">
              <ImageIcon className="w-3.5 h-3.5 text-amber-700" />
              Upload Image
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleUploadBgMedia(e, 'image')}
                className="hidden"
              />
            </label>
            <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-xs font-semibold text-slate-700 cursor-pointer">
              <Video className="w-3.5 h-3.5 text-sky-700" />
              Upload Video
              <input
                type="file"
                accept="video/mp4,video/webm"
                onChange={(e) => handleUploadBgMedia(e, 'video')}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* Built-in Bright Live Animations */}
        <div>
          <div className="text-xs font-semibold text-slate-600 mb-1.5">
            Built-in Live Animations
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {ANIMATION_PRESETS.map((preset) => {
              const active =
                background.kind === 'animation' && background.animationId === preset.id;
              return (
                <button
                  key={preset.id}
                  onClick={() =>
                    onUpdateBackground({
                      ...background,
                      kind: 'animation',
                      animationId: preset.id,
                    })
                  }
                  className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'border-amber-500 ring-2 ring-amber-200'
                      : 'border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <div
                    className="h-9 rounded-lg mb-1.5 border border-stone-200/70"
                    style={{ background: preset.previewCss }}
                  />
                  <div className="text-[11px] font-bold text-slate-800 truncate">
                    {preset.name}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {background.kind !== 'animation' && background.customName && (
          <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-900">
            <span>
              Active Custom {background.kind === 'image' ? 'Image' : 'Video'}:{' '}
              <strong>{background.customName}</strong>
            </span>
            <button
              onClick={() =>
                onUpdateBackground({ ...background, kind: 'animation' })
              }
              className="underline font-semibold cursor-pointer"
            >
              Use Animation
            </button>
          </div>
        )}

        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
            <span>Bright Veil Overlay (keeps words luminous)</span>
            <span>{Math.round(background.brightnessOverlay * 100)}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={0.5}
            step={0.05}
            value={background.brightnessOverlay}
            onChange={(e) =>
              onUpdateBackground({
                ...background,
                brightnessOverlay: Number(e.target.value),
              })
            }
            className="w-full accent-amber-600"
          />
        </div>

        {/* Theme Screensaver Posters */}
        <div className="pt-2 border-t border-stone-100 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-purple-600" />
              Theme / Screensaver Posters (for Theme Toggle)
            </span>
            <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-900 text-xs font-semibold cursor-pointer">
              <Upload className="w-3 h-3" />
              Upload Poster
              <input
                type="file"
                accept="image/*"
                onChange={handleUploadPoster}
                className="hidden"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {posters.map((p) => (
              <button
                key={p.id}
                onClick={() => onSelectPoster(p.id)}
                className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                  activePosterId === p.id
                    ? 'border-purple-500 bg-purple-50/50 ring-2 ring-purple-200'
                    : 'border-stone-200 hover:bg-stone-50'
                }`}
              >
                <div className="text-xs font-bold text-slate-800 truncate">{p.title}</div>
                <div className="text-[10px] text-slate-500 truncate">{p.subtitle}</div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
