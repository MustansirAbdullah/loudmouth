// Every sound is made in code, so there are no audio files to download or license.

const VOLUME = { buzz: 1.2, correct: 0.98, skip: 0.74, count: 0.74, last: 0.79, time: 0.9, win: 1.11 };
let ctx = null;
let live = [];

function audio() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  // Lets the game be heard when an iPhone is on silent (newer iOS only).
  if (navigator.audioSession) navigator.audioSession.type = 'playback';
  if (ctx.state !== 'running') ctx.resume();
  return ctx;
}

function instruments(out, start) {
  const envelope = (t, length, volume, attack, hold) => {
    const n = ctx.createGain();
    n.gain.setValueAtTime(0.0001, t);
    n.gain.linearRampToValueAtTime(volume, t + attack);
    if (hold) {
      n.gain.setValueAtTime(volume, t + length - 0.04);
      n.gain.linearRampToValueAtTime(0.0001, t + length);
    } else n.gain.exponentialRampToValueAtTime(0.0001, t + length);
    n.connect(out);
    return n;
  };
  const lowpass = (frequency, q = 1) => {
    const n = ctx.createBiquadFilter();
    n.type = 'lowpass';
    n.frequency.value = frequency;
    n.Q.value = q;
    return n;
  };
  const oscillator = (type, t, length) => {
    const n = ctx.createOscillator();
    n.type = type;
    n.start(t);
    n.stop(t + length + 0.02);
    return n;
  };
  const noise = (at, length, volume, type, frequency) => {
    const t = start + at;
    const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    source.buffer = buffer;
    filter.type = type;
    filter.Q.value = 0.8;
    filter.frequency.value = frequency;
    source.connect(filter).connect(envelope(t, length, volume, 0.003));
    source.start(t);
  };
  const kick = (at, volume) => {
    const t = start + at;
    const o = oscillator('sine', t, 0.32);
    o.frequency.setValueAtTime(170, t);
    o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    o.connect(envelope(t, 0.32, volume, 0.005));
    noise(at, 0.03, volume * 0.4, 'highpass', 1500);
  };
  const crash = (at, volume) => noise(at, 1.3, volume, 'highpass', 4500);
  const horn = (notes, at, length, volume) => notes.forEach((f) => {
    const t = start + at;
    [[0.94, 1, 1, 3800], [1.006, 1.006, 0.7, 3000]].forEach(([from, to, level, cutoff]) => {
      const o = oscillator('sawtooth', t, length);
      o.frequency.setValueAtTime(f * from, t);
      o.frequency.exponentialRampToValueAtTime(f * to, t + 0.05);
      o.connect(lowpass(cutoff)).connect(envelope(t, length, volume * level, 0.015, true));
    });
  });
  const brass = (notes, at, length, volume, { bright = 4200, wah } = {}) => notes.forEach((f) => {
    const t = start + at;
    const filter = lowpass(500, wah ? 7 : 1.2);
    if (wah) {
      filter.frequency.setValueAtTime(420, t);
      filter.frequency.exponentialRampToValueAtTime(wah, t + length * 0.4);
      filter.frequency.exponentialRampToValueAtTime(420, t + length);
    } else {
      filter.frequency.setValueAtTime(500, t);
      filter.frequency.exponentialRampToValueAtTime(bright, t + 0.05);
      filter.frequency.exponentialRampToValueAtTime(bright * 0.55, t + length);
    }
    [0.996, 1.005].forEach((detune) => {
      const o = oscillator('sawtooth', t, length);
      o.frequency.setValueAtTime(f * detune * 0.95, t);
      o.frequency.exponentialRampToValueAtTime(f * detune, t + 0.045);
      o.connect(filter);
    });
    filter.connect(envelope(t, length, volume, 0.018, true));
  });
  const buzzer = (f, at, length, volume) => {
    const t = start + at;
    const shaper = ctx.createWaveShaper();
    shaper.curve = Float32Array.from({ length: 1025 }, (_, i) => Math.tanh((i / 512 - 1) * 1.5));
    const level = ctx.createGain();
    level.gain.value = 0.8;
    const o = oscillator('sawtooth', t, length);
    o.frequency.value = f;
    o.connect(level).connect(shaper).connect(lowpass(2600)).connect(envelope(t, length, volume, 0.006, true));
  };
  return { kick, crash, horn, brass, buzzer };
}

const SOUNDS = {
  buzz: ({ buzzer }) => buzzer(110, 0, 0.2, 0.5),
  // Climbs two semitones for every correct answer in a row.
  correct: ({ brass }, streak = 0) => {
    const up = 2 ** (Math.min(streak * 2, 12) / 12);
    [523, 659, 784].forEach((f, i) => brass([f * up], i * 0.075, i === 2 ? 0.26 : 0.07, 0.4, { bright: 5000 }));
  },
  skip: ({ brass }) => brass([311], 0, 0.28, 0.45, { wah: 2200 }),
  count: ({ horn, kick }) => {
    [1, 1.122, 1.26].forEach((up, at) => { horn([196 * up, 294 * up], at, 0.16, 0.2); kick(at, 0.5); });
    horn([294, 370, 440, 587], 3, 0.6, 0.16);
    kick(3, 0.8);
  },
  last: ({ brass, kick }, hit = 0) => {
    const up = [1, 1.122, 1.26][hit];
    brass([294 * up, 440 * up], 0, 0.2, 0.25);
    kick(0, 0.4);
  },
  time: ({ brass, kick }) => { brass([196, 392, 494, 587], 0, 0.6, 0.18); kick(0, 0.6); },
  win: ({ horn, crash }) => {
    [[0, 0.14, [392]], [0.17, 0.14, [392]], [0.34, 0.14, [392]], [0.51, 0.4, [523, 330]], [0.95, 0.24, [440, 349]], [1.23, 1.1, [523, 392, 659]]]
      .forEach(([at, length, notes]) => horn(notes, at, length, 0.2));
    crash(1.23, 0.25);
  },
};

export function play(name, detail) {
  try {
    const { currentTime } = audio();
    const bus = ctx.createGain();
    bus.gain.value = VOLUME[name];
    bus.connect(ctx.destination);
    live = [...live.slice(-6), bus];
    SOUNDS[name](instruments(bus, currentTime + 0.01), detail);
  } catch { /* A phone without sound can still play the game. */ }
}

export function hush() {
  live.forEach((bus) => bus.disconnect());
  live = [];
}

// Gives the sound back to the phone. Otherwise an iPhone shows the game as a music player on its lock screen.
export function release() {
  hush();
  if (ctx && ctx.state === 'running') ctx.suspend().catch(() => {});
  if (navigator.audioSession) navigator.audioSession.type = 'auto';
}
