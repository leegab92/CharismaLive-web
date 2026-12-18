import JSZip from 'jszip';
import type { PptxDeck, PptxSlide } from '../types/worship';

function getMimeTypeFromExt(fileName: string): string {
  const ext = fileName.split('.').pop()?.toLowerCase() ?? '';
  switch (ext) {
    case 'png':
      return 'image/png';
    case 'jpg':
    case 'jpeg':
      return 'image/jpeg';
    case 'gif':
      return 'image/gif';
    case 'svg':
      return 'image/svg+xml';
    case 'webp':
      return 'image/webp';
    default:
      return 'image/png';
  }
}

function uint8ToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

function extractParagraphsFromSlideXml(xmlText: string): { title: string; paragraphs: string[] } {
  const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
  const spNodes = Array.from(doc.getElementsByTagNameNS('*', 'sp'));
  const paragraphs: string[] = [];
  let title = '';

  for (const sp of spNodes) {
    const nvPr = sp.getElementsByTagNameNS('*', 'ph')[0];
    const phType = nvPr?.getAttribute('type') ?? '';
    const pNodes = Array.from(sp.getElementsByTagNameNS('*', 'p'));
    const shapeLines: string[] = [];

    for (const p of pNodes) {
      const tNodes = Array.from(p.getElementsByTagNameNS('*', 't'));
      const line = tNodes.map((t) => t.textContent ?? '').join('').trim();
      if (line) {
        shapeLines.push(line);
      }
    }

    if (shapeLines.length === 0) continue;

    if ((phType === 'title' || phType === 'ctrTitle') && !title) {
      title = shapeLines.join(' ');
    } else {
      paragraphs.push(...shapeLines);
    }
  }

  if (!title && paragraphs.length > 0) {
    title = paragraphs[0];
    paragraphs.shift();
  }

  return { title, paragraphs };
}

function extractNotesFromXml(xmlText: string): string {
  const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
  const pNodes = Array.from(doc.getElementsByTagNameNS('*', 'p'));
  const lines: string[] = [];
  for (const p of pNodes) {
    const tNodes = Array.from(p.getElementsByTagNameNS('*', 't'));
    const line = tNodes.map((t) => t.textContent ?? '').join('').trim();
    // Skip slide number placeholders that are pure digits at the very end
    if (line && !/^\d+$/.test(line)) {
      lines.push(line);
    }
  }
  return lines.join('\n');
}

export async function parsePptxFile(file: File): Promise<PptxDeck> {
  const buffer = await file.arrayBuffer();
  const zip = await JSZip.loadAsync(buffer);

  // Find all ppt/slides/slideN.xml sorted numerically
  const slideEntries = Object.keys(zip.files)
    .filter((name) => /^ppt\/slides\/slide\d+\.xml$/i.test(name))
    .sort((a, b) => {
      const na = Number(a.match(/slide(\d+)\.xml/i)?.[1] ?? 0);
      const nb = Number(b.match(/slide(\d+)\.xml/i)?.[1] ?? 0);
      return na - nb;
    });

  if (slideEntries.length === 0) {
    throw new Error(
      'No slides found inside this file. Please ensure it is a valid .pptx PowerPoint file.'
    );
  }

  const slides: PptxSlide[] = [];

  for (let idx = 0; idx < slideEntries.length; idx++) {
    const slidePath = slideEntries[idx];
    const slideNum = slidePath.match(/slide(\d+)\.xml/i)?.[1] ?? String(idx + 1);
    const slideXml = await zip.files[slidePath].async('string');
    const { title, paragraphs } = extractParagraphsFromSlideXml(slideXml);

    // Check slide relationships for embedded images and speaker notes
    const relsPath = `ppt/slides/_rels/slide${slideNum}.xml.rels`;
    const images: string[] = [];
    let notes = '';

    if (zip.files[relsPath]) {
      const relsXml = await zip.files[relsPath].async('string');
      const relsDoc = new DOMParser().parseFromString(relsXml, 'application/xml');
      const relNodes = Array.from(relsDoc.getElementsByTagName('Relationship'));

      for (const rel of relNodes) {
        const type = rel.getAttribute('Type') ?? '';
        const target = rel.getAttribute('Target') ?? '';

        if (type.endsWith('/image') && target) {
          const normalized = target.replace(/^\.\.\//, 'ppt/');
          const imgFile = zip.files[normalized];
          if (imgFile) {
            const bytes = await imgFile.async('uint8array');
            const mime = getMimeTypeFromExt(normalized);
            const b64 = uint8ToBase64(bytes);
            images.push(`data:${mime};base64,${b64}`);
          }
        } else if (type.endsWith('/notesSlide') && target) {
          const normalizedNotes = target.replace(/^\.\.\//, 'ppt/');
          const notesFile = zip.files[normalizedNotes];
          if (notesFile) {
            const notesXml = await notesFile.async('string');
            notes = extractNotesFromXml(notesXml);
          }
        }
      }
    }

    slides.push({
      id: `slide-${slideNum}-${Date.now()}-${idx}`,
      index: idx + 1,
      title: title || `Slide ${idx + 1}`,
      paragraphs,
      notes,
      images,
    });
  }

  return {
    id: `pptx-${Date.now()}`,
    fileName: file.name,
    uploadedAt: new Date().toISOString(),
    slides,
  };
}

export const SAMPLE_TALK_DECK: PptxDeck = {
  id: 'sample-homily-deck',
  fileName: 'Sunday_Homily_Walk_in_Light.pptx (Sample)',
  uploadedAt: new Date().toISOString(),
  slides: [
    {
      id: 'sample-s1',
      index: 1,
      title: 'Walking in the Light of Christ',
      paragraphs: ['Sunday Reflection & Parish Talk', '“You are the light of the world.” — Matthew 5:14'],
      notes: 'Welcome the congregation warmly. Pause 3 seconds after reading Matthew 5:14.',
      images: [],
    },
    {
      id: 'sample-s2',
      index: 2,
      title: 'Three Calls for Our Parish This Week',
      paragraphs: [
        '1. Listen deeply to the Word of God in family prayer.',
        '2. Reach out with kindness to neighbours in need.',
        '3. Serve joyfully in our parish ministries.',
      ],
      notes: 'Invite families to share one blessing around the dinner table tonight.',
      images: [],
    },
    {
      id: 'sample-s3',
      index: 3,
      title: 'Parish Announcements / Pengumuman Paroki',
      paragraphs: [
        '• Choir Practice: Thursday 8:00 PM at Parish Hall',
        '• Bahasa Malaysia & English Rosary: Saturday 5:30 PM',
        '• Gotong-royong Church Cleaning: Next Saturday 8:00 AM',
      ],
      notes: 'Remind youth ministry registration closes next Sunday.',
      images: [],
    },
  ],
};
