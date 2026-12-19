export type SundayCycleKey = 'Year A' | 'Year B' | 'Year C';
export type WeekdayCycleKey = 'Year I' | 'Year II';

// Advent Sundays (Weeks 1-4 x Year A/B/C)
export const ADVENT_SUNDAY_READINGS: Record<number, Record<SundayCycleKey, string[]>> = {
  1: {
    'Year A': ['Isaiah 2:1-5', 'Psalm 122', 'Romans 13:11-14', 'Matthew 24:37-44'],
    'Year B': ['Isaiah 63:16-19', 'Psalm 80', '1 Corinthians 1:3-9', 'Mark 13:33-37'],
    'Year C': ['Jeremiah 33:14-16', 'Psalm 25', '1 Thessalonians 3:12-13', 'Luke 21:25-36'],
  },
  2: {
    'Year A': ['Isaiah 11:1-10', 'Psalm 72', 'Romans 15:4-9', 'Matthew 3:1-12'],
    'Year B': ['Isaiah 40:1-11', 'Psalm 85', '2 Peter 3:8-14', 'Mark 1:1-8'],
    'Year C': ['Baruch 5:1-9', 'Psalm 126', 'Philippians 1:4-11', 'Luke 3:1-6'],
  },
  3: {
    'Year A': ['Isaiah 35:1-10', 'Psalm 146', 'James 5:7-10', 'Matthew 11:2-11'],
    'Year B': ['Isaiah 61:1-11', 'Luke 1:46-54', '1 Thessalonians 5:16-24', 'John 1:6-28'],
    'Year C': ['Zephaniah 3:14-18', 'Isaiah 12:2-6', 'Philippians 4:4-7', 'Luke 3:10-18'],
  },
  4: {
    'Year A': ['Isaiah 7:10-14', 'Psalm 24', 'Romans 1:1-7', 'Matthew 1:18-24'],
    'Year B': ['2 Samuel 7:1-16', 'Psalm 89', 'Romans 16:25-27', 'Luke 1:26-38'],
    'Year C': ['Micah 5:1-4', 'Psalm 80', 'Hebrews 10:5-10', 'Luke 1:39-45'],
  },
};

// Late Advent Weekdays (Dec 17-24 O-Antiphon proper readings)
export const LATE_ADVENT_READINGS: Record<number, string[]> = {
  17: ['Genesis 49:2-10', 'Psalm 72', 'Matthew 1:1-17'],
  18: ['Jeremiah 23:5-8', 'Psalm 72', 'Matthew 1:18-25'],
  19: ['Judges 13:2-7', 'Psalm 71', 'Luke 1:5-25'],
  20: ['Isaiah 7:10-14', 'Psalm 24', 'Luke 1:26-38'],
  21: ['Song of Songs 2:8-14', 'Psalm 33', 'Luke 1:39-45'],
  22: ['1 Samuel 1:24-28', '1 Samuel 2:1-8', 'Luke 1:46-56'],
  23: ['Malachi 3:1-4', 'Psalm 25', 'Luke 1:57-66'],
  24: ['2 Samuel 7:1-16', 'Psalm 89', 'Luke 1:67-79'],
};

// Advent Weekdays (Weeks 1-3, Mon=1..Sat=6)
export const ADVENT_WEEKDAY_READINGS: Record<number, Record<number, string[]>> = {
  1: {
    1: ['Isaiah 2:1-5', 'Psalm 122', 'Matthew 8:5-11'],
    2: ['Isaiah 11:1-10', 'Psalm 72', 'Luke 10:21-24'],
    3: ['Isaiah 25:6-10', 'Psalm 23', 'Matthew 15:29-37'],
    4: ['Isaiah 26:1-6', 'Psalm 118', 'Matthew 7:21-27'],
    5: ['Isaiah 29:17-24', 'Psalm 27', 'Matthew 9:27-31'],
    6: ['Isaiah 30:19-26', 'Psalm 147', 'Matthew 9:35-38'],
  },
  2: {
    1: ['Isaiah 35:1-10', 'Psalm 85', 'Luke 5:17-26'],
    2: ['Isaiah 40:1-11', 'Psalm 96', 'Matthew 18:12-14'],
    3: ['Isaiah 40:25-31', 'Psalm 103', 'Matthew 11:28-30'],
    4: ['Isaiah 41:13-20', 'Psalm 145', 'Matthew 11:11-15'],
    5: ['Isaiah 48:17-19', 'Psalm 1', 'Matthew 11:16-19'],
    6: ['Sirach 48:1-11', 'Psalm 80', 'Matthew 17:9-13'],
  },
  3: {
    1: ['Numbers 24:2-17', 'Psalm 25', 'Matthew 21:23-27'],
    2: ['Zephaniah 3:1-13', 'Psalm 34', 'Matthew 21:28-32'],
    3: ['Isaiah 45:6-25', 'Psalm 85', 'Luke 7:18-23'],
    4: ['Isaiah 54:1-10', 'Psalm 30', 'Luke 7:24-30'],
    5: ['Isaiah 56:1-8', 'Psalm 67', 'John 5:33-36'],
    6: ['Genesis 49:2-10', 'Psalm 72', 'Matthew 1:1-17'],
  },
};

