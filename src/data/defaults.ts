import type { AnimationPresetId, BackgroundConfig, Song, TextSettings, ThemePoster } from '../types/worship';

export const DEFAULT_TEXT_SETTINGS: TextSettings = {
  fontSize: 48,
  color: '#1E293B', // Deep slate ink on bright luminous background so words never dampen
  secondaryColor: '#92400E', // Warm liturgical amber-brown for subtitle/translation
  textCase: 'normal',
  fontFamily: 'sans',
  align: 'center',
  lineHeight: 1.35,
  backdropCard: true,
  textShadow: false,
};

export const DEFAULT_BACKGROUND: BackgroundConfig = {
  enabled: true,
  kind: 'animation',
  animationId: 'morning-sunbeams',
  brightnessOverlay: 0.12,
};

export const ANIMATION_PRESETS: {
  id: AnimationPresetId;
  name: string;
  description: string;
  gradientClass: string;
  previewCss: string;
}[] = [
  {
    id: 'morning-sunbeams',
    name: 'Morning Sunbeams',
    description: 'Warm ivory & soft golden rays',
    gradientClass: 'from-amber-50 via-orange-50 to-sky-50',
    previewCss: 'radial-gradient(circle at 20% 20%, #FEF3C7 0%, #FFFBEB 45%, #E0F2FE 100%)',
  },
  {
    id: 'ivory-clouds',
    name: 'Ivory Clouds',
    description: 'Drifting soft pearl & warm cream',
    gradientClass: 'from-stone-50 via-amber-50 to-stone-100',
    previewCss: 'linear-gradient(135deg, #FAFAF9 0%, #FEF3C7 50%, #F5F5F4 100%)',
  },
  {
    id: 'golden-radiance',
    name: 'Golden Radiance',
    description: 'Celebratory Easter & Feast gold',
    gradientClass: 'from-yellow-50 via-amber-100 to-orange-50',
    previewCss: 'radial-gradient(circle at 50% 35%, #FEF08A 0%, #FFFBEB 55%, #FFEDD5 100%)',
  },
  {
    id: 'sky-breeze',
    name: 'Sky Breeze',
    description: 'Clear morning sky & gentle light',
    gradientClass: 'from-sky-50 via-cyan-50 to-white',
    previewCss: 'linear-gradient(120deg, #E0F2FE 0%, #F0FDFA 50%, #FFFFFF 100%)',
  },
  {
    id: 'marian-light',
    name: 'Marian Azure Light',
    description: 'Serene pastel blue & pure white',
    gradientClass: 'from-blue-50 via-indigo-50 to-white',
    previewCss: 'radial-gradient(circle at 80% 20%, #DBEAFE 0%, #EEF2FF 48%, #FFFFFF 100%)',
  },
  {
    id: 'sanctuary-particles',
    name: 'Sanctuary Dust Motes',
    description: 'Floating golden specks on bright linen',
    gradientClass: 'from-amber-50 via-stone-50 to-amber-100',
    previewCss: 'linear-gradient(160deg, #FFFDF7 0%, #FEF3C7 100%)',
  },
  {
    id: 'emerald-grace',
    name: 'Ordinary Time Grace',
    description: 'Soft sage & warm sunlight',
    gradientClass: 'from-emerald-50 via-teal-50 to-amber-50',
    previewCss: 'linear-gradient(135deg, #ECFDF5 0%, #F0FDFA 55%, #FFFBEB 100%)',
  },
  {
    id: 'pentecost-warmth',
    name: 'Pentecost Warmth',
    description: 'Bright rose-coral & warm sunrise',
    gradientClass: 'from-rose-50 via-orange-50 to-amber-50',
    previewCss: 'radial-gradient(circle at 30% 70%, #FFE4E6 0%, #FFEDD5 50%, #FFFBEB 100%)',
  },
];

