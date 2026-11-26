/**
 * Romantic Ambient Piano / Chimes Web Audio Synthesizer
 * Resilient fallback to ensure music ALWAYS plays seamlessly
 * even in offline or restricted environments.
 */

class RomanticPianoSynth {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timer = null;
    this.masterGain = null;
    this.notes = [
      // Chopin Nocturne Op. 9 No. 2 warm romantic harmonies (Eb Major progression: Eb, Gm, Ab, Bb)
      [155.56, 196.0, 233.08, 311.13, 466.16], // Eb maj9
      [146.83, 196.0, 220.0, 293.66, 440.0],   // G minor
      [130.81, 164.81, 207.65, 261.63, 415.3], // Ab maj7
      [116.54, 174.61, 233.08, 349.23, 466.16], // Bb7
      [155.56, 233.08, 311.13, 392.0, 587.33], // Eb add9
      [130.81, 196.0, 261.63, 311.13, 523.25], // Cm9
      [110.0, 164.81, 220.0, 261.63, 440.0],   // Fm7
      [116.54, 155.56, 233.08, 349.23, 466.16], // Bb sus4
    ];
    this.step = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.3, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playChord(frequencies) {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;

    frequencies.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Warm piano/electric timbre: sine mixed with slight triangle
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);

      // Low pass filter to simulate warm wooden body
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(900, now);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.08 / (idx + 1), now + idx * 0.08 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 3.8);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 4.0);
    });
  }

  start() {
    this.init();
    if (this.isPlaying) return;
    this.isPlaying = true;

    const tick = () => {
      if (!this.isPlaying) return;
      const chord = this.notes[this.step % this.notes.length];
      this.playChord(chord);
      this.step++;
      this.timer = setTimeout(tick, 3600);
    };

    tick();
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  setVolume(vol) {
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(Math.max(0, Math.min(1, vol)) * 0.4, this.ctx.currentTime);
    }
  }
}

export const synthPlayer = new RomanticPianoSynth();
