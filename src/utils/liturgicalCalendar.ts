// Malaysia Catholic Liturgical Calendar Calculator (Asia/Kuala_Lumpur)
// Computes Easter Sunday (Computus), Advent, Christmas, Lent, Triduum, Eastertide, Ordinary Time,
// Sunday Cycle (A/B/C), Weekday Cycle (I/II), and notable Malaysian Catholic Solemnities & Feasts.

export type LiturgicalColor = 'green' | 'purple' | 'white' | 'red' | 'rose';

export interface LiturgicalDayInfo {
  malaysiaDateStr: string;
  malaysiaTimeStr: string;
  isoDate: string;
  season: string;
  seasonBm: string;
  color: LiturgicalColor;
  colorLabel: string;
  sundayCycle: 'Year A' | 'Year B' | 'Year C';
  weekdayCycle: 'Year I' | 'Year II';
  celebrationTitle: string;
  celebrationTitleBm: string;
  suggestedReadings: string[];
}

export function getMalaysiaDateParts(date = new Date()): {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  weekday: number; // 0=Sun..6=Sat
  dateStr: string;
  timeStr: string;
} {
  const tz = 'Asia/Kuala_Lumpur';
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
  }).formatToParts(date);

  const map: Record<string, string> = {};
  for (const p of parts) {
    map[p.type] = p.value;
  }

  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const year = Number(map.year);
  const month = Number(map.month);
  const day = Number(map.day);
  const weekday = weekdayMap[map.weekday] ?? date.getDay();

  const dateStr = new Intl.DateTimeFormat('en-MY', {
    timeZone: tz,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);

  const timeStr = new Intl.DateTimeFormat('en-MY', {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);

  return { year, month, day, weekday, dateStr, timeStr };
}

function makeUtcDate(y: number, m: number, d: number): Date {
  return new Date(Date.UTC(y, m - 1, d));
}

function addDaysUtc(d: Date, days: number): Date {
  const copy = new Date(d.getTime());
  copy.setUTCDate(copy.getUTCDate() + days);
  return copy;
}

function sameUtcDay(a: Date, b: Date): boolean {
  return (
    a.getUTCFullYear() === b.getUTCFullYear() &&
    a.getUTCMonth() === b.getUTCMonth() &&
    a.getUTCDate() === b.getUTCDate()
  );
}

// Anonymous Gregorian Easter algorithm
function computeEasterSundayUtc(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return makeUtcDate(year, month, day);
}

// First Sunday of Advent: Sunday nearest to Nov 30 (between Nov 27 and Dec 3)
function computeFirstAdventUtc(year: number): Date {
  const nov30 = makeUtcDate(year, 11, 30);
  const dow = nov30.getUTCDay(); // 0 = Sun
  const offset = dow <= 3 ? -dow : 7 - dow;
  return addDaysUtc(nov30, offset);
}

export function getLiturgicalDayInfo(customIsoDate?: string): LiturgicalDayInfo {
  const now = new Date();
  const my = getMalaysiaDateParts(now);

  let y = my.year;
  let m = my.month;
  let d = my.day;

  if (customIsoDate && /^\d{4}-\d{2}-\d{2}$/.test(customIsoDate)) {
    const [yy, mm, dd] = customIsoDate.split('-').map(Number);
    y = yy;
    m = mm;
    d = dd;
  }

  const target = makeUtcDate(y, m, d);
  const isoDate = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const displayDateStr = new Intl.DateTimeFormat('en-MY', {
    timeZone: 'UTC',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(target);

  const easter = computeEasterSundayUtc(y);
  const ashWednesday = addDaysUtc(easter, -46);
  const palmSunday = addDaysUtc(easter, -7);
  const holyThursday = addDaysUtc(easter, -3);
  const goodFriday = addDaysUtc(easter, -2);
  const holySaturday = addDaysUtc(easter, -1);
  const pentecost = addDaysUtc(easter, 49);
  const trinitySunday = addDaysUtc(easter, 56);
  const corpusChristi = addDaysUtc(easter, 63); // Observed Sunday in Malaysia
  const advent1 = computeFirstAdventUtc(y);
  const christTheKing = addDaysUtc(advent1, -7);
  const christmas = makeUtcDate(y, 12, 25);

  // Baptism of the Lord (approx Jan 7-13 Sunday after Jan 6 Epiphany)
  const jan6 = makeUtcDate(y, 1, 6);
  const epiphanyOffset = jan6.getUTCDay() === 0 ? 0 : 7 - jan6.getUTCDay();
  const epiphanySunday = addDaysUtc(jan6, epiphanyOffset); // Malaysia observes Epiphany on Sunday Jan 2-8
  const baptismOfLord = addDaysUtc(epiphanySunday, 7);

  // Liturgical Year A/B/C starts at 1st Sunday of Advent
  const liturgicalYearNum = target >= advent1 ? y + 1 : y;
  const cycleMod = liturgicalYearNum % 3;
  const sundayCycle: LiturgicalDayInfo['sundayCycle'] =
    cycleMod === 1 ? 'Year A' : cycleMod === 2 ? 'Year B' : 'Year C';
  const weekdayCycle: LiturgicalDayInfo['weekdayCycle'] =
    liturgicalYearNum % 2 === 1 ? 'Year I' : 'Year II';

  let season = 'Ordinary Time';
  let seasonBm = 'Masa Biasa';
  let color: LiturgicalColor = 'green';
  let celebrationTitle = target.getUTCDay() === 0 ? 'Sunday in Ordinary Time' : 'Weekday in Ordinary Time';
  let celebrationTitleBm = target.getUTCDay() === 0 ? 'Hari Minggu Biasa' : 'Hari Biasa';
  let suggestedReadings = ['Psalm 23', 'John 15:9-12', 'Matthew 5:1-12'];

  // Determine Season & Major Feasts
  if (target >= advent1 && target < christmas) {
    season = 'Advent';
    seasonBm = 'Masa Adven';
    const adventWeek = Math.floor((target.getTime() - advent1.getTime()) / (7 * 86400000)) + 1;
    color = adventWeek === 3 && target.getUTCDay() === 0 ? 'rose' : 'purple';
    celebrationTitle =
      target.getUTCDay() === 0
        ? `${adventWeek}${adventWeek === 1 ? 'st' : adventWeek === 2 ? 'nd' : adventWeek === 3 ? 'rd' : 'th'} Sunday of Advent`
        : `Advent Weekday (Week ${adventWeek})`;
    celebrationTitleBm =
      target.getUTCDay() === 0
        ? `Hari Minggu Adven ke-${adventWeek}`
        : `Hari Biasa Masa Adven (Minggu ${adventWeek})`;
    suggestedReadings = ['Isaiah 40:1-5', 'Luke 1:26-38', 'Psalm 25'];
  } else if (target >= christmas || target <= baptismOfLord) {
    season = 'Christmas Time';
    seasonBm = 'Masa Natal';
    color = 'white';
    celebrationTitle = 'Christmas Season';
    celebrationTitleBm = 'Masa Natal';
    suggestedReadings = ['Isaiah 9:6', 'Luke 2:1-14', 'John 1:1-14'];
  } else if (target >= ashWednesday && target < holyThursday) {
    season = 'Lent';
    seasonBm = 'Masa Prapaskah';
    const lentSunday4 = addDaysUtc(easter, -21);
    color = sameUtcDay(target, lentSunday4) ? 'rose' : 'purple';
    celebrationTitle = target.getUTCDay() === 0 ? 'Sunday of Lent' : 'Lenten Weekday';
    celebrationTitleBm = target.getUTCDay() === 0 ? 'Hari Minggu Prapaskah' : 'Hari Biasa Prapaskah';
    suggestedReadings = ['Psalm 51', 'John 3:16-18', 'Joel 2:12-13'];
  } else if (target >= holyThursday && target <= easter) {
    season = 'Sacred Paschal Triduum';
    seasonBm = 'Trihari Suci Paskah';
    color = sameUtcDay(target, goodFriday) ? 'red' : 'white';
    celebrationTitle = 'Sacred Paschal Triduum';
    celebrationTitleBm = 'Trihari Suci';
    suggestedReadings = ['John 13:1-15', 'Isaiah 53:4-5', 'Luke 24:1-12'];
  } else if (target > easter && target <= pentecost) {
    season = 'Easter Time';
    seasonBm = 'Masa Paskah';
    color = sameUtcDay(target, pentecost) ? 'red' : 'white';
    celebrationTitle = target.getUTCDay() === 0 ? 'Sunday of Easter' : 'Easter Weekday';
    celebrationTitleBm = target.getUTCDay() === 0 ? 'Hari Minggu Paskah' : 'Hari Biasa Paskah';
    suggestedReadings = ['Acts 2:1-11', 'John 20:19-23', 'Psalm 118'];
  }

  // Specific high-priority Solemnities & Malaysian Observances
  if (m === 1 && d === 1) {
    color = 'white';
    celebrationTitle = 'Solemnity of Mary, Mother of God';
    celebrationTitleBm = 'Hari Raya Santa Maria Bunda Allah';
    suggestedReadings = ['Numbers 6:22-27', 'Luke 2:16-21'];
  } else if (sameUtcDay(target, epiphanySunday)) {
    color = 'white';
    celebrationTitle = 'The Epiphany of the Lord';
    celebrationTitleBm = 'Hari Raya Penampakan Tuhan';
    suggestedReadings = ['Isaiah 60:1-6', 'Matthew 2:1-12'];
  } else if (sameUtcDay(target, baptismOfLord)) {
    color = 'white';
    celebrationTitle = 'The Baptism of the Lord';
    celebrationTitleBm = 'Pesta Pembaptisan Tuhan';
    suggestedReadings = ['Isaiah 42:1-4', 'Mark 1:7-11'];
  } else if (sameUtcDay(target, ashWednesday)) {
    color = 'purple';
    celebrationTitle = 'Ash Wednesday';
    celebrationTitleBm = 'Rabu Abu';
    suggestedReadings = ['Joel 2:12-18', 'Psalm 51', 'Matthew 6:1-6'];
  } else if (sameUtcDay(target, palmSunday)) {
    color = 'red';
    celebrationTitle = 'Palm Sunday of the Passion of the Lord';
    celebrationTitleBm = 'Minggu Palma (Kisah Sengsara Tuhan)';
    suggestedReadings = ['Isaiah 50:4-7', 'Philippians 2:6-11', 'Matthew 21:1-11'];
  } else if (sameUtcDay(target, holyThursday)) {
    color = 'white';
    celebrationTitle = 'Holy Thursday — Evening Mass of the Lord’s Supper';
    celebrationTitleBm = 'Kamis Putih — Perjamuan Malam Terakhir';
    suggestedReadings = ['1 Corinthians 11:23-26', 'John 13:1-15'];
  } else if (sameUtcDay(target, goodFriday)) {
    color = 'red';
    celebrationTitle = 'Good Friday of the Passion of the Lord';
    celebrationTitleBm = 'Jumat Agung — Sengsara Tuhan';
    suggestedReadings = ['Isaiah 52:13-53:12', 'John 18:1-19:42'];
  } else if (sameUtcDay(target, holySaturday)) {
    color = 'white';
    celebrationTitle = 'Holy Saturday / Easter Vigil';
    celebrationTitleBm = 'Sabtu Suci / Malam Paskah';
    suggestedReadings = ['Genesis 1:1-31', 'Romans 6:3-11'];
  } else if (sameUtcDay(target, easter)) {
    color = 'white';
    celebrationTitle = 'Easter Sunday of the Resurrection of the Lord';
    celebrationTitleBm = 'Hari Raya Paskah (Kebangkitan Tuhan)';
    suggestedReadings = ['Acts 10:34-43', 'Psalm 118', 'John 20:1-9'];
  } else if (sameUtcDay(target, pentecost)) {
    color = 'red';
    celebrationTitle = 'Pentecost Sunday';
    celebrationTitleBm = 'Hari Raya Pentakosta';
    suggestedReadings = ['Acts 2:1-11', '1 Corinthians 12:3-13', 'John 20:19-23'];
  } else if (sameUtcDay(target, trinitySunday)) {
    color = 'white';
    celebrationTitle = 'The Most Holy Trinity';
    celebrationTitleBm = 'Hari Raya Tritunggal Mahakudus';
    suggestedReadings = ['Exodus 34:4-9', '2 Corinthians 13:11-13', 'John 3:16-18'];
  } else if (sameUtcDay(target, corpusChristi)) {
    color = 'white';
    celebrationTitle = 'The Most Holy Body and Blood of Christ (Corpus Christi)';
    celebrationTitleBm = 'Hari Raya Tubuh dan Darah Kristus';
    suggestedReadings = ['John 6:51-58', '1 Corinthians 10:16-17'];
  } else if (m === 8 && d === 15) {
    color = 'white';
    celebrationTitle = 'The Assumption of the Blessed Virgin Mary';
    celebrationTitleBm = 'Hari Raya Santa Perawan Maria Diangkat ke Surga';
    suggestedReadings = ['Luke 1:39-56', 'Revelation 11:19-12:6'];
  } else if (m === 8 && d === 31) {
    celebrationTitle = `${celebrationTitle} • Malaysia Hari Merdeka Prayer`;
    celebrationTitleBm = `${celebrationTitleBm} • Doa Hari Kemerdekaan Malaysia`;
    suggestedReadings = ['1 Timothy 2:1-4', 'Psalm 122', 'Matthew 5:13-16'];
  } else if (m === 9 && d === 16) {
    celebrationTitle = `${celebrationTitle} • Malaysia Day Blessing`;
    celebrationTitleBm = `${celebrationTitleBm} • Doa Hari Malaysia`;
    suggestedReadings = ['Ephesians 4:1-6', 'Psalm 133'];
  } else if (m === 11 && d === 1) {
    color = 'white';
    celebrationTitle = 'All Saints’ Day';
    celebrationTitleBm = 'Hari Raya Semua Orang Kudus';
    suggestedReadings = ['Revelation 7:2-14', 'Matthew 5:1-12'];
  } else if (m === 11 && d === 2) {
    color = 'purple';
    celebrationTitle = 'All Souls’ Day (Commemoration of All the Faithful Departed)';
    celebrationTitleBm = 'Peringatan Arwah Semua Orang Beriman';
    suggestedReadings = ['Wisdom 3:1-9', 'John 6:37-40'];
  } else if (sameUtcDay(target, christTheKing)) {
    color = 'white';
    celebrationTitle = 'Our Lord Jesus Christ, King of the Universe';
    celebrationTitleBm = 'Hari Raya Tuhan Kita Yesus Kristus Raja Semesta Alam';
    suggestedReadings = ['Ezekiel 34:11-17', 'Matthew 25:31-46'];
  } else if (m === 12 && d === 8) {
    color = 'white';
    celebrationTitle = 'The Immaculate Conception of the Blessed Virgin Mary';
    celebrationTitleBm = 'Hari Raya Santa Perawan Maria Dikandung Tanpa Noda';
    suggestedReadings = ['Genesis 3:9-15', 'Luke 1:26-38'];
  } else if (m === 12 && d === 25) {
    color = 'white';
    celebrationTitle = 'The Nativity of the Lord (Christmas)';
    celebrationTitleBm = 'Hari Raya Natal (Kelahiran Tuhan)';
    suggestedReadings = ['Isaiah 9:2-7', 'Luke 2:1-14', 'John 1:1-14'];
  }

  const colorLabels: Record<LiturgicalColor, string> = {
    green: 'Green (Hope & Growth)',
    purple: 'Violet / Purple (Penance & Expectation)',
    white: 'White / Gold (Joy & Glory)',
    red: 'Red (Spirit & Martyrdom)',
    rose: 'Rose (Gaudete / Laetare Joy)',
  };

  return {
    malaysiaDateStr: displayDateStr,
    malaysiaTimeStr: my.timeStr,
    isoDate,
    season,
    seasonBm,
    color,
    colorLabel: colorLabels[color],
    sundayCycle,
    weekdayCycle,
    celebrationTitle,
    celebrationTitleBm,
    suggestedReadings,
  };
}