export const DEFAULT_THEME_POSTERS: ThemePoster[] = [
  {
    id: 'poster-welcome',
    title: 'Welcome to Holy Mass',
    subtitle: '“Where two or three are gathered in my name, there am I among them.” — Matthew 18:20',
    kind: 'preset',
    presetStyle: 'linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 45%, #E0F2FE 100%)',
    accentColor: '#B45309',
  },
  {
    id: 'poster-bm-selamat',
    title: 'Selamat Datang ke Misa Kudus',
    subtitle: '“Marilah kita masuk ke rumah Tuhan dengan hati yang penuh syukur.” — Mazmur 100:4',
    kind: 'preset',
    presetStyle: 'linear-gradient(135deg, #F0F9FF 0%, #DBEAFE 50%, #FEF3C7 100%)',
    accentColor: '#0369A1',
  },
  {
    id: 'poster-adoration',
    title: 'Silence & Preparation',
    subtitle: 'Please silence mobile phones as we prepare our hearts in prayer.',
    kind: 'preset',
    presetStyle: 'linear-gradient(135deg, #FAF5FF 0%, #F3E8FF 50%, #FFFBEB 100%)',
    accentColor: '#7E22CE',
  },
  {
    id: 'poster-harvest',
    title: 'Thanksgiving & Fellowship',
    subtitle: 'May the peace of Christ reign in our families and community.',
    kind: 'preset',
    presetStyle: 'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 50%, #FFFBEB 100%)',
    accentColor: '#047857',
  },
];

