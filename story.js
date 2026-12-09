/* =========================================================
   STORY ENGINE — plays the scenes one by one, like a movie.
   Tap while a scene plays → it jumps to the end of the scene.
   Tap when it's finished (pulsing heart) → next scene.
   Scenes are added with addScene() in scenes1.js / scenes2.js.
   ========================================================= */
const storyLayer = document.getElementById("storyLayer");

/* ✏️ The surprise (cake scene) unlocks on this date. Before it, the story
   stops at "To be continued…". Add ?unlock=1 to the address to preview it. */
const UNLOCK_DATE = new Date(2026, 11, 25);          // December 25, 2026 (months count from 0)
const isUnlocked = () => new Date() >= UNLOCK_DATE || /[?&]unlock=1/.test(location.search);
const SEEN_KEY = "ourhome-seen";                     // remembers she already watched the story
if (/[?&]fresh=1/.test(location.search)) localStorage.removeItem(SEEN_KEY);
const STORY = [];
function addScene(scene) { STORY.push(scene); }

let sceneIdx = -1, sceneSteps = [], nextStep = 0, timers = [], anims = [];
let sceneDone = false, switching = false, camTarget = [800, 450, 1];

/* ---------- camera ----------
   cam(cx, cy, zoom): look at (cx, cy). zoom 1 = the whole 1600×900 scene
   (on a tall phone screen, the sides are cropped around (cx, cy)). */
function camRect(cx, cy, zoom = 1) {
  const ar = aspect();
  let w;
  if (ar >= 16 / 9) w = Math.max(1600, 900 * ar) / zoom;   // wide screens / phones sideways: always the full height
  else if (ar >= 1) w = (900 * ar) / zoom;         // a bit less wide (tablets): crop the sides slightly
  else w = (1600 / zoom) * (zoom > 1.6 ? 0.62 : 1); // phone held upright: show the whole frame with black bars
  const h = w / ar;
  return { x: cx - w / 2, y: cy - h / 2, w, h };
}
function storyRefit() {
  cancelAnimationFrame(zoomAnim);
  view = camRect(...camTarget);
  setView(view);
}

/* ---------- what each scene can use ---------- */
const ctx = {
  instant: false,
  root: null,
  add(html, attrs = {}, parent = ctx.root) {
    const g = document.createElementNS(NS, "g");
    for (const k in attrs) g.setAttribute(k, attrs[k]);
    g.innerHTML = html;
    parent.appendChild(g);
    return g;
  },
  // a "shot" is one camera set-up; only one is visible at a time
  shot(name, html = "") { return ctx.add(html, { class: "shot", "data-shot": name, style: "display:none" }); },
  show(name) {
    ctx.root.querySelectorAll(".shot").forEach((s) => { s.style.display = s.dataset.shot === name ? "" : "none"; });
  },
  cam(cx, cy, zoom = 1, dur = 0) {
    camTarget = [cx, cy, zoom];
    if (ctx.instant || !dur) { storyRefit(); return; }
    animateView(camRect(cx, cy, zoom), dur);
  },
  anim(el, frames, opts = {}) {
    if (!el) return null;
    const a = el.animate(frames, { fill: "forwards", easing: "ease-in-out", ...opts });
    anims.push(a);
    if (ctx.instant) a.finish();
    return a;
  },
  // typewriter: writes text into a <text> element
  type(el, text, msPerChar = 70) {
    if (ctx.instant) { el.textContent = text; return; }
    let i = 0;
    const tick = () => { el.textContent = text.slice(0, ++i); sfx("key"); if (i < text.length) timers.push(setTimeout(tick, msPerChar)); };
    tick();
  },
  burst(x, y, n = 10) { if (!ctx.instant) burst(x, y, n); },
  sfx(name) { if (!ctx.instant) sfx(name); },
  hide(el) { if (el) el.style.display = "none"; },
  unhide(el) { if (el) el.style.display = ""; },
};

/* ---------- playing scenes ---------- */
function clearScene() {
  timers.forEach(clearTimeout); timers = [];
  anims.forEach((a) => a.cancel()); anims = [];
  storyLayer.innerHTML = "";
}

