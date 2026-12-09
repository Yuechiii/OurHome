/* =========================================================
   LIVING ROOM — the couple watching a movie, seen from behind the couch.
   Uses the drawing helpers from script.js (poly, line, flat, L, R, stroke …).
   ========================================================= */
world = document.getElementById("livingWorld");
glows = document.getElementById("livingGlows");

/* ---------- room shell (warm, cozy) ---------- */
poly([[380,120,1],[1220,120,1],[1220,120,FAR],[380,120,FAR]], { fill: "#c7a585" });           // ceiling
poly([L(120,1),L(600,1),L(600,FAR),L(120,FAR)], { fill: "#b98f6c" });                        // left wall
poly([R(120,1),R(600,1),R(600,FAR),R(120,FAR)], { fill: "#a97f5d" });                        // right wall
poly([[380,600,1],[1220,600,1],[1220,600,FAR],[380,600,FAR]], { fill: "#6e4c33" });           // wood floor
for (let X = 440; X < 1220; X += 60) line([[X,600,1],[X,600,FAR]], { stroke: "#5c3f2a", "stroke-width": 2 });
el("rect", { x: 380, y: 120, width: 840, height: 480, fill: "#c89d78" });                    // back wall
poly([[380,588,1],[1220,588,1],[1220,600,1],[380,600,1]], { fill: "#efe2d0" });
poly([L(586,1),L(586,FAR),L(600,FAR),L(600,1)], { fill: "#e6d8c4" });
poly([R(586,1),R(586,FAR),R(600,FAR),R(600,1)], { fill: "#dccdb8" });
const lEdge = { stroke: OL, "stroke-width": 2.5, "stroke-opacity": .4 };
line([[380,120,1],[380,120,FAR]], lEdge); line([[1220,120,1],[1220,120,FAR]], lEdge);
line([[380,600,1],[380,600,FAR]], lEdge); line([[1220,600,1],[1220,600,FAR]], lEdge);
el("rect", { x: 380, y: 120, width: 840, height: 480, fill: "none", stroke: OL, "stroke-width": 2.5, "stroke-opacity": .4 });
// rug
poly([[540,600,1.12],[1060,600,1.12],[1060,600,1.9],[540,600,1.9]], { fill: "#d98c8c", stroke: OL, "stroke-width": 1.5 });
poly([[565,600,1.16],[1035,600,1.16],[1035,600,1.86],[565,600,1.86]], { fill: "none", stroke: "#f3c1b5", "stroke-width": 3 });

// pendant ceiling light (off)
flat(800, 120, 1.35, `<line x1="0" y1="0" x2="0" y2="26" stroke="${OL}" stroke-width="2"/><path d="M-26 46 L26 46 L14 24 L-14 24 Z" fill="#e9dcc7" ${stroke(2)}/>`);

/* ---------- left wall: door back to the bedroom ---------- */
const livingDoor = el("g", { "data-action": "toBedroom" });
poly([L(212,1.14),L(212,1.42),L(600,1.42),L(600,1.14)], { fill: "#f1e6d6", stroke: OL, "stroke-width": 2 }, livingDoor);
poly([L(224,1.16),L(224,1.40),L(600,1.40),L(600,1.16)], { fill: "#b07c48", stroke: OL, "stroke-width": 2 }, livingDoor);
poly([L(250,1.185),L(250,1.375),L(400,1.375),L(400,1.185)], { fill: "#a06c3a", stroke: OL, "stroke-width": 1 }, livingDoor);
poly([L(425,1.185),L(425,1.375),L(575,1.375),L(575,1.185)], { fill: "#a06c3a", stroke: OL, "stroke-width": 1 }, livingDoor);
flat(386, 415, 1.365, `<ellipse rx="3.5" ry="5" fill="#d9c7a3" ${stroke(1.2)}/><rect x="-1.5" y="-16" width="3" height="30" rx="1.5" fill="#c9b48a" ${stroke(0.8)}/>`, {}, livingDoor);

