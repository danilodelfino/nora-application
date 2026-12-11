// NORA sound engine — fully procedural Web Audio (no asset files).
// Off by default: browsers need a gesture, and a reflective journey should never surprise with sound.
export type SoundWorld = "field" | "rain" | "sea" | "dawn";
export type SoundSetting = "room" | "threshold" | "garden" | "encounter" | "mirror";
export type SoundMode = "music" | "nature" | "silence";
export type SoundCue = "choose" | "advance" | "nora" | "reveal";

const KEY = "nora-audio-v1";
type Chord = [number, number, number, number];
const chords: Record<SoundWorld, Chord> = {
  field: [196, 246.94, 293.66, 392], rain: [185, 220, 277.18, 370],
  sea: [174.61, 220, 261.63, 349.23], dawn: [220, 277.18, 329.63, 440],
};
// bed = filtered noise: [filter type, frequency, Q, level]
const beds: Record<SoundWorld, [BiquadFilterType, number, number, number]> = {
  field: ["bandpass", 520, 0.6, 0.05], rain: ["bandpass", 3400, 0.4, 0.14],
  sea: ["lowpass", 420, 0.5, 0.11], dawn: ["bandpass", 1300, 0.7, 0.025],
};

// Positioned sound sources in world space (same coordinates as World3D): [x, y, z, filter, freq, Q, level, pulseHz]
const emitters: Record<SoundSetting, [number, number, number, BiquadFilterType, number, number, number, number] | null> = {
  room: null,
  threshold: [0.1, 1.5, -17, "lowpass", 380, 0.8, 0.16, 2.6],   // muffled voices behind the door
  encounter: [1.4, 1.2, -9, "bandpass", 700, 2.2, 0.13, 2.1],     // two voices, close
  garden: [0.5, 0.5, -6.5, "bandpass", 190, 1.2, 0.1, 0.35],      // slow breathing of the creature
  mirror: [0.2, 1.8, -8, "highpass", 5200, 7, 0.035, 0.18],       // glassy shimmer
};

class NoraAudio {
  on = false; volume = 0.55;
  private ctx?: AudioContext; private master?: GainNode; private bedGain?: GainNode; private bedFilter?: BiquadFilterNode;
  private pad: OscillatorNode[] = []; private padGain?: GainNode; mode: SoundMode = "music"; private padLevel = 0.05; private bedMul = 1; private world: SoundWorld = "field";
  private emit?: { filter: BiquadFilterNode; gain: GainNode; pulse: OscillatorNode; depth: GainNode; panner: PannerNode }; private setting: SoundSetting = "room";

  load() {
    try { const raw = JSON.parse(localStorage.getItem(KEY) ?? "{}"); if (typeof raw.volume === "number") this.volume = Math.min(1, Math.max(0, raw.volume)); if (raw.mode === "music" || raw.mode === "nature") this.levels(raw.mode); return Boolean(raw.on); }
    catch { return false; }
  }
  private save() { try { localStorage.setItem(KEY, JSON.stringify({ on: this.on, volume: this.volume, mode: this.mode })); } catch { /* storage may be disabled */ } }

