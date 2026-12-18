# CharismaLive — Web-Based Catholic & Worship Presentation App

A bright, user-friendly, browser-based alternative to EasyWorship tailored for Catholic parishes and Christian worship teams in Malaysia & Southeast Asia. Runs 100% in the browser and deploys seamlessly on **GitHub Pages**.

---

## Features

1. **Live Lyrics Presentation** — Instant live projection with Verse/Chorus/Bridge slides, keyboard navigation (`←` / `→`), and preview-before-live workflow.
2. **PowerPoint (`.pptx`) Integration** — Upload `.pptx` homily or talk presentations directly in the browser; extracts slide titles, bullet text, embedded images, and speaker notes without needing a backend server.
3. **Media Player (Video & MP3)** — Upload local MP3/WAV audio or MP4/WebM video (saved in IndexedDB) or stream URLs, with play/pause/seek/loop/volume and live video projection to the congregation screen.
4. **Live Presentation Background Animations** — 8 luminous, uplifting built-in animated backgrounds (*Morning Sunbeams*, *Ivory Clouds*, *Golden Radiance*, *Sky Breeze*, *Marian Azure Light*, etc.).
5. **Fast Searchable Song Library** — Instant search by song title (with optional lyric search), category filtering, and full Add/Edit/Delete song editor with chords, key, BPM, and choir notes.
6. **Multi-Select & Service Queue** — Select multiple songs, scripture verses, Mass parts, or PowerPoint slides and queue them in order; save/load service schedules as JSON.
7. **Catholic Bible (73 Books) + Malaysia Liturgical Calendar** — Uses `Asia/Kuala_Lumpur` timezone to compute Liturgical Season, Sunday/Weekday Cycle (A/B/C, I/II), Liturgical Color, and Malaysian Catholic feasts. Includes all 73 Catholic books (with Deuterocanonical books) in English & Bahasa Indonesia, plus a JSON importer for full parish Bible files.
8. **Scripture Search & Multi-Verse Queue** — Search by book name, chapter, and verse (`John 3:16-18`, `Sirakh 2:1`, `Mazmur 23`) and queue individual or combined slides.
9. **Holy Order of Mass (English & Bahasa Malaysia)** — Standard Malaysia Catholic Mass responses (*Tata Perayaan Ekaristi*) in English, Bahasa Malaysia, or Bilingual side-by-side, with inline editing.
10. **Multi-Screen Sync** — Real-time synchronization via `BroadcastChannel` across:
    - **Presenter Console** (with live Malaysia clock & service timer)
    - **Congregation Screen** (`?screen=congregation`)
    - **Musician & Choir Screen** (`?screen=musician`, showing chords, key, tempo, choir notes & *Coming Up Next*)
11. **Master Output Toggles** — **LIVE**, **PAUSE** (freezes projector while presenter browses), **BLANK** (background only), and **THEME** (screensaver/welcome posters).
12. **Text Settings** — Font size, text & subtitle colours, capitalisation (`Normal`, `UPPERCASE`, `lowercase`, `Title Case`), font style, alignment, line spacing, and bright frosted card readability toggle.
13. **Custom Background Uploads** — Upload custom background images, looping videos, or theme posters.
14. **Bright, Non-Dark Design** — Warm ivory/pearl palette so words remain crisp, luminous, and welcoming.

---

## Programmes & Technologies Involved

| Programme / Tool | Purpose |
|---|---|
| **Node.js (v20+) & npm** | JavaScript runtime and package manager for building the app |
| **Vite** | Fast development server and production bundler |
| **React 19 + TypeScript** | Component UI framework with strict type safety |
| **Tailwind CSS v4** | Utility-first styling for the bright, responsive interface |
| **JSZip** | Client-side `.pptx` PowerPoint XML & image extractor |
| **Lucide React** | Clean UI icons |
| **Browser BroadcastChannel & IndexedDB** | Zero-backend multi-screen sync and offline media/library storage |
| **Git & GitHub / GitHub Pages** | Source control and free static web hosting via GitHub Actions |

---

## Step-by-Step Instructions to Build & Deploy on GitHub

### Step 1: Install Required Programmes
1. Install **Node.js (LTS)** from [https://nodejs.org](https://nodejs.org) (includes `npm`).
2. Install **Git** from [https://git-scm.com](https://git-scm.com).
3. *(Optional)* Install **Visual Studio Code** from [https://code.visualstudio.com](https://code.visualstudio.com) to edit code or customize songs/Mass texts.

### Step 2: Install Dependencies & Test Locally
Open PowerShell or Terminal inside this project folder:

```bash
npm install
npm run dev
```

Open the shown local URL (usually `http://localhost:5173`) in Chrome or Edge.

### Step 3: Build for Production
Verify TypeScript types and create the production `dist/` bundle:

```bash
npm run build
```

### Step 4: Push to GitHub & Host Live on GitHub Pages
1. Create a new repository on [https://github.com/new](https://github.com/new) (e.g., `charismalive`).
2. Initialize Git and push your code:

```bash
git init
git add .
git commit -m "Initial CharismaLive worship presentation app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/charismalive.git
git push -u origin main
```

3. On GitHub, go to your repository **Settings → Pages → Build and deployment → Source**, and select **GitHub Actions**.
4. The included workflow `.github/workflows/deploy.yml` will automatically build and publish your app at:
   `https://YOUR_USERNAME.github.io/charismalive/`

---

## Importing a Full 73-Book Bible JSON (Optional)
In the **Bible & MY Calendar** tab, click **Import Bible JSON** and upload a JSON array formatted as:

```json
[
  {
    "bookId": "JHN",
    "chapter": 3,
    "verse": 16,
    "textEn": "For God so loved the world...",
    "textId": "Karena begitu besar kasih Allah..."
  }
]
```
Use the standard 3-letter book IDs defined in `src/data/catholicBible.ts` (including Deuterocanonical IDs: `TOB`, `JDT`, `1MA`, `2MA`, `WIS`, `SIR`, `BAR`).
