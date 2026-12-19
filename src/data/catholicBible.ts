import type { BibleBookMeta, BibleVerseEntry } from '../types/worship';

// Complete 73-Book Catholic Bible Canon (46 Old Testament incl. 7 Deuterocanonical + 27 New Testament)
// Mapped in English (Catholic) and Bahasa Indonesia (Terjemahan Baru Deuterokanonika)
// Includes bollsBookId for instant chapter loading (NABRE 73 books + TB 66 books).
export const CATHOLIC_BIBLE_BOOKS: BibleBookMeta[] = [
  // Old Testament (39 Proto + 7 Deutero)
  { id: 'GEN', bollsBookId: 1, order: 1, testament: 'OT', chapters: 50, nameEn: 'Genesis', nameId: 'Kejadian', aliases: ['gen', 'ge', 'gn', 'kej', 'kejadian'] },
  { id: 'EXO', bollsBookId: 2, order: 2, testament: 'OT', chapters: 40, nameEn: 'Exodus', nameId: 'Keluaran', aliases: ['exo', 'ex', 'kel', 'keluaran'] },
  { id: 'LEV', bollsBookId: 3, order: 3, testament: 'OT', chapters: 27, nameEn: 'Leviticus', nameId: 'Imamat', aliases: ['lev', 'ima', 'imamat'] },
  { id: 'NUM', bollsBookId: 4, order: 4, testament: 'OT', chapters: 36, nameEn: 'Numbers', nameId: 'Bilangan', aliases: ['num', 'bil', 'bilangan'] },
  { id: 'DEU', bollsBookId: 5, order: 5, testament: 'OT', chapters: 34, nameEn: 'Deuteronomy', nameId: 'Ulangan', aliases: ['deu', 'dt', 'ul', 'ulangan'] },
  { id: 'JOS', bollsBookId: 6, order: 6, testament: 'OT', chapters: 24, nameEn: 'Joshua', nameId: 'Yosua', aliases: ['jos', 'josh', 'yos', 'yosua'] },
  { id: 'JDG', bollsBookId: 7, order: 7, testament: 'OT', chapters: 21, nameEn: 'Judges', nameId: 'Hakim-hakim', aliases: ['jdg', 'judg', 'hak', 'hakim', 'hakim-hakim'] },
  { id: 'RUT', bollsBookId: 8, order: 8, testament: 'OT', chapters: 4, nameEn: 'Ruth', nameId: 'Rut', aliases: ['rut', 'ruth'] },
  { id: '1SA', bollsBookId: 9, order: 9, testament: 'OT', chapters: 31, nameEn: '1 Samuel', nameId: '1 Samuel', aliases: ['1sam', '1sa', '1 sam', '1 samuel'] },
  { id: '2SA', bollsBookId: 10, order: 10, testament: 'OT', chapters: 24, nameEn: '2 Samuel', nameId: '2 Samuel', aliases: ['2sam', '2sa', '2 sam', '2 samuel'] },
  { id: '1KI', bollsBookId: 11, order: 11, testament: 'OT', chapters: 22, nameEn: '1 Kings', nameId: '1 Raja-raja', aliases: ['1ki', '1kgs', '1raj', '1 kings', '1 raja', '1 raja-raja'] },
  { id: '2KI', bollsBookId: 12, order: 12, testament: 'OT', chapters: 25, nameEn: '2 Kings', nameId: '2 Raja-raja', aliases: ['2ki', '2kgs', '2raj', '2 kings', '2 raja', '2 raja-raja'] },
  { id: '1CH', bollsBookId: 13, order: 13, testament: 'OT', chapters: 29, nameEn: '1 Chronicles', nameId: '1 Tawarikh', aliases: ['1ch', '1chr', '1taw', '1 chron', '1 chronicles', '1 tawarikh'] },
  { id: '2CH', bollsBookId: 14, order: 14, testament: 'OT', chapters: 36, nameEn: '2 Chronicles', nameId: '2 Tawarikh', aliases: ['2ch', '2chr', '2taw', '2 chron', '2 chronicles', '2 tawarikh'] },
  { id: 'EZR', bollsBookId: 15, order: 15, testament: 'OT', chapters: 10, nameEn: 'Ezra', nameId: 'Ezra', aliases: ['ezr', 'ezra'] },
  { id: 'NEH', bollsBookId: 16, order: 16, testament: 'OT', chapters: 13, nameEn: 'Nehemiah', nameId: 'Nehemia', aliases: ['neh', 'nehemia', 'nehemiah'] },
  { id: 'TOB', bollsBookId: 68, order: 17, testament: 'Deutero', chapters: 14, nameEn: 'Tobit', nameId: 'Tobit', aliases: ['tob', 'tobit'] },
  { id: 'JDT', bollsBookId: 69, order: 18, testament: 'Deutero', chapters: 16, nameEn: 'Judith', nameId: 'Yudit', aliases: ['jdt', 'yudit', 'judith'] },
  { id: 'EST', bollsBookId: 17, order: 19, testament: 'OT', chapters: 16, nameEn: 'Esther', nameId: 'Ester', aliases: ['est', 'ester', 'esther'] },
  { id: '1MA', bollsBookId: 74, order: 20, testament: 'Deutero', chapters: 16, nameEn: '1 Maccabees', nameId: '1 Makabe', aliases: ['1ma', '1mac', '1mak', '1 makabe', '1 maccabees'] },
  { id: '2MA', bollsBookId: 75, order: 21, testament: 'Deutero', chapters: 15, nameEn: '2 Maccabees', nameId: '2 Makabe', aliases: ['2ma', '2mac', '2mak', '2 makabe', '2 maccabees'] },
  { id: 'JOB', bollsBookId: 18, order: 22, testament: 'OT', chapters: 42, nameEn: 'Job', nameId: 'Ayub', aliases: ['job', 'ayb', 'ayub'] },
  { id: 'PSA', bollsBookId: 19, order: 23, testament: 'OT', chapters: 150, nameEn: 'Psalms', nameId: 'Mazmur', aliases: ['ps', 'psa', 'psalm', 'psalms', 'mzm', 'mazmur'] },
  { id: 'PRO', bollsBookId: 20, order: 24, testament: 'OT', chapters: 31, nameEn: 'Proverbs', nameId: 'Amsal', aliases: ['pro', 'prov', 'ams', 'amsal', 'proverbs'] },
  { id: 'ECC', bollsBookId: 21, order: 25, testament: 'OT', chapters: 12, nameEn: 'Ecclesiastes', nameId: 'Pengkhotbah', aliases: ['ecc', 'eccl', 'pkh', 'pengkhotbah', 'ecclesiastes'] },
  { id: 'SNG', bollsBookId: 22, order: 26, testament: 'OT', chapters: 8, nameEn: 'Song of Songs', nameId: 'Kidung Agung', aliases: ['sng', 'song', 'sos', 'song of solomon', 'song of songs', 'kid', 'kidung', 'kidung agung'] },
  { id: 'WIS', bollsBookId: 70, order: 27, testament: 'Deutero', chapters: 19, nameEn: 'Wisdom', nameId: 'Kebijaksanaan Salomo', aliases: ['wis', 'wisdom', 'keb', 'kebijaksanaan', 'kebijaksanaan salomo'] },
  { id: 'SIR', bollsBookId: 71, order: 28, testament: 'Deutero', chapters: 51, nameEn: 'Sirach', nameId: 'Sirakh', aliases: ['sir', 'sirach', 'sirakh', 'ecclesiasticus'] },
  { id: 'ISA', bollsBookId: 23, order: 29, testament: 'OT', chapters: 66, nameEn: 'Isaiah', nameId: 'Yesaya', aliases: ['isa', 'yes', 'yesaya', 'isaiah'] },
  { id: 'JER', bollsBookId: 24, order: 30, testament: 'OT', chapters: 52, nameEn: 'Jeremiah', nameId: 'Yeremia', aliases: ['jer', 'yer', 'yeremia', 'jeremiah'] },
  { id: 'LAM', bollsBookId: 25, order: 31, testament: 'OT', chapters: 5, nameEn: 'Lamentations', nameId: 'Ratapan', aliases: ['lam', 'rat', 'ratapan', 'lamentations'] },
  { id: 'BAR', bollsBookId: 73, order: 32, testament: 'Deutero', chapters: 6, nameEn: 'Baruch', nameId: 'Barukh', aliases: ['bar', 'baruch', 'barukh'] },
  { id: 'EZK', bollsBookId: 26, order: 33, testament: 'OT', chapters: 48, nameEn: 'Ezekiel', nameId: 'Yehezkiel', aliases: ['ezk', 'eze', 'ezek', 'yeh', 'yehezkiel', 'ezekiel'] },
  { id: 'DAN', bollsBookId: 27, order: 34, testament: 'OT', chapters: 14, nameEn: 'Daniel', nameId: 'Daniel', aliases: ['dan', 'daniel'] },
  { id: 'HOS', bollsBookId: 28, order: 35, testament: 'OT', chapters: 14, nameEn: 'Hosea', nameId: 'Hosea', aliases: ['hos', 'hosea'] },
  { id: 'JOL', bollsBookId: 29, order: 36, testament: 'OT', chapters: 4, nameEn: 'Joel', nameId: 'Yoel', aliases: ['jol', 'joel', 'yoel'] },
  { id: 'AMO', bollsBookId: 30, order: 37, testament: 'OT', chapters: 9, nameEn: 'Amos', nameId: 'Amos', aliases: ['amo', 'amos'] },
  { id: 'OBA', bollsBookId: 31, order: 38, testament: 'OT', chapters: 1, nameEn: 'Obadiah', nameId: 'Obaja', aliases: ['oba', 'obad', 'obaja', 'obadiah'] },
  { id: 'JON', bollsBookId: 32, order: 39, testament: 'OT', chapters: 4, nameEn: 'Jonah', nameId: 'Yunus', aliases: ['jon', 'yun', 'yunus', 'jonah'] },
  { id: 'MIC', bollsBookId: 33, order: 40, testament: 'OT', chapters: 7, nameEn: 'Micah', nameId: 'Mikha', aliases: ['mic', 'mik', 'mikha', 'micah'] },
  { id: 'NAM', bollsBookId: 34, order: 41, testament: 'OT', chapters: 3, nameEn: 'Nahum', nameId: 'Nahum', aliases: ['nam', 'nah', 'nahum'] },
  { id: 'HAB', bollsBookId: 35, order: 42, testament: 'OT', chapters: 3, nameEn: 'Habakkuk', nameId: 'Habakuk', aliases: ['hab', 'habakuk', 'habakkuk'] },
  { id: 'ZEP', bollsBookId: 36, order: 43, testament: 'OT', chapters: 3, nameEn: 'Zephaniah', nameId: 'Zefanya', aliases: ['zep', 'zef', 'zefanya', 'zephaniah'] },
  { id: 'HAG', bollsBookId: 37, order: 44, testament: 'OT', chapters: 2, nameEn: 'Haggai', nameId: 'Hagai', aliases: ['hag', 'hagai', 'haggai'] },
  { id: 'ZEC', bollsBookId: 38, order: 45, testament: 'OT', chapters: 14, nameEn: 'Zechariah', nameId: 'Zakharia', aliases: ['zec', 'zech', 'zak', 'zakharia', 'zechariah'] },
  { id: 'MAL', bollsBookId: 39, order: 46, testament: 'OT', chapters: 4, nameEn: 'Malachi', nameId: 'Maleakhi', aliases: ['mal', 'maleakhi', 'malachi'] },
  // New Testament (27)
  { id: 'MAT', bollsBookId: 40, order: 47, testament: 'NT', chapters: 28, nameEn: 'Matthew', nameId: 'Matius', aliases: ['mt', 'mat', 'matt', 'matthew', 'matius'] },
  { id: 'MRK', bollsBookId: 41, order: 48, testament: 'NT', chapters: 16, nameEn: 'Mark', nameId: 'Markus', aliases: ['mk', 'mrk', 'mark', 'markus'] },
  { id: 'LUK', bollsBookId: 42, order: 49, testament: 'NT', chapters: 24, nameEn: 'Luke', nameId: 'Lukas', aliases: ['lk', 'luk', 'luke', 'lukas'] },
  { id: 'JHN', bollsBookId: 43, order: 50, testament: 'NT', chapters: 21, nameEn: 'John', nameId: 'Yohanes', aliases: ['jn', 'jhn', 'john', 'yoh', 'yohanes'] },
  { id: 'ACT', bollsBookId: 44, order: 51, testament: 'NT', chapters: 28, nameEn: 'Acts', nameId: 'Kisah Para Rasul', aliases: ['act', 'acts', 'kis', 'kpr', 'kisah', 'kisah para rasul'] },
  { id: 'ROM', bollsBookId: 45, order: 52, testament: 'NT', chapters: 16, nameEn: 'Romans', nameId: 'Roma', aliases: ['rom', 'roma', 'romans'] },
  { id: '1CO', bollsBookId: 46, order: 53, testament: 'NT', chapters: 16, nameEn: '1 Corinthians', nameId: '1 Korintus', aliases: ['1co', '1cor', '1kor', '1 cor', '1 kor', '1 corinthians', '1 korintus'] },
  { id: '2CO', bollsBookId: 47, order: 54, testament: 'NT', chapters: 13, nameEn: '2 Corinthians', nameId: '2 Korintus', aliases: ['2co', '2cor', '2kor', '2 cor', '2 kor', '2 corinthians', '2 korintus'] },
  { id: 'GAL', bollsBookId: 48, order: 55, testament: 'NT', chapters: 6, nameEn: 'Galatians', nameId: 'Galatia', aliases: ['gal', 'galatia', 'galatians'] },
  { id: 'EPH', bollsBookId: 49, order: 56, testament: 'NT', chapters: 6, nameEn: 'Ephesians', nameId: 'Efesus', aliases: ['eph', 'ef', 'efesus', 'ephesians'] },
  { id: 'PHP', bollsBookId: 50, order: 57, testament: 'NT', chapters: 4, nameEn: 'Philippians', nameId: 'Filipi', aliases: ['php', 'phil', 'flp', 'fil', 'filipi', 'philippians'] },
  { id: 'COL', bollsBookId: 51, order: 58, testament: 'NT', chapters: 4, nameEn: 'Colossians', nameId: 'Kolose', aliases: ['col', 'kol', 'kolose', 'colossians'] },
  { id: '1TH', bollsBookId: 52, order: 59, testament: 'NT', chapters: 5, nameEn: '1 Thessalonians', nameId: '1 Tesalonika', aliases: ['1th', '1thes', '1tes', '1 thes', '1 tes', '1 thessalonians', '1 tesalonika'] },
  { id: '2TH', bollsBookId: 53, order: 60, testament: 'NT', chapters: 3, nameEn: '2 Thessalonians', nameId: '2 Tesalonika', aliases: ['2th', '2thes', '2tes', '2 thes', '2 tes', '2 thessalonians', '2 tesalonika'] },
  { id: '1TI', bollsBookId: 54, order: 61, testament: 'NT', chapters: 6, nameEn: '1 Timothy', nameId: '1 Timotius', aliases: ['1ti', '1tim', '1 tim', '1 timothy', '1 timotius'] },
  { id: '2TI', bollsBookId: 55, order: 62, testament: 'NT', chapters: 4, nameEn: '2 Timothy', nameId: '2 Timotius', aliases: ['2ti', '2tim', '2 tim', '2 timothy', '2 timotius'] },
  { id: 'TIT', bollsBookId: 56, order: 63, testament: 'NT', chapters: 3, nameEn: 'Titus', nameId: 'Titus', aliases: ['tit', 'titus'] },
  { id: 'PHM', bollsBookId: 57, order: 64, testament: 'NT', chapters: 1, nameEn: 'Philemon', nameId: 'Filemon', aliases: ['phm', 'flm', 'filemon', 'philemon'] },
  { id: 'HEB', bollsBookId: 58, order: 65, testament: 'NT', chapters: 13, nameEn: 'Hebrews', nameId: 'Ibrani', aliases: ['heb', 'ibr', 'ibrani', 'hebrews'] },
  { id: 'JAS', bollsBookId: 59, order: 66, testament: 'NT', chapters: 5, nameEn: 'James', nameId: 'Yakobus', aliases: ['jas', 'jam', 'yak', 'yakobus', 'james'] },
  { id: '1PE', bollsBookId: 60, order: 67, testament: 'NT', chapters: 5, nameEn: '1 Peter', nameId: '1 Petrus', aliases: ['1pe', '1pet', '1petr', '1 pet', '1 peter', '1 petrus'] },
  { id: '2PE', bollsBookId: 61, order: 68, testament: 'NT', chapters: 3, nameEn: '2 Peter', nameId: '2 Petrus', aliases: ['2pe', '2pet', '2petr', '2 pet', '2 peter', '2 petrus'] },
  { id: '1JN', bollsBookId: 62, order: 69, testament: 'NT', chapters: 5, nameEn: '1 John', nameId: '1 Yohanes', aliases: ['1jn', '1jhn', '1yoh', '1 john', '1 yohanes'] },
  { id: '2JN', bollsBookId: 63, order: 70, testament: 'NT', chapters: 1, nameEn: '2 John', nameId: '2 Yohanes', aliases: ['2jn', '2jhn', '2yoh', '2 john', '2 yohanes'] },
  { id: '3JN', bollsBookId: 64, order: 71, testament: 'NT', chapters: 1, nameEn: '3 John', nameId: '3 Yohanes', aliases: ['3jn', '3jhn', '3yoh', '3 john', '3 yohanes'] },
  { id: 'JUD', bollsBookId: 65, order: 72, testament: 'NT', chapters: 1, nameEn: 'Jude', nameId: 'Yudas', aliases: ['jud', 'jude', 'yud', 'yudas'] },
  { id: 'REV', bollsBookId: 66, order: 73, testament: 'NT', chapters: 22, nameEn: 'Revelation', nameId: 'Wahyu', aliases: ['rev', 'apoc', 'revelation', 'wahyu', 'why'] },
];