/* ---------- right wall: night window with curtains ---------- */
poly([R(222,1.24),R(222,1.62),R(428,1.62),R(428,1.24)], { fill: "#f1e6d6", stroke: OL, "stroke-width": 2 });
poly([R(234,1.27),R(234,1.59),R(416,1.59),R(416,1.27)], { fill: "url(#gGlass)" });
flat(1220, 270, 1.5, `<circle r="9" fill="#fff6d5"/><circle cx="4" cy="-3" r="8" fill="#1a2547"/>`);
for (let i = 0; i < 10; i++) {
  flat(1220, 245 + Math.random() * 150, 1.3 + Math.random() * 0.27,
    `<circle r="${(0.8 + Math.random() * 1.2).toFixed(1)}" fill="#fff" class="twinkle" style="animation-delay:${(Math.random() * 3).toFixed(1)}s"/>`);
}
line([R(325,1.27),R(325,1.59)], { stroke: "#f1e6d6", "stroke-width": 6 });
line([R(234,1.43),R(416,1.43)], { stroke: "#f1e6d6", "stroke-width": 6 });
const lCur = { fill: "#c56b6b", stroke: OL, "stroke-width": 2 };
poly([R(214,1.19),R(214,1.31),R(452,1.32),R(452,1.18)], lCur);
poly([R(214,1.55),R(214,1.67),R(452,1.69),R(452,1.54)], lCur);
line([R(210,1.16),R(210,1.70)], { stroke: "#5a3a22", "stroke-width": 7, "stroke-linecap": "round" });

/* ---------- back wall: TV playing a movie ---------- */
// small frames either side of the TV
// photo-booth strip in a frame (click to zoom)
flat(505, 320, 1, `
  <path d="M-34 -66 L0 -86 L34 -66" stroke="${OL}" stroke-width="1.5" fill="none"/>
  <rect x="-80" y="-66" width="160" height="124" fill="#5a3a22" ${stroke(2)}/>
  <rect x="-70" y="-56" width="140" height="104" fill="#f6e3c4"/>
  <image href="Images/web/7.jpg" x="-70" y="-56" width="140" height="104" preserveAspectRatio="xMidYMid slice"/>`, { "data-action": "frame" });

// door to the kitchen (back wall, right)
const kitchenDoor = el("g", { "data-action": "toKitchen" });
flat(1080, 238, 1, `
  <rect x="0" y="0" width="124" height="362" fill="#f1e6d6" ${stroke(2)}/>
  <rect x="10" y="10" width="104" height="352" fill="#b07c48" ${stroke(2)}/>
  <rect x="22" y="26" width="80" height="140" rx="3" fill="#a06c3a" ${stroke(1)}/>
  <rect x="22" y="190" width="80" height="150" rx="3" fill="#a06c3a" ${stroke(1)}/>
  <ellipse cx="100" cy="180" rx="4" ry="5.5" fill="#d9c7a3" ${stroke(1.2)}/>`, {}, kitchenDoor);

// TV console (mostly hidden behind the couch) + plant + floor lamp
poly([[600,530,1],[1000,530,1],[1000,530,1.1],[600,530,1.1]], { fill: "#8b5a3c", stroke: OL, "stroke-width": 1.5 });
flat(600, 530, 1.1, `<rect x="0" y="0" width="400" height="70" fill="#7a4a2b" ${stroke(2)}/>`);
flat(470, 600, 1.15, `
  <path d="M-18 0 L-22 -40 L22 -40 L18 0 Z" fill="#c9845a" ${stroke(2)}/>
  <path d="M0 -40 Q-40 -90 -46 -130 Q-14 -100 0 -60 Q8 -120 30 -150 Q22 -100 4 -46 Q30 -80 52 -96 Q36 -60 6 -40 Z" fill="#5f9e5a" ${stroke(2)}/>`);
const floorLamp = flat(1150, 600, 1.3, `
  <ellipse cx="0" cy="-3" rx="24" ry="6" fill="#3d4148" ${stroke(1.5)}/>
  <rect x="-2.5" y="-250" width="5" height="247" fill="#5a5f68"/>
  <path d="M-30 -250 L30 -250 L20 -296 L-20 -296 Z" fill="#f6e3b4" ${stroke(2)}/>`, { "data-action": "floorlamp" });

