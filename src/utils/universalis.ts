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
    const win = window as unknown as Record<string, unknown>;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    function cleanup() {
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
        timeoutId = undefined;
      }
      if (win[callbackName]) {
        delete win[callbackName];
      }
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    }

    win[callbackName] = (data: UniversalisMassData) => {
      cleanup();
      resolve(data);
    };

    const script = document.createElement('script');
    script.src = `${url}?callback=${callbackName}`;
    script.async = true;
    script.onerror = () => {
      cleanup();
      reject(new Error(`Failed to load Universalis data for ${isoDate}`));
    };

    document.head.appendChild(script);

    // Timeout after 15 seconds
    timeoutId = setTimeout(() => {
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

/**
 * Fetches a specific Universalis reading by citation for a given date.
 * Returns the reading text if found, null otherwise.
 */
export async function fetchUniversalisReadingByCitation(
  isoDate: string,
  citation: string,
  calendar: string = 'asia.malaysia'
): Promise<UniversalisReading | null> {
  try {
    const massData = await fetchUniversalisMass(isoDate, calendar);
    // Normalize citation for comparison (remove extra spaces, standardize format)
    const normalizedCitation = citation.trim().replace(/\s+/g, ' ');
    const reading = massData.readings.find(
      (r) => r.citation.trim().replace(/\s+/g, ' ') === normalizedCitation
    );
    return reading ?? null;
  } catch (error) {
    console.warn('Universalis reading fetch failed:', error);
    return null;
  }
}

/**
 * Checks if a query string looks like a scripture citation that Universalis might have.
 */
export function isScriptureCitation(query: string): boolean {
  // Matches patterns like "Isaiah 40:1-5", "Psalm 23", "John 3:16", "Romans 8:28-30"
  const citationPattern =
    /^(?:[1-3]\s+)?[A-Za-z]+\.?\s+\d+(?::\d+(?:-\d+)?)?(?:\s*,\s*\d+(?::\d+(?:-\d+)?)?)*$/;
  return citationPattern.test(query.trim());
}