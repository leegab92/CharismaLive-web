import type { BroadcastSnapshot } from '../types/worship';

const CHANNEL_NAME = 'charismalive_live_v1';
const STORAGE_SNAPSHOT_KEY = 'charismalive_snapshot_v1';

export type ScreenSyncMessage =
  | { type: 'STATE_UPDATE'; payload: BroadcastSnapshot }
  | { type: 'REQUEST_STATE' };

export function createScreenChannel(
  onMessage: (msg: ScreenSyncMessage) => void
): {
  post: (msg: ScreenSyncMessage) => void;
  close: () => void;
} {
  let channel: BroadcastChannel | null = null;

  if (typeof BroadcastChannel !== 'undefined') {
    channel = new BroadcastChannel(CHANNEL_NAME);
    channel.onmessage = (event) => {
      if (event.data && typeof event.data === 'object') {
        onMessage(event.data as ScreenSyncMessage);
      }
    };
  }

  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_SNAPSHOT_KEY && e.newValue) {
      try {
        const parsed = JSON.parse(e.newValue) as BroadcastSnapshot;
        onMessage({ type: 'STATE_UPDATE', payload: parsed });
      } catch {
        // ignore parse errors
      }
    }
  };
  window.addEventListener('storage', onStorage);

  return {
    post: (msg) => {
      if (msg.type === 'STATE_UPDATE') {
        try {
          localStorage.setItem(STORAGE_SNAPSHOT_KEY, JSON.stringify(msg.payload));
        } catch {
          // ignore if payload contains very large data URL
        }
      }
      channel?.postMessage(msg);
    },
    close: () => {
      channel?.close();
      window.removeEventListener('storage', onStorage);
    },
  };
}

export function readLastSnapshot(): BroadcastSnapshot | null {
  try {
    const raw = localStorage.getItem(STORAGE_SNAPSHOT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as BroadcastSnapshot;
  } catch {
    return null;
  }
}
