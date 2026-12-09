/* =========================================================
   SOUND — background music + sound effects, all made in the
   browser with the Web Audio API (no audio files needed).

   ✏️ Want your own song instead? Put the file in the folder
   (for example Audio/our-song.mp3) and write its path here:
   ========================================================= */
const MUSIC_FILE = "";

const AUDIO = { ctx: null, master: null, music: null, sfx: null, muted: false, mood: "sweet", next: 0, step: 0, timer: null, el: null };

function audioInit() {
  if (AUDIO.ctx) { if (AUDIO.ctx.state === "suspended") AUDIO.ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  const a = (AUDIO.ctx = new AC());
  AUDIO.master = a.createGain();
  AUDIO.master.gain.value = AUDIO.muted ? 0 : 1;
  AUDIO.master.connect(a.destination);
  AUDIO.sfx = a.createGain(); AUDIO.sfx.gain.value = 0.55; AUDIO.sfx.connect(AUDIO.master);
  AUDIO.music = a.createGain(); AUDIO.music.gain.value = 0.32;
  // a little echo makes the music box sound warmer
  const delay = a.createDelay(); delay.delayTime.value = 0.28;
  const fb = a.createGain(); fb.gain.value = 0.25;
  AUDIO.music.connect(AUDIO.master); AUDIO.music.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(AUDIO.master);

  if (MUSIC_FILE) {
    AUDIO.el = new Audio(MUSIC_FILE);
    AUDIO.el.loop = true; AUDIO.el.volume = 0.5;
    a.createMediaElementSource(AUDIO.el).connect(AUDIO.master);
    AUDIO.el.play().catch(() => {});
  } else {
    AUDIO.next = a.currentTime + 0.1;
    AUDIO.timer = setInterval(scheduleMusic, 100);
  }
}

/* ---------- the music box ---------- */
const NOTE = (m) => 440 * Math.pow(2, (m - 69) / 12);
const MOODS = {
  // chords as MIDI notes; 8 steps (eighth notes) per chord
  sweet: { bpm: 84,  chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]], pattern: [0, 1, 2, 1, 3, 2, 1, 2], bass: [0] },
  sad:   { bpm: 64,  chords: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], pattern: [0, -1, 2, -1, 1, -1, 2, -1], bass: [0] },
  fun:   { bpm: 124, chords: [[60, 64, 67], [65, 69, 72], [67, 71, 74], [65, 69, 72]], pattern: [0, 2, 1, 2, 3, 2, 1, 0], bass: [0, 2, 4, 6] },
};
function scheduleMusic() {
  const a = AUDIO.ctx;
  if (!a || a.state !== "running") return;
  while (AUDIO.next < a.currentTime + 0.35) {
    const m = MOODS[AUDIO.mood] || MOODS.sweet;
    const stepLen = 60 / m.bpm / 2;
    const chord = m.chords[Math.floor(AUDIO.step / 8) % m.chords.length];
    const s = AUDIO.step % 8, idx = m.pattern[s];
    if (idx >= 0) {
      const note = idx === 3 ? chord[0] + 12 : chord[idx];
      musicNote(NOTE(note + 12), AUDIO.next, AUDIO.mood === "sad" ? 1.8 : 1.2, 0.16);
    }
    if (m.bass.includes(s)) musicNote(NOTE(chord[0] - 12), AUDIO.next, 1.4, 0.12, "sine");
    AUDIO.next += stepLen;
    AUDIO.step++;
  }
}
function musicNote(freq, when, dur, vol, type = "triangle") {
  const a = AUDIO.ctx, o = a.createOscillator(), o2 = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = freq;
  o2.type = "sine"; o2.frequency.value = freq * 2;
  const g2 = a.createGain(); g2.gain.value = 0.25;
  g.gain.setValueAtTime(0, when);
  g.gain.linearRampToValueAtTime(vol, when + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0008, when + dur);
  o.connect(g); o2.connect(g2); g2.connect(g); g.connect(AUDIO.music);
  o.start(when); o2.start(when); o.stop(when + dur + 0.05); o2.stop(when + dur + 0.05);
}
function audioMood(mood) {
  if (AUDIO.mood === mood) return;
  AUDIO.mood = mood;
  AUDIO.step = Math.ceil(AUDIO.step / 8) * 8;   // start the new mood on a fresh chord
}