function playScene(i) {
  clearScene();
  sceneIdx = i;
  const sc = STORY[i];
  sceneDone = false;
  setTapHint(false);
  // story scenes hide the rooms; "room" scenes show one of the rooms
  for (const k in ROOM_LAYERS) ROOM_LAYERS[k].classList.toggle("hidden", k !== sc.room);
  storyLayer.style.display = sc.room ? "none" : "";
  if (sc.room) currentRoom = sc.room;
  ctx.root = document.createElementNS(NS, "g");
  storyLayer.appendChild(ctx.root);
  ctx.instant = false;
  ctx.cam(800, 450, 1);
  audioMood(sc.mood || "sweet");
  sceneSteps = (sc.run(ctx) || []).sort((a, b) => a[0] - b[0]);
  nextStep = 0;
  sceneSteps.forEach((st, k) => timers.push(setTimeout(() => runSteps(k), st[0])));
  timers.push(setTimeout(finishScene, sc.end || 0));
}
function runSteps(upTo) {
  while (nextStep <= upTo && nextStep < sceneSteps.length) sceneSteps[nextStep++][1](ctx);
}
function finishScene() {
  if (sceneDone) return;
  sceneDone = true;
  const sc = STORY[sceneIdx];
  if (sc.auto) { goNext(); return; }   // this scene moves on by itself
  if (!sc.final) setTapHint(true);
}
// which scene comes next (scenes can be skipped, e.g. before the unlock date)
function nextIndex(from) {
  const sc = STORY[from];
  if (sc.next) return sc.next();
  let i = from + 1;
  while (i < STORY.length && STORY[i].skipIf && STORY[i].skipIf()) i++;
  return i;
}
function goNext() {
  const n = nextIndex(sceneIdx);
  if (n >= STORY.length) { endStory(); return; }
  switching = true;
  const fade = document.getElementById("fade");
  const alreadyDark = fade.style.opacity === "1";
  fade.style.transition = "";
  fade.style.opacity = 1;
  setTimeout(() => {
    const slow = STORY[n].fadeIn || 0;                // some scenes fade in slowly
    playScene(n);
    fade.style.transition = slow ? `opacity ${slow}ms ease` : "";
    fade.style.opacity = 0;
    setTimeout(() => { switching = false; fade.style.transition = ""; }, Math.max(350, slow));
  }, alreadyDark ? 60 : 380);
}
// jump to the end of the current scene
function skipScene() {
  timers.forEach(clearTimeout); timers = [];
  ctx.instant = true;
  anims.forEach((a) => { try { a.finish(); } catch (e) {} });
  runSteps(sceneSteps.length - 1);
  ctx.instant = false;
  if (STORY[sceneIdx].onSkip) STORY[sceneIdx].onSkip();
  finishScene();
}

function storyTap() {
  if (switching) return;
  audioInit();
  goLandscape();
  if (STORY[sceneIdx].final) return;              // "To be continued…" stays on screen
  sfx("tap");
  if (!sceneDone) { skipScene(); return; }
  goNext();
}

function setTapHint(on) { document.getElementById("tapHint").classList.toggle("show", on); }

// phones: on the first tap go full screen and turn sideways (works on Android; iPhone shows the rotate hint)
let triedLandscape = false;
function goLandscape() {
  if (triedLandscape || !matchMedia("(pointer: coarse)").matches) return;
  triedLandscape = true;
  const el = document.documentElement;
  const req = el.requestFullscreen || el.webkitRequestFullscreen;
  if (!req) return;
  Promise.resolve(req.call(el)).then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock("landscape")).catch(() => {});
}
document.getElementById("rotateHint").addEventListener("click", (e) => {
  e.stopPropagation();
  document.body.classList.add("rotate-ok");     // she chose to keep the phone upright
});

function startStory() {
  storyMode = true;
  document.body.classList.add("story");
  playScene(0);
}
// the story is over: free to explore the home
function endStory() {
  clearScene();
  storyMode = false;
  document.body.classList.remove("story");
  setTapHint(false);
  storyLayer.style.display = "none";
  home = computeHome();
  view = { ...home };
  setView(view);
}

/* =========================================================
   SHARED BUILDING BLOCKS for the scenes
   ========================================================= */
const S2 = (w = 2.4) => `stroke="${OL}" stroke-width="${w}" stroke-linejoin="round"`;

// place a person: x, y = where the feet are; s = size
const placed = (x, y, s, html, cls = "") => `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}">${html}</g></g>`;

/* ---------- a bedroom (flat, front view) with a bed in the middle ----------
   people sit in the bed at (800, 816) with person({sit:true}); call bedFront() after them. */
