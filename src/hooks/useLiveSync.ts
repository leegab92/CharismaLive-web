import { useCallback, useEffect, useRef, useState } from 'react';
import type { CompanionRole, LiveSlideState, SyncMessage } from '../types/liveSync';

const SYNC_CHANNEL_NAME = 'charismalive_sync_v1';
const LAST_LIVE_STATE_KEY = 'charismalive_last_live_state';
const OPERATOR_LOCK_KEY = 'charismalive_operator_lock_v1';

interface StoredLockRecord {
  ownerId: string | null;
  updatedAt: number;
}

export const DEFAULT_LIVE_SLIDE_STATE: LiveSlideState = {
  slideId: null,
  title: '',
  sectionLabel: '',
  lyrics: '',
  toggleMode: 'theme',
  isBlank: true,
  updatedAt: 0,
};

function generateInstanceId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `tab-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function readStoredLiveState(): { state: LiveSlideState; found: boolean } {
  try {
    const raw = localStorage.getItem(LAST_LIVE_STATE_KEY);
    if (!raw) return { state: DEFAULT_LIVE_SLIDE_STATE, found: false };
    const parsed = JSON.parse(raw) as Partial<LiveSlideState>;
    if (parsed && typeof parsed === 'object') {
      return {
        state: {
          ...DEFAULT_LIVE_SLIDE_STATE,
          ...parsed,
        },
        found: Boolean(parsed.slideId || parsed.lyrics || parsed.title),
      };
    }
  } catch {
    // ignore storage/parse failures
  }
  return { state: DEFAULT_LIVE_SLIDE_STATE, found: false };
}

function writeStoredLiveState(state: LiveSlideState): void {
  try {
    localStorage.setItem(LAST_LIVE_STATE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

function readStoredLockOwner(): string | null {
  try {
    const raw = localStorage.getItem(OPERATOR_LOCK_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredLockRecord;
    return typeof parsed?.ownerId === 'string' ? parsed.ownerId : null;
  } catch {
    return null;
  }
}

function writeStoredLockOwner(ownerId: string | null): void {
  try {
    if (ownerId === null) {
      localStorage.removeItem(OPERATOR_LOCK_KEY);
    } else {
      const record: StoredLockRecord = { ownerId, updatedAt: Date.now() };
      localStorage.setItem(OPERATOR_LOCK_KEY, JSON.stringify(record));
    }
  } catch {
    // ignore
  }
}

export interface UseLiveSyncOptions {
  role: CompanionRole;
}

export interface UseLiveSyncResult {
  instanceId: string;
  liveState: LiveSlideState;
  recoveredFromStorage: boolean;
  broadcastState: (nextState: LiveSlideState, options?: { force?: boolean }) => boolean;
  requestState: () => void;
  lockOwnerId: string | null;
  isLockOwner: boolean;
  isLockedByOther: boolean;
  claimLock: () => void;
  releaseLock: () => void;
}

export function useLiveSync({ role }: UseLiveSyncOptions): UseLiveSyncResult {
  const instanceIdRef = useRef<string | null>(null);
  if (!instanceIdRef.current) {
    instanceIdRef.current = generateInstanceId();
  }
  const instanceId = instanceIdRef.current;

  const initialRecovery = useRef<{ state: LiveSlideState; found: boolean } | null>(null);
  if (!initialRecovery.current) {
    initialRecovery.current = readStoredLiveState();
  }

  const [liveState, setLiveState] = useState<LiveSlideState>(initialRecovery.current.state);
  const [lockOwnerId, setLockOwnerId] = useState<string | null>(() => readStoredLockOwner());

  const liveStateRef = useRef<LiveSlideState>(liveState);
  const lockOwnerRef = useRef<string | null>(lockOwnerId);
  const channelRef = useRef<BroadcastChannel | null>(null);

  liveStateRef.current = liveState;
  lockOwnerRef.current = lockOwnerId;

  const postMessage = useCallback((msg: SyncMessage) => {
    try {
      channelRef.current?.postMessage(msg);
    } catch {
      // ignore closed channel errors
    }
  }, []);

  const requestState = useCallback(() => {
    postMessage({
      type: 'REQUEST_STATE',
      senderId: instanceId,
      role,
    });
  }, [instanceId, postMessage, role]);

  const claimLock = useCallback(() => {
    lockOwnerRef.current = instanceId;
    setLockOwnerId(instanceId);
    writeStoredLockOwner(instanceId);
    const now = Date.now();
    postMessage({
      type: 'CLAIM_LOCK',
      senderId: instanceId,
      role,
      timestamp: now,
    });
    postMessage({
      type: 'LOCK_STATE',
      senderId: instanceId,
      lockOwnerId: instanceId,
      timestamp: now,
    });
  }, [instanceId, postMessage, role]);

  const releaseLock = useCallback(() => {
    if (lockOwnerRef.current !== null && lockOwnerRef.current !== instanceId) {
      return;
    }
    lockOwnerRef.current = null;
    setLockOwnerId(null);
    writeStoredLockOwner(null);
    const now = Date.now();
    postMessage({
      type: 'RELEASE_LOCK',
      senderId: instanceId,
      timestamp: now,
    });
    postMessage({
      type: 'LOCK_STATE',
      senderId: instanceId,
      lockOwnerId: null,
      timestamp: now,
    });
  }, [instanceId, postMessage]);

  const broadcastState = useCallback(
    (nextState: LiveSlideState, options?: { force?: boolean }): boolean => {
      const currentOwner = lockOwnerRef.current;
      if (!options?.force && currentOwner !== null && currentOwner !== instanceId) {
        return false;
      }
      const enriched: LiveSlideState = {
        ...nextState,
        updatedAt: nextState.updatedAt || Date.now(),
        senderInstanceId: instanceId,
      };
      liveStateRef.current = enriched;
      setLiveState(enriched);
      writeStoredLiveState(enriched);
      postMessage({
        type: 'STATE_UPDATE',
        senderId: instanceId,
        payload: enriched,
        lockOwnerId: lockOwnerRef.current,
      });
      return true;
    },
    [instanceId, postMessage]
  );
  useEffect(() => {
    let channel: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== 'undefined') {
      channel = new BroadcastChannel(SYNC_CHANNEL_NAME);
      channelRef.current = channel;

      channel.onmessage = (event: MessageEvent<SyncMessage>) => {
        const msg = event.data;
        if (!msg || typeof msg !== 'object') return;
        // Ignore own echoes
        if (msg.senderId === instanceId) return;

        switch (msg.type) {
          case 'STATE_UPDATE': {
            const incoming = msg.payload;
            if (incoming && typeof incoming === 'object') {
              liveStateRef.current = incoming;
              setLiveState(incoming);
              writeStoredLiveState(incoming);
            }
            if (msg.lockOwnerId !== undefined) {
              lockOwnerRef.current = msg.lockOwnerId;
              setLockOwnerId(msg.lockOwnerId);
              writeStoredLockOwner(msg.lockOwnerId);
            }
            break;
          }
          case 'REQUEST_STATE': {
            if (role === 'presenter' || lockOwnerRef.current === instanceId) {
              const current = liveStateRef.current;
              if (current.slideId || current.lyrics || current.title || current.updatedAt > 0) {
                channel?.postMessage({
                  type: 'STATE_UPDATE',
                  senderId: instanceId,
                  payload: current,
                  lockOwnerId: lockOwnerRef.current,
                } satisfies SyncMessage);
              } else if (lockOwnerRef.current !== null) {
                channel?.postMessage({
                  type: 'LOCK_STATE',
                  senderId: instanceId,
                  lockOwnerId: lockOwnerRef.current,
                  timestamp: Date.now(),
                } satisfies SyncMessage);
              }
            }
            break;
          }
          case 'CLAIM_LOCK': {
            lockOwnerRef.current = msg.senderId;
            setLockOwnerId(msg.senderId);
            writeStoredLockOwner(msg.senderId);
            break;
          }
          case 'RELEASE_LOCK': {
            if (lockOwnerRef.current === msg.senderId || lockOwnerRef.current === null) {
              lockOwnerRef.current = null;
              setLockOwnerId(null);
              writeStoredLockOwner(null);
            }
            break;
          }
          case 'LOCK_STATE': {
            lockOwnerRef.current = msg.lockOwnerId;
            setLockOwnerId(msg.lockOwnerId);
            writeStoredLockOwner(msg.lockOwnerId);
            break;
          }
        }
      };
    }

    const onStorage = (e: StorageEvent) => {
      if (e.key === LAST_LIVE_STATE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue) as LiveSlideState;
          if (parsed && parsed.senderInstanceId !== instanceId) {
            liveStateRef.current = parsed;
            setLiveState(parsed);
          }
        } catch {
          // ignore
        }
      } else if (e.key === OPERATOR_LOCK_KEY) {
        const nextOwner = readStoredLockOwner();
        if (nextOwner !== lockOwnerRef.current) {
          lockOwnerRef.current = nextOwner;
          setLockOwnerId(nextOwner);
        }
      }
    };
    window.addEventListener('storage', onStorage);

    const onBeforeUnload = () => {
      if (lockOwnerRef.current === instanceId) {
        writeStoredLockOwner(null);
        try {
          channel?.postMessage({
            type: 'RELEASE_LOCK',
            senderId: instanceId,
            timestamp: Date.now(),
          } satisfies SyncMessage);
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener('beforeunload', onBeforeUnload);

    // Late-joining windows immediately request current state
    try {
      channel?.postMessage({
        type: 'REQUEST_STATE',
        senderId: instanceId,
        role,
      } satisfies SyncMessage);
    } catch {
      // ignore
    }

    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('beforeunload', onBeforeUnload);
      if (channelRef.current === channel) {
        channelRef.current = null;
      }
      channel?.close();
    };
  }, [instanceId, role]);

  return {
    instanceId,
    liveState,
    recoveredFromStorage: initialRecovery.current.found,
    broadcastState,
    requestState,
    lockOwnerId,
    isLockOwner: lockOwnerId === instanceId,
    isLockedByOther: lockOwnerId !== null && lockOwnerId !== instanceId,
    claimLock,
    releaseLock,
  };
}