/* ---------- sound effects ---------- */
function tone(freq, dur, { type = "sine", vol = 0.3, at = 0, to = null } = {}) {
  const a = AUDIO.ctx; if (!a) return;
  const t = a.currentTime + at, o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  o.connect(g); g.connect(AUDIO.sfx); o.start(t); o.stop(t + dur + 0.05);
}
let noiseBuf = null;
function noise(dur, { vol = 0.3, at = 0, filter = "lowpass", freq = 1200, to = null, fadeIn = 0.005 } = {}) {
  const a = AUDIO.ctx; if (!a) return;
  if (!noiseBuf) {
    noiseBuf = a.createBuffer(1, a.sampleRate * 2, a.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const t = a.currentTime + at, src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  src.buffer = noiseBuf; src.loop = true;
  f.type = filter; f.frequency.setValueAtTime(freq, t);
  if (to) f.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + fadeIn);
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  src.connect(f); f.connect(g); g.connect(AUDIO.sfx); src.start(t); src.stop(t + dur + 0.05);
}
const SFX = {
  msgMe()   { tone(880, 0.14, { vol: 0.25 }); tone(1320, 0.22, { vol: 0.22, at: 0.07 }); },
  msgThem() { tone(660, 0.14, { vol: 0.25 }); tone(990, 0.24, { vol: 0.22, at: 0.07 }); },
  key()     { noise(0.035, { vol: 0.12, filter: "highpass", freq: 2500 }); },
  pop()     { tone(500, 0.14, { vol: 0.2, to: 1100 }); },
  tap()     { tone(540, 0.07, { type: "triangle", vol: 0.12 }); },
  whoosh()  { noise(0.6, { vol: 0.22, filter: "bandpass", freq: 300, to: 2400, fadeIn: 0.25 }); },
  buzz()    { tone(150, 0.16, { type: "sawtooth", vol: 0.07 }); tone(150, 0.16, { type: "sawtooth", vol: 0.07, at: 0.22 }); },
  beep()    { tone(1046, 0.12, { type: "square", vol: 0.06 }); },
  shutter() { noise(0.06, { vol: 0.45, filter: "highpass", freq: 1800 }); noise(0.1, { vol: 0.3, filter: "highpass", freq: 1200, at: 0.08 }); },
  shot()    { tone(900, 0.16, { type: "square", vol: 0.08, to: 120 }); noise(0.12, { vol: 0.22, freq: 1500 }); },
  groan()   { tone(120, 0.5, { type: "sawtooth", vol: 0.05, to: 80 }); },
  yay()     { [72, 76, 79, 84].forEach((n, i) => tone(NOTE(n), 0.35, { type: "triangle", vol: 0.18, at: i * 0.09 })); },
  chime()   { tone(1568, 1.2, { vol: 0.12 }); tone(2093, 1.4, { vol: 0.1, at: 0.12 }); },
  door()    { noise(0.18, { vol: 0.35, freq: 600 }); tone(110, 0.2, { vol: 0.18, at: 0.05 }); },
  step()    { noise(0.06, { vol: 0.22, freq: 380 }); },
  bus()     { noise(2.6, { vol: 0.35, freq: 160, fadeIn: 0.6 }); tone(55, 2.6, { type: "sawtooth", vol: 0.04 }); },
  ring()    { for (let i = 0; i < 3; i++) { tone(784, 0.18, { vol: 0.14, at: i * 0.55 }); tone(988, 0.22, { vol: 0.14, at: i * 0.55 + 0.18 }); } },
  crack()   { noise(0.25, { vol: 0.4, filter: "highpass", freq: 900 }); tone(300, 0.6, { type: "triangle", vol: 0.12, to: 90, at: 0.05 }); },
  mend()    { [60, 64, 67, 72, 76].forEach((n, i) => tone(NOTE(n + 12), 0.6, { vol: 0.12, at: i * 0.12 })); },
  rain()    { noise(7, { vol: 0.12, filter: "bandpass", freq: 2500, fadeIn: 1 }); },
  jump()    { tone(320, 0.16, { type: "square", vol: 0.06, to: 760 }); },
  blow()    { noise(0.7, { vol: 0.3, filter: "bandpass", freq: 900, to: 400, fadeIn: 0.1 }); },
};
// play a sound effect (quietly does nothing before the first tap or while muted)
function sfx(name) { if (AUDIO.ctx && !AUDIO.muted && SFX[name]) SFX[name](); }

/* ---------- the speaker button ---------- */
function setMuted(m) {
  AUDIO.muted = m;
  localStorage.setItem("ourhome-muted", m ? "1" : "0");
  if (AUDIO.master) AUDIO.master.gain.value = m ? 0 : 1;
  if (AUDIO.el) AUDIO.el.muted = m;
  document.getElementById("soundBtn").classList.toggle("muted", m);
}
AUDIO.muted = localStorage.getItem("ourhome-muted") === "1";
document.getElementById("soundBtn").addEventListener("click", (e) => {
  e.stopPropagation();
  audioInit();
  setMuted(!AUDIO.muted);
});
setMuted(AUDIO.muted);
// browsers only allow sound after the first tap/click
addEventListener("pointerdown", audioInit, { once: true });
addEventListener("touchend", audioInit, { once: true });
addEventListener("click", audioInit, { once: true });
document.addEventListener("visibilitychange", () => {
  if (!AUDIO.ctx) return;
  if (document.hidden) AUDIO.ctx.suspend(); else AUDIO.ctx.resume();
});
