/**
 * Projector / Screen Mode Manager
 *
 * Manages three screen modes persisted in localStorage:
 *   - 'single'   → PC Only (no external projector window)
 *   - 'duplicate' → Mirror indicator (sync active, preview shown inline)
 *   - 'extend'   → Separate popup window at /?screen=projector for second monitor
 *
 * Also provides a storage‑based sync fallback so live slide updates
 * (slides, index, blackout, Live BG toggle) stay in sync across windows
 * even when BroadcastChannel is unavailable.
 */

const PROJECTOR_MODE_KEY = 'charismalive_projector_mode_v1';

export type ProjectorMode = 'single' | 'duplicate' | 'extend';

export interface ProjectorWindowHandle {
  /** The popup window reference (null if closed or in single/duplicate mode) */
  window: Window | null;
  /** Open/focus the projector popup for extend mode */
  open: () => Window | null;
  /** Close the popup */
  close: () => void;
}

// ---------------------------------------------------------------------------
// Mode persistence
// ---------------------------------------------------------------------------

export function loadProjectorMode(): ProjectorMode {
  try {
    const raw = localStorage.getItem(PROJECTOR_MODE_KEY);
    if (raw === 'single' || raw === 'duplicate' || raw === 'extend') return raw;
  } catch {
    // ignore
  }
  return 'single';
}

export function saveProjectorMode(mode: ProjectorMode): void {
  try {
    localStorage.setItem(PROJECTOR_MODE_KEY, mode);
  } catch {
    // ignore
  }
}

// ---------------------------------------------------------------------------
// Popup management
// ---------------------------------------------------------------------------

const POPUP_FEATURES =
  'noopener,width=1280,height=720,left=100,top=100';

let _popupRef: Window | null = null;

/**
 * Open (or re‑focus) the projector popup.
 * Returns the Window reference, or null if a popup blocker prevented it.
 */
export function openProjectorPopup(): Window | null {
  const url = `${window.location.origin}${window.location.pathname}?screen=projector`;

  if (_popupRef && !_popupRef.closed) {
    _popupRef.focus();
    return _popupRef;
  }

  const w = window.open(url, 'charismalive_projector', POPUP_FEATURES);
  if (!w) return null; // popup blocker

  _popupRef = w;

  // Auto‑close tracking
  const checkClosed = setInterval(() => {
    if (_popupRef?.closed) {
      _popupRef = null;
      clearInterval(checkClosed);
    }
  }, 1000);

  return w;
}

export function closeProjectorPopup(): void {
  if (_popupRef && !_popupRef.closed) {
    _popupRef.close();
  }
  _popupRef = null;
}

export function isProjectorPopupOpen(): boolean {
  return !!(_popupRef && !_popupRef.closed);
}

/**
 * Apply a screen mode:
 *  - 'single': close any popup
 *  - 'duplicate': close any popup (mirror is inline)
 *  - 'extend': open popup (or report blocker)
 */
export function applyProjectorMode(mode: ProjectorMode): {
  mode: ProjectorMode;
  blocked: boolean;
} {
  saveProjectorMode(mode);

  if (mode === 'extend') {
    const win = openProjectorPopup();
    if (!win) return { mode, blocked: true };
    return { mode, blocked: false };
  }

  // single or duplicate → close popup
  closeProjectorPopup();
  return { mode, blocked: false };
}

// ---------------------------------------------------------------------------
// Cross‑window sync helpers
// ---------------------------------------------------------------------------

/**
 * Post the latest snapshot to the projector popup via BroadcastChannel
 * (primary path) and also to localStorage so newly‑opened windows can hydrate.
 * Call this from the presenter whenever live state changes.
 */
export function syncToProjector(snapshotJson: string): void {
  // Update localStorage snapshot so projector window can hydrate on load
  try {
    localStorage.setItem('charismalive_snapshot_v1', snapshotJson);
  } catch {
    // ignore
  }
  // BroadcastChannel handles the rest
}

/**
 * Hook‑friendly cleanup: close popup and clear refs when presenter unmounts.
 */
export function disposeProjector(): void {
  closeProjectorPopup();
}
