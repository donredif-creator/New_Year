export type Season = 'Winter' | 'Spring' | 'Summer' | 'Monsoon' | 'Autumn';
export type MediaType = 'photo' | 'video';

export interface TimelineMemory {
  id: string;
  monthIndex: number; // 1–12
  month: string; // e.g., "January"
  shortMonth: string; // e.g., "JAN"
  dateLabel: string; // e.g., "Jan 14, 2026"
  title: string;
  location: string;
  season: Season;
  mood: string;
  mediaType: MediaType;
  /** Place file in public/media/ and use e.g. "./media/jan.jpg" or an https URL */
  mediaSrc: string;
  /** Optional poster image shown before video plays */
  posterSrc?: string;
  /** Optional extra photos or videos for the same month */
  extraMedia?: {
    mediaType: MediaType;
    mediaSrc: string;
    label?: string;
  }[];
  caption: string;
  secretNote: string;
  songSnippet?: string;
  /** Visual palette for bespoke fallback artwork when mediaSrc isn't added yet */
  palette: {
    from: string;
    via: string;
    to: string;
    accent: string;
    motif: 'stars' | 'rain' | 'sun' | 'lantern' | 'petals' | 'moon' | 'waves' | 'leaves' | 'candles' | 'mist' | 'sparks' | 'horizon';
  };
}

export interface WrappedStat {
  label: string;
  value: number;
  suffix?: string;
  sublabel: string;
}

export interface WrappedSong {
  title: string;
  artist: string;
  memoryTag: string;
}

export interface WrappedSuperlative {
  badge: string;
  title: string;
  winner: string;
  note: string;
}

export interface LoveCard {
  id: string;
  category: 'Little Things' | 'Why You' | 'Our Future' | 'Late Night' | 'Open When...';
  prompt: string;
  message: string;
  subnote?: string;
}

export interface MontageScene {
  id: string;
  memoryId?: string;
  mediaType: MediaType;
  mediaSrc: string;
  label: string;
  caption: string;
  durationSec: number;
  palette: TimelineMemory['palette'];
}

export interface StoryConfig {
  /** Set to false before sending to your partner to hide the live Customize button */
  enableEditor: boolean;
  /** Set to false once your real photos/videos are added to hide "Add photo" badges */
  showPlaceholderHints: boolean;
  meta: {
    siteTitle: string;
    heroTagline: string;
    partnerName: string;
    partnerNickname: string;
    yourName: string;
    monogram: string; // e.g., "A & R"
    cityLabel: string;
    postmarkLabel: string;
    /** ISO date when your story began (used for live "Together for" counters) */
    relationshipStartDate: string;
    yearReviewed: number;
    nextYear: number;
    /** Optional path to your own MP3 in public/audio/our-song.mp3; leave empty for built-in ambient piano */
    musicUrl: string;
    musicTitle: string;
    musicArtist: string;
  };
  envelope: {
    greeting: string;
    recipientLine: string;
    subLine: string;
    sealPrompt: string;
    openButtonLabel: string;
  };
  timelineIntro: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  memories: TimelineMemory[];
  wrapped: {
    headline: string;
    introLine: string;
    auraTitle: string;
    auraDescription: string;
    spotlightMonthId: string;
    spotlightHeadline: string;
    spotlightNote: string;
    stats: WrappedStat[];
    songs: WrappedSong[];
    superlatives: WrappedSuperlative[];
    closingQuote: string;
  };
  montage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    scenes: MontageScene[];
  };
  loveCards: {
    eyebrow: string;
    title: string;
    subtitle: string;
    scratchCard: {
      badge: string;
      hiddenTitle: string;
      hiddenMessage: string;
      validUntil: string;
    };
    cards: LoveCard[];
  };
  letter: {
    eyebrow: string;
    title: string;
    dateLine: string;
    salutation: string;
    paragraphs: string[];
    closingLine: string;
    signature: string;
    ps: string;
  };
  countdown: {
    enabled: boolean;
    /** Target midnight in Indian Standard Time (UTC+05:30) */
    targetIsoIST: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    postMidnightEyebrow: string;
    postMidnightTitle: string;
    postMidnightSubtitle: string;
  };
  fireworks: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    dedication: string;
    wishPrompt: string;
  };
  finalQuestion: {
    eyebrow: string;
    question: string;
    supportingLine: string;
    yesButtonLabel: string;
    secondaryButtonLabel: string;
    secondaryResponseTitle: string;
    secondaryResponseMessage: string;
    yesCelebrationTitle: string;
    yesCelebrationMessage: string;
    ticket: {
      eventTitle: string;
      dateText: string;
      timeText: string;
      locationText: string;
      dressCode: string;
      code: string;
      note: string;
    };
  };
}
