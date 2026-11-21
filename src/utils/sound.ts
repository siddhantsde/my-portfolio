/**
 * Procedural Web Audio Sound Synthesizer
 * Original, synthesized micro-interactions.
 * Disabled by default. No external audio files or copyrighted game assets used.
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isEnabled: boolean = false;

  constructor() {
    // Check localStorage preference if available
    try {
      const saved = localStorage.getItem('siddhant_sound_enabled');
      this.isEnabled = saved === 'true';
    } catch {
      this.isEnabled = false;
    }
  }

  private initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public getEnabled(): boolean {
    return this.isEnabled;
  }

  public toggle(): boolean {
    this.initContext();
    this.isEnabled = !this.isEnabled;
    try {
      localStorage.setItem('siddhant_sound_enabled', String(this.isEnabled));
    } catch {
      // ignore
    }

    if (this.isEnabled) {
      this.playChime();
    }
    return this.isEnabled;
  }

  /**
   * Soft interface click (wood/quartz tactile tick)
   */
  public playClick() {
    if (!this.isEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(420, t);
      osc.frequency.exponentialRampToValueAtTime(140, t + 0.035);

      gain.gain.setValueAtTime(0.08, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.035);
    } catch {
      // silent fail
    }
  }

  /**
   * Block-placement style subtle tactile thud (dirt/stone placement)
   */
  public playBlockPlace() {
    if (!this.isEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;

      // Low frequency punch
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(180, t);
      osc.frequency.exponentialRampToValueAtTime(40, t + 0.07);

      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.07);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.07);

      // Subtle high-end tactile tap
      const clickOsc = this.ctx.createOscillator();
      const clickGain = this.ctx.createGain();

      clickOsc.type = 'triangle';
      clickOsc.frequency.setValueAtTime(650, t);
      clickOsc.frequency.exponentialRampToValueAtTime(120, t + 0.02);

      clickGain.gain.setValueAtTime(0.05, t);
      clickGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.02);

      clickOsc.connect(clickGain);
      clickGain.connect(this.ctx.destination);

      clickOsc.start(t);
      clickOsc.stop(t + 0.02);
    } catch {
      // silent fail
    }
  }

  /**
   * Block hit sound (progressive cracking tap with pitch shift)
   */
  public playBlockHit(stage: number = 1) {
    if (!this.isEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const baseFreq = 220 + stage * 45;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(baseFreq, t);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.4, t + 0.045);

      gain.gain.setValueAtTime(0.09, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.045);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.045);
    } catch {
      // silent fail
    }
  }

  /**
   * Block shatter/break sound effect
   */
  public playBlockBreak() {
    if (!this.isEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;

      // Low frequency crunch
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, t);
      osc.frequency.exponentialRampToValueAtTime(30, t + 0.12);

      gain.gain.setValueAtTime(0.14, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.12);

      // Noise burst for debris shatter
      const bufferSize = this.ctx.sampleRate * 0.08;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;

      const noiseFilter = this.ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.value = 800;

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.08, t);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);

      whiteNoise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(this.ctx.destination);

      whiteNoise.start(t);
      whiteNoise.stop(t + 0.08);
    } catch {
      // silent fail
    }
  }

  /**
   * Celestial / Day-Night transition ambient chime
   */
  public playDayNight(isNight: boolean) {
    if (!this.isEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const notes = isNight ? [587.33, 440.0, 329.63] : [329.63, 440.0, 587.33]; // D5-A4-E4 or E4-A4-D5

      notes.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t + idx * 0.08);

        gain.gain.setValueAtTime(0.0001, t + idx * 0.08);
        gain.gain.linearRampToValueAtTime(0.06, t + idx * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + idx * 0.08 + 0.35);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(t + idx * 0.08);
        osc.stop(t + idx * 0.08 + 0.36);
      });
    } catch {
      // silent fail
    }
  }

  /**
   * Confirmation harmonic chime
   */
  public playChime() {
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      [523.25, 659.25].forEach((freq, i) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t + i * 0.06);
        gain.gain.setValueAtTime(0.05, t + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.06 + 0.25);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + i * 0.06);
        osc.stop(t + i * 0.06 + 0.26);
      });
    } catch {
      // silent fail
    }
  }

  /**
   * Mechanical vault unlatch + ascending harmonic shimmer
   */
  public playVaultOpen() {
    if (!this.isEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;

      // 1. Dual mechanical latch clicks (heavy iron lock sliding)
      const click1 = this.ctx.createOscillator();
      const clickGain1 = this.ctx.createGain();
      click1.type = 'triangle';
      click1.frequency.setValueAtTime(320, t);
      click1.frequency.exponentialRampToValueAtTime(90, t + 0.04);
      clickGain1.gain.setValueAtTime(0.09, t);
      clickGain1.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
      click1.connect(clickGain1);
      clickGain1.connect(this.ctx.destination);
      click1.start(t);
      click1.stop(t + 0.04);

      const click2 = this.ctx.createOscillator();
      const clickGain2 = this.ctx.createGain();
      click2.type = 'square';
      click2.frequency.setValueAtTime(540, t + 0.07);
      click2.frequency.exponentialRampToValueAtTime(140, t + 0.12);
      clickGain2.gain.setValueAtTime(0.06, t + 0.07);
      clickGain2.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
      click2.connect(clickGain2);
      clickGain2.connect(this.ctx.destination);
      click2.start(t + 0.07);
      click2.stop(t + 0.12);

      // 2. Ascending ethereal shimmer (A major chord: A4, C#5, E5, A5)
      const shimmerNotes = [440, 554.37, 659.25, 880];
      shimmerNotes.forEach((freq, idx) => {
        if (!this.ctx) return;
        const noteOsc = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();
        noteOsc.type = 'sine';
        noteOsc.frequency.setValueAtTime(freq, t + 0.12 + idx * 0.06);

        noteGain.gain.setValueAtTime(0.0001, t + 0.12 + idx * 0.06);
        noteGain.gain.linearRampToValueAtTime(0.05, t + 0.12 + idx * 0.06 + 0.02);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12 + idx * 0.06 + 0.32);

        noteOsc.connect(noteGain);
        noteGain.connect(this.ctx.destination);
        noteOsc.start(t + 0.12 + idx * 0.06);
        noteOsc.stop(t + 0.12 + idx * 0.06 + 0.33);
      });
    } catch {
      // silent fail
    }
  }

  /**
   * Deep vault sealing lock thud
   */
  public playVaultClose() {
    if (!this.isEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;

      // Heavy resonant latch
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(160, t);
      osc.frequency.exponentialRampToValueAtTime(42, t + 0.12);

      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.12);

      // Lock snap
      const snap = this.ctx.createOscillator();
      const snapGain = this.ctx.createGain();
      snap.type = 'triangle';
      snap.frequency.setValueAtTime(480, t + 0.02);
      snap.frequency.exponentialRampToValueAtTime(80, t + 0.06);
      snapGain.gain.setValueAtTime(0.06, t + 0.02);
      snapGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
      snap.connect(snapGain);
      snapGain.connect(this.ctx.destination);
      snap.start(t + 0.02);
      snap.stop(t + 0.06);
    } catch {
      // silent fail
    }
  }

  /**
   * Tactile item inspection tick
   */
  public playItemHover() {
    if (!this.isEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(840, t);
      osc.frequency.exponentialRampToValueAtTime(420, t + 0.02);
      gain.gain.setValueAtTime(0.03, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.02);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.02);
    } catch {
      // silent fail
    }
  }

  /**
   * Satisfying 3D card flip whoosh & snap
   */
  public playCardFlip() {
    if (!this.isEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;

      // 1. Air whoosh
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(260, t);
      osc.frequency.exponentialRampToValueAtTime(580, t + 0.06);
      gain.gain.setValueAtTime(0.05, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.07);

      // 2. Crisp card snap
      const snap = this.ctx.createOscillator();
      const snapGain = this.ctx.createGain();
      snap.type = 'sine';
      snap.frequency.setValueAtTime(780, t + 0.04);
      snap.frequency.exponentialRampToValueAtTime(140, t + 0.09);
      snapGain.gain.setValueAtTime(0.06, t + 0.04);
      snapGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      snap.connect(snapGain);
      snapGain.connect(this.ctx.destination);
      snap.start(t + 0.04);
      snap.stop(t + 0.09);
    } catch {
      // silent fail
    }
  }

  /**
   * Minecraft Runner: Jump beep/spring
   */
  public playRunnerJump() {
    if (!this.isEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(320, t);
      osc.frequency.exponentialRampToValueAtTime(680, t + 0.06);

      gain.gain.setValueAtTime(0.04, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.07);
    } catch {
      // silent fail
    }
  }

  /**
   * Minecraft Runner: Damage / obstacle collision hit
   */
  public playRunnerHit() {
    if (!this.isEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;

      // Low frequency crunch
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(120, t);
      osc.frequency.exponentialRampToValueAtTime(35, t + 0.16);
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.16);
    } catch {
      // silent fail
    }
  }

  /**
   * Minecraft Runner: 100-point achievement milestone double chime
   */
  public playRunnerMilestone() {
    if (!this.isEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      [659.25, 880].forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, t + idx * 0.08);
        gain.gain.setValueAtTime(0.05, t + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + idx * 0.08 + 0.12);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + idx * 0.08);
        osc.stop(t + idx * 0.08 + 0.13);
      });
    } catch {
      // silent fail
    }
  }

  /**
   * Minecraft Runner: Duck whoosh tap
   */
  public playRunnerDuck() {
    if (!this.isEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(240, t);
      osc.frequency.exponentialRampToValueAtTime(110, t + 0.03);
      gain.gain.setValueAtTime(0.03, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.03);
    } catch {
      // silent fail
    }
  }
}

export const soundEngine = new SoundEngine();
