import type { BibleBookMeta, BibleVerseEntry } from '../types/worship';

// Complete 73-Book Catholic Bible Canon (46 Old Testament incl. 7 Deuterocanonical + 27 New Testament)
// Mapped in English (Catholic) and Bahasa Indonesia (Terjemahan Baru Deuterokanonika)
export const CATHOLIC_BIBLE_BOOKS: BibleBookMeta[] = [
  // Old Testament (39 Proto + 7 Deutero)
  { id: 'GEN', order: 1, testament: 'OT', chapters: 50, nameEn: 'Genesis', nameId: 'Kejadian', aliases: ['gen', 'kej', 'kejadian'] },
  { id: 'EXO', order: 2, testament: 'OT', chapters: 40, nameEn: 'Exodus', nameId: 'Keluaran', aliases: ['exo', 'ex', 'kel', 'keluaran'] },
  { id: 'LEV', order: 3, testament: 'OT', chapters: 27, nameEn: 'Leviticus', nameId: 'Imamat', aliases: ['lev', 'ima', 'imamat'] },
  { id: 'NUM', order: 4, testament: 'OT', chapters: 36, nameEn: 'Numbers', nameId: 'Bilangan', aliases: ['num', 'bil', 'bilangan'] },
  { id: 'DEU', order: 5, testament: 'OT', chapters: 34, nameEn: 'Deuteronomy', nameId: 'Ulangan', aliases: ['deu', 'dt', 'ul', 'ulangan'] },
  { id: 'JOS', order: 6, testament: 'OT', chapters: 24, nameEn: 'Joshua', nameId: 'Yosua', aliases: ['jos', 'yos', 'yosua'] },
  { id: 'JDG', order: 7, testament: 'OT', chapters: 21, nameEn: 'Judges', nameId: 'Hakim-hakim', aliases: ['jdg', 'hak', 'hakim'] },
  { id: 'RUT', order: 8, testament: 'OT', chapters: 4, nameEn: 'Ruth', nameId: 'Rut', aliases: ['rut', 'ruth'] },
  { id: '1SA', order: 9, testament: 'OT', chapters: 31, nameEn: '1 Samuel', nameId: '1 Samuel', aliases: ['1sam', '1sa', '1 samuel'] },
  { id: '2SA', order: 10, testament: 'OT', chapters: 24, nameEn: '2 Samuel', nameId: '2 Samuel', aliases: ['2sam', '2sa', '2 samuel'] },
  { id: '1KI', order: 11, testament: 'OT', chapters: 22, nameEn: '1 Kings', nameId: '1 Raja-raja', aliases: ['1ki', '1raj', '1 kings', '1 raja'] },
  { id: '2KI', order: 12, testament: 'OT', chapters: 25, nameEn: '2 Kings', nameId: '2 Raja-raja', aliases: ['2ki', '2raj', '2 kings', '2 raja'] },
  { id: '1CH', order: 13, testament: 'OT', chapters: 29, nameEn: '1 Chronicles', nameId: '1 Tawarikh', aliases: ['1ch', '1taw', '1 tawarikh'] },
  { id: '2CH', order: 14, testament: 'OT', chapters: 36, nameEn: '2 Chronicles', nameId: '2 Tawarikh', aliases: ['2ch', '2taw', '2 tawarikh'] },
  { id: 'EZR', order: 15, testament: 'OT', chapters: 10, nameEn: 'Ezra', nameId: 'Ezra', aliases: ['ezr', 'ezra'] },
  { id: 'NEH', order: 16, testament: 'OT', chapters: 13, nameEn: 'Nehemiah', nameId: 'Nehemia', aliases: ['neh', 'nehemia'] },
  { id: 'TOB', order: 17, testament: 'Deutero', chapters: 14, nameEn: 'Tobit', nameId: 'Tobit', aliases: ['tob', 'tobit'] },
  { id: 'JDT', order: 18, testament: 'Deutero', chapters: 16, nameEn: 'Judith', nameId: 'Yudit', aliases: ['jdt', 'yudit', 'judith'] },
  { id: 'EST', order: 19, testament: 'OT', chapters: 16, nameEn: 'Esther', nameId: 'Ester', aliases: ['est', 'ester', 'esther'] },
  { id: '1MA', order: 20, testament: 'Deutero', chapters: 16, nameEn: '1 Maccabees', nameId: '1 Makabe', aliases: ['1ma', '1mak', '1 makabe', '1 maccabees'] },
  { id: '2MA', order: 21, testament: 'Deutero', chapters: 15, nameEn: '2 Maccabees', nameId: '2 Makabe', aliases: ['2ma', '2mak', '2 makabe', '2 maccabees'] },
  { id: 'JOB', order: 22, testament: 'OT', chapters: 42, nameEn: 'Job', nameId: 'Ayub', aliases: ['job', 'ayb', 'ayub'] },
  { id: 'PSA', order: 23, testament: 'OT', chapters: 150, nameEn: 'Psalms', nameId: 'Mazmur', aliases: ['ps', 'psa', 'psalm', 'psalms', 'mzm', 'mazmur'] },
  { id: 'PRO', order: 24, testament: 'OT', chapters: 31, nameEn: 'Proverbs', nameId: 'Amsal', aliases: ['pro', 'prov', 'ams', 'amsal'] },
  { id: 'ECC', order: 25, testament: 'OT', chapters: 12, nameEn: 'Ecclesiastes', nameId: 'Pengkhotbah', aliases: ['ecc', 'eccl', 'pkh', 'pengkhotbah'] },
  { id: 'SNG', order: 26, testament: 'OT', chapters: 8, nameEn: 'Song of Songs', nameId: 'Kidung Agung', aliases: ['sng', 'song', 'kid', 'kidung agung'] },
  { id: 'WIS', order: 27, testament: 'Deutero', chapters: 19, nameEn: 'Wisdom', nameId: 'Kebijaksanaan Salomo', aliases: ['wis', 'wisdom', 'kebijaksanaan'] },
  { id: 'SIR', order: 28, testament: 'Deutero', chapters: 51, nameEn: 'Sirach', nameId: 'Sirakh', aliases: ['sir', 'sirach', 'sirakh', 'ecclesiasticus'] },
  { id: 'ISA', order: 29, testament: 'OT', chapters: 66, nameEn: 'Isaiah', nameId: 'Yesaya', aliases: ['isa', 'yes', 'yesaya'] },
  { id: 'JER', order: 30, testament: 'OT', chapters: 52, nameEn: 'Jeremiah', nameId: 'Yeremia', aliases: ['jer', 'yer', 'yeremia'] },
  { id: 'LAM', order: 31, testament: 'OT', chapters: 5, nameEn: 'Lamentations', nameId: 'Ratapan', aliases: ['lam', 'rat', 'ratapan'] },
  { id: 'BAR', order: 32, testament: 'Deutero', chapters: 6, nameEn: 'Baruch', nameId: 'Barukh', aliases: ['bar', 'baruch', 'barukh'] },
  { id: 'EZK', order: 33, testament: 'OT', chapters: 48, nameEn: 'Ezekiel', nameId: 'Yehezkiel', aliases: ['ezk', 'eze', 'yeh', 'yehezkiel'] },
  { id: 'DAN', order: 34, testament: 'OT', chapters: 14, nameEn: 'Daniel', nameId: 'Daniel', aliases: ['dan', 'daniel'] },
  { id: 'HOS', order: 35, testament: 'OT', chapters: 14, nameEn: 'Hosea', nameId: 'Hosea', aliases: ['hos', 'hosea'] },
  { id: 'JOL', order: 36, testament: 'OT', chapters: 3, nameEn: 'Joel', nameId: 'Yoel', aliases: ['jol', 'joel', 'yoel'] },
  { id: 'AMO', order: 37, testament: 'OT', chapters: 9, nameEn: 'Amos', nameId: 'Amos', aliases: ['amo', 'amos'] },
  { id: 'OBA', order: 38, testament: 'OT', chapters: 1, nameEn: 'Obadiah', nameId: 'Obaja', aliases: ['oba', 'obaja'] },
  { id: 'JON', order: 39, testament: 'OT', chapters: 4, nameEn: 'Jonah', nameId: 'Yunus', aliases: ['jon', 'yunus', 'jonah'] },
  { id: 'MIC', order: 40, testament: 'OT', chapters: 7, nameEn: 'Micah', nameId: 'Mikha', aliases: ['mic', 'mikha'] },
  { id: 'NAM', order: 41, testament: 'OT', chapters: 3, nameEn: 'Nahum', nameId: 'Nahum', aliases: ['nam', 'nahum'] },
  { id: 'HAB', order: 42, testament: 'OT', chapters: 3, nameEn: 'Habakkuk', nameId: 'Habakuk', aliases: ['hab', 'habakuk'] },
  { id: 'ZEP', order: 43, testament: 'OT', chapters: 3, nameEn: 'Zephaniah', nameId: 'Zefanya', aliases: ['zep', 'zefanya'] },
  { id: 'HAG', order: 44, testament: 'OT', chapters: 2, nameEn: 'Haggai', nameId: 'Hagai', aliases: ['hag', 'hagai'] },
  { id: 'ZEC', order: 45, testament: 'OT', chapters: 14, nameEn: 'Zechariah', nameId: 'Zakharia', aliases: ['zec', 'zakharia'] },
  { id: 'MAL', order: 46, testament: 'OT', chapters: 4, nameEn: 'Malachi', nameId: 'Maleakhi', aliases: ['mal', 'maleakhi'] },
  // New Testament (27)
  { id: 'MAT', order: 47, testament: 'NT', chapters: 28, nameEn: 'Matthew', nameId: 'Matius', aliases: ['mt', 'mat', 'matt', 'matius'] },
  { id: 'MRK', order: 48, testament: 'NT', chapters: 16, nameEn: 'Mark', nameId: 'Markus', aliases: ['mk', 'mrk', 'markus'] },
  { id: 'LUK', order: 49, testament: 'NT', chapters: 24, nameEn: 'Luke', nameId: 'Lukas', aliases: ['lk', 'luk', 'lukas'] },
  { id: 'JHN', order: 50, testament: 'NT', chapters: 21, nameEn: 'John', nameId: 'Yohanes', aliases: ['jn', 'jhn', 'john', 'yoh', 'yohanes'] },
  { id: 'ACT', order: 51, testament: 'NT', chapters: 28, nameEn: 'Acts', nameId: 'Kisah Para Rasul', aliases: ['act', 'acts', 'kis', 'kisah para rasul'] },
  { id: 'ROM', order: 52, testament: 'NT', chapters: 16, nameEn: 'Romans', nameId: 'Roma', aliases: ['rom', 'roma'] },
  { id: '1CO', order: 53, testament: 'NT', chapters: 16, nameEn: '1 Corinthians', nameId: '1 Korintus', aliases: ['1co', '1cor', '1kor', '1 korintus'] },
  { id: '2CO', order: 54, testament: 'NT', chapters: 13, nameEn: '2 Corinthians', nameId: '2 Korintus', aliases: ['2co', '2cor', '2kor', '2 korintus'] },
  { id: 'GAL', order: 55, testament: 'NT', chapters: 6, nameEn: 'Galatians', nameId: 'Galatia', aliases: ['gal', 'galatia'] },
  { id: 'EPH', order: 56, testament: 'NT', chapters: 6, nameEn: 'Ephesians', nameId: 'Efesus', aliases: ['eph', 'ef', 'efesus'] },
  { id: 'PHP', order: 57, testament: 'NT', chapters: 4, nameEn: 'Philippians', nameId: 'Filipi', aliases: ['php', 'phil', 'flp', 'filipi'] },
  { id: 'COL', order: 58, testament: 'NT', chapters: 4, nameEn: 'Colossians', nameId: 'Kolose', aliases: ['col', 'kol', 'kolose'] },
  { id: '1TH', order: 59, testament: 'NT', chapters: 5, nameEn: '1 Thessalonians', nameId: '1 Tesalonika', aliases: ['1th', '1tes', '1 tesalonika'] },
  { id: '2TH', order: 60, testament: 'NT', chapters: 3, nameEn: '2 Thessalonians', nameId: '2 Tesalonika', aliases: ['2th', '2tes', '2 tesalonika'] },
  { id: '1TI', order: 61, testament: 'NT', chapters: 6, nameEn: '1 Timothy', nameId: '1 Timotius', aliases: ['1ti', '1tim', '1 timotius'] },
  { id: '2TI', order: 62, testament: 'NT', chapters: 4, nameEn: '2 Timothy', nameId: '2 Timotius', aliases: ['2ti', '2tim', '2 timotius'] },
  { id: 'TIT', order: 63, testament: 'NT', chapters: 3, nameEn: 'Titus', nameId: 'Titus', aliases: ['tit', 'titus'] },
  { id: 'PHM', order: 64, testament: 'NT', chapters: 1, nameEn: 'Philemon', nameId: 'Filemon', aliases: ['phm', 'filemon'] },
  { id: 'HEB', order: 65, testament: 'NT', chapters: 13, nameEn: 'Hebrews', nameId: 'Ibrani', aliases: ['heb', 'ibr', 'ibrani'] },
  { id: 'JAS', order: 66, testament: 'NT', chapters: 5, nameEn: 'James', nameId: 'Yakobus', aliases: ['jas', 'yak', 'yakobus'] },
  { id: '1PE', order: 67, testament: 'NT', chapters: 5, nameEn: '1 Peter', nameId: '1 Petrus', aliases: ['1pe', '1pet', '1 petrus'] },
  { id: '2PE', order: 68, testament: 'NT', chapters: 3, nameEn: '2 Peter', nameId: '2 Petrus', aliases: ['2pe', '2pet', '2 petrus'] },
  { id: '1JN', order: 69, testament: 'NT', chapters: 5, nameEn: '1 John', nameId: '1 Yohanes', aliases: ['1jn', '1yoh', '1 yohanes'] },
  { id: '2JN', order: 70, testament: 'NT', chapters: 1, nameEn: '2 John', nameId: '2 Yohanes', aliases: ['2jn', '2yoh', '2 yohanes'] },
  { id: '3JN', order: 71, testament: 'NT', chapters: 1, nameEn: '3 John', nameId: '3 Yohanes', aliases: ['3jn', '3yoh', '3 yohanes'] },
  { id: 'JUD', order: 72, testament: 'NT', chapters: 1, nameEn: 'Jude', nameId: 'Yudas', aliases: ['jud', 'yudas'] },
  { id: 'REV', order: 73, testament: 'NT', chapters: 22, nameEn: 'Revelation', nameId: 'Wahyu', aliases: ['rev', 'wahyu', 'why'] },
];