  private init() {
    if (this.ctx) return true;
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return false;
    const ctx = new AC(); this.ctx = ctx;
    const master = ctx.createGain(); master.gain.value = 0;
    const limiter = ctx.createDynamicsCompressor(); master.connect(limiter); limiter.connect(ctx.destination); this.master = master;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate), data = buffer.getChannelData(0);
    let last = 0; for (let i = 0; i < data.length; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; data[i] = last * 3.5; } // brown-ish noise
    const noise = ctx.createBufferSource(); noise.buffer = buffer; noise.loop = true;
    const filter = ctx.createBiquadFilter(); const bed = ctx.createGain(); bed.gain.value = 0;
    noise.connect(filter); filter.connect(bed); bed.connect(master); noise.start(); this.bedFilter = filter; this.bedGain = bed;
    const swell = ctx.createOscillator(), swellDepth = ctx.createGain(); swell.frequency.value = 0.07; swellDepth.gain.value = 180;
    swell.connect(swellDepth); swellDepth.connect(filter.frequency); swell.start();
    const src = ctx.createBufferSource(); src.buffer = buffer; src.loop = true; src.loopStart = 0.7;
    const eFilter = ctx.createBiquadFilter(), eGain = ctx.createGain(), pulse = ctx.createOscillator(), depth = ctx.createGain();
    const panner = ctx.createPanner(); panner.panningModel = "HRTF"; panner.distanceModel = "inverse"; panner.refDistance = 3; panner.rolloffFactor = 1.1;
    eGain.gain.value = 0; pulse.frequency.value = 2; pulse.connect(depth); depth.connect(eGain.gain);
    src.connect(eFilter); eFilter.connect(eGain); eGain.connect(panner); panner.connect(master); src.start(); pulse.start();
    this.emit = { filter: eFilter, gain: eGain, pulse, depth, panner };
    const padGain = ctx.createGain(); padGain.gain.value = this.padLevel; padGain.connect(master); this.padGain = padGain;
    const breath = ctx.createOscillator(), breathDepth = ctx.createGain(); breath.frequency.value = 0.05; breathDepth.gain.value = 0.02;
    breath.connect(breathDepth); breathDepth.connect(padGain.gain); breath.start();
    this.pad = chords.field.map((f, i) => { const o = ctx.createOscillator(); o.type = i % 2 ? "triangle" : "sine"; o.frequency.value = f; o.detune.value = (i - 1.5) * 6; o.connect(padGain); o.start(); return o; });
    return true;
  }

  async enable() {
    if (!this.init() || !this.ctx || !this.master) return false;
    await this.ctx.resume(); this.on = true;
    this.master.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.6);
    this.setWorld(this.world); this.setSetting(this.setting); this.save(); return true;
  }
  disable() {
    this.on = false; this.save();
    if (this.ctx && this.master) this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.25);
  }
  setVolume(v: number) {
    this.volume = Math.min(1, Math.max(0, v)); this.save();
    if (this.on && this.ctx && this.master) this.master.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.1);
  }
  setWorld(world: SoundWorld) {
    this.world = world;
    if (!this.ctx || !this.bedFilter || !this.bedGain) return;
    const t = this.ctx.currentTime, [type, freq, q, level] = beds[world];
    this.bedFilter.type = type; this.bedFilter.frequency.setTargetAtTime(freq, t, 1.5); this.bedFilter.Q.setTargetAtTime(q, t, 1.5);
    this.bedGain.gain.setTargetAtTime(level * this.bedMul, t, 1.5); this.padGain?.gain.setTargetAtTime(this.padLevel, t, 1.5);
    const chord = chords[world]; this.pad.forEach((o, i) => o.frequency.setTargetAtTime(chord[i] ?? 220, t, 2.2));
  }
  private levels(mode: SoundMode) { this.mode = mode; this.padLevel = mode === "nature" ? 0.012 : 0.11; this.bedMul = mode === "nature" ? 1.7 : 0.35; }
  /** The in-journey "what do you listen to?" answer: music, nature, or silence. */
  async setMode(mode: SoundMode) {
    if (mode === "silence") { this.mode = mode; this.disable(); return false; }
    this.levels(mode);
    if (!this.on) return this.enable();
    this.setWorld(this.world); this.save(); return true;
  }
  /** A soft three-note bell placed to one side of the listener (-1 left, 1 right). */
  ping(side: -1 | 1) {
    if (!this.on || !this.ctx || !this.master) return;
    const ctx = this.ctx, t = ctx.currentTime, panner = ctx.createPanner(); panner.panningModel = "HRTF";
    panner.positionX.value = side * 3.2; panner.positionY.value = 1; panner.positionZ.value = -1.5; panner.connect(this.master);
    [0, 0.28, 0.6].forEach((delay, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = [523.25, 659.25, 783.99][i] ?? 523.25;
      g.gain.setValueAtTime(0.0001, t + delay); g.gain.exponentialRampToValueAtTime(0.22, t + delay + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + delay + 1.6);
      o.connect(g); g.connect(panner); o.start(t + delay); o.stop(t + delay + 1.7);
    });
  }
  /** Moves the positioned voice/shimmer for the current place. */
  setSetting(setting: SoundSetting) {
    this.setting = setting;
    if (!this.ctx || !this.emit) return;
    const t = this.ctx.currentTime, e = this.emit, def = emitters[setting];
    if (!def) { e.gain.gain.setTargetAtTime(0, t, 0.6); e.depth.gain.setTargetAtTime(0, t, 0.6); return; }
    const [x, y, z, type, freq, q, level, hz] = def;
    e.filter.type = type; e.filter.frequency.setTargetAtTime(freq, t, 0.3); e.filter.Q.setTargetAtTime(q, t, 0.3);
    e.pulse.frequency.setTargetAtTime(hz, t, 0.5); e.gain.gain.setTargetAtTime(level / 2, t, 0.8); e.depth.gain.setTargetAtTime(level / 2, t, 0.8);
    e.panner.positionX.setTargetAtTime(x, t, 0.1); e.panner.positionY.setTargetAtTime(y, t, 0.1); e.panner.positionZ.setTargetAtTime(z, t, 0.1);
  }
  /** Call every frame with the camera position (in world space) so sources pan and fade as the camera drifts. */
  setListener(x: number, y: number, z: number) {
    if (!this.on || !this.ctx) return;
    const t = this.ctx.currentTime, l = this.ctx.listener;
    l.positionX.setTargetAtTime(x, t, 0.08); l.positionY.setTargetAtTime(y, t, 0.08); l.positionZ.setTargetAtTime(z, t, 0.08);
  }
  private tone(freq: number, start: number, length: number, level: number, type: OscillatorType = "sine") {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime + start, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.value = freq; g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(level, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + length);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + length + 0.05);
  }
  cue(kind: SoundCue) {
    if (!this.on) return;
    const [c0, c1, c2, c3] = chords[this.world];
    if (kind === "choose") { this.tone(c2 * 2, 0, 0.5, 0.16); this.tone(c2 * 4, 0, 0.25, 0.04); }
    else if (kind === "advance") { this.tone(c0 * 2, 0, 0.9, 0.1, "triangle"); this.tone(c3, 0.12, 1.1, 0.09); }
    else if (kind === "reveal") { [c1, c2, c3].forEach((f, i) => this.tone(f * 2, i * 0.14, 1.4, 0.09)); }
    else { this.tone(c3 * 2, 0, 1.8, 0.12); this.tone(c2 * 3, 0.22, 2.2, 0.08); }
  }
}

export const noraAudio = new NoraAudio();
