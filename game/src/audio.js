// Tiny WebAudio synth: no audio files, just chimes that climb with your streak,
// a soft thud for wrong clicks, a shimmer for hints and a fanfare for a clean sweep.

export class SoundBox {
  constructor() {
    this.context = null;
    this.muted = false;
  }

  ensure() {
    if (!this.context) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (AudioCtor) this.context = new AudioCtor();
    }
    if (this.context && this.context.state === 'suspended') this.context.resume();
    return this.context;
  }

  tone(freq, at, length, type = 'sine', gain = 0.16) {
    const ctx = this.ensure();
    if (!ctx || this.muted) return;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    const start = ctx.currentTime + at;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    amp.gain.setValueAtTime(0.0001, start);
    amp.gain.exponentialRampToValueAtTime(gain, start + 0.02);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(amp).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + length + 0.05);
  }

  found(streak) {
    const base = 523 * Math.pow(1.059, Math.min(streak - 1, 8));
    this.tone(base, 0, 0.28, 'sine', 0.2);
    this.tone(base * 1.5, 0.07, 0.34, 'sine', 0.18);
    this.tone(base * 2, 0.14, 0.4, 'triangle', 0.12);
  }

  wrong() {
    this.tone(150, 0, 0.22, 'triangle', 0.16);
    this.tone(110, 0.05, 0.26, 'sine', 0.14);
  }

  hint() {
    for (let i = 0; i < 4; i += 1) this.tone(880 + i * 220, i * 0.09, 0.3, 'sine', 0.1);
  }

  win() {
    [523, 659, 784, 1047, 784, 1047].forEach((freq, i) => {
      this.tone(freq, i * 0.13, 0.5, 'triangle', 0.18);
    });
  }

  lose() {
    [392, 330, 262].forEach((freq, i) => this.tone(freq, i * 0.2, 0.45, 'sine', 0.15));
  }

  click() {
    this.tone(660, 0, 0.09, 'triangle', 0.08);
  }
}
