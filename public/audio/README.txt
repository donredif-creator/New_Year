Optional custom song folder!

By default, the website plays a built-in warm candlelight ambient piano progression
synthesized via the Web Audio API (zero external broken links!).

To use your own song instead:
1. Place your MP3 file here, e.g.: public/audio/our-song.mp3
2. Open src/data/storyData.ts and update:
     musicUrl: './audio/our-song.mp3',
     musicTitle: 'Your Song Title',
     musicArtist: 'Artist Name',