function bedroomBg({ time = "night", hers = false } = {}) {
  const night = time === "night";
  const wall = hers ? (night ? "#6b4d68" : "#f0c6d2") : (night ? "#3c5a73" : "#bcd6e6");
  const floor = night ? "#2a3343" : "#b98a62";
  const sky = night ? "url(#gGlass)" : "#9fd3f5";
  let h = `<rect x="-400" y="-200" width="2400" height="1300" fill="${wall}"/>
    <rect x="-400" y="760" width="2400" height="400" fill="${floor}"/>
    <rect x="-400" y="752" width="2400" height="10" fill="${night ? "#5b6b7e" : "#e9dcc6"}"/>
    <rect x="170" y="150" width="260" height="270" rx="6" fill="#e9edf0" ${S2()}/>
    <rect x="184" y="164" width="232" height="242" fill="${sky}"/>`;
  if (night) h += `<circle cx="360" cy="215" r="20" fill="#fff6d5"/><circle cx="368" cy="209" r="17" fill="#1a2547"/>
      <circle class="twinkle" cx="230" cy="200" r="2" fill="#fff"/><circle class="twinkle" cx="280" cy="260" r="1.6" fill="#fff" style="animation-delay:1s"/><circle class="twinkle" cx="330" cy="320" r="1.8" fill="#fff" style="animation-delay:2s"/>`;
  else h += `<circle cx="350" cy="230" r="30" fill="#ffd166"/><ellipse cx="250" cy="300" rx="44" ry="16" fill="#fff" opacity=".9"/>`;
  h += `<line x1="300" y1="164" x2="300" y2="406" stroke="#e9edf0" stroke-width="7"/><line x1="184" y1="285" x2="416" y2="285" stroke="#e9edf0" stroke-width="7"/>
    <path d="M150 140 L195 140 Q186 280 200 440 L150 440 Z" fill="${hers ? "#e88d9e" : "#8a8f99"}" ${S2(2)}/>
    <path d="M450 140 L405 140 Q414 280 400 440 L450 440 Z" fill="${hers ? "#e88d9e" : "#8a8f99"}" ${S2(2)}/>
    <line x1="140" y1="140" x2="460" y2="140" stroke="#5a3a22" stroke-width="8" stroke-linecap="round"/>`;
  // wall frame above the bed + nightstand with lamp
  h += `<rect x="740" y="250" width="120" height="90" fill="${hers ? "#fff1f5" : "#e9f1f5"}" stroke="#8b5a3c" stroke-width="8"/>
    <g transform="translate(800 296) scale(2)"><use href="#heart" fill="${hers ? "#e86a7f" : "#7fa6c9"}"/></g>
    <rect x="1130" y="620" width="120" height="140" rx="4" fill="#a0703f" ${S2()}/>
    <rect x="1142" y="640" width="96" height="40" rx="3" fill="#b07c48" ${S2(1.4)}/>
    <rect x="1186" y="572" width="8" height="48" fill="#c9a56b"/>
    <path d="M1158 572 L1222 572 L1210 528 L1170 528 Z" fill="#f6e3b4" ${S2(2)}/>`;
  if (night) h += `<circle cx="1190" cy="560" r="110" fill="url(#gWarm)" opacity=".9"/>`;
  // bed: headboard + mattress
  h += `<path d="M560 640 L560 452 Q560 428 584 428 L1016 428 Q1040 428 1040 452 L1040 640 Z" fill="${hers ? "#c97a93" : "#a0703f"}" ${S2(2.6)}/>
    <rect x="584" y="452" width="432" height="60" rx="10" fill="${hers ? "#d98ea5" : "#b07c48"}"/>
    <rect x="660" y="560" width="280" height="76" rx="34" fill="#fbfaf6" ${S2(2)}/><path d="M700 600 Q800 590 900 600" stroke="#ddd8cc" stroke-width="3" fill="none"/>`;
  return h;
}
function bedFront({ hers = false } = {}) {
  return `<path d="M530 690 Q800 660 1070 690 L1080 780 L520 780 Z" fill="${hers ? "#f6b8c8" : "#7f93b0"}" ${S2(2.6)}/>
    <path d="M560 700 Q800 676 1040 700" stroke="${hers ? "#fbd3de" : "#9aabc4"}" stroke-width="5" fill="none"/>
    <rect x="510" y="772" width="580" height="30" rx="8" fill="${hers ? "#c97a93" : "#8f6237"}" ${S2(2.4)}/>`;
}

/* ---------- a big phone with a chat app (fills the screen) ----------
   const chat = chatPhone(group, { mine: "him" | "her" })
   chat.typing("them") / chat.stopTyping() / chat.say("them"|"me", "text") /
   chat.typeIn("text") then chat.send() / chat.blank("them"|"me") */
