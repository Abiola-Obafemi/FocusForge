class SoundService {
  private audioCtx: AudioContext | null = null;

  private init() {
    if (!this.audioCtx) {
      this.audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  private playTone(freq: number, type: OscillatorType, duration: number, volume: number) {
    this.init();
    if (!this.audioCtx) return;

    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);

    gain.gain.setValueAtTime(volume, this.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc.start();
    osc.stop(this.audioCtx.currentTime + duration);
  }

  playStart() {
    // Gentle upward chime
    this.playTone(440, 'sine', 0.5, 0.1);
    setTimeout(() => this.playTone(554.37, 'sine', 0.5, 0.1), 100);
  }

  playPause() {
    // Gentle downward tone
    this.playTone(392, 'sine', 0.3, 0.1);
  }

  playEnd() {
    // Encouraging triad
    this.playTone(523.25, 'triangle', 0.6, 0.1); // C5
    setTimeout(() => this.playTone(659.25, 'triangle', 0.6, 0.1), 150); // E5
    setTimeout(() => this.playTone(783.99, 'triangle', 0.8, 0.1), 300); // G5
  }
}

export const soundService = new SoundService();