// Curated Starter Catholic Lectionary & Key Scripture Passages (English & Bahasa Indonesia Katolik)
// Full chapters & verses for all 73 books load dynamically & cache offline via bibleFetcher.ts.
export const STARTER_BIBLE_VERSES: BibleVerseEntry[] = [
  { bookId: 'GEN', chapter: 1, verse: 1, textEn: 'In the beginning, when God created the heavens and the earth,', textId: 'Pada mulanya Allah menciptakan langit dan bumi.' },
  { bookId: 'GEN', chapter: 1, verse: 2, textEn: 'and the earth was without form or shape, with darkness over the abyss and a mighty wind sweeping over the waters—', textId: 'Bumi belum berbentuk dan kosong; gelap gulita menutupi samudera raya, dan Roh Allah melayang-layang di atas permukaan air.' },
  { bookId: 'GEN', chapter: 1, verse: 3, textEn: 'Then God said: Let there be light, and there was light.', textId: 'Berfirmanlah Allah: "Jadilah terang." Lalu terang itu jadi.' },
  { bookId: 'TOB', chapter: 12, verse: 6, textEn: 'Bless God and give him thanks; proclaim his greatness and give him praise before all the living for all he has done for you.', textId: 'Pujilah Allah dan bersyukurlah kepada-Nya, muliakanlah Dia di hadapan segala yang hidup atas segala yang telah dilakukan-Nya bagimu.' },
  { bookId: 'TOB', chapter: 12, verse: 7, textEn: 'It is good to keep the secret of a king, but to reveal and publish the works of God is worthy of honor.', textId: 'Memang baik merahasiakan perbuatan raja, tetapi baiklah memasyhurkan dan memuji perbuatan Allah dengan layak.' },
  { bookId: 'TOB', chapter: 12, verse: 8, textEn: 'Prayer with fasting is good, and almsgiving with righteousness is better than wealth with wickedness.', textId: 'Baiklah berdoa dengan berpuasa, dan bersedekah dengan kebenaran lebih baik daripada kekayaan dengan kefasikan.' },
  { bookId: 'PSA', chapter: 23, verse: 1, textEn: 'The LORD is my shepherd; there is nothing I lack.', textId: 'TUHAN adalah gembalaku, takkan kekurangan aku.' },
  { bookId: 'PSA', chapter: 23, verse: 2, textEn: 'In green pastures he makes me lie down; to still waters he leads me;', textId: 'Ia membaringkan aku di padang yang berumput hijau, Ia membimbing aku ke air yang tenang;' },
  { bookId: 'PSA', chapter: 23, verse: 3, textEn: 'he restores my soul. He guides me along right paths for the sake of his name.', textId: 'Ia menyegarkan jiwaku. Ia menuntun aku di jalan yang benar oleh karena nama-Nya.' },
  { bookId: 'PSA', chapter: 23, verse: 4, textEn: 'Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me; your rod and your staff comfort me.', textId: 'Sekalipun aku berjalan dalam lembah kekelaman, aku tidak takut bahaya, sebab Engkau besertaku; gada-Mu dan tongkat-Mu, itulah yang menghibur aku.' },
  { bookId: 'PSA', chapter: 23, verse: 5, textEn: 'You set a table before me in front of my enemies; you anoint my head with oil; my cup overflows.', textId: 'Engkau menyediakan hidangan bagiku, di hadapan lawanku; Engkau mengurapi kepalaku dengan minyak; pialaku penuh melimpah.' },
  { bookId: 'PSA', chapter: 23, verse: 6, textEn: 'Indeed, goodness and mercy will pursue me all the days of my life; I will dwell in the house of the LORD for endless days.', textId: 'Kebajikan dan kemurahan belaka akan mengikuti aku, seumur hidupku; dan aku akan diam dalam rumah TUHAN sepanjang masa.' },
  { bookId: 'WIS', chapter: 3, verse: 1, textEn: 'But the souls of the righteous are in the hand of God, and no torment shall touch them.', textId: 'Tetapi jiwa orang-orang benar ada di tangan Allah, dan siksaan tiada menimpa mereka.' },
  { bookId: 'WIS', chapter: 3, verse: 2, textEn: 'They seemed, in the view of the foolish, to be dead; and their passing away was thought an affliction', textId: 'Di mata orang bodoh mereka tampaknya mati, dan kepergian mereka dianggap sebagai malapetaka,' },
  { bookId: 'WIS', chapter: 3, verse: 3, textEn: 'and their going forth from us, utter destruction. But they are in peace.', textId: 'dan kepergian mereka dari tengah kita dianggap kehancuran, namun mereka berada dalam damai.' },
  { bookId: 'SIR', chapter: 2, verse: 1, textEn: 'My child, when you come to serve the LORD, prepare yourself for trials.', textId: 'Anakku, apabila engkau datang untuk mengabdi kepada Tuhan, bersiaplah untuk menghadapi pencobaan.' },
  { bookId: 'SIR', chapter: 2, verse: 2, textEn: 'Be sincere of heart and steadfast, and do not be impetuous in time of adversity.', textId: 'Luruskanlah hatimu dan tabahlah, jangan tergesa-gesa pada waktu kemalangan.' },
  { bookId: 'SIR', chapter: 2, verse: 4, textEn: 'Accept whatever befalls you, in crushing misfortune be patient;', textId: 'Terimalah segala sesuatu yang menimpamu, dan bersabarlah dalam perubahan keadaan yang merendahkan dirimu;' },
  { bookId: 'SIR', chapter: 2, verse: 5, textEn: 'For in fire gold is tested, and the chosen, in the crucible of humiliation.', textId: 'sebab emas diuji dalam api, dan orang yang berkenan kepada Allah diuji dalam perapian kerendahan.' },
  { bookId: 'JHN', chapter: 3, verse: 16, textEn: 'For God so loved the world that he gave his only Son, so that everyone who believes in him might not perish but might have eternal life.', textId: 'Karena begitu besar kasih Allah akan dunia ini, sehingga Ia telah mengaruniakan Anak-Nya yang tunggal, supaya setiap orang yang percaya kepada-Nya tidak binasa, melainkan beroleh hidup yang kekal.' },
];