// Lent Sundays (Weeks 1-5 x Year A/B/C)
export const LENT_SUNDAY_READINGS: Record<number, Record<SundayCycleKey, string[]>> = {
  1: {
    'Year A': ['Genesis 2:7-9', 'Psalm 51', 'Romans 5:12-19', 'Matthew 4:1-11'],
    'Year B': ['Genesis 9:8-15', 'Psalm 25', '1 Peter 3:18-22', 'Mark 1:12-15'],
    'Year C': ['Deuteronomy 26:4-10', 'Psalm 91', 'Romans 10:8-13', 'Luke 4:1-13'],
  },
  2: {
    'Year A': ['Genesis 12:1-4', 'Psalm 33', '2 Timothy 1:8-10', 'Matthew 17:1-9'],
    'Year B': ['Genesis 22:1-18', 'Psalm 116', 'Romans 8:31-34', 'Mark 9:2-10'],
    'Year C': ['Genesis 15:5-18', 'Psalm 27', 'Philippians 3:17-21', 'Luke 9:28-36'],
  },
  3: {
    'Year A': ['Exodus 17:3-7', 'Psalm 95', 'Romans 5:1-8', 'John 4:5-42'],
    'Year B': ['Exodus 20:1-17', 'Psalm 19', '1 Corinthians 1:22-25', 'John 2:13-25'],
    'Year C': ['Exodus 3:1-15', 'Psalm 103', '1 Corinthians 10:1-12', 'Luke 13:1-9'],
  },
  4: {
    'Year A': ['1 Samuel 16:1-13', 'Psalm 23', 'Ephesians 5:8-14', 'John 9:1-41'],
    'Year B': ['2 Chronicles 36:14-23', 'Psalm 137', 'Ephesians 2:4-10', 'John 3:14-21'],
    'Year C': ['Joshua 5:9-12', 'Psalm 34', '2 Corinthians 5:17-21', 'Luke 15:1-32'],
  },
  5: {
    'Year A': ['Ezekiel 37:12-14', 'Psalm 130', 'Romans 8:8-11', 'John 11:1-45'],
    'Year B': ['Jeremiah 31:31-34', 'Psalm 51', 'Hebrews 5:7-9', 'John 12:20-33'],
    'Year C': ['Isaiah 43:16-21', 'Psalm 126', 'Philippians 3:8-14', 'John 8:1-11'],
  },
};

// Lent Weekdays (Weeks 0=post-Ash Wed, 1-5, 6=Holy Week Mon-Wed)
export const LENT_WEEKDAY_READINGS: Record<number, Record<number, string[]>> = {
  0: {
    4: ['Deuteronomy 30:15-20', 'Psalm 1', 'Luke 9:22-25'],
    5: ['Isaiah 58:1-9', 'Psalm 51', 'Matthew 9:14-15'],
    6: ['Isaiah 58:9-14', 'Psalm 86', 'Luke 5:27-32'],
  },
  1: {
    1: ['Leviticus 19:1-18', 'Psalm 19', 'Matthew 25:31-46'],
    2: ['Isaiah 55:10-11', 'Psalm 34', 'Matthew 6:7-15'],
    3: ['Jonah 3:1-10', 'Psalm 51', 'Luke 11:29-32'],
    4: ['Esther 4:17', 'Psalm 138', 'Matthew 7:7-12'],
    5: ['Ezekiel 18:21-28', 'Psalm 130', 'Matthew 5:20-26'],
    6: ['Deuteronomy 26:16-19', 'Psalm 119', 'Matthew 5:43-48'],
  },
  2: {
    1: ['Daniel 9:4-10', 'Psalm 79', 'Luke 6:36-38'],
    2: ['Isaiah 1:10-20', 'Psalm 50', 'Matthew 23:1-12'],
    3: ['Jeremiah 18:18-20', 'Psalm 31', 'Matthew 20:17-28'],
    4: ['Jeremiah 17:5-10', 'Psalm 1', 'Luke 16:19-31'],
    5: ['Genesis 37:3-28', 'Psalm 105', 'Matthew 21:33-46'],
    6: ['Micah 7:14-20', 'Psalm 103', 'Luke 15:1-32'],
  },
  3: {
    1: ['2 Kings 5:1-15', 'Psalm 42', 'Luke 4:24-30'],
    2: ['Daniel 3:25-43', 'Psalm 25', 'Matthew 18:21-35'],
    3: ['Deuteronomy 4:1-9', 'Psalm 147', 'Matthew 5:17-19'],
    4: ['Jeremiah 7:23-28', 'Psalm 95', 'Luke 11:14-23'],
    5: ['Hosea 14:2-10', 'Psalm 81', 'Mark 12:28-34'],
    6: ['Hosea 6:1-6', 'Psalm 51', 'Luke 18:9-14'],
  },
  4: {
    1: ['Isaiah 65:17-21', 'Psalm 30', 'John 4:43-54'],
    2: ['Ezekiel 47:1-12', 'Psalm 46', 'John 5:1-16'],
    3: ['Isaiah 49:8-15', 'Psalm 145', 'John 5:17-30'],
    4: ['Exodus 32:7-14', 'Psalm 106', 'John 5:31-47'],
    5: ['Wisdom 2:1-22', 'Psalm 34', 'John 7:1-30'],
    6: ['Jeremiah 11:18-20', 'Psalm 7', 'John 7:40-53'],
  },
  5: {
    1: ['Daniel 13:1-62', 'Psalm 23', 'John 8:1-11'],
    2: ['Numbers 21:4-9', 'Psalm 102', 'John 8:21-30'],
    3: ['Daniel 3:14-95', 'Daniel 3:52-56', 'John 8:31-42'],
    4: ['Genesis 17:3-9', 'Psalm 105', 'John 8:51-59'],
    5: ['Jeremiah 20:10-13', 'Psalm 18', 'John 10:31-42'],
    6: ['Ezekiel 37:21-28', 'Jeremiah 31:10-13', 'John 11:45-56'],
  },
  6: {
    1: ['Isaiah 42:1-7', 'Psalm 27', 'John 12:1-11'],
    2: ['Isaiah 49:1-6', 'Psalm 71', 'John 13:21-38'],
    3: ['Isaiah 50:4-9', 'Psalm 69', 'Matthew 26:14-25'],
  },
};

