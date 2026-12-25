import JSZip from 'jszip';
import type { PptxBackgroundStyle, PptxDeck, PptxSlide } from '../types/worship';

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

function resolveRelTarget(baseDir: string, target: string): string {
  if (target.startsWith('/')) return target.slice(1);
  const parts = baseDir.split('/').filter(Boolean);
  for (const seg of target.split('/')) {
    if (seg === '..') parts.pop();
    else if (seg !== '.') parts.push(seg);
  }
  return parts.join('/');
}

async function readRelsMap(
  zip: JSZip,
  partPath: string
): Promise<Map<string, { type: string; target: string }>> {
  const map = new Map<string, { type: string; target: string }>();
  const idx = partPath.lastIndexOf('/');
  const dir = idx >= 0 ? partPath.slice(0, idx) : '';
  const file = idx >= 0 ? partPath.slice(idx + 1) : partPath;
  const relsPath = `${dir}/_rels/${file}.rels`;
  const relsEntry = zip.files[relsPath];
  if (!relsEntry) return map;

  const relsXml = await relsEntry.async('string');
  const relsDoc = new DOMParser().parseFromString(relsXml, 'application/xml');
  const relNodes = Array.from(relsDoc.getElementsByTagName('Relationship'));
  for (const rel of relNodes) {
    const id = rel.getAttribute('Id') ?? '';
    const type = rel.getAttribute('Type') ?? '';
    const target = rel.getAttribute('Target') ?? '';
    if (id && target) {
      map.set(id, { type, target: resolveRelTarget(dir, target) });
    }
  }
  return map;
}

async function extractBackgroundFromXml(
  zip: JSZip,
  xmlText: string,
  relsMap: Map<string, { type: string; target: string }>
): Promise<PptxBackgroundStyle | undefined> {
  const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
  const bgNode = doc.getElementsByTagNameNS('*', 'bg')[0];
  if (!bgNode) return undefined;

  const bgPr = bgNode.getElementsByTagNameNS('*', 'bgPr')[0];
  if (bgPr) {
    // 1. Background image (<a:blipFill><a:blip r:embed="rId..."/></a:blipFill>)
    const blipFill = bgPr.getElementsByTagNameNS('*', 'blipFill')[0];
    if (blipFill) {
      const blip = blipFill.getElementsByTagNameNS('*', 'blip')[0];
      const rId =
        blip?.getAttribute('r:embed') ??
        blip?.getAttributeNS(
          'http://schemas.openxmlformats.org/officeDocument/2006/relationships',
          'embed'
        );
      if (rId && relsMap.has(rId)) {
        const mediaPath = relsMap.get(rId)!.target;
        const imgFile = zip.files[mediaPath];
        if (imgFile) {
          const bytes = await imgFile.async('uint8array');
          const mime = getMimeTypeFromExt(mediaPath);
          return {
            kind: 'image',
            imageUrl: `data:${mime};base64,${uint8ToBase64(bytes)}`,
          };
        }
      }
    }

    // 2. Gradient fill (<a:gradFill>)
    const gradFill = bgPr.getElementsByTagNameNS('*', 'gradFill')[0];
    if (gradFill) {
      const gsList = Array.from(gradFill.getElementsByTagNameNS('*', 'gs'));
      const stops: string[] = [];
      for (const gs of gsList) {
        const pos = Number(gs.getAttribute('pos') ?? '0') / 1000;
        const clr = gs.getElementsByTagNameNS('*', 'srgbClr')[0]?.getAttribute('val');
        if (clr) stops.push(`#${clr} ${Math.round(pos)}%`);
      }
      if (stops.length >= 2) {
        const lin = gradFill.getElementsByTagNameNS('*', 'lin')[0];
        const angRaw = lin?.getAttribute('ang');
        const deg = angRaw ? Math.round(Number(angRaw) / 60000) + 90 : 180;
        return {
          kind: 'gradient',
          gradientCss: `linear-gradient(${deg}deg, ${stops.join(', ')})`,
        };
      }
    }

    // 3. Solid fill (<a:solidFill><a:srgbClr val="..."/></a:solidFill>)
    const solidFill = bgPr.getElementsByTagNameNS('*', 'solidFill')[0];
    const srgb = solidFill?.getElementsByTagNameNS('*', 'srgbClr')[0]?.getAttribute('val');
    if (srgb) {
      return {
        kind: 'solid',
        color: `#${srgb}`,
      };
    }
  }

  // Fallback bgRef color if specified
  const bgRef = bgNode.getElementsByTagNameNS('*', 'bgRef')[0];
  const refClr = bgRef?.getElementsByTagNameNS('*', 'srgbClr')[0]?.getAttribute('val');
  if (refClr) {
    return { kind: 'solid', color: `#${refClr}` };
  }

  return undefined;
}

