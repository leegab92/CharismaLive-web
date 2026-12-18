import type { FontFamilyMode, TextCaseMode, TextSettings } from '../types/worship';

export function formatTextCase(input: string, mode: TextCaseMode): string {
  if (!input) return '';
  switch (mode) {
    case 'uppercase':
      return input.toUpperCase();
    case 'lowercase':
      return input.toLowerCase();
    case 'capitalize':
      return input.replace(/\b([a-zA-ZÀ-ÿ])/g, (m) => m.toUpperCase());
    case 'normal':
    default:
      return input;
  }
}

export function getFontFamilyCss(mode: FontFamilyMode): string {
  switch (mode) {
    case 'serif':
      return 'Georgia, Cambria, "Times New Roman", Times, serif';
    case 'classic':
      return '"Palatino Linotype", "Book Antiqua", Palatino, Georgia, serif';
    case 'sans':
    default:
      return '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif';
  }
}

export function buildTextStyle(settings: TextSettings, scale = 1): React.CSSProperties {
  return {
    fontSize: `${Math.round(settings.fontSize * scale)}px`,
    color: settings.color,
    fontFamily: getFontFamilyCss(settings.fontFamily),
    textAlign: settings.align,
    lineHeight: settings.lineHeight,
    textShadow: settings.textShadow ? '0 2px 10px rgba(255,255,255,0.85), 0 1px 3px rgba(15,23,42,0.18)' : 'none',
  };
}