// Easter Sundays (Weeks 2-7 x Year A/B/C)
export const EASTER_SUNDAY_READINGS: Record<number, Record<SundayCycleKey, string[]>> = {
  2: {
    'Year A': ['Acts 2:42-47', 'Psalm 118', '1 Peter 1:3-9', 'John 20:19-31'],
    'Year B': ['Acts 4:32-35', 'Psalm 118', '1 John 5:1-6', 'John 20:19-31'],
    'Year C': ['Acts 5:12-16', 'Psalm 118', 'Revelation 1:9-19', 'John 20:19-31'],
  },
  3: {
    'Year A': ['Acts 2:14-33', 'Psalm 16', '1 Peter 1:17-21', 'Luke 24:13-35'],
    'Year B': ['Acts 3:13-19', 'Psalm 4', '1 John 2:1-5', 'Luke 24:35-48'],
    'Year C': ['Acts 5:27-41', 'Psalm 30', 'Revelation 5:11-14', 'John 21:1-19'],
  },
  4: {
    'Year A': ['Acts 2:14-41', 'Psalm 23', '1 Peter 2:20-25', 'John 10:1-10'],
    'Year B': ['Acts 4:8-12', 'Psalm 118', '1 John 3:1-2', 'John 10:11-18'],
    'Year C': ['Acts 13:14-52', 'Psalm 100', 'Revelation 7:9-17', 'John 10:27-30'],
  },
  5: {
    'Year A': ['Acts 6:1-7', 'Psalm 33', '1 Peter 2:4-9', 'John 14:1-12'],
    'Year B': ['Acts 9:26-31', 'Psalm 22', '1 John 3:18-24', 'John 15:1-8'],
    'Year C': ['Acts 14:21-27', 'Psalm 145', 'Revelation 21:1-5', 'John 13:31-35'],
  },
  6: {
    'Year A': ['Acts 8:5-17', 'Psalm 66', '1 Peter 3:15-18', 'John 14:15-21'],
    'Year B': ['Acts 10:25-48', 'Psalm 98', '1 John 4:7-10', 'John 15:9-17'],
    'Year C': ['Acts 15:1-29', 'Psalm 67', 'Revelation 21:10-23', 'John 14:23-29'],
  },
  7: {
    'Year A': ['Acts 1:1-11', 'Psalm 47', 'Ephesians 1:17-23', 'Matthew 28:16-20'],
    'Year B': ['Acts 1:1-11', 'Psalm 47', 'Ephesians 4:1-13', 'Mark 16:15-20'],
    'Year C': ['Acts 1:1-11', 'Psalm 47', 'Hebrews 9:24-28', 'Luke 24:46-53'],
  },
};

// Easter Weekdays (Weeks 1-7, Mon=1..Sat=6)
export const EASTER_WEEKDAY_READINGS: Record<number, Record<number, string[]>> = {
  1: {
    1: ['Acts 2:14-33', 'Psalm 16', 'Matthew 28:8-15'],
    2: ['Acts 2:36-41', 'Psalm 33', 'John 20:11-18'],
    3: ['Acts 3:1-10', 'Psalm 105', 'Luke 24:13-35'],
    4: ['Acts 3:11-26', 'Psalm 8', 'Luke 24:35-48'],
    5: ['Acts 4:1-12', 'Psalm 118', 'John 21:1-14'],
    6: ['Acts 4:13-21', 'Psalm 118', 'Mark 16:9-15'],
  },
  2: {
    1: ['Acts 4:23-31', 'Psalm 2', 'John 3:1-8'],
    2: ['Acts 4:32-37', 'Psalm 93', 'John 3:7-15'],
    3: ['Acts 5:17-26', 'Psalm 34', 'John 3:16-21'],
    4: ['Acts 5:27-33', 'Psalm 34', 'John 3:31-36'],
    5: ['Acts 5:34-42', 'Psalm 27', 'John 6:1-15'],
    6: ['Acts 6:1-7', 'Psalm 33', 'John 6:16-21'],
  },
  3: {
    1: ['Acts 6:8-15', 'Psalm 119', 'John 6:22-29'],
    2: ['Acts 7:51-59', 'Psalm 31', 'John 6:30-35'],
    3: ['Acts 8:1-8', 'Psalm 66', 'John 6:35-40'],
    4: ['Acts 8:26-40', 'Psalm 66', 'John 6:44-51'],
    5: ['Acts 9:1-20', 'Psalm 117', 'John 6:52-59'],
    6: ['Acts 9:31-42', 'Psalm 116', 'John 6:60-69'],
  },
  4: {
    1: ['Acts 11:1-18', 'Psalm 42', 'John 10:1-10'],
    2: ['Acts 11:19-26', 'Psalm 87', 'John 10:22-30'],
    3: ['Acts 12:24-13:5', 'Psalm 67', 'John 12:44-50'],
    4: ['Acts 13:13-25', 'Psalm 89', 'John 13:16-20'],
    5: ['Acts 13:26-33', 'Psalm 2', 'John 14:1-6'],
    6: ['Acts 13:44-52', 'Psalm 98', 'John 14:7-14'],
  },
  5: {
    1: ['Acts 14:5-18', 'Psalm 115', 'John 14:21-26'],
    2: ['Acts 14:19-28', 'Psalm 145', 'John 14:27-31'],
    3: ['Acts 15:1-6', 'Psalm 122', 'John 15:1-8'],
    4: ['Acts 15:7-21', 'Psalm 96', 'John 15:9-11'],
    5: ['Acts 15:22-31', 'Psalm 57', 'John 15:12-17'],
    6: ['Acts 16:1-10', 'Psalm 100', 'John 15:18-21'],
  },
  6: {
    1: ['Acts 16:11-15', 'Psalm 149', 'John 15:26-33'],
    2: ['Acts 16:22-34', 'Psalm 138', 'John 16:5-11'],
    3: ['Acts 17:15-34', 'Psalm 148', 'John 16:12-15'],
    4: ['Acts 18:1-8', 'Psalm 98', 'John 16:16-20'],
    5: ['Acts 18:9-18', 'Psalm 47', 'John 16:20-23'],
    6: ['Acts 18:23-28', 'Psalm 47', 'John 16:23-28'],
  },
  7: {
    1: ['Acts 19:1-8', 'Psalm 68', 'John 16:29-33'],
    2: ['Acts 20:17-27', 'Psalm 68', 'John 17:1-11'],
    3: ['Acts 20:28-38', 'Psalm 68', 'John 17:11-19'],
    4: ['Acts 22:30-23:11', 'Psalm 16', 'John 17:20-26'],
    5: ['Acts 25:13-21', 'Psalm 103', 'John 21:15-19'],
    6: ['Acts 28:16-31', 'Psalm 11', 'John 21:20-25'],
  },
};