export function parseScriptureQuery(
  rawQuery: string,
  books: BibleBookMeta[]
): { book?: BibleBookMeta; chapter?: number; verseStart?: number; verseEnd?: number } {
  const cleaned = rawQuery.trim().toLowerCase();
  if (!cleaned) return {};

  // Match pattern like "1 cor 13:4-7", "john 3:16", "mazmur 23", "sirakh 2:1", "kisah para rasul 2"
  const match = cleaned.match(/^([1-3]?\s*[a-zA-Z\s-]+?)(?:\s+(\d+)(?::(\d+)(?:\s*-\s*(\d+))?)?)?$/);
  if (!match) return {};

  const bookText = match[1].trim().replace(/\s+/g, ' ');
  const chapter = match[2] ? Number(match[2]) : undefined;
  const verseStart = match[3] ? Number(match[3]) : undefined;
  const verseEnd = match[4] ? Number(match[4]) : verseStart;

  // Prefer exact match first, then alias match, then prefix match
  const exact = books.find(
    (b) =>
      b.nameEn.toLowerCase() === bookText ||
      b.nameId.toLowerCase() === bookText ||
      b.id.toLowerCase() === bookText ||
      b.aliases.some((a) => a === bookText)
  );
  if (exact) return { book: exact, chapter, verseStart, verseEnd };

  const prefix = books.find(
    (b) =>
      b.nameEn.toLowerCase().startsWith(bookText) ||
      b.nameId.toLowerCase().startsWith(bookText) ||
      b.aliases.some((a) => a.startsWith(bookText))
  );

  return { book: prefix, chapter, verseStart, verseEnd };
}
