/* Procedural audio: ambient music + sound cues, all synthesised with the Web Audio API.
   No audio files are required. Everything starts on the first user gesture. */
window.TAB = window.TAB || {};

TAB.audio = (function () {
  let ctx = null, master, musicBus, sfxBus, convolver, wetMusic, wetSfx;
  let musicPlaying = false, muted = false;
  let timers = [], musicNodes = [];
  const ambient = {};
  const state = { musicVol: 0.55, sfxVol: 0.9 };

  /* ---------- helpers ---------- */
  function now() { return ctx.currentTime; }
  function gainNode(v) { const g = ctx.createGain(); g.gain.value = v; return g; }
  function osc(type, freq) { const o = ctx.createOscillator(); o.type = type; o.frequency.value = freq; return o; }
  function later(fn, ms) { const id = setTimeout(fn, ms); timers.push(id); return id; }
  function rand(a, b) { return a + Math.random() * (b - a); }

  function noiseBuffer(seconds) {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  function makeReverb(seconds, decay) {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
    }
    const conv = ctx.createConvolver();
    conv.buffer = buf;
    return conv;
  }

  /* ---------- init on user gesture ---------- */
  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();

    master = gainNode(1);
    master.connect(ctx.destination);

    convolver = makeReverb(3.2, 2.2);
    convolver.connect(master);

    musicBus = gainNode(state.musicVol);
    musicBus.connect(master);
    wetMusic = gainNode(0.55);
    musicBus.connect(wetMusic);
    wetMusic.connect(convolver);

    sfxBus = gainNode(state.sfxVol);
    sfxBus.connect(master);
    wetSfx = gainNode(0.35);
    sfxBus.connect(wetSfx);
    wetSfx.connect(convolver);

    setupAmbient();

    document.addEventListener('visibilitychange', () => {
      if (!ctx) return;
      if (document.hidden) ctx.suspend(); else ctx.resume();
    });
  }

  /* ---------- ambient positional loops (fire at the altar, water at the basin) ---------- */
  function setupAmbient() {
    const buf = noiseBuffer(3);

    // fire: low rumble + crackles
    {
      const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700;
      const g = gainNode(0);
      src.connect(lp); lp.connect(g); g.connect(sfxBus);
      src.start();

      const src2 = ctx.createBufferSource(); src2.buffer = buf; src2.loop = true;
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 2600;
      const crackle = gainNode(0);
      src2.connect(hp); hp.connect(crackle); crackle.connect(g);
      src2.start();
      ambient.fire = { gain: g, crackle, level: 0 };

      const tick = () => {
        if (ambient.fire.level > 0.01 && Math.random() < 0.55) {
          const t = now();
          crackle.gain.cancelScheduledValues(t);
          crackle.gain.setValueAtTime(0, t);
          crackle.gain.linearRampToValueAtTime(rand(0.4, 1.4), t + 0.004);
          crackle.gain.exponentialRampToValueAtTime(0.001, t + rand(0.03, 0.09));
        }
        setTimeout(tick, rand(60, 220));
      };
      tick();
    }

    // water: gentle band-passed noise with a wandering centre frequency
    {
      const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1500; bp.Q.value = 0.9;
      const lfo = osc('sine', 0.27);
      const lfoG = gainNode(400);
      lfo.connect(lfoG); lfoG.connect(bp.frequency); lfo.start();
      const g = gainNode(0);
      src.connect(bp); bp.connect(g); g.connect(sfxBus);
      src.start();
      ambient.water = { gain: g, level: 0 };
    }
  }

  function setProximity(name, level) {
    if (!ctx || !ambient[name]) return;
    const a = ambient[name];
    a.level = level;
    const max = name === 'fire' ? 0.22 : 0.10;
    a.gain.gain.setTargetAtTime(level * max, now(), 0.25);
  }

  /* ---------- music ---------- */
  // D Phrygian-dominant ("Freygish") scale gives an ancient Near-Eastern colour.
  const SCALE = [293.66, 311.13, 369.99, 392.0, 440.0, 466.16, 523.25, 587.33, 622.25, 739.99];
  const CHORDS = [
    [146.83, 185.0, 220.0],            // D  F# A
    [155.56, 196.0, 233.08],           // Eb G  Bb
    [196.0, 233.08, 293.66],           // G  Bb D
    [146.83, 185.0, 220.0],            // D  F# A
    [130.81, 155.56, 196.0, 233.08],   // C  Eb G Bb
    [146.83, 185.0, 220.0, 261.63]     // D  F# A C
  ];
  let chordIndex = 0, melodyIndex = 3;

  function drone() {
    const g = gainNode(0);
    g.connect(musicBus);
    g.gain.linearRampToValueAtTime(1, now() + 6);

    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 320; lp.Q.value = 0.7;
    const lfo = osc('sine', 0.07); const lfoG = gainNode(140);
    lfo.connect(lfoG); lfoG.connect(lp.frequency); lfo.start();
    lp.connect(g);

    const o1 = osc('sawtooth', 73.42); const g1 = gainNode(0.035); o1.connect(g1); g1.connect(lp); o1.start();
    const o2 = osc('sine', 146.83); const g2 = gainNode(0.028); o2.connect(g2); g2.connect(g); o2.start();
    const o3 = osc('triangle', 110.0); o3.detune.value = 5; const g3 = gainNode(0.02); o3.connect(g3); g3.connect(lp); o3.start();
    musicNodes.push(o1, o2, o3, lfo, g);
  }

  function padChord(freqs, dur) {
    const t = now();
    freqs.forEach((f, i) => {
      [-6, 6].forEach(det => {
        const o = osc('triangle', f);
        o.detune.value = det;
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
        const g = gainNode(0);
        o.connect(lp); lp.connect(g); g.connect(musicBus);
        const vol = 0.028 / Math.sqrt(freqs.length / 3);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(vol, t + 3.5 + i * 0.4);
        g.gain.setValueAtTime(vol, t + dur - 3.5);
        g.gain.linearRampToValueAtTime(0, t + dur);
        o.start(t); o.stop(t + dur + 0.1);
      });
    });
  }

  function scheduleChords() {
    const dur = 13;
    const step = () => {
      if (!musicPlaying) return;
      padChord(CHORDS[chordIndex % CHORDS.length], dur);
      chordIndex++;
      later(step, (dur - 3) * 1000);
    };
    step();
  }

  function fluteNote(freq, len, vol, t0) {
    const t = t0 || now();
    const o = osc('sine', freq);
    const o2 = osc('triangle', freq);
    const g2 = gainNode(0.25);
    const vib = osc('sine', 5.2); const vibG = gainNode(freq * 0.006);
    vib.connect(vibG); vibG.connect(o.frequency); vibG.connect(o2.frequency); vib.start(t);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200;
    const g = gainNode(0);
    o.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(musicBus);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.22);
    g.gain.setValueAtTime(vol, t + len);
    g.gain.linearRampToValueAtTime(0, t + len + 1.4);
    o.start(t); o2.start(t);
    o.stop(t + len + 1.6); o2.stop(t + len + 1.6); vib.stop(t + len + 1.6);
  }

  function scheduleMelody() {
    const step = () => {
      if (!musicPlaying) return;
      if (Math.random() > 0.28) {
        const r = Math.random();
        let move = r < 0.35 ? -1 : r < 0.7 ? 1 : r < 0.82 ? -2 : r < 0.94 ? 2 : 0;
        melodyIndex = Math.min(SCALE.length - 1, Math.max(0, melodyIndex + move));
        // pull gently back toward the tonic region
        if (melodyIndex > 7 && Math.random() < 0.5) melodyIndex -= 2;
        const f = SCALE[melodyIndex];
        const len = rand(0.7, 1.9);
        if (Math.random() < 0.3 && melodyIndex > 0) {
          fluteNote(SCALE[melodyIndex - 1], 0.12, 0.035, now());
          fluteNote(f, len, 0.05, now() + 0.16);
        } else {
          fluteNote(f, len, 0.05);
        }
      }
      later(step, rand(2200, 5200));
    };
    later(step, 5000);
  }

  function startMusic() {
    if (!ctx || musicPlaying) return;
    musicPlaying = true;
    drone();
    scheduleChords();
    scheduleMelody();
  }

  function stopMusic() {
    musicPlaying = false;
    timers.forEach(clearTimeout); timers = [];
    const t = ctx ? now() : 0;
    musicNodes.forEach(n => {
      try {
        if (n.gain) { n.gain.cancelScheduledValues(t); n.gain.linearRampToValueAtTime(0, t + 1.5); }
        else if (n.stop) n.stop(t + 1.6);
      } catch (e) { /* ignore */ }
    });
    musicNodes = [];
  }

  /* ---------- cues ---------- */
  function chime() {
    if (!ctx) return;
    const t = now();
    [880, 1320].forEach((f, i) => {
      const car = osc('sine', f);
      const mod = osc('sine', f * 1.41);
      const modG = gainNode(f * 0.9);
      mod.connect(modG); modG.connect(car.frequency);
      const g = gainNode(0);
      car.connect(g); g.connect(sfxBus);
      const t0 = t + i * 0.09;
      g.gain.setValueAtTime(0, t0);
      g.gain.linearRampToValueAtTime(0.16 / (i + 1), t0 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0005, t0 + 1.8);
      modG.gain.setValueAtTime(f * 0.9, t0);
      modG.gain.exponentialRampToValueAtTime(1, t0 + 1.2);
      car.start(t0); mod.start(t0); car.stop(t0 + 2); mod.stop(t0 + 2);
    });
  }

  function whoosh() {
    if (!ctx) return;
    const t = now();
    const src = ctx.createBufferSource(); src.buffer = noiseBuffer(1.2);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.2;
    bp.frequency.setValueAtTime(180, t);
    bp.frequency.exponentialRampToValueAtTime(1400, t + 0.45);
    bp.frequency.exponentialRampToValueAtTime(220, t + 1.0);
    const g = gainNode(0);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.12, t + 0.35);
    g.gain.linearRampToValueAtTime(0, t + 1.05);
    src.connect(bp); bp.connect(g); g.connect(sfxBus);
    src.start(t); src.stop(t + 1.1);
  }

  function sacred() {
    if (!ctx) return;
    const t = now();
    // low swell
    [55, 110].forEach((f, i) => {
      const o = osc('sine', f);
      const g = gainNode(0);
      o.connect(g); g.connect(sfxBus);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.16 / (i + 1), t + 2.2);
      g.gain.linearRampToValueAtTime(0, t + 6);
      o.start(t); o.stop(t + 6.1);
    });
    // high shimmer
    [1760, 2637, 3520, 4400].forEach((f, i) => {
      const o = osc('sine', f);
      const g = gainNode(0);
      const lfo = osc('sine', rand(0.4, 1.1)); const lfoG = gainNode(0.012);
      lfo.connect(lfoG); lfoG.connect(g.gain);
      o.connect(g); g.connect(wetSfx);
      g.gain.setValueAtTime(0, t + 0.5 + i * 0.3);
      g.gain.linearRampToValueAtTime(0.02, t + 2 + i * 0.3);
      g.gain.linearRampToValueAtTime(0, t + 6.5);
      o.start(t); lfo.start(t); o.stop(t + 6.6); lfo.stop(t + 6.6);
    });
  }

  function shofar() {
    if (!ctx) return;
    const t = now();
    const o = osc('sawtooth', 233);
    const o2 = osc('square', 233); const g2 = gainNode(0.25);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 650; bp.Q.value = 2.5;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400;
    const g = gainNode(0);
    const vib = osc('sine', 6); const vibG = gainNode(3);
    vib.connect(vibG); vibG.connect(o.frequency); vibG.connect(o2.frequency);
    o.connect(bp); o2.connect(g2); g2.connect(bp); bp.connect(lp); lp.connect(g); g.connect(sfxBus);
    // tekiah: low note, leap up, hold, fall away
    o.frequency.setValueAtTime(233, t); o2.frequency.setValueAtTime(233, t);
    o.frequency.setValueAtTime(233, t + 0.7); o2.frequency.setValueAtTime(233, t + 0.7);
    o.frequency.exponentialRampToValueAtTime(349, t + 0.85); o2.frequency.exponentialRampToValueAtTime(349, t + 0.85);
    o.frequency.setValueAtTime(349, t + 2.1); o2.frequency.setValueAtTime(349, t + 2.1);
    o.frequency.exponentialRampToValueAtTime(300, t + 2.5); o2.frequency.exponentialRampToValueAtTime(300, t + 2.5);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.14, t + 0.12);
    g.gain.setValueAtTime(0.14, t + 2.1);
    g.gain.linearRampToValueAtTime(0, t + 2.55);
    o.start(t); o2.start(t); vib.start(t);
    o.stop(t + 2.6); o2.stop(t + 2.6); vib.stop(t + 2.6);
  }

  function tear() {
    if (!ctx) return;
    const t = now();
    const src = ctx.createBufferSource(); src.buffer = noiseBuffer(1.5);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 0.8;
    bp.frequency.setValueAtTime(3200, t);
    bp.frequency.exponentialRampToValueAtTime(500, t + 1.1);
    const g = gainNode(0);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.3, t + 0.05);
    g.gain.linearRampToValueAtTime(0.18, t + 0.6);
    g.gain.linearRampToValueAtTime(0, t + 1.25);
    src.connect(bp); bp.connect(g); g.connect(sfxBus);
    src.start(t); src.stop(t + 1.3);
    // low thud
    const o = osc('sine', 60); const og = gainNode(0);
    o.frequency.exponentialRampToValueAtTime(30, t + 0.6);
    o.connect(og); og.connect(sfxBus);
    og.gain.setValueAtTime(0.35, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
    o.start(t); o.stop(t + 1);
    // then light: a rising major shimmer
    later(() => sacred(), 900);
  }

  function water() {
    if (!ctx) return;
    chime();
    const t = now();
    for (let i = 0; i < 4; i++) {
      const o = osc('sine', rand(900, 1600));
      const g = gainNode(0);
      o.connect(g); g.connect(wetSfx);
      const t0 = t + 0.1 + i * 0.13;
      o.frequency.exponentialRampToValueAtTime(o.frequency.value * 1.6, t0 + 0.12);
      g.gain.setValueAtTime(0, t0);
      g.gain.linearRampToValueAtTime(0.05, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0005, t0 + 0.35);
      o.start(t0); o.stop(t0 + 0.4);
    }
  }

  function click() {
    if (!ctx) return;
    const t = now();
    const src = ctx.createBufferSource(); src.buffer = noiseBuffer(0.05);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = 2;
    const g = gainNode(0.06);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
    src.connect(bp); bp.connect(g); g.connect(sfxBus);
    src.start(t);
  }

  const cues = { chime, whoosh, sacred, shofar, tear, water, click };

  function cue(name) {
    if (!ctx || muted) return;
    const fn = cues[name];
    if (fn) fn();
  }

  /* ---------- volume / mute ---------- */
  function setMuted(m) {
    muted = m;
    if (!ctx) return;
    master.gain.setTargetAtTime(m ? 0 : 1, now(), 0.1);
  }
  function setMusicVolume(v) {
    state.musicVol = v;
    if (ctx) musicBus.gain.setTargetAtTime(v, now(), 0.1);
  }
  function isMuted() { return muted; }
  function ready() { return !!ctx; }

  return { init, startMusic, stopMusic, cue, setProximity, setMuted, isMuted, setMusicVolume, ready, state };
})();