// the TV (wall-mounted, centred) with a movie playing on Netflix
flat(800, 360, 1, `
  <rect x="-180" y="-104" width="360" height="208" rx="8" fill="#111216" ${stroke(3)}/>
  <g id="tvScreen">
    <rect x="-170" y="-94" width="340" height="188" fill="url(#gMovie)"/>
    <circle cx="96" cy="-46" r="18" fill="#fff1c9"/>
    <circle class="twinkle" cx="-120" cy="-60" r="1.8" fill="#fff"/>
    <circle class="twinkle" cx="-60" cy="-74" r="1.4" fill="#fff" style="animation-delay:1s"/>
    <circle class="twinkle" cx="30" cy="-70" r="1.6" fill="#fff" style="animation-delay:2s"/>
    <path d="M-170 94 L-170 40 Q-60 0 40 30 Q110 50 170 26 L170 94 Z" fill="#2a1d3d"/>
    <g fill="#140d22">
      <circle cx="-22" cy="2" r="7"/><path d="M-30 34 Q-31 12 -22 10 Q-13 12 -14 34 Z"/>
      <circle cx="0" cy="0" r="6.5"/><path d="M-8 34 Q-8 10 0 9 Q8 10 8 34 Z"/>
      <path d="M-14 18 Q-11 14 -8 18" stroke="#140d22" stroke-width="2.5" fill="none"/>
    </g>
    <g transform="translate(-0,-14) scale(.9)"><use href="#heart" class="pulse-soft" fill="#ff6b8b"/></g>
    <text x="-158" y="-72" class="tv-logo">N</text>
    <rect x="-150" y="76" width="300" height="3" rx="1.5" fill="#ffffff" opacity=".35"/>
    <rect x="-150" y="76" width="118" height="3" rx="1.5" fill="#e50914"/>
    <circle cx="-32" cy="77.5" r="4.5" fill="#e50914"/>
  </g>
  <g id="tvOff" class="off"><rect x="-170" y="-94" width="340" height="188" fill="#0d0e12"/></g>`, { "data-action": "tv" });

/* ---------- THE COUPLE (seen from behind) ---------- */
// She sits upright; he leans his head on her shoulder.
const HIM = { X: 760, s: 1.8 }, HER = { X: 862, s: 1.8 };
flat(HER.X, 600, HER.s, `
  <path d="M-50 -110 Q-52 -174 -32 -184 L32 -184 Q52 -174 50 -110 Z" fill="#2b2b30" ${stroke(2.5)}/>
  <path d="M-29 -228 Q-30 -259 0 -259 Q30 -259 29 -228 Q36 -174 32 -112 L-32 -112 Q-36 -174 -29 -228 Z" fill="#17120f" ${stroke(2.5)}/>
  <path d="M-14 -236 Q-20 -188 -17 -120 M0 -244 Q2 -188 -1 -118 M14 -236 Q20 -188 17 -120" stroke="#2c2622" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M-16 -248 Q0 -255 15 -249" stroke="#4a423d" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`, { "data-action": "couple" });
flat(HIM.X, 600, HIM.s, `
 <g transform="rotate(13 0 -100)">
  <path d="M-58 -100 Q-60 -178 -36 -190 L36 -190 Q60 -178 58 -100 Z" fill="#5d6168" ${stroke(2.5)}/>
  <g transform="translate(10 8) rotate(12 0 -196)">
    <rect x="-9" y="-212" width="18" height="10" fill="#eab48c"/>
    <g class="head">
      <circle cx="-30" cy="-232" r="7" fill="#eab48c" ${stroke(2)}/>
      <circle cx="30" cy="-232" r="7" fill="#eab48c" ${stroke(2)}/>
      <circle cx="0" cy="-236" r="30" fill="#7a4a28" ${stroke(2.5)}/>
      <path d="M-30 -250 Q-26 -276 -8 -272 Q-6 -286 8 -278 Q20 -288 24 -270 Q34 -268 30 -250" fill="#7a4a28" ${stroke(2.5)}/>
      <path d="M-14 -246 Q-8 -232 -14 -218 M4 -252 Q10 -236 4 -220 M18 -240 Q22 -228 16 -218" stroke="#5a3519" stroke-width="2" fill="none" stroke-linecap="round"/>
    </g>
  </g>
  <path d="M-32 -192 Q-36 -158 0 -148 Q36 -158 32 -192 Q14 -186 8 -196 Q0 -202 -32 -192 Z" fill="#4c5056" ${stroke(2)}/>
  <path d="M-20 -186 Q0 -164 20 -186" stroke="#3f4349" stroke-width="2.5" fill="none"/>
 </g>`, { "data-action": "couple" });