// Ordinary Time Sunday Lectionary (Weeks 2-33 x Year A/B/C)
export const ORDINARY_SUNDAY_READINGS: Record<SundayCycleKey, Record<number, string[]>> = {
  'Year A': {
    2: ['Isaiah 49:3-6', 'Psalm 40', '1 Corinthians 1:1-3', 'John 1:29-34'],
    3: ['Isaiah 8:23-9:3', 'Psalm 27', '1 Corinthians 1:10-17', 'Matthew 4:12-23'],
    4: ['Zephaniah 2:3-3:13', 'Psalm 146', '1 Corinthians 1:26-31', 'Matthew 5:1-12'],
    5: ['Isaiah 58:7-10', 'Psalm 112', '1 Corinthians 2:1-5', 'Matthew 5:13-16'],
    6: ['Sirach 15:15-20', 'Psalm 119', '1 Corinthians 2:6-10', 'Matthew 5:17-37'],
    7: ['Leviticus 19:1-18', 'Psalm 103', '1 Corinthians 3:16-23', 'Matthew 5:38-48'],
    8: ['Isaiah 49:14-15', 'Psalm 62', '1 Corinthians 4:1-5', 'Matthew 6:24-34'],
    9: ['Deuteronomy 11:18-28', 'Psalm 31', 'Romans 3:21-28', 'Matthew 7:21-27'],
    10: ['Hosea 6:3-6', 'Psalm 50', 'Romans 4:18-25', 'Matthew 9:9-13'],
    11: ['Exodus 19:2-6', 'Psalm 100', 'Romans 5:6-11', 'Matthew 9:36-10:8'],
    12: ['Jeremiah 20:10-13', 'Psalm 69', 'Romans 5:12-15', 'Matthew 10:26-33'],
    13: ['2 Kings 4:8-16', 'Psalm 89', 'Romans 6:3-11', 'Matthew 10:37-42'],
    14: ['Zechariah 9:9-10', 'Psalm 145', 'Romans 8:9-13', 'Matthew 11:25-30'],
    15: ['Isaiah 55:10-11', 'Psalm 65', 'Romans 8:18-23', 'Matthew 13:1-23'],
    16: ['Wisdom 12:13-19', 'Psalm 86', 'Romans 8:26-27', 'Matthew 13:24-43'],
    17: ['1 Kings 3:5-12', 'Psalm 119', 'Romans 8:28-30', 'Matthew 13:44-52'],
    18: ['Isaiah 55:1-3', 'Psalm 145', 'Romans 8:35-39', 'Matthew 14:13-21'],
    19: ['1 Kings 19:9-13', 'Psalm 85', 'Romans 9:1-5', 'Matthew 14:22-33'],
    20: ['Isaiah 56:1-7', 'Psalm 67', 'Romans 11:13-32', 'Matthew 15:21-28'],
    21: ['Isaiah 22:19-23', 'Psalm 138', 'Romans 11:33-36', 'Matthew 16:13-20'],
    22: ['Jeremiah 20:7-9', 'Psalm 63', 'Romans 12:1-2', 'Matthew 16:21-27'],
    23: ['Ezekiel 33:7-9', 'Psalm 95', 'Romans 13:8-10', 'Matthew 18:15-20'],
    24: ['Sirach 27:30-28:7', 'Psalm 103', 'Romans 14:7-9', 'Matthew 18:21-35'],
    25: ['Isaiah 55:6-9', 'Psalm 145', 'Philippians 1:20-27', 'Matthew 20:1-16'],
    26: ['Ezekiel 18:25-28', 'Psalm 25', 'Philippians 2:1-11', 'Matthew 21:28-32'],
    27: ['Isaiah 5:1-7', 'Psalm 80', 'Philippians 4:6-9', 'Matthew 21:33-43'],
    28: ['Isaiah 25:6-10', 'Psalm 23', 'Philippians 4:12-20', 'Matthew 22:1-14'],
    29: ['Isaiah 45:1-6', 'Psalm 96', '1 Thessalonians 1:1-5', 'Matthew 22:15-21'],
    30: ['Exodus 22:20-26', 'Psalm 18', '1 Thessalonians 1:5-10', 'Matthew 22:34-40'],
    31: ['Malachi 1:14-2:10', 'Psalm 131', '1 Thessalonians 2:7-13', 'Matthew 23:1-12'],
    32: ['Wisdom 6:12-16', 'Psalm 63', '1 Thessalonians 4:13-18', 'Matthew 25:1-13'],
    33: ['Proverbs 31:10-31', 'Psalm 128', '1 Thessalonians 5:1-6', 'Matthew 25:14-30'],
  },
  'Year B': {
    2: ['1 Samuel 3:3-19', 'Psalm 40', '1 Corinthians 6:13-20', 'John 1:35-42'],
    3: ['Jonah 3:1-10', 'Psalm 25', '1 Corinthians 7:29-31', 'Mark 1:14-20'],
    4: ['Deuteronomy 18:15-20', 'Psalm 95', '1 Corinthians 7:32-35', 'Mark 1:21-28'],
    5: ['Job 7:1-7', 'Psalm 147', '1 Corinthians 9:16-23', 'Mark 1:29-39'],
    6: ['Leviticus 13:1-46', 'Psalm 32', '1 Corinthians 10:31-11:1', 'Mark 1:40-45'],
    7: ['Isaiah 43:18-25', 'Psalm 41', '2 Corinthians 1:18-22', 'Mark 2:1-12'],
    8: ['Hosea 2:16-22', 'Psalm 103', '2 Corinthians 3:1-6', 'Mark 2:18-22'],
    9: ['Deuteronomy 5:12-15', 'Psalm 81', '2 Corinthians 4:6-11', 'Mark 2:23-3:6'],
    10: ['Genesis 3:9-15', 'Psalm 130', '2 Corinthians 4:13-5:1', 'Mark 3:20-35'],
    11: ['Ezekiel 17:22-24', 'Psalm 92', '2 Corinthians 5:6-10', 'Mark 4:26-34'],
    12: ['Job 38:1-11', 'Psalm 107', '2 Corinthians 5:14-17', 'Mark 4:35-41'],
    13: ['Wisdom 1:13-2:24', 'Psalm 30', '2 Corinthians 8:7-15', 'Mark 5:21-43'],
    14: ['Ezekiel 2:2-5', 'Psalm 123', '2 Corinthians 12:7-10', 'Mark 6:1-6'],
    15: ['Amos 7:12-15', 'Psalm 85', 'Ephesians 1:3-14', 'Mark 6:7-13'],
    16: ['Jeremiah 23:1-6', 'Psalm 23', 'Ephesians 2:13-18', 'Mark 6:30-34'],
    17: ['2 Kings 4:42-44', 'Psalm 145', 'Ephesians 4:1-6', 'John 6:1-15'],
    18: ['Exodus 16:2-15', 'Psalm 78', 'Ephesians 4:17-24', 'John 6:24-35'],
    19: ['1 Kings 19:4-8', 'Psalm 34', 'Ephesians 4:30-5:2', 'John 6:41-51'],
    20: ['Proverbs 9:1-6', 'Psalm 34', 'Ephesians 5:15-20', 'John 6:51-58'],
    21: ['Joshua 24:1-18', 'Psalm 34', 'Ephesians 5:21-32', 'John 6:60-69'],
    22: ['Deuteronomy 4:1-8', 'Psalm 15', 'James 1:17-27', 'Mark 7:1-23'],
    23: ['Isaiah 35:4-7', 'Psalm 146', 'James 2:1-5', 'Mark 7:31-37'],
    24: ['Isaiah 50:4-9', 'Psalm 116', 'James 2:14-18', 'Mark 8:27-35'],
    25: ['Wisdom 2:12-20', 'Psalm 54', 'James 3:16-4:3', 'Mark 9:30-37'],
    26: ['Numbers 11:25-29', 'Psalm 19', 'James 5:1-6', 'Mark 9:38-48'],
    27: ['Genesis 2:18-24', 'Psalm 128', 'Hebrews 2:9-11', 'Mark 10:2-16'],
    28: ['Wisdom 7:7-11', 'Psalm 90', 'Hebrews 4:12-13', 'Mark 10:17-30'],
    29: ['Isaiah 53:10-11', 'Psalm 33', 'Hebrews 4:14-16', 'Mark 10:35-45'],
    30: ['Jeremiah 31:7-9', 'Psalm 126', 'Hebrews 5:1-6', 'Mark 10:46-52'],
    31: ['Deuteronomy 6:2-6', 'Psalm 18', 'Hebrews 7:23-28', 'Mark 12:28-34'],
    32: ['1 Kings 17:10-16', 'Psalm 146', 'Hebrews 9:24-28', 'Mark 12:38-44'],
    33: ['Daniel 12:1-3', 'Psalm 16', 'Hebrews 10:11-18', 'Mark 13:24-32'],
  },
  'Year C': {
    2: ['Isaiah 62:1-5', 'Psalm 96', '1 Corinthians 12:4-11', 'John 2:1-11'],
    3: ['Nehemiah 8:2-10', 'Psalm 19', '1 Corinthians 12:12-30', 'Luke 1:1-4'],
    4: ['Jeremiah 1:4-19', 'Psalm 71', '1 Corinthians 12:31-13:13', 'Luke 4:21-30'],
    5: ['Isaiah 6:1-8', 'Psalm 138', '1 Corinthians 15:1-11', 'Luke 5:1-11'],
    6: ['Jeremiah 17:5-8', 'Psalm 1', '1 Corinthians 15:12-20', 'Luke 6:17-26'],
    7: ['1 Samuel 26:2-23', 'Psalm 103', '1 Corinthians 15:45-49', 'Luke 6:27-38'],
    8: ['Sirach 27:4-7', 'Psalm 92', '1 Corinthians 15:54-58', 'Luke 6:39-45'],
    9: ['1 Kings 8:41-43', 'Psalm 117', 'Galatians 1:1-10', 'Luke 7:1-10'],
    10: ['1 Kings 17:17-24', 'Psalm 30', 'Galatians 1:11-19', 'Luke 7:11-17'],
    11: ['2 Samuel 12:7-13', 'Psalm 32', 'Galatians 2:16-21', 'Luke 7:36-50'],
    12: ['Zechariah 12:10-11', 'Psalm 63', 'Galatians 3:26-29', 'Luke 9:18-24'],
    13: ['1 Kings 19:16-21', 'Psalm 16', 'Galatians 5:1-18', 'Luke 9:51-62'],
    14: ['Isaiah 66:10-14', 'Psalm 66', 'Galatians 6:14-18', 'Luke 10:1-12'],
    15: ['Deuteronomy 30:10-14', 'Psalm 69', 'Colossians 1:15-20', 'Luke 10:25-37'],
    16: ['Genesis 18:1-10', 'Psalm 15', 'Colossians 1:24-28', 'Luke 10:38-42'],
    17: ['Genesis 18:20-32', 'Psalm 138', 'Colossians 2:12-14', 'Luke 11:1-13'],
    18: ['Ecclesiastes 1:2-2:23', 'Psalm 90', 'Colossians 3:1-11', 'Luke 12:13-21'],
    19: ['Wisdom 18:6-9', 'Psalm 33', 'Hebrews 11:1-19', 'Luke 12:32-48'],
    20: ['Jeremiah 38:4-10', 'Psalm 40', 'Hebrews 12:1-4', 'Luke 12:49-53'],
    21: ['Isaiah 66:18-21', 'Psalm 117', 'Hebrews 12:5-13', 'Luke 13:22-30'],
    22: ['Sirach 3:17-29', 'Psalm 68', 'Hebrews 12:18-24', 'Luke 14:1-14'],
    23: ['Wisdom 9:13-18', 'Psalm 90', 'Philemon 1:9-17', 'Luke 14:25-33'],
    24: ['Exodus 32:7-14', 'Psalm 51', '1 Timothy 1:12-17', 'Luke 15:1-32'],
    25: ['Amos 8:4-7', 'Psalm 113', '1 Timothy 2:1-8', 'Luke 16:1-13'],
    26: ['Amos 6:1-7', 'Psalm 146', '1 Timothy 6:11-16', 'Luke 16:19-31'],
    27: ['Habakkuk 1:2-2:4', 'Psalm 95', '2 Timothy 1:6-14', 'Luke 17:5-10'],
    28: ['2 Kings 5:14-17', 'Psalm 98', '2 Timothy 2:8-13', 'Luke 17:11-19'],
    29: ['Exodus 17:8-13', 'Psalm 121', '2 Timothy 3:14-4:2', 'Luke 18:1-8'],
    30: ['Sirach 35:12-18', 'Psalm 34', '2 Timothy 4:6-18', 'Luke 18:9-14'],
    31: ['Wisdom 11:22-12:2', 'Psalm 145', '2 Thessalonians 1:11-2:2', 'Luke 19:1-10'],
    32: ['2 Maccabees 7:1-14', 'Psalm 17', '2 Thessalonians 2:16-3:5', 'Luke 20:27-38'],
    33: ['Malachi 3:19-20', 'Psalm 98', '2 Thessalonians 3:7-12', 'Luke 21:5-19'],
  },
};