// Curated Starter Catholic Lectionary & Key Scripture Passages (English & Bahasa Indonesia Katolik)
// Parishes can also import their full licensed 73-book Bible JSON file directly inside the Bible tab.
export const STARTER_BIBLE_VERSES: BibleVerseEntry[] = [
  // Genesis 1
  { bookId: 'GEN', chapter: 1, verse: 1, textEn: 'In the beginning, when God created the heavens and the earth,', textId: 'Pada mulanya Allah menciptakan langit dan bumi.' },
  { bookId: 'GEN', chapter: 1, verse: 2, textEn: 'and the earth was without form or shape, with darkness over the abyss and a mighty wind sweeping over the waters—', textId: 'Bumi belum berbentuk dan kosong; gelap gulita menutupi samudera raya, dan Roh Allah melayang-layang di atas permukaan air.' },
  { bookId: 'GEN', chapter: 1, verse: 3, textEn: 'Then God said: Let there be light, and there was light.', textId: 'Berfirmanlah Allah: "Jadilah terang." Lalu terang itu jadi.' },

  // Tobit 12 (Deuterocanonical)
  { bookId: 'TOB', chapter: 12, verse: 6, textEn: 'Bless God and give him thanks; proclaim his greatness and give him praise before all the living for all he has done for you.', textId: 'Pujilah Allah dan bersyukurlah kepada-Nya, muliakanlah Dia di hadapan segala yang hidup atas segala yang telah dilakukan-Nya bagimu.' },
  { bookId: 'TOB', chapter: 12, verse: 7, textEn: 'It is good to keep the secret of a king, but to reveal and publish the works of God is worthy of honor.', textId: 'Memang baik merahasiakan perbuatan raja, tetapi baiklah memasyhurkan dan memuji perbuatan Allah dengan layak.' },
  { bookId: 'TOB', chapter: 12, verse: 8, textEn: 'Prayer with fasting is good, and almsgiving with righteousness is better than wealth with wickedness.', textId: 'Baiklah berdoa dengan berpuasa, dan bersedekah dengan kebenaran lebih baik daripada kekayaan dengan kefasikan.' },

  // Psalm 23
  { bookId: 'PSA', chapter: 23, verse: 1, textEn: 'The LORD is my shepherd; there is nothing I lack.', textId: 'TUHAN adalah gembalaku, takkan kekurangan aku.' },
  { bookId: 'PSA', chapter: 23, verse: 2, textEn: 'In green pastures he makes me lie down; to still waters he leads me;', textId: 'Ia membaringkan aku di padang yang berumput hijau, Ia membimbing aku ke air yang tenang;' },
  { bookId: 'PSA', chapter: 23, verse: 3, textEn: 'he restores my soul. He guides me along right paths for the sake of his name.', textId: 'Ia menyegarkan jiwaku. Ia menuntun aku di jalan yang benar oleh karena nama-Nya.' },
  { bookId: 'PSA', chapter: 23, verse: 4, textEn: 'Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me; your rod and your staff comfort me.', textId: 'Sekalipun aku berjalan dalam lembah kekelaman, aku tidak takut bahaya, sebab Engkau besertaku; gada-Mu dan tongkat-Mu, itulah yang menghibur aku.' },
  { bookId: 'PSA', chapter: 23, verse: 5, textEn: 'You set a table before me in front of my enemies; you anoint my head with oil; my cup overflows.', textId: 'Engkau menyediakan hidangan bagiku, di hadapan lawanku; Engkau mengurapi kepalaku dengan minyak; pialaku penuh melimpah.' },
  { bookId: 'PSA', chapter: 23, verse: 6, textEn: 'Indeed, goodness and mercy will pursue me all the days of my life; I will dwell in the house of the LORD for endless days.', textId: 'Kebajikan dan kemurahan belaka akan mengikuti aku, seumur hidupku; dan aku akan diam dalam rumah TUHAN sepanjang masa.' },

  // Psalm 51
  { bookId: 'PSA', chapter: 51, verse: 10, textEn: 'A clean heart create for me, God; renew within me a steadfast spirit.', textId: 'Jadikanlah hatiku tahir, ya Allah, dan perbaharuilah batinku dengan roh yang teguh!' },
  { bookId: 'PSA', chapter: 51, verse: 11, textEn: 'Do not drive me from your presence, nor take from me your holy spirit.', textId: 'Janganlah membuang aku dari hadapan-Mu, dan janganlah mengambil roh-Mu yang kudus dari padaku!' },

  // Psalm 118
  { bookId: 'PSA', chapter: 118, verse: 1, textEn: 'Give thanks to the LORD, for he is good, his mercy endures forever.', textId: 'Bersyukurlah kepada TUHAN, sebab Ia baik! Bahwasanya untuk selama-lamanya kasih setia-Nya.' },
  { bookId: 'PSA', chapter: 118, verse: 24, textEn: 'This is the day the LORD has made; let us rejoice in it and be glad.', textId: 'Inilah hari yang dijadikan TUHAN, marilah kita bersorak-sorak dan bersukacita karenanya!' },

  // Wisdom 3 (Deuterocanonical)
  { bookId: 'WIS', chapter: 3, verse: 1, textEn: 'But the souls of the righteous are in the hand of God, and no torment shall touch them.', textId: 'Tetapi jiwa orang-orang benar ada di tangan Allah, dan siksaan tiada menimpa mereka.' },
  { bookId: 'WIS', chapter: 3, verse: 2, textEn: 'They seemed, in the view of the foolish, to be dead; and their passing away was thought an affliction', textId: 'Di mata orang bodoh mereka tampaknya mati, dan kepergian mereka dianggap sebagai malapetaka,' },
  { bookId: 'WIS', chapter: 3, verse: 3, textEn: 'and their going forth from us, utter destruction. But they are in peace.', textId: 'dan kepergian mereka dari tengah kita dianggap kehancuran, namun mereka berada dalam damai.' },

  // Sirach 2 (Deuterocanonical)
  { bookId: 'SIR', chapter: 2, verse: 1, textEn: 'My child, when you come to serve the LORD, prepare yourself for trials.', textId: 'Anakku, apabila engkau datang untuk mengabdi kepada Tuhan, bersiaplah untuk menghadapi pencobaan.' },
  { bookId: 'SIR', chapter: 2, verse: 2, textEn: 'Be sincere of heart and steadfast, and do not be impetuous in time of adversity.', textId: 'Luruskanlah hatimu dan tabahlah, jangan tergesa-gesa pada waktu kemalangan.' },
  { bookId: 'SIR', chapter: 2, verse: 4, textEn: 'Accept whatever befalls you, in crushing misfortune be patient;', textId: 'Terimalah segala sesuatu yang menimpamu, dan bersabarlah dalam perubahan keadaan yang merendahkan dirimu;' },
  { bookId: 'SIR', chapter: 2, verse: 5, textEn: 'For in fire gold is tested, and the chosen, in the crucible of humiliation.', textId: 'sebab emas diuji dalam api, dan orang yang berkenan kepada Allah diuji dalam perapian kerendahan.' },

  // Isaiah 9 & 40
  { bookId: 'ISA', chapter: 9, verse: 6, textEn: 'For a child is born to us, a son is given to us; upon his shoulder dominion rests.', textId: 'Sebab seorang anak telah lahir untuk kita, seorang putera telah diberikan untuk kita; lambang pemerintahan ada di atas bahunya.' },
  { bookId: 'ISA', chapter: 40, verse: 31, textEn: 'They that hope in the LORD will renew their strength, they will soar on eagles’ wings; they will run and not grow weary, walk and not grow faint.', textId: 'Tetapi orang-orang yang menanti-nantikan TUHAN mendapat kekuatan baru: mereka seumpama rajawali yang naik terbang dengan kekuatan sayapnya; mereka berlari dan tidak menjadi lesu, mereka berjalan dan tidak menjadi lelah.' },

  // Matthew 5 (Beatitudes)
  { bookId: 'MAT', chapter: 5, verse: 3, textEn: 'Blessed are the poor in spirit, for theirs is the kingdom of heaven.', textId: 'Berbahagialah orang yang miskin di hadapan Allah, karena merekalah yang empunya Kerajaan Sorga.' },
  { bookId: 'MAT', chapter: 5, verse: 4, textEn: 'Blessed are they who mourn, for they will be comforted.', textId: 'Berbahagialah orang yang berdukacita, karena mereka akan dihibur.' },
  { bookId: 'MAT', chapter: 5, verse: 5, textEn: 'Blessed are the meek, for they will inherit the land.', textId: 'Berbahagialah orang yang lemah lembut, karena mereka akan memiliki bumi.' },
  { bookId: 'MAT', chapter: 5, verse: 6, textEn: 'Blessed are they who hunger and thirst for righteousness, for they will be satisfied.', textId: 'Berbahagialah orang yang lapar dan haus akan kebenaran, karena mereka akan dipuaskan.' },
  { bookId: 'MAT', chapter: 5, verse: 7, textEn: 'Blessed are the merciful, for they will be shown mercy.', textId: 'Berbahagialah orang yang murah hatinya, karena mereka akan beroleh kemurahan.' },
  { bookId: 'MAT', chapter: 5, verse: 8, textEn: 'Blessed are the clean of heart, for they will see God.', textId: 'Berbahagialah orang yang suci hatinya, karena mereka akan melihat Allah.' },
  { bookId: 'MAT', chapter: 5, verse: 9, textEn: 'Blessed are the peacemakers, for they will be called children of God.', textId: 'Berbahagialah orang yang membawa damai, karena mereka akan disebut anak-anak Allah.' },
  { bookId: 'MAT', chapter: 5, verse: 14, textEn: 'You are the light of the world. A city set on a mountain cannot be hidden.', textId: 'Kamu adalah terang dunia. Kota yang terletak di atas gunung tidak mungkin tersembunyi.' },
  { bookId: 'MAT', chapter: 5, verse: 16, textEn: 'Just so, your light must shine before others, that they may see your good deeds and glorify your heavenly Father.', textId: 'Demikianlah hendaknya terangmu bercahaya di depan orang, supaya mereka melihat perbuatanmu yang baik dan memuliakan Bapamu yang di sorga.' },

  // Matthew 28
  { bookId: 'MAT', chapter: 28, verse: 19, textEn: 'Go, therefore, and make disciples of all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Spirit,', textId: 'Karena itu pergilah, jadikanlah semua bangsa murid-Ku dan baptislah mereka dalam nama Bapa dan Anak dan Roh Kudus,' },
  { bookId: 'MAT', chapter: 28, verse: 20, textEn: 'teaching them to observe all that I have commanded you. And behold, I am with you always, until the end of the age.', textId: 'dan ajarlah mereka melakukan segala sesuatu yang telah Kuperintahkan kepadamu. Dan ketahuilah, Aku menyertai kamu senantiasa sampai kepada akhir zaman.' },

  // Luke 1 & 2
  { bookId: 'LUK', chapter: 1, verse: 38, textEn: 'Mary said, "Behold, I am the handmaid of the Lord. May it be done to me according to your word." Then the angel departed from her.', textId: 'Kata Maria: "Sesungguhnya aku ini adalah hamba Tuhan; jadilah padaku menurut perkataanmu itu." Lalu malaikat itu meninggalkan dia.' },
  { bookId: 'LUK', chapter: 2, verse: 14, textEn: 'Glory to God in the highest and on earth peace to those on whom his favor rests.', textId: 'Kemuliaan bagi Allah di tempat yang mahatinggi dan damai sejahtera di bumi di antara manusia yang berkenan kepada-Nya.' },

  // John 1, 3, 6, 14, 15
  { bookId: 'JHN', chapter: 1, verse: 1, textEn: 'In the beginning was the Word, and the Word was with God, and the Word was God.', textId: 'Pada mulanya adalah Firman; Firman itu bersama-sama dengan Allah dan Firman itu adalah Allah.' },
  { bookId: 'JHN', chapter: 1, verse: 5, textEn: 'The light shines in the darkness, and the darkness has not overcome it.', textId: 'Terang itu bercahaya di dalam kegelapan dan kegelapan itu tidak menguasainya.' },
  { bookId: 'JHN', chapter: 1, verse: 14, textEn: 'And the Word became flesh and made his dwelling among us, and we saw his glory, the glory as of the Father’s only Son, full of grace and truth.', textId: 'Firman itu telah menjadi manusia, dan diam di antara kita, dan kita telah melihat kemuliaan-Nya, yaitu kemuliaan yang diberikan kepada-Nya sebagai Anak Tunggal Bapa, penuh kasih karunia dan kebenaran.' },
  { bookId: 'JHN', chapter: 3, verse: 16, textEn: 'For God so loved the world that he gave his only Son, so that everyone who believes in him might not perish but might have eternal life.', textId: 'Karena begitu besar kasih Allah akan dunia ini, sehingga Ia telah mengaruniakan Anak-Nya yang tunggal, supaya setiap orang yang percaya kepada-Nya tidak binasa, melainkan beroleh hidup yang kekal.' },
  { bookId: 'JHN', chapter: 3, verse: 17, textEn: 'For God did not send his Son into the world to condemn the world, but that the world might be saved through him.', textId: 'Sebab Allah mengutus Anak-Nya ke dalam dunia bukan untuk menghakimi dunia, melainkan untuk menyelamatkannya oleh Dia.' },
  { bookId: 'JHN', chapter: 3, verse: 18, textEn: 'Whoever believes in him will not be condemned, but whoever does not believe has already been condemned, because he has not believed in the name of the only Son of God.', textId: 'Barangsiapa percaya kepada-Nya, ia tidak akan dihukum; barangsiapa tidak percaya, ia telah berada di bawah hukuman, sebab ia tidak percaya dalam nama Anak Tunggal Allah.' },
  { bookId: 'JHN', chapter: 6, verse: 35, textEn: 'Jesus said to them, "I am the bread of life; whoever comes to me will never hunger, and whoever believes in me will never thirst."', textId: 'Kata Yesus kepada mereka: "Akulah roti hidup; barangsiapa datang kepada-Ku, ia tidak akan lapar lagi, dan barangsiapa percaya kepada-Ku, ia tidak akan haus lagi."' },
  { bookId: 'JHN', chapter: 6, verse: 51, textEn: 'I am the living bread that came down from heaven; whoever eats this bread will live forever; and the bread that I will give is my flesh for the life of the world.', textId: 'Akulah roti hidup yang telah turun dari sorga. Jikalau seorang makan dari roti ini, ia akan hidup selama-lamanya, dan roti yang Kuberikan itu ialah daging-Ku, yang akan Kuberikan untuk hidup dunia.' },
  { bookId: 'JHN', chapter: 14, verse: 6, textEn: 'Jesus said to him, "I am the way and the truth and the life. No one comes to the Father except through me."', textId: 'Kata Yesus kepadanya: "Akulah jalan dan kebenaran dan hidup. Tidak ada seorangpun yang datang kepada Bapa, kalau tidak melalui Aku."' },
  { bookId: 'JHN', chapter: 14, verse: 27, textEn: 'Peace I leave with you; my peace I give to you. Not as the world gives do I give it to you. Do not let your hearts be troubled or afraid.', textId: 'Damai sejahtera Kutinggalkan bagimu. Damai sejahtera-Ku Kuberikan kepadamu, dan apa yang Kuberikan tidak seperti yang diberikan oleh dunia kepadamu. Janganlah gelisah dan gentar hatimu.' },
  { bookId: 'JHN', chapter: 15, verse: 9, textEn: 'As the Father loves me, so I also love you. Remain in my love.', textId: 'Seperti Bapa telah mengasihi Aku, demikianlah juga Aku telah mengasihi kamu; tinggallah di dalam kasih-Ku itu.' },
  { bookId: 'JHN', chapter: 15, verse: 12, textEn: 'This is my commandment: love one another as I love you.', textId: 'Inilah perintah-Ku, yaitu supaya kamu saling mengasihi, seperti Aku telah mengasihi kamu.' },

  // Acts 2
  { bookId: 'ACT', chapter: 2, verse: 1, textEn: 'When the time for Pentecost was fulfilled, they were all in one place together.', textId: 'Ketika tiba hari Pentakosta, semua orang percaya berkumpul di satu tempat.' },
  { bookId: 'ACT', chapter: 2, verse: 4, textEn: 'And they were all filled with the Holy Spirit and began to speak in different tongues, as the Spirit enabled them to proclaim.', textId: 'Maka penuhlah mereka dengan Roh Kudus, lalu mereka mulai berkata-kata dalam bahasa-bahasa lain, seperti yang diberikan oleh Roh itu kepada mereka untuk mengatakannya.' },

  // Romans 8 & 12
  { bookId: 'ROM', chapter: 8, verse: 28, textEn: 'We know that all things work for good for those who love God, who are called according to his purpose.', textId: 'Kita tahu sekarang, bahwa Allah turut bekerja dalam segala sesuatu untuk mendatangkan kebaikan bagi mereka yang mengasihi Dia, yaitu bagi mereka yang terpanggil sesuai dengan rencana Allah.' },
  { bookId: 'ROM', chapter: 8, verse: 38, textEn: 'For I am convinced that neither death, nor life, nor angels, nor principalities, nor present things, nor future things, nor powers,', textId: 'Sebab aku yakin, bahwa baik maut, maupun hidup, baik malaikat-malaikat, maupun pemerintah-pemerintah, baik yang ada sekarang, maupun yang akan datang,' },
  { bookId: 'ROM', chapter: 8, verse: 39, textEn: 'nor height, nor depth, nor any other creature will be able to separate us from the love of God in Christ Jesus our Lord.', textId: 'atau kuasa-kuasa, baik yang di atas, maupun yang di bawah, ataupun sesuatu makhluk lain, tidak akan dapat memisahkan kita dari kasih Allah, yang ada dalam Kristus Yesus, Tuhan kita.' },

  // 1 Corinthians 13
  { bookId: '1CO', chapter: 13, verse: 4, textEn: 'Love is patient, love is kind. It is not jealous, love is not pompous, it is not inflated,', textId: 'Kasih itu sabar; kasih itu murah hati; ia tidak cemburu. Ia tidak memegahkan diri dan tidak sombong.' },
  { bookId: '1CO', chapter: 13, verse: 5, textEn: 'it is not rude, it does not seek its own interests, it is not quick-tempered, it does not brood over injury,', textId: 'Ia tidak melakukan yang tidak sopan dan tidak mencari keuntungan diri sendiri. Ia tidak pemarah dan tidak menyimpan kesalahan orang lain.' },
  { bookId: '1CO', chapter: 13, verse: 6, textEn: 'it does not rejoice over wrongdoing but rejoices with the truth.', textId: 'Ia tidak bersukacita karena ketidakadilan, tetapi karena kebenaran.' },
  { bookId: '1CO', chapter: 13, verse: 7, textEn: 'It bears all things, believes all things, hopes all things, endures all things.', textId: 'Ia menutupi segala sesuatu, percaya segala sesuatu, mengharapkan segala sesuatu, sabar menanggung segala sesuatu.' },
  { bookId: '1CO', chapter: 13, verse: 13, textEn: 'So faith, hope, love remain, these three; but the greatest of these is love.', textId: 'Demikianlah tinggal ketiga hal ini, yaitu iman, pengharapan dan kasih, dan yang paling besar di antaranya ialah kasih.' },

  // Philippians 4
  { bookId: 'PHP', chapter: 4, verse: 6, textEn: 'Have no anxiety at all, but in everything, by prayer and petition, with thanksgiving, make your requests known to God.', textId: 'Janganlah hendaknya kamu kuatir tentang apapun juga, tetapi nyatakanlah dalam segala hal keinginanmu kepada Allah dalam doa dan permohonan dengan ucapan syukur.' },
  { bookId: 'PHP', chapter: 4, verse: 7, textEn: 'Then the peace of God that surpasses all understanding will guard your hearts and minds in Christ Jesus.', textId: 'Damai sejahtera Allah, yang melampaui segala akal, akan memelihara hati dan pikiranmu dalam Kristus Yesus.' },
  { bookId: 'PHP', chapter: 4, verse: 13, textEn: 'I have the strength for everything through him who empowers me.', textId: 'Segala perkara dapat kutanggung di dalam Dia yang memberi kekuatan kepadaku.' },

  // 1 John 4
  { bookId: '1JN', chapter: 4, verse: 8, textEn: 'Whoever is without love does not know God, for God is love.', textId: 'Barangsiapa tidak mengasihi, ia tidak mengenal Allah, sebab Allah adalah kasih.' },

  // Revelation 21
  { bookId: 'REV', chapter: 21, verse: 4, textEn: 'He will wipe every tear from their eyes, and there shall be no more death or mourning, wailing or pain, for the old order has passed away.', textId: 'Dan Ia akan menghapus segala air mata dari mata mereka, dan maut tidak akan ada lagi; tidak akan ada lagi perkabungan, atau ratap tangis, atau dukacita, sebab segala sesuatu yang lama itu telah berlalu.' },
];