function extractSlideTextAndColors(xmlText: string): {
  title: string;
  paragraphs: string[];
  titleColor?: string;
  textColor?: string;
} {
  const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
  const spNodes = Array.from(doc.getElementsByTagNameNS('*', 'sp'));
  const paragraphs: string[] = [];
  let title = '';
  let titleColor: string | undefined;
  let textColor: string | undefined;

  for (const sp of spNodes) {
    const nvPr = sp.getElementsByTagNameNS('*', 'ph')[0];
    const phType = nvPr?.getAttribute('type') ?? '';
    const pNodes = Array.from(sp.getElementsByTagNameNS('*', 'p'));
    const shapeLines: string[] = [];
    let firstShapeColor: string | undefined;

    for (const p of pNodes) {
      const rNodes = Array.from(p.getElementsByTagNameNS('*', 'r'));
      if (!firstShapeColor && rNodes.length > 0) {
        const rPr = rNodes[0].getElementsByTagNameNS('*', 'rPr')[0];
        const clr = rPr
          ?.getElementsByTagNameNS('*', 'solidFill')[0]
          ?.getElementsByTagNameNS('*', 'srgbClr')[0]
          ?.getAttribute('val');
        if (clr) firstShapeColor = `#${clr}`;
      }
      const tNodes = Array.from(p.getElementsByTagNameNS('*', 't'));
      const line = tNodes.map((t) => t.textContent ?? '').join('').trim();
      if (line) {
        shapeLines.push(line);
      }
    }

    if (shapeLines.length === 0) continue;

    if ((phType === 'title' || phType === 'ctrTitle') && !title) {
      title = shapeLines.join(' ');
      if (firstShapeColor) titleColor = firstShapeColor;
    } else {
      paragraphs.push(...shapeLines);
      if (!textColor && firstShapeColor) textColor = firstShapeColor;
    }
  }

  if (!title && paragraphs.length > 0) {
    title = paragraphs[0];
    paragraphs.shift();
  }

  return { title, paragraphs, titleColor, textColor };
}

function extractNotesFromXml(xmlText: string): string {
  const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
  const pNodes = Array.from(doc.getElementsByTagNameNS('*', 'p'));
  const lines: string[] = [];
  for (const p of pNodes) {
    const tNodes = Array.from(p.getElementsByTagNameNS('*', 't'));
    const line = tNodes.map((t) => t.textContent ?? '').join('').trim();
    if (line && !/^\d+$/.test(line)) {
      lines.push(line);
    }
  }
  return lines.join('\n');
}

export async function parsePptxFile(file: File): Promise<PptxDeck> {
  const buffer = await file.arrayBuffer();
  const zip = await JSZip.loadAsync(buffer);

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
    const { title, paragraphs, titleColor, textColor } = extractSlideTextAndColors(slideXml);

    const slideRels = await readRelsMap(zip, slidePath);
    const images: string[] = [];
    let notes = '';
    let layoutPath: string | undefined;

    for (const rel of slideRels.values()) {
      if (rel.type.endsWith('/image')) {
        const imgFile = zip.files[rel.target];
        if (imgFile) {
          const bytes = await imgFile.async('uint8array');
          const mime = getMimeTypeFromExt(rel.target);
          images.push(`data:${mime};base64,${uint8ToBase64(bytes)}`);
        }
      } else if (rel.type.endsWith('/notesSlide')) {
        const notesFile = zip.files[rel.target];
        if (notesFile) {
          notes = extractNotesFromXml(await notesFile.async('string'));
        }
      } else if (rel.type.endsWith('/slideLayout')) {
        layoutPath = rel.target;
      }
    }

    // Preserve PowerPoint's own background: check slide -> slideLayout -> slideMaster
    let background = await extractBackgroundFromXml(zip, slideXml, slideRels);
    if (!background && layoutPath && zip.files[layoutPath]) {
      const layoutXml = await zip.files[layoutPath].async('string');
      const layoutRels = await readRelsMap(zip, layoutPath);
      background = await extractBackgroundFromXml(zip, layoutXml, layoutRels);

      if (!background) {
        for (const rel of layoutRels.values()) {
          if (rel.type.endsWith('/slideMaster') && zip.files[rel.target]) {
            const masterXml = await zip.files[rel.target].async('string');
            const masterRels = await readRelsMap(zip, rel.target);
            background = await extractBackgroundFromXml(zip, masterXml, masterRels);
            if (background) break;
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
      background,
      titleColor,
      textColor,
    });
  }

  return {
    id: `pptx-${Date.now()}`,
    fileName: file.name,
    uploadedAt: new Date().toISOString(),
    slides,
    passthroughMode: 'convert',
  };
}

export const SAMPLE_TALK_DECK: PptxDeck = {
  id: 'sample-homily-deck',
  fileName: 'Sunday_Homily_Walk_in_Light.pptx (Sample)',
  uploadedAt: new Date().toISOString(),
  passthroughMode: 'convert',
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
  ],
};
