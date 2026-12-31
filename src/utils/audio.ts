/**
 * Gentle Web Audio API sound engine:
 * - Synthesized warm candlelight piano/celesta pad (no broken external links!)
 * - Optional custom MP3 support if `musicUrl` is configured in storyData.ts
 * - Subtle wax-seal chime, soft typewriter tick, and muffled firework pop
 */
class RomanticAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private masterGain: GainNode | null = null;
  private loopTimer: number | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private currentMusicUrl = '';

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.24;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public getIsPlaying() {
    return this.isPlaying;
  }

  public async toggleAmbient(musicUrl?: string): Promise<boolean> {
    if (this.isPlaying) {
      this.stopAmbient();
      return false;
    }
    return this.startAmbient(musicUrl);
  }

  public async startAmbient(musicUrl?: string): Promise<boolean> {
    this.isPlaying = true;
    const trimmed = (musicUrl || '').trim();

    if (trimmed) {
      try {
        if (!this.audioEl || this.currentMusicUrl !== trimmed) {
          if (this.audioEl) {
            this.audioEl.pause();
          }
          this.audioEl = new Audio(trimmed);
          this.audioEl.loop = true;
          this.audioEl.volume = 0.45;
          this.currentMusicUrl = trimmed;
        }
        await this.audioEl.play();
        return true;
      } catch {
        // Fallback smoothly to built-in ambient synthesizer if custom MP3 fails to load
      }
    }

    const ctx = this.ensureContext();
    if (!ctx) return false;
    this.scheduleRomanticChords();
    return true;
  }

  public stopAmbient() {
    this.isPlaying = false;
    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.audioEl) {
      this.audioEl.pause();
    }
  }

  private playSoftNote(freq: number, startDelay: number, duration: number, volume = 0.14) {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime + startDelay;

    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1150, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.18);
    gain.gain.exponentialRampToValueAtTime(volume * 0.45, now + duration * 0.45);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.value = 0.14;

    osc.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration + 0.08);
    osc2.stop(now + duration + 0.08);
  }

  private scheduleRomanticChords() {
    // Warm Fmaj7 -> Dm7 -> Bbmaj7 -> Csus4 progression
    const progression = [
      [174.61, 220.0, 261.63, 329.63, 440.0], // Fmaj7
      [146.83, 220.0, 261.63, 349.23, 392.0], // Dm9-ish
      [116.54, 174.61, 220.0, 293.66, 349.23], // Bbmaj7
      [130.81, 196.0, 261.63, 329.63, 392.0], // Cmaj7/C
    ];
    let chordIndex = 0;

    const tick = () => {
      if (!this.isPlaying) return;
      const chord = progression[chordIndex % progression.length];
      chord.forEach((freq, i) => {
        this.playSoftNote(freq, i * 0.42, 4.6, i === 0 ? 0.16 : 0.095);
      });
      // Delicate high sparkle melody note
      const melodyNotes = [523.25, 659.25, 587.33, 440.0, 523.25];
      this.playSoftNote(
        melodyNotes[chordIndex % melodyNotes.length],
        2.15,
        2.6,
        0.075
      );
      chordIndex += 1;
      this.loopTimer = window.setTimeout(tick, 4400);
    };

    tick();
  }

  public playWaxChime() {
    if (!this.isPlaying) {
      // Allow a single delicate unlockable chime on direct user tap
      const ctx = this.ensureContext();
      if (!ctx) return;
    }
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      this.playSoftNote(f, idx * 0.09, 1.4, 0.11);
    });
  }

  public playTypeTick() {
    if (!this.isPlaying) return;
    const ctx = this.ctx;
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(640 + Math.random() * 140, now);
    gain.gain.setValueAtTime(0.025, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.032);
  }

  public playFireworkPop(soft = true) {
    if (!this.isPlaying) return;
    const ctx = this.ctx;
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.22);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.045));
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(soft ? 420 : 900, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(soft ? 0.12 : 0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    source.start(now);
  }
}

export const soundEngine = new RomanticAudioEngine();