let chatIds = 0;
function chatPhone(parent, { mine = "him" } = {}) {
  const id = "chat" + (++chatIds);
  const other = mine === "him" ? "girl" : "boy";
  ctx.add(`
    <defs><clipPath id="${id}clip"><rect x="604" y="150" width="392" height="612"/></clipPath>
      <linearGradient id="${id}hdr" x1="0" x2="1"><stop offset="0" stop-color="#7b5cff"/><stop offset="1" stop-color="#c65cff"/></linearGradient></defs>
    <rect x="586" y="36" width="428" height="828" rx="50" fill="#15171c" ${S2(3)}/>
    <rect x="604" y="56" width="392" height="788" rx="36" fill="#f6f2fc"/>
    <rect x="604" y="56" width="392" height="96" rx="36" fill="url(#${id}hdr)"/>
    <rect x="604" y="110" width="392" height="42" fill="url(#${id}hdr)"/>
    <rect x="752" y="62" width="96" height="16" rx="8" fill="#15171c"/>
    <path d="M630 110 L620 120 L630 130" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    <clipPath id="${id}av"><circle cx="672" cy="118" r="23"/></clipPath>
    <circle cx="672" cy="118" r="24" fill="#ffe4ec"/>
    <g clip-path="url(#${id}av)"><g transform="translate(672 128) scale(.7)">${hairBack(other)}${headOf(other, "smile")}</g></g>
    <circle cx="672" cy="118" r="24" fill="none" stroke="#fff" stroke-width="3"/>
    <rect x="708" y="104" width="110" height="12" rx="6" fill="#fff" opacity=".95"/>
    <rect x="708" y="124" width="64" height="9" rx="4.5" fill="#fff" opacity=".6"/>
    <circle cx="828" cy="110" r="5" fill="#7dffb0"/>
    <rect x="618" y="776" width="300" height="52" rx="26" fill="#fff" ${S2(1.6)}/>
    <circle cx="958" cy="802" r="26" fill="#8b5cff"/>
    <path d="M948 802 L970 802 M962 794 L970 802 L962 810" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, {}, parent);
  const clip = ctx.add("", { "clip-path": `url(#${id}clip)` }, parent);
  const list = ctx.add("", {}, clip);     // the messages (this moves up; the clip stays put)
  const input = ctx.add(`<text x="640" y="811" class="chat-input"></text><rect class="caret" x="640" y="788" width="2.5" height="30" fill="#8b5cff"/>`, {}, parent);
  const inputText = input.querySelector("text"), caret = input.querySelector(".caret");
  let y = 180, typingEl = null;

  function bubble(side, text, w) {
    const me = side === "me";
    const g = ctx.add("", {}, list);
    let width = w || 120, height = 60;
    if (text) {
      const t = document.createElementNS(NS, "text");
      t.setAttribute("class", me ? "chat-txt me" : "chat-txt");
      g.appendChild(t);
      // wrap the words so the bubble never gets wider than the screen
      const lines = [];
      let line = "";
      for (const word of text.split(" ")) {
        t.textContent = line ? line + " " + word : word;
        if (t.getComputedTextLength() > 270 && line) { lines.push(line); line = word; } else line = t.textContent;
      }
      lines.push(line);
      t.textContent = "";
      let widest = 0;
      lines.forEach((ln, i) => {
        const span = document.createElementNS(NS, "tspan");
        span.textContent = ln;
        t.appendChild(span);
        widest = Math.max(widest, span.getComputedTextLength());
        span.setAttribute("dy", i ? 36 : 0);
      });
      width = widest + 44;
      height = 24 + lines.length * 36;
      const tx = me ? 980 - width + 22 : 642;
      t.setAttribute("x", tx); t.setAttribute("y", y + 40);
      t.querySelectorAll("tspan").forEach((sp) => sp.setAttribute("x", tx));
    }
    const r = document.createElementNS(NS, "rect");
    Object.entries({ x: me ? 980 - width : 620, y, width, height, rx: 26, fill: me ? "#8b5cff" : "#ffffff", stroke: me ? "none" : "#e2dcef", "stroke-width": 2 })
      .forEach(([k, v]) => r.setAttribute(k, v));
    g.insertBefore(r, g.firstChild);
    if (!text) {   // a message without words (for the "all day long" montage)
      g.innerHTML += `<rect x="${(me ? 980 - width : 620) + 20}" y="${y + 18}" width="${width - 40}" height="9" rx="4.5" fill="${me ? "#c9b6ff" : "#ddd6ea"}"/>
                      <rect x="${(me ? 980 - width : 620) + 20}" y="${y + 34}" width="${(width - 40) * 0.6}" height="9" rx="4.5" fill="${me ? "#c9b6ff" : "#ddd6ea"}"/>`;
    }
    g.style.transformBox = "fill-box";
    g.style.transformOrigin = me ? "100% 100%" : "0% 100%";
    ctx.sfx(me ? "msgMe" : "msgThem");
    ctx.anim(g, [{ transform: "scale(.3)", opacity: 0 }, { transform: "scale(1.06)", opacity: 1, offset: .7 }, { transform: "scale(1)", opacity: 1 }], { duration: 380 });
    y += height + 16;
    // scroll up when the screen is full
    if (y > 700) ctx.anim(list, [{ transform: `translateY(${700 - y + height + 16}px)` }, { transform: `translateY(${700 - y}px)` }], { duration: 300 });
    return g;
  }
  return {
    say: (side, text) => { if (typingEl) { typingEl.remove(); typingEl = null; } return bubble(side, text); },
    blank: (side) => bubble(side, null, 140 + Math.random() * 120),
    typing(side) {
      if (typingEl) typingEl.remove();
      const me = side === "me", x0 = me ? 880 : 620;
      typingEl = ctx.add(`<rect x="${x0}" y="${y}" width="100" height="56" rx="26" fill="${me ? "#8b5cff" : "#fff"}" stroke="#e2dcef" stroke-width="2"/>
        <circle class="dot" cx="${x0 + 30}" cy="${y + 28}" r="7" fill="${me ? "#fff" : "#9a92b0"}"/>
        <circle class="dot" cx="${x0 + 50}" cy="${y + 28}" r="7" fill="${me ? "#fff" : "#9a92b0"}" style="animation-delay:.15s"/>
        <circle class="dot" cx="${x0 + 70}" cy="${y + 28}" r="7" fill="${me ? "#fff" : "#9a92b0"}" style="animation-delay:.3s"/>`, {}, list);
    },
    stopTyping() { if (typingEl) { typingEl.remove(); typingEl = null; } },
    typeIn(text, ms = 110) { caret.style.display = ""; ctx.type(inputText, text, ms); },
    send() { const t = inputText.textContent; inputText.textContent = ""; return bubble("me", t); },
  };
}

/* ---------- a big wall calendar (for the date jumps) ---------- */
function calendarCard(parent, monthIndex, year) {
  const names = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
  const first = new Date(year, monthIndex, 1).getDay(), total = new Date(year, monthIndex + 1, 0).getDate();
  let h = `<rect x="-400" y="-200" width="2400" height="1300" fill="#d9c3a5"/>
    <path d="M770 128 L800 100 L830 128" stroke="${OL}" stroke-width="3" fill="none"/><circle cx="800" cy="100" r="6" fill="#8a8f99"/>
    <rect x="540" y="128" width="520" height="640" rx="12" fill="#fffdf7" ${S2(3)}/>
    <rect x="540" y="128" width="520" height="44" rx="10" fill="#d9534f" ${S2(3)}/>
    <text x="800" y="236" text-anchor="middle" class="cal-big-month">${names[monthIndex]} ${year}</text>`;
  "SMTWTFS".split("").forEach((d, i) => { h += `<text x="${590 + i * 70}" y="290" text-anchor="middle" class="cal-big-wd">${d}</text>`; });
  const cell = {};
  for (let d = 1; d <= total; d++) {
    const i = first + d - 1, cx = 590 + (i % 7) * 70, cy = 350 + Math.floor(i / 7) * 70;
    cell[d] = [cx, cy];
    h += `<text x="${cx}" y="${cy}" text-anchor="middle" class="cal-big-day">${d}</text>`;
  }
  const g = ctx.add(h, {}, parent);
  return {
    g,
    // draws a red circle around a day (returns the circle so it can be animated)
    circle(day) {
      const [cx, cy] = cell[day];
      return ctx.add(`<ellipse cx="${cx}" cy="${cy - 12}" rx="30" ry="26" fill="none" stroke="#e05d6f" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>`, {}, parent).firstElementChild;
    },
    cell,
  };
}

/* ---------- the title: a pulsing heart ---------- */
addScene({
  name: "title",
  end: 0,
  // coming back on/after the unlock date: jump straight to the continuation
  next: () => (localStorage.getItem(SEEN_KEY) && isUnlocked() ? STORY.findIndex((s) => s.name === "my-room") : 1),
  run(c) {
    c.add(`<rect x="-400" y="-200" width="2400" height="1300" fill="#120d1c"/>
      <g transform="translate(800 440) scale(7)"><use href="#heart" class="pulse-soft" fill="#ff6b8b"/></g>`);
    for (let i = 0; i < 40; i++) c.add(`<circle class="twinkle" cx="${Math.random() * 1600}" cy="${Math.random() * 900}" r="${(Math.random() * 1.8 + .6).toFixed(1)}" fill="#fff" style="animation-delay:${(Math.random() * 3).toFixed(1)}s"/>`);
    return [];
  },
});

addEventListener("load", startStory);
