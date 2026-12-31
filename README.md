# 365 Days of Us — From 2026 to Forever

A romantic, mobile-first **interactive click-through slideshow** website in a **rose-pink, midnight-purple, and champagne-gold** palette — built with **React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion**, and custom **HTML5 Canvas** experiences.

Instead of long vertical scrolling, she taps **Next** (or **Back**, swipes left/right, uses arrow keys, or opens **Chapters**) to reveal each memory and chapter on its own full-screen slide with smooth cinematic transitions.

## What’s Included

- **Animated 3D Envelope Opening** — Tap the pressed crimson wax seal (`A & A`) to break it with golden dust sparks and reveal the invitation card.
- **Live Relationship Duration Counter** — Counts days, hours, minutes, and seconds together from your `relationshipStartDate`.
- **January–December 2026 Photo & Video Timeline** — Alternating editorial layout, quick month scrubber (`J–D`), season/media filter chips, private margin notes, fullscreen lightbox modal, and favorite bookmarking (`localStorage`).
- **Our 2026 Wrapped** — 7-slide vertical story deck with segmented progress bars, auto-play, animated vinyl soundtrack, love aura, superlatives, and a downloadable **PNG Wrapped Poster**.
- **Cinematic Video Montage** — Auto-playing Ken Burns reel supporting both photos and real `.mp4` video clips, cinema/portrait toggle, subtitles, and scrubbable timeline.
- **Interactive Love Cards** — Grid & stacked deck views, 3D flip cards, category tabs (`Open When...`, `Little Things`, `Why You`, `Late Night`, `Our Future`), random card picker, and a real **Gold Foil Scratch-to-Reveal Voucher**.
- **Typewriter Love Letter** — Warm parchment letter sheet with human-cadence typing, speed toggle, replay/skip controls, optional gentle key-tick sound, handwritten cursive signature, and P.S. note.
- **Optional Live Midnight Countdown (IST)** — Exact Indian Standard Time (`Asia/Kolkata`, `UTC+05:30`) countdown to `2027-01-01T00:00:00+05:30` regardless of the viewer's device timezone, plus a **Preview Midnight Finale** button.
- **Happy New Year 2027 Fireworks Finale** — Interactive HTML5 Canvas fireworks (willow, chrysanthemum, ring, and **heart-shaped bursts**), tap-anywhere launches, Grand Finale barrage, and **floating Wish Lanterns**.
- **Final Romantic Question & Keepsake Ticket** — Heartfelt closing question with celebratory confetti, secondary warm response, and a downloadable **2027 Date Night Ticket (PNG)**.
- **Built-in Live Customizer & Ambient Music** — Optional slide-over editor drawer to preview edits live in the browser + synthesized Web Audio ambient piano (or your own MP3).

---

## Quick Start (Local)

```bash
npm install
npm run dev
```

Open the local URL shown in your terminal (usually `http://localhost:5173`).

---

## How to Customize Everything

### 1. Edit Names, Dates, Messages & Love Letter
Open **[`src/data/storyData.ts`](src/data/storyData.ts)**. Every single text field is neatly organized and commented:

- `meta`: `partnerName`, `yourName`, `monogram`, `cityLabel`, `relationshipStartDate`, `musicUrl`
- `envelope`: greeting, recipient line, seal prompt
- `memories`: all 12 months (`jan`–`dec`) with photo/video path, date, location, caption, secret note, and soundtrack snippet
- `wrapped`: stats, soundtrack songs, aura, spotlight month, superlatives, closing quote
- `montage`: reel scenes and subtitle captions
- `loveCards`: flip cards + gold foil scratch-card promise
- `letter`: date line, salutation, paragraphs, signature, P.S.
- `countdown`: set `enabled: true` or `false`, or adjust `targetIsoIST`
- `fireworks`: headline, dedication, wish prompt
- `finalQuestion`: prompt, button labels, celebration message, and keepsake Date Night Ticket

> **Before gifting the site to your partner**, set these two flags at the top of `src/data/storyData.ts`:
> ```ts
> enableEditor: false,         // Hides the live Customize button
> showPlaceholderHints: false, // Hides "Add media/..." badges on any unfilled slot
> ```

### 2. Add Your Personal Photos & Videos
Drop your files into `public/media/`:
- Photos: `jan.jpg`, `mar.jpg`, `apr.jpg`, `may.jpg`, `jul.jpg`, `aug.jpg`, `sep.jpg`, `nov.jpg`, `dec.jpg` (1200–1600px wide JPG/WebP recommended)
- Videos: `feb.mp4`, `jun.mp4`, `oct.mp4` (5–15s H.264 MP4 under ~10 MB each for instant mobile playback)
- You can freely change any month from `'photo'` to `'video'` (or vice versa) inside `src/data/storyData.ts`.
- Any missing photo/video gracefully displays a bespoke atmospheric poster matching that month's season!

### 3. Add Your Own Song (Optional)
1. Save your MP3 as `public/audio/our-song.mp3`.
2. In `src/data/storyData.ts`, set:
   ```ts
   musicUrl: './audio/our-song.mp3',
   musicTitle: 'Your Song Title',
   musicArtist: 'Artist Name',
   ```
Leave `musicUrl: ''` to keep the built-in romantic ambient piano synthesizer.

### 4. Test the Midnight Finale Anytime
- Scroll to the **IST Countdown** section and tap **Preview Midnight Finale** to trigger the fireworks barrage immediately.
- To test the automatic midnight flip, temporarily set `targetIsoIST` to a time 10 seconds in the future (e.g., `2026-12-31T21:10:00+05:30`), then switch it back to `'2027-01-01T00:00:00+05:30'`.

---

## Build & Free Deployment

First verify your production build locally:

```bash
npm run build
npm run preview
```

### Option A: Vercel (Recommended — fastest & free HTTPS)
1. Push this project to a private or public GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your repo.
3. Framework preset auto-detects **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy** and share your private HTTPS link!

### Option B: Netlify (Drag & Drop or Git)
1. Run `npm run build` locally to generate the `dist/` folder.
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag the `dist/` folder right into the browser.
3. Your site goes live in seconds! (Or connect your GitHub repo for automatic deploys.)

### Option C: Cloudflare Pages
1. Push to GitHub and connect in **Cloudflare Dashboard → Workers & Pages → Create**.
2. Set Build command to `npm run build` and Build output directory to `dist`.

### Option D: GitHub Pages
1. `vite.config.ts` already includes `base: './'` for clean relative asset paths.
2. Build `dist/` and publish via GitHub Actions or `gh-pages`.

---

## Privacy & Sharing Tip
- **Private link**: Use an unguessable Netlify/Vercel subdomain (and avoid indexing by search engines if desired).
- **QR Code gift**: Turn the deployed URL into a printed QR code tucked inside a physical bouquet, handwritten card, or gift box!
- **Mobile experience**: Designed mobile-first (`375px`+), safe-area padded for iPhone notches/home bars, and supports smooth touch gestures throughout.