export const DEFAULT_SONGS: Song[] = [
  {
    id: 'song-here-i-am-lord',
    title: 'Here I Am, Lord',
    author: 'Dan Schutte',
    language: 'EN',
    category: 'Entrance',
    musicalKey: 'G',
    tempoBpm: 76,
    choirNotes: 'Gentle acoustic intro; choir harmonies enter on Chorus.',
    sections: [
      {
        id: 'hial-v1',
        label: 'Verse 1',
        chords: 'G   C/G   G   D/F#   Em   A7   D',
        lyrics:
          'I, the Lord of sea and sky,\nI have heard my people cry.\nAll who dwell in dark and sin\nMy hand will save.',
      },
      {
        id: 'hial-v1b',
        label: 'Verse 1 (cont.)',
        chords: 'G   C/G   G   D/F#   Em   C   D   G',
        lyrics:
          'I, who made the stars of night,\nI will make their darkness bright.\nWho will bear my light to them?\nWhom shall I send?',
      },
      {
        id: 'hial-c',
        label: 'Chorus',
        chords: 'G   C   G   D   Em   C   D   G',
        lyrics:
          'Here I am, Lord. Is it I, Lord?\nI have heard you calling in the night.\nI will go, Lord, if you lead me.\nI will hold your people in my heart.',
      },
      {
        id: 'hial-v2',
        label: 'Verse 2',
        chords: 'G   C/G   G   D/F#   Em   A7   D',
        lyrics:
          'I, the Lord of snow and rain,\nI have borne my people’s pain.\nI have wept for love of them.\nThey turn away.',
      },
    ],
  },
  {
    id: 'song-tuhan-kaulah-gembala',
    title: 'Tuhan Kaulah Gembalaku',
    author: 'Mazmur 23 / Lagu Rohani Nusantara',
    language: 'BM/ID',
    category: 'Psalm / Acclamation',
    musicalKey: 'D',
    tempoBpm: 72,
    choirNotes: 'Soft piano & flute; congregation joins from Verse 1.',
    sections: [
      {
        id: 'tkg-v1',
        label: 'Bait 1',
        chords: 'D   A/C#   Bm   G   Em   A',
        lyrics:
          'Tuhan Kaulah gembalaku,\ntakkan kekurangan aku.\nDi padang rumput yang hijau,\nKau baringkan aku tenang.',
      },
      {
        id: 'tkg-c',
        label: 'Refrein',
        chords: 'D   G   A   Bm   G   A   D',
        lyrics:
          'Kubersyukur kepada-Mu,\nkasih setia-Mu selamanya.\nDalam rumah-Mu ya Tuhan,\nku kan diam sepanjang masa.',
      },
    ],
  },
  {
    id: 'song-amazing-grace',
    title: 'Amazing Grace',
    author: 'John Newton (Public Domain)',
    language: 'EN',
    category: 'Holy / Communion',
    musicalKey: 'F',
    tempoBpm: 68,
    choirNotes: '3/4 waltz feel; last verse a cappella option.',
    sections: [
      {
        id: 'ag-v1',
        label: 'Verse 1',
        chords: 'F   Bb/F   F   C7   F   Bb   F   C   F',
        lyrics:
          'Amazing grace! How sweet the sound\nThat saved a wretch like me!\nI once was lost, but now am found;\nWas blind, but now I see.',
      },
      {
        id: 'ag-v2',
        label: 'Verse 2',
        chords: 'F   Bb/F   F   C7   F   Bb   F   C   F',
        lyrics:
          '’Twas grace that taught my heart to fear,\nAnd grace my fears relieved;\nHow precious did that grace appear\nThe hour I first believed.',
      },
      {
        id: 'ag-v3',
        label: 'Verse 3',
        chords: 'F   Bb/F   F   C7   F   Bb   F   C   F',
        lyrics:
          'Through many dangers, toils, and snares,\nI have already come;\n’Tis grace hath brought me safe thus far,\nAnd grace will lead me home.',
      },
    ],
  },
  {
    id: 'song-persembahan-hati',
    title: 'Bawalah Persembahan',
    author: 'Lagu Persembahan Malaysia',
    language: 'BM/ID',
    category: 'Offertory',
    musicalKey: 'C',
    tempoBpm: 88,
    choirNotes: 'Joyful offertory procession rhythm.',
    sections: [
      {
        id: 'bph-v1',
        label: 'Bait 1',
        chords: 'C   F   G   C   Am   Dm   G   C',
        lyrics:
          'Bawalah persembahan ke meja Tuhan,\ndengan hati yang ikhlas dan penuh syukur.\nRoti dan anggur tanda cinta kita,\ndipersembahkan kepada Bapa di syurga.',
      },
      {
        id: 'bph-c',
        label: 'Korus',
        chords: 'F   G   Em   Am   Dm   G   C',
        lyrics:
          'Terimalah ya Tuhan, persembahan kami,\njadikanlah berkat bagi umat-Mu.\nTerpujilah Engkau selama-lamanya,\nAllah Pencipta semesta alam.',
      },
    ],
  },
  {
    id: 'song-ave-maria-lourdes',
    title: 'Immaculate Mary (Lourdes Hymn)',
    author: 'Traditional Catholic Hymn',
    language: 'Bilingual',
    category: 'Marian',
    musicalKey: 'G',
    tempoBpm: 84,
    choirNotes: '3/4 time; alternate Verse 1 English & Verse 2 Bahasa Malaysia.',
    sections: [
      {
        id: 'im-v1',
        label: 'Verse 1 (EN)',
        chords: 'G   D7   G   C   G   D7   G',
        lyrics:
          'Immaculate Mary, your praises we sing;\nYou reign now in splendor with Jesus our King.',
      },
      {
        id: 'im-c',
        label: 'Refrain',
        chords: 'G   C   G   D7   G   C   D   G',
        lyrics: 'Ave, Ave, Ave, Maria!\nAve, Ave, Ave, Maria!',
      },
      {
        id: 'im-v2',
        label: 'Bait 2 (BM)',
        chords: 'G   D7   G   C   G   D7   G',
        lyrics:
          'Santa Maria, Bunda yang kudus,\ndoakan kami anak-anak-Mu terus.',
      },
    ],
  },
  {
    id: 'song-shine-jesus-shine',
    title: 'Shine, Jesus, Shine',
    author: 'Graham Kendrick',
    language: 'EN',
    category: 'Recessional',
    musicalKey: 'A',
    tempoBpm: 104,
    choirNotes: 'Energetic recessional; full band & choir.',
    sections: [
      {
        id: 'sjs-v1',
        label: 'Verse 1',
        chords: 'A   D   A   E   A   D   A   E',
        lyrics:
          'Lord, the light of your love is shining,\nIn the midst of the darkness, shining;\nJesus, Light of the world, shine upon us,\nSet us free by the truth you now bring us.',
      },
      {
        id: 'sjs-c',
        label: 'Chorus',
        chords: 'A   E/G#   F#m   D   Bm   E   A',
        lyrics:
          'Shine, Jesus, shine,\nFill this land with the Father’s glory;\nBlaze, Spirit, blaze,\nSet our hearts on fire!',
      },
    ],
  },
];
