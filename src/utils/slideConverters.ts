import type { PptxDeck, SlidePayload, Song } from '../types/worship';

export function songToSlides(song: Song): SlidePayload[] {
  return song.sections.map((sec) => ({
    id: `${song.id}-${sec.id}`,
    sourceType: 'song',
    title: song.title,
    subtitle: sec.label,
    mainText: sec.lyrics,
    musicianMeta: {
      musicalKey: song.musicalKey,
      tempoBpm: song.tempoBpm,
      chords: sec.chords,
      choirNotes: song.choirNotes,
    },
  }));
}

export function deckToSlides(deck: PptxDeck): SlidePayload[] {
  return deck.slides.map((s) => ({
    id: `${deck.id}-${s.id}`,
    sourceType: 'pptx',
    title: s.title,
    subtitle: `${deck.fileName} • Slide ${s.index}`,
    mainText: s.paragraphs.join('\n'),
    images: s.images,
    pptxBackground: s.background,
    pptxTitleColor: s.titleColor,
    pptxTextColor: s.textColor,
    musicianMeta: {
      speakerNotes: s.notes,
    },
  }));
}