// Ordinary Time Weekdays (Year I & Year II First Readings)
export const ORDINARY_WEEKDAY_FIRST_READINGS: Record<WeekdayCycleKey, string[]> = {
  'Year I': [
    'Hebrews 1:1-6', 'Hebrews 2:5-12', 'Hebrews 2:14-18', 'Hebrews 3:7-14', 'Hebrews 4:1-11', 'Hebrews 4:12-16',
    'Hebrews 5:1-10', 'Hebrews 6:10-20', 'Hebrews 7:1-17', 'Hebrews 7:25-8:6', 'Hebrews 8:6-13', 'Hebrews 9:2-14',
    'Hebrews 9:15-28', 'Hebrews 10:1-10', 'Hebrews 10:11-18', 'Hebrews 10:19-25', 'Hebrews 10:32-39', 'Hebrews 11:1-7',
    'Hebrews 11:32-40', 'Hebrews 12:1-4', 'Hebrews 12:4-15', 'Hebrews 12:18-24', 'Hebrews 13:1-8', 'Hebrews 13:15-21',
    'Genesis 1:1-19', 'Genesis 1:20-2:4', 'Genesis 2:4-17', 'Genesis 2:18-25', 'Genesis 3:1-8', 'Genesis 3:9-24',
    'Sirach 1:1-10', 'Sirach 2:1-11', 'Sirach 4:11-19', 'Sirach 5:1-8', 'Sirach 6:5-17', 'Sirach 17:1-15',
    'Tobit 1:3-2:8', 'Tobit 2:9-14', 'Tobit 3:1-17', 'Tobit 6:10-8:9', 'Tobit 11:5-17', 'Tobit 12:1-20',
    '2 Corinthians 1:1-7', '2 Corinthians 1:18-22', '2 Corinthians 3:4-11', '2 Corinthians 3:15-4:6', '2 Corinthians 4:7-15', '2 Corinthians 5:14-21',
    'Genesis 12:1-9', 'Genesis 13:2-18', 'Genesis 15:1-18', 'Genesis 16:1-16', 'Genesis 17:1-22', 'Genesis 18:1-15',
    'Exodus 1:8-22', 'Exodus 2:1-15', 'Exodus 3:1-12', 'Exodus 3:13-20', 'Exodus 11:10-12:14', 'Exodus 12:37-42',
    'Numbers 11:4-15', 'Numbers 12:1-13', 'Numbers 13:1-14:35', 'Numbers 20:1-13', 'Deuteronomy 4:32-40', 'Deuteronomy 6:4-13',
    'Ruth 1:1-22', 'Ruth 2:1-17', '1 Thessalonians 1:1-10', '1 Thessalonians 2:1-8', '1 Thessalonians 2:9-13', '1 Thessalonians 3:7-13',
    'Colossians 1:1-8', 'Colossians 1:9-14', 'Colossians 1:15-20', 'Colossians 1:21-23', 'Colossians 1:24-2:3', 'Colossians 2:6-15',
    'Ezra 1:1-6', 'Ezra 6:7-20', 'Ezra 9:5-9', 'Haggai 1:1-8', 'Haggai 2:1-9', 'Zechariah 2:5-15',
    'Romans 1:1-7', 'Romans 1:16-25', 'Romans 2:1-11', 'Romans 3:21-30', 'Romans 4:1-8', 'Romans 4:13-18',
    'Romans 8:1-11', 'Romans 8:12-17', 'Romans 8:18-25', 'Romans 8:26-30', 'Romans 8:31-39', 'Romans 9:1-5',
    'Wisdom 1:1-7', 'Wisdom 2:23-3:9', 'Wisdom 6:1-11', 'Wisdom 7:22-8:1', 'Wisdom 13:1-9', 'Wisdom 18:14-19:9',
    '1 Maccabees 1:10-63', '1 Maccabees 2:15-29', '1 Maccabees 4:36-59', '1 Maccabees 6:1-13', 'Daniel 5:1-28', 'Daniel 7:15-27',
  ],
  'Year II': [
    '1 Samuel 1:1-8', '1 Samuel 1:9-20', '1 Samuel 3:1-20', '1 Samuel 4:1-11', '1 Samuel 8:4-22', '1 Samuel 9:1-19',
    '1 Samuel 15:16-23', '1 Samuel 16:1-13', '1 Samuel 17:32-51', '1 Samuel 18:6-19:7', '1 Samuel 24:3-21', '2 Samuel 1:1-27',
    '2 Samuel 5:1-10', '2 Samuel 6:12-19', '2 Samuel 7:4-17', '2 Samuel 7:18-29', '2 Samuel 11:1-17', '2 Samuel 12:1-17',
    '1 Kings 2:1-12', '1 Kings 3:4-13', '1 Kings 8:1-13', '1 Kings 8:22-30', '1 Kings 10:1-10', '1 Kings 11:4-13',
    'James 1:1-11', 'James 1:12-18', 'James 1:19-27', 'James 2:1-9', 'James 2:14-26', 'James 3:1-10',
    '1 Peter 1:3-9', '1 Peter 1:10-16', '1 Peter 1:18-25', '1 Peter 2:2-12', '1 Peter 4:7-13', 'Jude 1:17-25',
    '2 Peter 1:2-7', '2 Peter 3:12-18', '2 Timothy 1:1-12', '2 Timothy 2:8-15', '2 Timothy 3:10-17', '2 Timothy 4:1-8',
    '1 Kings 17:1-6', '1 Kings 17:7-16', '1 Kings 18:20-39', '1 Kings 18:41-46', '1 Kings 19:9-16', '1 Kings 19:19-21',
    '2 Kings 2:1-14', '2 Kings 4:8-11', '2 Kings 11:1-20', '2 Kings 17:5-18', '2 Kings 19:9-36', '2 Kings 22:8-23:3',
    'Amos 2:6-16', 'Amos 3:1-8', 'Amos 5:14-24', 'Amos 7:10-17', 'Amos 8:4-12', 'Amos 9:11-15',
    'Isaiah 1:10-17', 'Isaiah 7:1-9', 'Isaiah 10:5-16', 'Isaiah 26:7-19', 'Isaiah 38:1-22', 'Micah 7:14-20',
    'Jeremiah 1:1-10', 'Jeremiah 2:1-13', 'Jeremiah 3:14-17', 'Jeremiah 7:1-11', 'Jeremiah 13:1-11', 'Jeremiah 14:17-22',
    'Ezekiel 1:2-28', 'Ezekiel 2:8-3:4', 'Ezekiel 9:1-11:23', 'Ezekiel 12:1-12', 'Ezekiel 16:1-63', 'Ezekiel 18:1-32',
    '1 Corinthians 1:1-9', '1 Corinthians 1:17-25', '1 Corinthians 1:26-31', '1 Corinthians 2:1-5', '1 Corinthians 2:10-16', '1 Corinthians 3:1-9',
    '1 Corinthians 11:17-33', '1 Corinthians 12:12-31', '1 Corinthians 12:31-13:13', '1 Corinthians 15:1-11', '1 Corinthians 15:12-20', '1 Corinthians 15:35-49',
    'Galatians 1:6-12', 'Galatians 1:13-24', 'Galatians 2:1-14', 'Galatians 3:1-5', 'Galatians 3:7-14', 'Galatians 3:22-29',
    'Ephesians 1:1-10', 'Ephesians 1:11-14', 'Ephesians 1:15-23', 'Ephesians 2:1-10', 'Ephesians 2:12-22', 'Ephesians 3:2-12',
    'Philippians 1:1-11', 'Philippians 1:18-26', 'Philippians 2:1-4', 'Philippians 2:5-11', 'Philippians 2:12-18', 'Philippians 3:3-8',
    'Revelation 1:1-2:5', 'Revelation 3:1-22', 'Revelation 4:1-11', 'Revelation 5:1-10', 'Revelation 10:8-11', 'Revelation 11:4-12',
  ],
};