export function parseScriptureQuery(
  rawQuery: string,
  books: BibleBookMeta[]
): { book?: BibleBookMeta; chapter?: number; verseStart?: number; verseEnd?: number } {
  const cleaned = rawQuery.trim().toLowerCase();
  if (!cleaned) return {};

  // Match pattern like "1 cor 13:4-7" or "john 3:16" or "mazmur 23" or "sirakh 2:1"
  const match = cleaned.match(/^([1-3]?\s*[a-zA-Z\s-]+?)(?:\s+(\d+)(?::(\d+)(?:\s*-\s*(\d+))?)?)?$/);
  if (!match) return {};

  const bookText = match[1].trim().replace(/\s+/g, ' ');
  const chapter = match[2] ? Number(match[2]) : undefined;
  const verseStart = match[3] ? Number(match[3]) : undefined;
  const verseEnd = match[4] ? Number(match[4]) : verseStart;

  const book = books.find(
    (b) =>
      b.nameEn.toLowerCase() === bookText ||
      b.nameId.toLowerCase() === bookText ||
      b.id.toLowerCase() === bookText ||
      b.aliases.some((a) => a === bookText) ||
      b.nameEn.toLowerCase().startsWith(bookText) ||
      b.nameId.toLowerCase().startsWith(bookText)
  );

  return { book, chapter, verseStart, verseEnd };
}
