// Motor de Audio Procedural Nativo (Web Audio API)
// Diseñado para no infringir copyrights ni melodías protegidas. Síntesis FM y armónicos de marimba/campana.

class ProceduralAudioManager {
  constructor() {
    this.ctx = null;
    this.initialized = false;
    this.humGain = null;
    this.humOsc = null;
  }

  init() {
    if (this.initialized) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    this.ctx = new AudioContext();
    this.initialized = true;

    // Zumbido reactivo afinado para las alas de Quindi
    this.humOsc = this.ctx.createOscillator();
    this.humGain = this.ctx.createGain();
    this.humOsc.type = 'sawtooth';
    this.humOsc.frequency.setValueAtTime(65, this.ctx.currentTime); // Frecuencia base grave
    this.humGain.gain.setValueAtTime(0.001, this.ctx.currentTime);

    // Filtro pasa-bajos para calidez
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(280, this.ctx.currentTime);

    this.humOsc.connect(filter);
    filter.connect(this.humGain);
    this.humGain.connect(this.ctx.destination);
    this.humOsc.start();
  }

  updateWingsHum(speedRatio) {
    if (!this.initialized || !this.ctx) return;
    const now = this.ctx.currentTime;
    const targetFreq = 70 + speedRatio * 140; // Se modula de 70 Hz a 210 Hz
    const targetGain = Math.min(0.06, speedRatio * 0.05 + 0.005);
    this.humOsc.frequency.setTargetAtTime(targetFreq, now, 0.05);
    this.humGain.gain.setTargetAtTime(targetGain, now, 0.05);
  }

  // Sonido de Dardo aéreo (Whoosh sutil)
  playDartSound() {
    if (!this.initialized) this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.22);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(now + 0.22);
  }

  // Sonido de Reversa (Inversión acústica tipo chirp)
  playReverseSound() {
    if (!this.initialized) this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(480, now + 0.18);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(now + 0.18);
  }

  // Recolección de Gotas de Ámbar: Arpegio pentatónico descendente de marimba (Original, sin similitud a monedas de Nintendo)
  playAmberCollectedSound() {
    if (!this.initialized) this.init();
    const notes = [659.25, 587.33, 523.25, 392.00]; // E5, D5, C5, G4 (Descendente)
    notes.forEach((freq, i) => {
      const delay = i * 0.08;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.4);
    });
  }

  // Cambio de Estación (Campana profunda de arcilla)
  playSeasonChangeSound(isRain) {
    if (!this.initialized) this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(isRain ? 220 : 330, now);
    osc.frequency.exponentialRampToValueAtTime(isRain ? 110 : 440, now + 0.8);
    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(now + 0.8);
  }
}

export const audioManager = new ProceduralAudioManager();