/* ---------- the couch (we see its back) ---------- */
flat(800, 600, 1.95, `
  <path d="M-160 0 L-160 -118 Q-160 -138 -138 -138 L-8 -138 Q0 -146 8 -138 L138 -138 Q160 -138 160 -118 L160 0 Z" fill="#b3a08d" ${stroke(2.5)}/>
  <rect x="-200" y="-104" width="50" height="104" rx="20" fill="#9c8a78" ${stroke(2.5)}/>
  <rect x="150" y="-104" width="50" height="104" rx="20" fill="#9c8a78" ${stroke(2.5)}/>
  <path d="M0 -136 L0 -6" stroke="#93877a" stroke-width="2.5"/>
  <path d="M-150 -112 Q-80 -120 -10 -112 M10 -112 Q80 -120 150 -112" stroke="#bdb0a2" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M60 -140 Q110 -150 150 -138 L150 -40 Q132 -30 118 -44 Q104 -28 90 -42 Q76 -28 64 -44 Z" fill="#e7a3b4" ${stroke(2)}/>
  <path d="M74 -132 L74 -48 M96 -136 L96 -44 M118 -136 L118 -46 M140 -136 L140 -44" stroke="#d48ea0" stroke-width="2"/>`, { "data-action": "couple" });

/* ---------- lights in the living room ---------- */
const LG = {};
LG.tv = el("g", {}, glows);
flat(800, 360, 1, `<ellipse cx="0" cy="0" rx="300" ry="190" fill="url(#gTv)" class="flicker"/>`, {}, LG.tv);
LG.lamp = flat(1150, 600, 1.3, `<circle cx="0" cy="-262" r="120" fill="url(#gWarm)"/><ellipse cx="0" cy="-4" rx="110" ry="26" fill="url(#gWarm)" opacity=".6"/>`, {}, glows);

const livingState = { tv: true, lamp: true };
function applyLivingLights() {
  document.getElementById("livingNight").setAttribute("opacity", livingState.lamp ? 0.45 : 0.55);
  LG.tv.classList.toggle("off", !livingState.tv);
  LG.lamp.classList.toggle("off", !livingState.lamp);
  document.getElementById("tvScreen").classList.toggle("off", !livingState.tv);
  document.getElementById("tvOff").classList.toggle("off", livingState.tv);
}
ACTIONS.tv = () => { livingState.tv = !livingState.tv; applyLivingLights(); };
ACTIONS.floorlamp = () => { livingState.lamp = !livingState.lamp; applyLivingLights(); };
ACTIONS.couple = () => { const [x, y] = P(800, 600 - 250, 1.8); burst(x, y); };

/* =========================================================
   Walking between rooms: zoom into the door, fade, arrive.
   ========================================================= */
const ROOM_ENTER = {};            // optional "just arrived" function per room
const ROOM_LAYERS = { bedroom: document.getElementById("roomBedroom"), living: document.getElementById("roomLiving"), kitchen: document.getElementById("roomKitchen") };
const fadeEl = document.getElementById("fade");

function goToRoom(name, doorEl) {
  if (busy || name === currentRoom) return;
  busy = true;
  sfx("door");
  animateView(viewAround(doorEl), 800);                      // 1. walk up to the door
  setTimeout(() => { fadeEl.style.opacity = 1; }, 600);      // 2. fade to dark
  setTimeout(() => {                                         // 3. arrive in the other room
    ROOM_LAYERS[currentRoom].classList.add("hidden");
    currentRoom = name;
    ROOM_LAYERS[currentRoom].classList.remove("hidden");
    cancelAnimationFrame(zoomAnim);
    home = computeHome();
    view = { ...home };
    setView(view);
    fadeEl.style.opacity = 0;                                // 4. fade back in
    if (ROOM_ENTER[name]) ROOM_ENTER[name]();
  }, 950);
  setTimeout(() => { busy = false; }, 1500);
}
ACTIONS.toLiving = (d) => goToRoom("living", d);
ACTIONS.toBedroom = (d) => goToRoom("bedroom", d);
ACTIONS.toKitchen = (d) => goToRoom("kitchen", d);

render();
applyLivingLights();
