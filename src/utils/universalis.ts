import type { LiturgicalDayInfo } from './liturgicalCalendar';

export interface UniversalisReading {
  type: 'first' | 'psalm' | 'second' | 'gospel' | 'alleluia' | 'sequence';
  citation: string;
  text: string;
  title?: string;
}

export interface UniversalisMassData {
  date: string;
  title: string;
  readings: UniversalisReading[];
  universalisUrl: string;
  calendar: string;
}

// JSONP callback handler
declare global {
  interface Window {
    universalisCallback?: (data: UniversalisMassData) => void;
  }
}

/**
 * Fetches Universalis Mass readings for a given date using JSONP.
 * @param isoDate - Date in YYYY-MM-DD format
 * @param calendar - Calendar path, defaults to 'asia.malaysia'
 * @returns Promise with Mass readings data
 */
export function fetchUniversalisMass(
  isoDate: string,
  calendar: string = 'asia.malaysia'
): Promise<UniversalisMassData> {
  const dateStr = isoDate.replace(/-/g, '');
  const url = `https://universalis.com/${calendar}/${dateStr}/mass.jsonp`;

  return new Promise((resolve, reject) => {
    const callbackName = `universalis_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;

    window.universalisCallback = (data: UniversalisMassData) => {
      cleanup();
      resolve(data);
    };

    const script = document.createElement('script');
    script.src = `${url}?callback=window.universalisCallback`;
    script.async = true;
    script.onerror = () => {
      cleanup();
      reject(new Error(`Failed to load Universalis data for ${isoDate}`));
    };

    document.head.appendChild(script);

    function cleanup() {
      if (window.universalisCallback) {
        delete window.universalisCallback;
      }
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    }

    // Timeout after 15 seconds
    setTimeout(() => {
      cleanup();
      reject(new Error(`Universalis request timeout for ${isoDate}`));
    }, 15000);
  });
}

/**
 * Fetches today's Universalis Mass readings (or next Sunday if today is not a Mass day).
 * @param calendar - Calendar path, defaults to 'asia.malaysia'
 */
export function fetchTodayUniversalisMass(
  calendar: string = 'asia.malaysia'
): Promise<UniversalisMassData> {
  const today = new Date();
  const isoDate = today.toISOString().split('T')[0];
  return fetchUniversalisMass(isoDate, calendar);
}

/**
 * Generates the Universalis Mass URL for a given date.
 * @param isoDate - Date in YYYY-MM-DD format
 * @param calendar - Calendar path, defaults to 'asia.malaysia'
 * @returns Full Universalis Mass page URL
 */
export function getUniversalisUrl(
  isoDate: string,
  calendar: string = 'asia.malaysia'
): string {
  const dateStr = isoDate.replace(/-/g, '');
  return `https://universalis.com/${calendar}/${dateStr}/mass.htm`;
}

/**
 * Parses Universalis readings into suggested reading references for the liturgical banner.
 * Extracts citation strings from the readings.
 */
export function extractReadingCitations(data: UniversalisMassData): string[] {
  return data.readings
    .filter((r) => r.citation && r.type !== 'alleluia')
    .map((r) => r.citation);
}

/**
 * Fetches Universalis readings and returns both the full data and extracted citations.
 * Falls back to local liturgical calendar if Universalis fails.
 */
export async function fetchUniversalisForLiturgicalDay(
  liturgical: LiturgicalDayInfo,
  calendar: string = 'asia.malaysia'
): Promise<{
  massData: UniversalisMassData | null;
  citations: string[];
  universalisUrl: string;
}> {
  const universalisUrl = getUniversalisUrl(liturgical.isoDate, calendar);

  try {
    const massData = await fetchUniversalisMass(liturgical.isoDate, calendar);
    const citations = extractReadingCitations(massData);
    return { massData, citations, universalisUrl };
  } catch (error) {
    console.warn('Universalis fetch failed, using local calendar:', error);
    return {
      massData: null,
      citations: liturgical.suggestedReadings,
      universalisUrl,
    };
  }
}