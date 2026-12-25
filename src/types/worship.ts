export type ScreenMode = 'presenter' | 'congregation' | 'musician' | 'projector';

export type ToggleMode = 'live' | 'pause' | 'blank' | 'theme';

export type TextCaseMode = 'normal' | 'uppercase' | 'lowercase' | 'capitalize';

export type FontFamilyMode = 'sans' | 'serif' | 'classic';

export interface TextSettings {
  fontSize: number; // px on 1080p reference / responsive scale
  color: string;
  secondaryColor: string; // e.g., bilingual subtitle / reference color
  textCase: TextCaseMode;
  fontFamily: FontFamilyMode;
  align: 'center' | 'left' | 'right';
  lineHeight: number;
  backdropCard: boolean; // bright frosted card behind words so text is never dampened
  textShadow: boolean;
}

export type AnimationPresetId =
  | 'morning-sunbeams'
  | 'ivory-clouds'
  | 'golden-radiance'
  | 'sky-breeze'
  | 'marian-light'
  | 'sanctuary-particles'
  | 'emerald-grace'
  | 'pentecost-warmth';

export interface BackgroundConfig {
  enabled: boolean; // Toggle live background on/off
  kind: 'animation' | 'image' | 'video';
  animationId: AnimationPresetId;
  customUrl?: string;
  customName?: string;
  brightnessOverlay: number; // 0 to 0.5 white/ivory veil to keep text readable & bright
}

export interface ThemePoster {
  id: string;
  title: string;
  subtitle: string;
  kind: 'preset' | 'image';
  presetStyle?: string;
  imageUrl?: string;
  accentColor?: string;
}

export interface SongSection {
  id: string;
  label: string; // e.g. "Verse 1", "Chorus", "Bridge"
  lyrics: string;
  chords?: string; // optional chord line or key note for Musician screen
}

export type SongCategory =
  | 'Entrance'
  | 'Kyrie / Gloria'
  | 'Psalm / Acclamation'
  | 'Offertory'
  | 'Holy / Communion'
  | 'Recessional'
  | 'Praise & Worship'
  | 'Marian';

export interface Song {
  id: string;
  title: string;
  author?: string;
  language: 'EN' | 'BM/ID' | 'Bilingual';
  category: SongCategory;
  musicalKey?: string;
  tempoBpm?: number;
  choirNotes?: string;
  sections: SongSection[];
}

export interface BibleBookMeta {
  id: string; // e.g., 'GEN', 'TOB', 'JHN'
  bollsBookId: number; // Book ID on Bolls API (1-66, plus 68-75 for Deuterocanonicals)
  order: number;
  testament: 'OT' | 'Deutero' | 'NT';
  chapters: number;
  nameEn: string;
  nameId: string;
  aliases: string[];
}

export interface BibleVerseEntry {
  bookId: string;
  chapter: number;
  verse: number;
  textEn: string;
  textId: string;
}

export type BibleLanguageDisplay = 'en' | 'id' | 'bilingual';

export interface MassPart {
  id: string;
  order: number;
  stage:
    | 'Introductory Rites'
    | 'Liturgy of the Word'
    | 'Liturgy of the Eucharist'
    | 'Communion Rite'
    | 'Concluding Rites';
  titleEn: string;
  titleBm: string;
  rubricEn?: string;
  rubricBm?: string;
  slides: {
    id: string;
    label: string;
    leaderEn?: string;
    responseEn: string;
    leaderBm?: string;
    responseBm: string;
  }[];
}

export interface PptxBackgroundStyle {
  kind: 'solid' | 'gradient' | 'image';
  color?: string;
  gradientCss?: string;
  imageUrl?: string;
}

export interface PptxSlide {
  id: string;
  index: number;
  title: string;
  paragraphs: string[];
  notes: string;
  images: string[]; // data URLs extracted from ppt/media
  background?: PptxBackgroundStyle;
  titleColor?: string;
  textColor?: string;
}

export type PptxMode = 'convert' | 'passthrough';

export interface PptxDeck {
  id: string;
  fileName: string;
  uploadedAt: string;
  slides: PptxSlide[];
  /** How this deck should be handled for projection. */
  passthroughMode: PptxMode;
  /** IndexedDB blob key for the original .pptx or .pdf file (passthrough mode only). */
  blobKey?: string;
  /** Original MIME type of the uploaded file (e.g. 'application/pdf'). */
  mimeType?: string;
}

export interface MediaAsset {
  id: string;
  name: string;
  kind: 'video' | 'audio';
  mimeType: string;
  url: string; // object URL or data/remote URL
  storedInIdb?: boolean;
}

export interface SlidePayload {
  id: string;
  sourceType: 'song' | 'scripture' | 'mass' | 'pptx' | 'video' | 'custom';
  title: string;
  subtitle?: string; // e.g. "Verse 1" or "John 3:16"
  mainText: string;
  secondaryText?: string; // bilingual translation or secondary line
  images?: string[]; // for PPTX slides with images
  pptxBackground?: PptxBackgroundStyle;
  pptxTitleColor?: string;
  pptxTextColor?: string;
  videoUrl?: string; // for live video projection
  musicianMeta?: {
    musicalKey?: string;
    tempoBpm?: number;
    chords?: string;
    choirNotes?: string;
    speakerNotes?: string;
  };
}

export interface QueueItem {
  queueId: string;
  label: string;
  categoryLabel: string;
  sourceType: SlidePayload['sourceType'];
  slides: SlidePayload[];
}

export interface VideoPlaybackSync {
  url: string;
  name: string;
  playing: boolean;
  mutedOnProjection: boolean;
  currentTime: number;
  loop: boolean;
  updatedAt: number;
}

export interface BroadcastSnapshot {
  toggleMode: ToggleMode;
  liveSlide: SlidePayload | null;
  nextSlide: SlidePayload | null;
  textSettings: TextSettings;
  background: BackgroundConfig;
  activeThemePoster: ThemePoster;
  videoSync: VideoPlaybackSync | null;
  activeQueueLabel?: string;
  updatedAt: number;
}
