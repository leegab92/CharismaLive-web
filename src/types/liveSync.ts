export type CompanionRole =
  | 'presenter'
  | 'stage'
  | 'lower-third'
  | 'congregation'
  | 'musician';

export interface LiveSlideState {
  slideId: string | null;
  title: string;
  sectionLabel: string;
  lyrics: string;
  secondaryText?: string;
  chords?: string;
  musicalKey?: string;
  tempoBpm?: number;
  choirNotes?: string;
  nextTitle?: string;
  nextSectionLabel?: string;
  nextLyrics?: string;
  nextChords?: string;
  sourceType?: 'song' | 'scripture' | 'mass' | 'pptx' | 'video' | 'custom';
  toggleMode: 'live' | 'pause' | 'blank' | 'theme';
  isBlank: boolean;
  activeQueueLabel?: string;
  updatedAt: number;
  senderInstanceId?: string;
}

export type SyncMessage =
  | {
      type: 'STATE_UPDATE';
      senderId: string;
      payload: LiveSlideState;
      lockOwnerId: string | null;
    }
  | {
      type: 'REQUEST_STATE';
      senderId: string;
      role: CompanionRole;
    }
  | {
      type: 'CLAIM_LOCK';
      senderId: string;
      role: CompanionRole;
      timestamp: number;
    }
  | {
      type: 'RELEASE_LOCK';
      senderId: string;
      timestamp: number;
    }
  | {
      type: 'LOCK_STATE';
      senderId: string;
      lockOwnerId: string | null;
      timestamp: number;
    };
