/**
 * Procedural Web Audio synthesizer for celestial New Year ambience and soft
 * celebratory sound effects. Never autoplays without explicit user action.
 */

class CelebrationAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private chordTimer: number | null = null;
  private isPlaying = false;
  private sfxEnabled = true;
  private volume = 0.55;
  private chordStep = 0;

  // Lush, nostalgic, optimistic New Year chord progression (Hz)
  private readonly chords: number[][] = [
    [130.81, 196.0, 246.94, 293.66, 329.63], // Cmaj9
    [110.0, 164.81, 220.0, 261.63, 329.63],  // Am9
    [174.61, 220.0, 261.63, 329.63, 392.0],  // Fmaj9
    [196.0, 246.94, 293.66, 392.0, 440.0],   // G6
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);

      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.value = 0.34;
      this.ambientGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.sfxEnabled ? 0.65 : 0;
      this.sfxGain.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playPadChord(): void {
    const ctx = this.ctx;
    const target = this.ambientGain;
    if (!ctx || !target || !this.isPlaying) return;

    const now = ctx.currentTime;
    const freqs = this.chords[this.chordStep % this.chords.length];
    this.chordStep += 1;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(380, now);
    filter.frequency.exponentialRampToValueAtTime(980, now + 2.6);
    filter.frequency.exponentialRampToValueAtTime(420, now + 6.2);
    filter.Q.value = 0.8;
    filter.connect(target);

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((idx - 2) * 3.5, now);

      const noteGain = ctx.createGain();
      const peak = idx === 0 ? 0.12 : 0.065;
      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(peak, now + 1.8);
      noteGain.gain.setValueAtTime(peak * 0.85, now + 4.4);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 6.6);

      osc.connect(noteGain);
      noteGain.connect(filter);
      osc.start(now);
      osc.stop(now + 6.8);
    });

    // Subtle crystalline starlight bell overtone
    const bellOsc = ctx.createOscillator();
    bellOsc.type = 'sine';
    const bellFreq = freqs[freqs.length - 1] * 2;
    bellOsc.frequency.setValueAtTime(bellFreq, now + 1.1);
    const bellGain = ctx.createGain();
    bellGain.gain.setValueAtTime(0.0001, now + 1.1);
    bellGain.gain.linearRampToValueAtTime(0.028, now + 1.25);
    bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.1);
    bellOsc.connect(bellGain);
    bellGain.connect(target);
    bellOsc.start(now + 1.1);
    bellOsc.stop(now + 4.2);
  }

  public startMusic(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.playPadChord();
    this.chordTimer = window.setInterval(() => {
      this.playPadChord();
    }, 5600);
  }

  public pauseMusic(): void {
    this.isPlaying = false;
    if (this.chordTimer !== null) {
      window.clearInterval(this.chordTimer);
      this.chordTimer = null;
    }
  }

  public toggleMusic(): boolean {
    if (this.isPlaying) {
      this.pauseMusic();
    } else {
      this.startMusic();
    }
    return this.isPlaying;
  }

  public setVolume(value: number): void {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public setSfxEnabled(enabled: boolean): void {
    this.sfxEnabled = enabled;
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(enabled ? 0.65 : 0, this.ctx.currentTime, 0.04);
    }
  }

  public playChime(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.0001, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(0.09, now + i * 0.08 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 1.15);
      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 1.2);
    });
  }

  public playEnvelopeOpen(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    // Gentle ascending crystalline shimmer
    const notes = [392.0, 493.88, 587.33, 783.99, 987.77, 1174.66];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.075);
      gain.gain.setValueAtTime(0.0001, now + i * 0.075);
      gain.gain.linearRampToValueAtTime(0.055, now + i * 0.075 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.075 + 1.35);
      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(now + i * 0.075);
      osc.stop(now + i * 0.075 + 1.4);
    });
  }

  public playFireworkBurst(): void {
    if (!this.sfxEnabled || !this.ctx || this.ctx.state !== 'running' || !this.sfxGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    // Soft filtered noise puff
    const bufferSize = Math.floor(ctx.sampleRate * 0.45);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.14));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(480 + Math.random() * 420, now);
    filter.Q.value = 0.7;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.44);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    noise.start(now);

    // Subtle sparkle ping
    const ping = ctx.createOscillator();
    const pingGain = ctx.createGain();
    ping.type = 'sine';
    ping.frequency.setValueAtTime(1100 + Math.random() * 700, now);
    pingGain.gain.setValueAtTime(0.018, now);
    pingGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    ping.connect(pingGain);
    pingGain.connect(this.sfxGain);
    ping.start(now);
    ping.stop(now + 0.38);
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getVolume(): number {
    return this.volume;
  }

  public getSfxEnabled(): boolean {
    return this.sfxEnabled;
  }
}

export const celebrationAudio = new CelebrationAudioEngine();