export const ORDINARY_WEEKDAY_PSALMS = [
  'Psalm 1', 'Psalm 8', 'Psalm 15', 'Psalm 19', 'Psalm 23', 'Psalm 24',
  'Psalm 25', 'Psalm 27', 'Psalm 30', 'Psalm 33', 'Psalm 34', 'Psalm 40',
  'Psalm 47', 'Psalm 50', 'Psalm 63', 'Psalm 66', 'Psalm 67', 'Psalm 71',
  'Psalm 81', 'Psalm 85', 'Psalm 89', 'Psalm 90', 'Psalm 95', 'Psalm 96',
  'Psalm 98', 'Psalm 100', 'Psalm 103', 'Psalm 105', 'Psalm 111', 'Psalm 112',
  'Psalm 113', 'Psalm 116', 'Psalm 118', 'Psalm 119', 'Psalm 121', 'Psalm 122',
  'Psalm 126', 'Psalm 128', 'Psalm 130', 'Psalm 138', 'Psalm 145', 'Psalm 146',
];

export const ORDINARY_WEEKDAY_GOSPELS = [
  'Mark 1:14-20', 'Mark 1:21-28', 'Mark 1:29-39', 'Mark 1:40-45', 'Mark 2:1-12', 'Mark 2:13-17',
  'Mark 3:1-6', 'Mark 3:7-12', 'Mark 3:13-19', 'Mark 3:20-21', 'Mark 3:22-30', 'Mark 3:31-35',
  'Mark 4:1-20', 'Mark 4:21-25', 'Mark 4:26-34', 'Mark 4:35-41', 'Mark 5:1-20', 'Mark 5:21-43',
  'Mark 6:1-6', 'Mark 6:7-13', 'Mark 6:14-29', 'Mark 6:30-34', 'Mark 6:34-44', 'Mark 6:45-52',
  'Mark 7:1-13', 'Mark 7:14-23', 'Mark 7:24-30', 'Mark 7:31-37', 'Mark 8:1-10', 'Mark 8:11-13',
  'Matthew 5:1-12', 'Matthew 5:13-16', 'Matthew 5:17-19', 'Matthew 5:20-26', 'Matthew 5:27-32', 'Matthew 5:33-37',
  'Matthew 6:1-18', 'Matthew 6:7-15', 'Matthew 6:19-23', 'Matthew 6:24-34', 'Matthew 7:1-5', 'Matthew 7:6-14',
  'Matthew 8:1-4', 'Matthew 8:5-17', 'Matthew 8:18-22', 'Matthew 8:23-27', 'Matthew 8:28-34', 'Matthew 9:1-8',
  'Matthew 10:1-7', 'Matthew 10:7-15', 'Matthew 10:16-23', 'Matthew 10:24-33', 'Matthew 10:34-11:1', 'Matthew 11:20-24',
  'Luke 4:16-30', 'Luke 4:31-37', 'Luke 4:38-44', 'Luke 5:1-11', 'Luke 5:27-32', 'Luke 5:33-39',
  'Luke 6:1-5', 'Luke 6:6-11', 'Luke 6:12-19', 'Luke 6:20-26', 'Luke 6:27-38', 'Luke 6:39-42',
  'Luke 9:1-6', 'Luke 9:7-9', 'Luke 9:18-22', 'Luke 9:43-45', 'Luke 9:46-50', 'Luke 9:51-56',
  'Luke 10:1-12', 'Luke 10:13-16', 'Luke 10:17-24', 'Luke 10:25-37', 'Luke 10:38-42', 'Luke 11:1-4',
  'Luke 12:1-7', 'Luke 12:8-12', 'Luke 12:13-21', 'Luke 12:35-38', 'Luke 12:39-48', 'Luke 12:49-53',
  'Luke 14:1-6', 'Luke 14:12-14', 'Luke 14:15-24', 'Luke 14:25-33', 'Luke 15:1-10', 'Luke 16:1-8',
  'Luke 17:1-6', 'Luke 17:7-10', 'Luke 17:11-19', 'Luke 17:20-25', 'Luke 17:26-37', 'Luke 18:1-8',
  'Luke 19:1-10', 'Luke 19:11-28', 'Luke 19:41-44', 'Luke 19:45-48', 'Luke 20:1-8', 'Luke 20:27-40',
  'Luke 21:1-4', 'Luke 21:5-11', 'Luke 21:12-19', 'Luke 21:20-28', 'Luke 21:29-33', 'Luke 21:34-36',
];




