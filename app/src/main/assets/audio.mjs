const BACKGROUND_TRACK = new URL('./audio/frozen-star.mp3', import.meta.url).href;

export class Atmosphere {
  constructor(preferences, onStatus = () => {}) {
    this.preferences = preferences; this.onStatus = onStatus;
    this.player = new Audio(BACKGROUND_TRACK); this.player.loop = true; this.player.preload = 'auto';
    this.context = null;
    this.userActivated = typeof window.UniverseHost?.closeApp === 'function';
    this.backgrounded = false; this.closed = false;
    this.player.addEventListener('error', () => this.onStatus('Nie można odtworzyć muzyki w tle.'));
    this.sync();
  }
  activate() { this.userActivated = true; this.sync(); }
  sync() {
    this.player.volume = this.preferences.musicVolume / 100;
    if (this.preferences.music && this.userActivated && !document.hidden && !this.backgrounded && !this.closed) {
      this.player.play().catch(() => { /* A later user gesture can resume playback. */ });
    } else this.player.pause();
  }
  pause() { this.backgrounded = true; this.player.pause(); this.context?.suspend().catch(() => {}); }
  resume() { this.backgrounded = false; this.sync(); }
  click() {
    if (!this.preferences.effects || this.preferences.effectsVolume === 0 || this.closed) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      this.context ||= new AudioContext();
      const ctx = this.context; if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.045), ctx.sampleRate), data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / data.length) ** 2;
      const source = ctx.createBufferSource(), low = ctx.createBiquadFilter(), gain = ctx.createGain();
      source.buffer = buffer; low.type = 'lowpass'; low.frequency.value = 1100; low.Q.value = 0.35;
      gain.gain.value = this.preferences.effectsVolume / 100 * 0.07;
      source.connect(low); low.connect(gain); gain.connect(ctx.destination); source.start();
      source.onended = () => { source.disconnect(); low.disconnect(); gain.disconnect(); };
    } catch { /* Navigation remains available without audio support. */ }
  }
}
