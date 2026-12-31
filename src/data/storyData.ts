import { StoryConfig } from '../types';

/**
 * ============================================================================
 *  365 DAYS OF US — EDITABLE STORY DATA
 * ----------------------------------------------------------------------------
 *  Edit EVERY personal detail right here:
 *   • Names, nicknames, monogram, anniversary date & song
 *   • All 12 monthly memories (photos OR videos placed in `public/media/`)
 *   • Relationship Wrapped stats, soundtrack & superlatives
 *   • Cinematic video montage scenes
 *   • Interactive love cards + "Open When..." notes + secret scratch card
 *   • Typewriter love letter paragraphs & P.S.
 *   • IST Midnight Countdown toggle & target date
 *   • Happy New Year 2027 fireworks dedication
 *   • Final romantic question & celebratory 2027 Date Night Ticket
 *
 *  TIP: Before sending the final link to your partner, set:
 *    enableEditor: false
 *    showPlaceholderHints: false
 * ============================================================================
 */
export const DEFAULT_STORY_DATA: StoryConfig = {
  enableEditor: false,
  showPlaceholderHints: false,

  meta: {
    siteTitle: '365 Days of Us',
    heroTagline: 'From 2026 to Forever',
    partnerName: 'Aaradhaya Diwan', // <-- Replace with your partner's name
    partnerNickname: 'Aarya', // <-- Replace with a sweet nickname
    yourName: 'Amit Singh', // <-- Replace with your name
    monogram: 'A & A', // <-- Replace with your initials
    cityLabel: 'Delhi · Under the Same Sky', // <-- Replace with your city / cities
    postmarkLabel: 'DEC 31 · 2026 · IST',
    relationshipStartDate: '2024-01-23', // YYYY-MM-DD (used for live "Together for" counters)
    yearReviewed: 2026,
    nextYear: 2027,
    musicUrl: './audio/Tera_Hone_Laga_Hoon.mp3', // Optional: "./audio/our-song.mp3" (put file inside public/audio/)
    musicTitle: 'To Aaradhaya Diwan',
    musicArtist: 'From Amit Singh',
  },

  envelope: {
    greeting: 'For the one who turned every ordinary day into gold',
    recipientLine: 'To My Love Aaradhaya Diwan,',
    subLine: 'A private keepsake of our 2026 — sealed with love.',
    sealPrompt: 'Tap the wax seal to break it',
    openButtonLabel: 'Begin Our 2026 Story',
  },

  timelineIntro: {
    eyebrow: 'Chapter I · January to December',
    title: 'Twelve Months in Frames',
    subtitle:
      'Every season left a quiet fingerprint on us — coffee cups left half-cold, late-night calls, borrowed jackets, and the laughter that carried us straight to midnight.',
  },

  /**
   * Put your photos/videos in `public/media/` (e.g. jan.jpg, feb.mp4, ...)
   * and update `mediaSrc` below. If a file isn't present yet, the site
   * automatically displays a bespoke atmospheric film-poster fallback!
   */
  memories: [
    {
      id: 'jan',
      monthIndex: 1,
      month: 'January',
      shortMonth: 'JAN',
      dateLabel: 'January 11, 2026',
      title: 'Gusse wali mushkurahat',
      location: 'Rishikesh',
      season: 'Winter',
      mood: 'Soft & Electric',
      mediaType: 'photo',
      mediaSrc: './media/Jan.PNG',
      caption:
        'Manane ki kosis krte hue mai',
      secretNote:
        'Bohot Muskil se par Maan gyi thi',
      songSnippet: 'Golden Hour.',
      palette: {
        from: '#1e1624',
        via: '#3c2533',
        to: '#c48f6e',
        accent: '#f1d3a2',
        motif: 'stars',
      },
    },
    {
      id: 'feb',
      monthIndex: 2,
      month: 'February',
      shortMonth: 'FEB',
      dateLabel: 'February 14, 2026',
      title: 'Candeed smile',
      location: 'Dwarka mor',
      season: 'Winter',
      mood: 'Warm & Tender',
      mediaType: 'photo',
      mediaSrc: './media/Fab.PNG',
      caption:
        'Boli thi mai has rhi hu tum candeed photo lo.',
      secretNote:
        'You are my candeed baby',
      songSnippet: 'Lover (First Dance Remix)',
      palette: {
        from: '#2b121b',
        via: '#632635',
        to: '#d8929b',
        accent: '#f5d2d6',
        motif: 'candles',
      },
    },
    {
      id: 'mar',
      monthIndex: 3,
      month: 'March',
      shortMonth: 'MAR',
      dateLabel: 'March 22, 2026',
      title: 'Shopping mood',
      location: 'Dwarka Mor',
      season: 'Spring',
      mood: 'Playful & Bright',
      mediaType: 'photo',
      mediaSrc: './media/Mar.PNG',
      caption:
        'Aise hi khus rho jaan',
      secretNote:
        'Najar na lge 🧿',
      songSnippet: 'Ilahi · Yeh Jawaani Hai Deewani',
      palette: {
        from: '#2b1920',
        via: '#7a4252',
        to: '#e6b89c',
        accent: '#fbd8ce',
        motif: 'petals',
      },
    },
    {
      id: 'apr',
      monthIndex: 4,
      month: 'April',
      shortMonth: 'APR',
      dateLabel: 'April 18, 2026',
      title: 'Rote hue Pyar',
      location: 'Dwarka Mall',
      season: 'Spring',
      mood: 'Dreamy & Infinite',
      mediaType: 'photo',
      mediaSrc: './media/Apr.PNG',
      caption:
        'Yaad hai n tum ro rhi thi bubu',
      secretNote:
        'Mujhe manane aata hai, mai tumhe rote hue nhi dekh skta jaan.',
      songSnippet: 'Apocalypse · Cigarettes',
      palette: {
        from: '#121324',
        via: '#2c2747',
        to: '#8f697d',
        accent: '#e6c38d',
        motif: 'moon',
      },
    },
    {
      id: 'may',
      monthIndex: 5,
      month: 'May',
      shortMonth: 'MAY',
      dateLabel: 'May 03, 2026',
      title: 'Most Important',
      location: 'Dwarka mall',
      season: 'Summer',
      mood: 'Honeyed & Golden',
      mediaType: 'photo',
      mediaSrc: './media/May.JPG',
      caption:
        "My Love's birthhday",
      secretNote:
        'Par mai nhi tha bubu sorry',
      songSnippet: 'Sunsetz · Cigarettes After Sex',
      palette: {
        from: '#2e1612',
        via: '#8a442d',
        to: '#e7b26f',
        accent: '#fde4b8',
        motif: 'sun',
      },
    },
    {
      id: 'jun',
      monthIndex: 6,
      month: 'June',
      shortMonth: 'JUN',
      dateLabel: 'June 26, 2026',
      title: 'Gumi Gumi',
      location: 'Qutub Minar',
      season: 'Monsoon',
      mood: 'Cozy & Cinematic',
      mediaType: 'photo',
      mediaSrc: './media/Jun.PNG',
      caption:
        'Meri babu ko ghumne ka mn tha',
      secretNote:
        'Aur mai na kaise bol skta hu',
      songSnippet: 'Iktara · Wake Up Sid',
      palette: {
        from: '#0e171f',
        via: '#203647',
        to: '#627c85',
        accent: '#d6e5e3',
        motif: 'rain',
      },
    },
    {
      id: 'jul',
      monthIndex: 7,
      month: 'July',
      shortMonth: 'JUL',
      dateLabel: 'July 19, 2026',
      title: 'Khushi ke pal',
      location: 'Okhla',
      season: 'Monsoon',
      mood: 'Serene & Wild',
      mediaType: 'video',
      mediaSrc: './media/Jul1.mp4',
      caption:
        'Mai tumgari baho me aur tum meri',
      secretNote:
        'Hmne kiss bhi kiya tha khule asmaan me',
      songSnippet: 'Sooraj Dooba Hain · Acoustic',
      palette: {
        from: '#111b19',
        via: '#29433d',
        to: '#92a89f',
        accent: '#e8e0cf',
        motif: 'mist',
      },
    },
    {
      id: 'aug',
      monthIndex: 8,
      month: 'August',
      shortMonth: 'AUG',
      dateLabel: 'August 15, 2026',
      title: 'Pyar bhari najar',
      location: 'Whatsapp',
      season: 'Monsoon',
      mood: 'Intimate & Joyful',
      mediaType: 'photo',
      mediaSrc: './media/Aug.JPG',
      caption:
        'Cutie aise kya dekh rhi ho khaogi kya',
      secretNote:
        'Aise mt dekh pagli dil nikal jayega',
      songSnippet: 'Tum Se Hi · Jab We Met',
      palette: {
        from: '#1d1421',
        via: '#4a3140',
        to: '#b5836d',
        accent: '#f0d7ad',
        motif: 'waves',
      },
    },
    {
      id: 'sep',
      monthIndex: 9,
      month: 'September',
      shortMonth: 'SEP',
      dateLabel: 'September 27, 2026',
      title: 'Caring movement',
      location: 'Metro',
      season: 'Autumn',
      mood: 'Grounded & Deep',
      mediaType: 'photo',
      mediaSrc: './media/Sep.PNG',
      caption:
        'Aise hi mujhe sulana apne baho me',
      secretNote:
        'Jyada tar mai hi sulata hu tumhe',
      songSnippet: 'Choo Lo · The Local Train',
      palette: {
        from: '#1c1514',
        via: '#49312a',
        to: '#9f7658',
        accent: '#edd2b4',
        motif: 'leaves',
      },
    },
    {
      id: 'oct',
      monthIndex: 10,
      month: 'October',
      shortMonth: 'OCT',
      dateLabel: 'October 21, 2026',
      title: 'Our first trip',
      location: 'Masoorie',
      season: 'Autumn',
      mood: 'Radiant & Celebratory',
      mediaType: 'photo',
      mediaSrc: './media/Oct.jpeg',
      extraMedia: [
        { mediaType: 'video', mediaSrc: './media/Oct1.mp4', label: 'Video 2' },
      ],
      caption:
        'Ham sath me phli baar ghume the, lga nhi tha ho payega par ho gya',
      secretNote:
        'Happy birthday to me and thank you mujhe sambhalne ke liye',
      songSnippet: 'Kesariya · Brahmāstra',
      palette: {
        from: '#26120d',
        via: '#6b321b',
        to: '#e3a65b',
        accent: '#ffebc2',
        motif: 'lantern',
      },
    },
    {
      id: 'nov',
      monthIndex: 11,
      month: 'November',
      shortMonth: 'NOV',
      dateLabel: 'November 14, 2026',
      title: 'Online pyar',
      location: 'Whatsapp',
      season: 'Autumn',
      mood: 'Tender & Nostalgic',
      mediaType: 'photo',
      mediaSrc: './media/Nov.PNG',
      caption:
        'Pahli baar tumne mujhe sulaya tha call pe',
      secretNote:
        'Mere pass to bohot hai',
      songSnippet: 'Until I Found You · Stephen Sanchez',
      palette: {
        from: '#181421',
        via: '#46334a',
        to: '#c2877e',
        accent: '#f5d8ce',
        motif: 'horizon',
      },
    },
    {
      id: 'dec',
      monthIndex: 12,
      month: 'December',
      shortMonth: 'DEC',
      dateLabel: 'December 31, 2026',
      title: 'Bubu',
      location: 'Whatsapp',
      season: 'Winter',
      mood: 'Timeless & Eternal',
      mediaType: 'photo',
      mediaSrc: './media/Dec.PNG',
      caption:
        'Kitni cute lgti ho sote hue',
      secretNote:
        'Meri pandu',
      songSnippet: 'A Thousand Years · Piano',
      palette: {
        from: '#0e0b16',
        via: '#2c1c2c',
        to: '#b9935a',
        accent: '#fff0cc',
        motif: 'sparks',
      },
    },
  ],

  wrapped: {
    headline: 'Our 2026 Wrapped',
    introLine: 'If our year were a film reel, a playlist, and a love poem combined.',
    auraTitle: 'Champagne Dusk & Quiet Laughter',
    auraDescription:
      'Equal parts spontaneous adventures, cozy 2 AM conversations, and the unmistakable warmth of always feeling understood.',
    spotlightMonthId: 'jun',
    spotlightHeadline: 'The Moment I Knew',
    spotlightNote:
      'Caught in the June rain under one tiny umbrella — laughing instead of hurrying — I realized home wasn’t a pin on a map anymore. It was you.',
    stats: [
      { label: 'Coffee & Chai Dates', value: 64, suffix: '+', sublabel: 'Half-cold cups, unforgettable talks' },
      { label: 'Late-Night Calls', value: 142, sublabel: 'Hours lost happily past midnight' },
      { label: 'Photos & Blurry Clips', value: 847, suffix: '+', sublabel: 'And I still never have enough' },
      { label: 'Shared Songs', value: 38, sublabel: 'Songs that instantly sound like you' },
      { label: 'Inside Jokes', value: 99, suffix: '+', sublabel: 'No one else will ever understand' },
      { label: 'Reasons I Love You', value: 365, suffix: '∞', sublabel: 'And counting faster every day' },
    ],
    songs: [
      { title: 'Until I Found You', artist: 'Stephen Sanchez', memoryTag: 'Slow dances in the kitchen' },
      { title: 'Iktara', artist: 'Amit Trivedi & Kavita Seth', memoryTag: 'Monsoon drive home' },
      { title: 'Golden Hour', artist: 'JVKE', memoryTag: 'January sunset walk' },
      { title: 'Tum Se Hi', artist: 'Mohit Chauhan', memoryTag: 'Every time I miss you' },
    ],
    superlatives: [
      {
        badge: 'Award 01',
        title: 'Undisputed Aux Cord Royalty',
        winner: 'Aaradhaya Diwan',
        note: 'Somehow plays the exact right song before anyone asks.',
      },
      {
        badge: 'Award 02',
        title: 'Most Likely to Say “5 Minutes”',
        winner: 'Both of Us',
        note: 'Usually turns into an extra forty-five minutes of talking.',
      },
      {
        badge: 'Award 03',
        title: 'Favorite Safe Place of 2026',
        winner: 'Your Arms',
        note: 'Uncontested champion, twelve months running.',
      },
    ],
    closingQuote: 'Out of 8 billion people and 365 fleeting days, my heart kept choosing the exact same person.',
  },

  montage: {
    eyebrow: 'Chapter III · Screening Room',
    title: 'Our Cinematic Montage',
    subtitle: 'Press play, lean back, and watch our year unfold in slow motion.',
    scenes: [
      {
        id: 'scene-1',
        memoryId: 'jan',
        mediaType: 'photo',
        mediaSrc: './media/Jan.PNG',
        label: 'Act I · January',
        caption: 'January arrived quietly — and brought my favorite person with it.',
        durationSec: 5.5,
        palette: { from: '#1e1624', via: '#3c2533', to: '#c48f6e', accent: '#f1d3a2', motif: 'stars' },
      },
      {
        id: 'scene-2',
        memoryId: 'feb',
        mediaType: 'photo',
        mediaSrc: './media/Fab.PNG',
        label: 'Act II · February 1',
        caption: 'Two hours stretched into eternity over warm coffee and shy smiles.',
        durationSec: 5,
        palette: { from: '#2b121b', via: '#632635', to: '#d8929b', accent: '#f5d2d6', motif: 'candles' },
      },
      {
        id: 'scene-3',
        memoryId: 'feb',
        mediaType: 'photo',
        mediaSrc: './media/Fab1.PNG',
        label: 'Act III · February 2',
        caption: 'Every extra moment with you became my favorite memory.',
        durationSec: 5,
        palette: { from: '#2b121b', via: '#632635', to: '#d8929b', accent: '#f5d2d6', motif: 'candles' },
      },
      {
        id: 'scene-4',
        memoryId: 'mar',
        mediaType: 'photo',
        mediaSrc: './media/Mar.PNG',
        label: 'Act IV · March 1',
        caption: 'Every bright afternoon felt warmer with you right beside me.',
        durationSec: 5,
        palette: { from: '#2b1920', via: '#7a4252', to: '#e6b89c', accent: '#fbd8ce', motif: 'petals' },
      },
      {
        id: 'scene-5',
        memoryId: 'mar',
        mediaType: 'photo',
        mediaSrc: './media/Mar2.PNG',
        label: 'Act V · March 2',
        caption: 'Laughter, light, and memories I never want to fade.',
        durationSec: 5,
        palette: { from: '#2b1920', via: '#7a4252', to: '#e6b89c', accent: '#fbd8ce', motif: 'petals' },
      },
      {
        id: 'scene-6',
        memoryId: 'jul',
        mediaType: 'video',
        mediaSrc: './media/Jul1.mp4',
        label: 'Act VI · July',
        caption: 'Misty skies, quiet laughter, and feeling completely at home with you.',
        durationSec: 6.5,
        palette: { from: '#111b19', via: '#29433d', to: '#92a89f', accent: '#e8e0cf', motif: 'mist' },
      },
      {
        id: 'scene-7',
        memoryId: 'oct',
        mediaType: 'photo',
        mediaSrc: './media/Oct.jpeg',
        label: 'Act VII · October 1',
        caption: 'Velvet evenings and golden shimmer catching in your eyes.',
        durationSec: 5,
        palette: { from: '#26120d', via: '#6b321b', to: '#e3a65b', accent: '#ffebc2', motif: 'lantern' },
      },
      {
        id: 'scene-8',
        memoryId: 'oct',
        mediaType: 'video',
        mediaSrc: './media/Oct1.mp4',
        label: 'Act VIII · October 2',
        caption: 'A thousand festive lights, and somehow I only saw you.',
        durationSec: 6.5,
        palette: { from: '#26120d', via: '#6b321b', to: '#e3a65b', accent: '#ffebc2', motif: 'lantern' },
      },
      {
        id: 'scene-9',
        memoryId: 'dec',
        mediaType: 'photo',
        mediaSrc: './media/Dec.PNG',
        label: 'Finale · Midnight IST',
        caption: 'Here is to 2027 — and every sunrise waiting after it.',
        durationSec: 6.5,
        palette: { from: '#0e0b16', via: '#2c1c2c', to: '#b9935a', accent: '#fff0cc', motif: 'sparks' },
      },
    ],
  },

  loveCards: {
    eyebrow: 'Chapter IV · Little Keepsakes',
    title: 'Interactive Love Cards',
    subtitle: 'Tap any card to turn it over, swipe through the deck, or open a sealed note whenever your heart asks for one.',
    scratchCard: {
      badge: 'Secret Gold Foil Voucher',
      hiddenTitle: 'One Unhurried Weekend Escape',
      hiddenMessage:
        'Good for a spontaneous candlelit dinner + scenic sunset drive + zero phones allowed — planned completely by me, whenever you say the word.',
      validUntil: 'Valid all of 2027 & Forever',
    },
    cards: [
      {
        id: 'lc-1',
        category: 'Little Things',
        prompt: 'The sound that resets my entire day',
        message: 'The way you laugh right before you finish telling a story — like the memory makes you smile twice.',
        subnote: 'Card 01 · Tap again to fold',
      },
      {
        id: 'lc-2',
        category: 'Why You',
        prompt: 'How you love without making noise',
        message: 'You remember the tiny details I mention in passing. You check if I reached home safely. You love in steady, gentle ways that feel like grace.',
        subnote: 'Card 02 · Always noticed',
      },
      {
        id: 'lc-3',
        category: 'Open When...',
        prompt: 'Open when you miss me',
        message: 'Close your eyes for three seconds, breathe in slowly, and know that somewhere under the exact same sky, you are probably the last thought I just smiled at.',
        subnote: 'Sealed envelope · Keep close',
      },
      {
        id: 'lc-4',
        category: 'Late Night',
        prompt: 'What I whisper at 12:00 AM',
        message: 'Thank you, universe, for rearranging a million tiny coincidences just so my timeline crossed paths with hers.',
        subnote: 'Card 04 · Midnight truth',
      },
      {
        id: 'lc-5',
        category: 'Open When...',
        prompt: 'Open when you’ve had a long, heavy day',
        message: 'You do not have to carry everything gracefully tonight. Put your phone down after reading this — I’m holding space, tea, and a very long hug for you.',
        subnote: 'Sealed envelope · Breath first',
      },
      {
        id: 'lc-6',
        category: 'Our Future',
        prompt: 'A quiet promise for 2027',
        message: 'More unhurried Sundays, more passports stamped together, fewer rushed goodbyes, and always speaking kindly even when the world feels loud.',
        subnote: 'Card 06 · 2027 vow',
      },
      {
        id: 'lc-7',
        category: 'Why You',
        prompt: 'My favorite version of you',
        message: 'Honestly? Every single one. Dressed up under festive lights, or half-sleepy in an oversized tee complaining about the cold AC.',
        subnote: 'Card 07 · Unfiltered',
      },
      {
        id: 'lc-8',
        category: 'Open When...',
        prompt: 'Open when you need a reminder of who you are',
        message: 'You are softer than your toughest days, braver than your quietest doubts, and deeply, effortlessly loved — exactly as you are right now.',
        subnote: 'Sealed envelope · Always true',
      },
      {
        id: 'lc-9',
        category: 'Little Things',
        prompt: 'My favorite place in the whole city',
        message: 'Wherever you casually slip your hand into mine in the middle of a crowded street, like we have the whole world to ourselves.',
        subnote: 'Card 09 · Home',
      },
    ],
  },

  letter: {
    eyebrow: 'Chapter V · Written Slowly',
    title: 'A Letter Before Midnight',
    dateLine: 'December 31, 2026 · 11:55 PM IST',
    salutation: 'My dearest Aaradhaya Diwan,',
    paragraphs: [
      'Before the clock slips quietly into 2027, I wanted to slow the world down for a few minutes and put into words what 2026 actually meant to me.',
      'People often talk about love like a single grand firework. And yes, you have definitely been the bright, breathless parts of my year. But what I treasure even more are the quiet embers in between — the voice notes after a tiring Tuesday, the way you gently tilt your head when you’re listening, the peace that settles over the room the moment you arrive.',
      'You made an ordinary year feel like a film I never want to end. In your laughter, I found lightness; in your honesty, I found trust; and in your presence, I found a softer, braver version of myself.',
      'As midnight arrives over India and another calendar opens its blank pages, I am not making loud resolutions. I only have one quiet hope: that I get to keep learning you, cheering for you, sharing umbrellas with you, and loving you well through every season 2027 brings.',
      'Thank you for being my favorite hello of 2026 — and the only person I want beside me when the sky lights up tonight.',
    ],
    closingLine: 'Yours, completely and always,',
    signature: 'Amit Singh',
    ps: 'P.S. Scroll just a little further — the sky is about to light up for you, and I have one last question to ask before we step into 2027.',
  },

  countdown: {
    enabled: true, // Set to false if you want to hide the countdown section
    targetIsoIST: '2027-01-01T00:00:00+05:30', // Exact midnight in Indian Standard Time (UTC+05:30)
    eyebrow: 'Chapter VI · Indian Standard Time',
    title: 'Counting Down to 2027',
    subtitle: 'Every second left of 2026 is a thank-you note to the year that brought us here.',
    postMidnightEyebrow: 'Welcome to 2027 · IST',
    postMidnightTitle: 'It’s Midnight, My Love',
    postMidnightSubtitle: 'A brand new year just began — and my favorite part of it is already right here with me.',
  },

  fireworks: {
    eyebrow: 'Grand Finale · 2027',
    headline: 'Happy New Year 2027',
    subheadline: 'From our 365 golden days in 2026 to every tomorrow still waiting for us.',
    dedication: 'Tap anywhere in the sky to launch a spark for us — or release a wish lantern into the night.',
    wishPrompt: 'Write a wish for us in 2027…',
  },

  finalQuestion: {
    eyebrow: 'One Last Question',
    question: 'Will you walk with me into 2027, and every year after?',
    supportingLine: 'No grand speech left — just my hand held out, my heart wide open, and a whole new year waiting for our next chapter.',
    yesButtonLabel: 'Yes, always & forever',
    secondaryButtonLabel: 'Ask me in person tonight',
    secondaryResponseTitle: 'I’ll be smiling until tonight then.',
    secondaryResponseMessage:
      'Honestly, that sounds even sweeter. I’ll save the biggest hug, look you right in the eyes, and ask you all over again when the clock strikes twelve.',
    yesCelebrationTitle: 'Then 2027 is already my favorite year.',
    yesCelebrationMessage:
      'Thank you for saying yes to another 365 days of us — of midnight chai, monsoon drives, loud laughter, and quiet forever. Here is your keepsake ticket to our very first date of 2027.',
    ticket: {
      eventTitle: 'Our First Date of 2027',
      dateText: 'January 2027 · 02',
      timeText: 'Golden Hour → Late Night',
      locationText: 'In the bus with String Lights --->> Love You So much Jaan',
      dressCode: 'Whatever makes you feel radiant',
      code: 'US-2027-FOREVER',
      note: 'Redeemable for one unforgettable evening, unlimited dessert, and a lifetime of choosing each other.',
    },
  },
};
