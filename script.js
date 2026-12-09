/* =========================================================
   Tiny 3D helper: everything is placed by (X, Y, depth)
   depth 1 = back wall, bigger = closer to you
   ========================================================= */
const NS = "http://www.w3.org/2000/svg";
const OL = "#1f2a36";                     // soft dark outline colour
const VP = { x: 800, y: 360 };            // vanishing point
const FAR = 2.6;                          // how far the walls/floor reach towards you
let world = document.getElementById("world");      // which room is being drawn
let glows = document.getElementById("glows");
const fx = document.getElementById("fx");
const items = [];
const cam = { x: 0, y: 0 };

const P = (X, Y, s) => [VP.x + (X - VP.x) * s - cam.x * (s - 1), VP.y + (Y - VP.y) * s - cam.y * (s - 1)];

function el(tag, attrs, parent = world) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  parent.appendChild(e);
  return e;
}
// polygon / line in 3D points [[X,Y,s], ...]
function poly(pts, attrs = {}, parent) { const e = el("polygon", attrs, parent); items.push({ e, pts }); return e; }
function line(pts, attrs = {}, parent) { const e = el("polyline", { fill: "none", ...attrs }, parent); items.push({ e, pts }); return e; }
// flat drawing (local units) standing at (X,Y) at depth s
function flat(X, Y, s, html, attrs = {}, parent) {
  const e = el("g", attrs, parent);
  e.innerHTML = html;
  items.push({ e, X, Y, s });
  return e;
}
function render() {
  for (const it of items) {
    if (it.pts) {
      it.e.setAttribute("points", it.pts.map((p) => P(...p).map((n) => n.toFixed(1)).join(",")).join(" "));
    } else {
      const [x, y] = P(it.X, it.Y, it.s);
      it.e.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${it.s})`);
    }
  }
}
const L = (Y, s) => [380, Y, s];    // point on the left wall
const R = (Y, s) => [1220, Y, s];   // point on the right wall
const stroke = (w = 2.5) => `stroke="${OL}" stroke-width="${w}" stroke-linejoin="round"`;

/* =========================================================
   ROOM SHELL
   ========================================================= */
poly([[380,120,1],[1220,120,1],[1220,120,FAR],[380,120,FAR]], { fill: "#6c8a99" });           // ceiling
poly([L(120,1),L(600,1),L(600,FAR),L(120,FAR)], { fill: "#5b8396" });                        // left wall
poly([R(120,1),R(600,1),R(600,FAR),R(120,FAR)], { fill: "#4b7084" });                        // right wall
poly([[380,600,1],[1220,600,1],[1220,600,FAR],[380,600,FAR]], { fill: "#34404f" });           // floor
el("rect", { x: 380, y: 120, width: 840, height: 480, fill: "#527a8e" });                    // back wall
// baseboards
poly([[380,588,1],[1220,588,1],[1220,600,1],[380,600,1]], { fill: "#d7dfe4" });
poly([L(586,1),L(586,FAR),L(600,FAR),L(600,1)], { fill: "#cfd8de" });
poly([R(586,1),R(586,FAR),R(600,FAR),R(600,1)], { fill: "#c3ccd2" });
// soft corner lines
const edge = { stroke: OL, "stroke-width": 2.5, "stroke-opacity": .45 };
line([[380,120,1],[380,120,FAR]], edge); line([[1220,120,1],[1220,120,FAR]], edge);
line([[380,600,1],[380,600,FAR]], edge); line([[1220,600,1],[1220,600,FAR]], edge);
el("rect", { x: 380, y: 120, width: 840, height: 480, fill: "none", stroke: OL, "stroke-width": 2.5, "stroke-opacity": .45 });
// rug
poly([[560,600,1.35],[1120,600,1.35],[1120,600,1.98],[560,600,1.98]], { fill: "#435468" });

// ceiling light (click to toggle room light)
flat(800, 120, 1.32, `<ellipse cx="0" cy="6" rx="58" ry="11" fill="#dfe7ec" ${stroke(2)}/><ellipse cx="0" cy="9" rx="40" ry="5" fill="#fff6dc"/>`, { "data-action": "room" });

/* ---------- left wall: window with curtains ---------- */
poly([L(222,1.23),L(222,1.67),L(428,1.67),L(428,1.23)], { fill: "#e3e9ee", stroke: OL, "stroke-width": 2 });
poly([L(234,1.27),L(234,1.63),L(416,1.63),L(416,1.27)], { fill: "url(#gGlass)" });
poly([L(416,1.27),L(386,1.27),L(378,1.33),L(392,1.38),L(370,1.45),L(388,1.52),L(378,1.58),L(395,1.63),L(416,1.63)], { fill: "#0d1428" });
for (let i = 0; i < 16; i++) {
  const Y = 245 + Math.random() * 120, s = 1.29 + Math.random() * 0.32;
  flat(380, Y, s, `<circle r="${(0.8 + Math.random() * 1.3).toFixed(1)}" fill="#fff" class="twinkle" style="animation-delay:${(Math.random() * 3).toFixed(1)}s"/>`);
}
flat(380, 262, 1.5, `<line x1="0" y1="0" x2="-10" y2="14" stroke="#fff" stroke-width="1.4" stroke-linecap="round" class="shoot"/>`);
flat(380, 300, 1.36, `<line x1="0" y1="0" x2="-8" y2="11" stroke="#fff" stroke-width="1" opacity=".4"/>`);
line([L(325,1.27),L(325,1.63)], { stroke: "#e3e9ee", "stroke-width": 6 });
line([L(234,1.45),L(416,1.45)], { stroke: "#e3e9ee", "stroke-width": 6 });
poly([L(428,1.21),L(428,1.69),[394,436,1.69],[394,436,1.21]], { fill: "#d7dfe4", stroke: OL, "stroke-width": 1.5 });
// curtains + rod
const cur = { fill: "#8a8f99", stroke: OL, "stroke-width": 2 };
poly([L(214,1.18),L(214,1.31),L(452,1.33),L(452,1.17)], cur);
line([L(218,1.22),L(450,1.21)], { stroke: "#737883", "stroke-width": 2 });
line([L(218,1.27),L(450,1.27)], { stroke: "#737883", "stroke-width": 2 });
poly([L(214,1.6),L(214,1.74),L(452,1.76),L(452,1.59)], cur);
line([L(218,1.64),L(450,1.64)], { stroke: "#737883", "stroke-width": 2 });
line([L(218,1.69),L(450,1.70)], { stroke: "#737883", "stroke-width": 2 });
line([L(210,1.15),L(210,1.77)], { stroke: "#5a3a22", "stroke-width": 7, "stroke-linecap": "round" });

/* ---------- back wall ---------- */
// framed landscape above the bed
flat(565, 360, 1, `
  <path d="M-30 -42 L0 -62 L30 -42" stroke="${OL}" stroke-width="1.5" fill="none"/>
  <rect x="-62" y="-42" width="124" height="84" fill="#8b5a3c" ${stroke(2)}/>
  <rect x="-52" y="-32" width="104" height="64" fill="#dfeef4"/>
  <image href="Images/landscape-picture-frame.jpg" x="-52" y="-32" width="104" height="64" preserveAspectRatio="xMidYMid slice"/>`, { "data-action": "frame" });

// wall calendar (filled in by buildCalendar)
const calendar = flat(1000, 195, 1, "");

/* ---------- bookshelf (right, against back wall) ---------- */
poly([[1090,440,1],[1200,440,1],[1200,440,1.12],[1090,440,1.12]], { fill: "#b07c48", stroke: OL, "stroke-width": 1.5 });
poly([[1090,440,1],[1090,600,1],[1090,600,1.12],[1090,440,1.12]], { fill: "#7a5230", stroke: OL, "stroke-width": 1.5 });
flat(1090, 440, 1.12, `
  <rect x="0" y="0" width="110" height="160" fill="#9b6b3c" ${stroke(2)}/>
  <rect x="8" y="8" width="94" height="44" fill="#6e4a2a"/>
  <rect x="8" y="58" width="94" height="44" fill="#6e4a2a"/>
  <rect x="8" y="108" width="94" height="44" fill="#6e4a2a"/>
  <rect x="12" y="16" width="10" height="36" fill="#6f8fa8"/><rect x="23" y="20" width="9" height="32" fill="#7d9a72"/>
  <rect x="33" y="14" width="11" height="38" fill="#b56b5d"/><rect x="45" y="22" width="8" height="30" fill="#d9c7a3"/>
  <rect x="54" y="18" width="10" height="34" fill="#6f8fa8" transform="rotate(8 59 52)"/>
  <rect x="12" y="66" width="9" height="36" fill="#b56b5d"/><rect x="22" y="70" width="11" height="32" fill="#6f8fa8"/>
  <rect x="34" y="68" width="9" height="34" fill="#c9a56b"/>
  <rect x="62" y="84" width="34" height="18" fill="#d9c7a3" ${stroke(1)}/>
  <rect x="14" y="128" width="40" height="24" fill="#c7b08a" ${stroke(1)}/>
  <rect x="62" y="116" width="10" height="36" fill="#7d9a72"/><rect x="73" y="120" width="9" height="32" fill="#b56b5d"/>`);
// photo frame + little lamp on top
flat(1112, 440, 1.05, `
  <rect x="-16" y="-46" width="32" height="46" fill="#5a3a22" ${stroke(1.5)}/>
  <rect x="-12" y="-42" width="24" height="38" fill="#dfe6ee"/>
  <image href="Images/small-picture-frame.jpg" x="-12" y="-42" width="24" height="38" preserveAspectRatio="xMidYMid slice"/>`, { "data-action": "frame" });
flat(1172, 440, 1.06, `<ellipse cx="0" cy="-12" rx="10" ry="12" fill="#a55a3a" ${stroke(1.5)}/><path d="M-16 -22 L16 -22 L11 -44 L-11 -44 Z" fill="#f1e2c0" ${stroke(1.5)}/>`, { "data-action": "shelflamp" });

/* ---------- nightstand + lamp ---------- */
poly([[392,520,1],[462,520,1],[462,520,1.15],[392,520,1.15]], { fill: "#b07c48", stroke: OL, "stroke-width": 1.5 });
poly([[462,520,1],[462,600,1],[462,600,1.15],[462,520,1.15]], { fill: "#7a5230", stroke: OL, "stroke-width": 1.5 });
flat(392, 520, 1.15, `<rect x="0" y="0" width="70" height="80" fill="#a0703f" ${stroke(2)}/><rect x="7" y="10" width="56" height="26" rx="2" fill="#b07c48" ${stroke(1.2)}/><circle cx="35" cy="23" r="3" fill="#e7d3a6"/>`);
flat(427, 520, 1.08, `
  <ellipse cx="0" cy="-2" rx="11" ry="3.5" fill="#c9a56b" ${stroke(1.2)}/>
  <rect x="-2" y="-34" width="4" height="32" fill="#c9a56b"/>
  <path d="M-18 -32 L18 -32 L12 -58 L-12 -58 Z" fill="#f6e3b4" ${stroke(1.5)}/>`, { "data-action": "nightlamp" });

/* ---------- bed (headboard on back wall) ---------- */
flat(565, 600, 1.01, `
  <path d="M-106 0 L-106 -132 Q-106 -146 -92 -146 L92 -146 Q106 -146 106 -132 L106 0 Z" fill="#a0703f" ${stroke(2.5)}/>
  <rect x="-90" y="-130" width="180" height="40" rx="6" fill="#b07c48"/>`);
poly([[660,530,1.02],[660,565,1.02],[660,565,1.4],[660,530,1.4]], { fill: "#8f6237", stroke: OL, "stroke-width": 1.5 });
poly([[660,505,1.03],[660,530,1.03],[660,530,1.39],[660,505,1.39]], { fill: "#e5e0d5", stroke: OL, "stroke-width": 1.5 });
poly([[470,505,1.03],[660,505,1.03],[660,505,1.39],[470,505,1.39]], { fill: "#f4f1ea", stroke: OL, "stroke-width": 1.5 });
flat(565, 503, 1.09, `
  <path d="M-64 0 Q-70 -14 -60 -22 Q0 -30 60 -22 Q70 -14 64 0 Q0 6 -64 0 Z" fill="#fbfaf6" ${stroke(2)}/>
  <path d="M-40 -14 Q0 -8 40 -14" stroke="#d6d2c8" stroke-width="2" fill="none" stroke-linecap="round"/>`);
poly([[467,503,1.17],[663,503,1.17],[663,503,1.4],[467,503,1.4]], { fill: "#b08f74", stroke: OL, "stroke-width": 1.5 });
poly([[467,503,1.17],[663,503,1.17],[663,503,1.24],[467,503,1.24]], { fill: "#efe9df", stroke: OL, "stroke-width": 1 });
poly([[663,503,1.17],[663,550,1.19],[663,550,1.41],[663,503,1.4]], { fill: "#8f7059", stroke: OL, "stroke-width": 1.5 });
poly([[467,503,1.4],[663,503,1.4],[663,550,1.41],[467,550,1.41]], { fill: "#9e7e64", stroke: OL, "stroke-width": 1.5 });
line([[467,503,1.31],[663,503,1.31]], { stroke: "#c4a68b", "stroke-width": 3 });
flat(565, 600, 1.43, `
  <rect x="-110" y="-58" width="220" height="58" rx="6" fill="#a0703f" ${stroke(2.5)}/>
  <rect x="-114" y="-66" width="228" height="12" rx="5" fill="#b07c48" ${stroke(2)}/>
  <rect x="-96" y="-44" width="192" height="32" rx="5" fill="#946537"/>`);


/* ---------- closed door (right wall) — click to go to the living room ---------- */
const bedroomDoor = el("g", { "data-action": "toLiving" });
poly([R(212,1.12),R(212,1.40),R(600,1.40),R(600,1.12)], { fill: "#e3e9ee", stroke: OL, "stroke-width": 2 }, bedroomDoor);   // frame
poly([R(224,1.14),R(224,1.38),R(600,1.38),R(600,1.14)], { fill: "#b07c48", stroke: OL, "stroke-width": 2 }, bedroomDoor);   // door
poly([R(250,1.165),R(250,1.355),R(400,1.355),R(400,1.165)], { fill: "#a06c3a", stroke: OL, "stroke-width": 1 }, bedroomDoor);
poly([R(425,1.165),R(425,1.355),R(575,1.355),R(575,1.165)], { fill: "#a06c3a", stroke: OL, "stroke-width": 1 }, bedroomDoor);
flat(1214, 415, 1.345, `<ellipse rx="3.5" ry="5" fill="#d9c7a3" ${stroke(1.2)}/><rect x="-1.5" y="-16" width="3" height="30" rx="1.5" fill="#c9b48a" ${stroke(0.8)}/>`, {}, bedroomDoor);

/* ---------- right wall: hooks + hoodie ---------- */
poly([R(320,1.46),R(320,1.72),R(332,1.72),R(332,1.46)], { fill: "#8b5a3c", stroke: OL, "stroke-width": 1.5 });
flat(1220, 334, 1.51, `<path d="M0 0 Q-6 12 -12 8" stroke="#c9ccd1" stroke-width="3" fill="none" stroke-linecap="round"/>`);
flat(1220, 334, 1.67, `<path d="M0 0 Q-6 12 -12 8" stroke="#c9ccd1" stroke-width="3" fill="none" stroke-linecap="round"/>`);
flat(1208, 336, 1.59, `
  <path d="M-26 12 Q-32 12 -32 24 L-30 108 Q-30 114 -24 114 L24 114 Q30 114 30 108 L32 24 Q32 12 26 12 Z" fill="#4b5260" ${stroke(2)}/>
  <rect x="-30" y="104" width="60" height="10" rx="3" fill="#434a57" ${stroke(1.5)}/>
  <path d="M-18 70 L18 70 L22 92 L-22 92 Z" fill="#434a57" ${stroke(1.5)}/>
  <path d="M-32 22 Q-44 30 -43 52 L-41 102 L-29 102 L-30 36 Z" fill="#454c59" ${stroke(1.8)}/>
  <path d="M32 22 Q44 30 43 52 L41 102 L29 102 L30 36 Z" fill="#454c59" ${stroke(1.8)}/>
  <path d="M-16 14 Q-20 -6 0 -8 Q20 -6 16 14 Q0 22 -16 14 Z" fill="#434a57" ${stroke(2)}/>
  <path d="M-5 18 L-6 44 M5 18 L6 44" stroke="#d9dce0" stroke-width="1.8" stroke-linecap="round"/>`);

/* ---------- backpack ---------- */
flat(1180, 600, 1.9, `
  <path d="M-12 -66 Q0 -82 12 -66" stroke="#2f3d52" stroke-width="5" fill="none"/>
  <rect x="-27" y="-68" width="54" height="68" rx="17" fill="#3f5068" ${stroke(2)}/>
  <rect x="-19" y="-36" width="38" height="26" rx="8" fill="#35445a" ${stroke(1.5)}/>
  <line x1="-14" y1="-36" x2="14" y2="-36" stroke="#c9ccd1" stroke-width="2"/>
  <path d="M-27 -50 Q-36 -30 -27 -8" stroke="#2f3d52" stroke-width="4" fill="none"/>`);

/* ---------- chair + THE BOY ---------- */
flat(870, 600, 1.45, `<rect x="-54" y="-252" width="108" height="124" rx="24" fill="#7a4a3a" ${stroke(2.5)}/><rect x="-42" y="-240" width="84" height="100" rx="18" fill="#8a5646"/>`);

// chair seat, gas lift and wheels (seen under the desk)
flat(870, 600, 1.42, `
  <rect x="-6" y="-74" width="12" height="40" fill="#4a4f57" ${stroke(1.5)}/>
  <path d="M0 -34 L-50 -10 M0 -34 L50 -10 M0 -34 L-22 -4 M0 -34 L22 -4" stroke="${OL}" stroke-width="9" stroke-linecap="round"/>
  <path d="M0 -34 L-50 -10 M0 -34 L50 -10 M0 -34 L-22 -4 M0 -34 L22 -4" stroke="#5a5f68" stroke-width="6" stroke-linecap="round"/>
  <circle cx="-50" cy="-6" r="6" fill="#2b2f36"/><circle cx="50" cy="-6" r="6" fill="#2b2f36"/>
  <circle cx="-22" cy="-1" r="6" fill="#2b2f36"/><circle cx="22" cy="-1" r="6" fill="#2b2f36"/>
  <rect x="-64" y="-94" width="128" height="22" rx="10" fill="#7a4a3a" ${stroke(2)}/>
  <rect x="-58" y="-90" width="116" height="7" rx="3.5" fill="#8a5646"/>`);
// legs + sneakers
flat(870, 600, 1.6, `
  <path d="M-44 -124 L-2 -124 L-2 -94 Q-2 -83 -8 -80 L-8 -8 L-38 -8 L-38 -80 Q-44 -83 -44 -94 Z" fill="#3b4a6b" ${stroke(2)}/>
  <path d="M44 -124 L2 -124 L2 -94 Q2 -83 8 -80 L8 -8 L38 -8 L38 -80 Q44 -83 44 -94 Z" fill="#3b4a6b" ${stroke(2)}/>
  <rect x="-44" y="-124" width="88" height="14" fill="#000" opacity=".3"/>
  <path d="M-40 -92 Q-23 -85 -6 -92 M6 -92 Q23 -85 40 -92" stroke="#4d5e82" stroke-width="3" fill="none" stroke-linecap="round"/>
  <ellipse cx="-23" cy="-6" rx="21" ry="10" fill="#e9e4dc" ${stroke(2)}/>
  <ellipse cx="23" cy="-6" rx="21" ry="10" fill="#e9e4dc" ${stroke(2)}/>
  <path d="M-42 -2 L-4 -2 M4 -2 L42 -2" stroke="#b9b2a6" stroke-width="2"/>`);

const BOY = { X: 870, Y: 600, s: 1.5 };
flat(BOY.X, BOY.Y, BOY.s, `
  <g class="breathe">
    <path d="M-60 -112 Q-64 -184 -32 -200 L32 -200 Q64 -184 60 -112 Z" fill="#5d6168" ${stroke(2.5)}/>
    <path d="M-34 -200 Q0 -166 34 -200 Q17 -216 0 -208 Q-17 -216 -34 -200 Z" fill="#4c5056" ${stroke(2)}/>
    <path d="M-8 -190 L-9 -160 M8 -190 L9 -160" stroke="#d9dce0" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="-9" cy="-158" r="2.4" fill="#d9dce0"/><circle cx="9" cy="-158" r="2.4" fill="#d9dce0"/>
  </g>
  <rect x="-8" y="-218" width="16" height="16" fill="#eab48c"/>
  <g class="head">
    <circle cx="-29" cy="-242" r="7" fill="#eab48c" ${stroke(2)}/>
    <circle cx="29" cy="-242" r="7" fill="#eab48c" ${stroke(2)}/>
    <circle cx="0" cy="-244" r="30" fill="#f6c9a3" ${stroke(2.5)}/>
    <path d="M-31 -246 Q-36 -280 -12 -281 Q-15 -294 0 -287 Q9 -300 17 -285 Q34 -290 31 -270 Q40 -260 31 -241 Q27 -260 17 -263 Q8 -253 -2 -263 Q-14 -253 -24 -260 Q-28 -252 -31 -246 Z" fill="#7a4a28" ${stroke(2.5)}/>
    <path d="M-17 -250 L-7 -249 M7 -249 L17 -250" stroke="#5a3519" stroke-width="2.6" stroke-linecap="round"/>
    <ellipse cx="-10" cy="-238" rx="3.3" ry="3.8" fill="#2b1d14" class="blink"/>
    <ellipse cx="11" cy="-238" rx="3.3" ry="3.8" fill="#2b1d14" class="blink"/>
    <circle cx="-18" cy="-228" r="5" fill="#ff9fb5" opacity=".4"/>
    <circle cx="19" cy="-228" r="5" fill="#ff9fb5" opacity=".4"/>
    <path d="M-6 -226 Q2 -220 10 -227" stroke="#2b1d14" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  </g>`, { "data-action": "boy" });

/* ---------- desk ---------- */
flat(705, 600, 1.6, `<rect x="0" y="-130" width="12" height="130" fill="#8f6237" ${stroke(1.5)}/>`);
flat(1063, 600, 1.6, `<rect x="0" y="-130" width="12" height="130" fill="#8f6237" ${stroke(1.5)}/>`);
poly([[700,460,1.6],[1080,460,1.6],[1080,460,1.85],[700,460,1.85]], { fill: "#c08b55", stroke: OL, "stroke-width": 2.5 });

// laptop keyboard → typing arms → laptop lid (so the hands sit on the keys)
const laptop = { X: 900, Y: 460, s: 1.68 };
flat(laptop.X, laptop.Y, laptop.s, `
  <path d="M-40.5 -10.7 L-3.6 7.1 L-3.6 10 L-40.5 -7.8 Z" fill="#2c2f35" ${stroke(1.2)}/>
  <path d="M-40.5 -10.7 L26.8 -21.4 L63.7 -3.6 L-3.6 7.1 Z" fill="#6b717b" ${stroke(1.5)}/>
  <path d="M-33 -10 L21 -18.6 L48 -5.6 L-6 3 Z" fill="#2f3238"/>
  <path d="M-26 -7 L28 -15.5 M-19 -3.5 L35 -12 M-12 0 L42 -8.5" stroke="#4a4e56" stroke-width="1"/>`);
const armHTML = (cls, d, hx, hy) => `
  <g class="${cls}">
    <path d="${d}" stroke="${OL}" stroke-width="25" stroke-linecap="round" fill="none"/>
    <path d="${d}" stroke="#5d6168" stroke-width="20" stroke-linecap="round" fill="none"/>
    <circle cx="${hx}" cy="${hy}" r="10" fill="#f6c9a3" ${stroke(2)}/>
  </g>`;
flat(BOY.X, BOY.Y, BOY.s, armHTML("typing", "M-46 -188 Q-46 -140 2 -136", 8, -136) + armHTML("typing2", "M46 -188 Q58 -160 33 -142", 37, -141), { "data-action": "boy" });
flat(laptop.X, laptop.Y, laptop.s, `
  <path d="M-3.6 7.1 L3.9 -70.2 L0.5 -69 L-6.8 7.5 Z" fill="#8b9099" ${stroke(1.2)}/>
  <path d="M-3.6 7.1 L63.7 -3.6 L73.8 -78.6 L3.9 -70.2 Z" fill="#50565f" ${stroke(2)}/>
  <ellipse cx="34.5" cy="-36" rx="7" ry="7.5" transform="rotate(-8 34.5 -36)" fill="#8b9099"/>`);

// desk lamp (click to toggle)
flat(1075, 460, 1.72, `
  <ellipse cx="0" cy="0" rx="20" ry="6" fill="#3d4148" ${stroke(1.5)}/>
  <rect x="-5" y="-9" width="10" height="7" rx="2" fill="#4a4f57" ${stroke(1.2)}/>
  <path d="M0 -8 L8 -72 L-30 -98" stroke="${OL}" stroke-width="8" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M0 -8 L8 -72 L-30 -98" stroke="#5a5f68" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="8" cy="-72" r="4.5" fill="#6b717b" ${stroke(1.2)}/>
  <circle cx="0" cy="-8" r="3.5" fill="#6b717b" ${stroke(1)}/>
  <g transform="translate(-34,-100) rotate(38)">
    <path d="M-7 -8 L7 -8 L16 16 L-16 16 Z" fill="#4a4f57" ${stroke(2)}/>
    <rect x="-5" y="-13" width="10" height="6" rx="2" fill="#5a5f68" ${stroke(1.2)}/>
    <ellipse id="deskBulb" cx="0" cy="16" rx="16" ry="4.5" fill="#fff3b0" ${stroke(1.5)}/>
  </g>`, { "data-action": "desklamp" });

// coffee mug
flat(1000, 460, 1.8, `
  <path class="steam" d="M-4 -34 Q-8 -42 -3 -48 Q1 -54 -3 -60" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <path class="steam" style="animation-delay:1.1s" d="M4 -34 Q0 -42 5 -48 Q9 -54 5 -60" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <path d="M13 -22 Q25 -16 13 -8" stroke="${OL}" stroke-width="6" fill="none"/>
  <path d="M13 -22 Q25 -16 13 -8" stroke="#e7a3b4" stroke-width="3" fill="none"/>
  <rect x="-13" y="-30" width="26" height="30" rx="4" fill="#e7a3b4" ${stroke(2)}/>
  <ellipse cx="0" cy="-28" rx="10" ry="2.6" fill="#4a2c1d"/>`);

// cup holding the little yellow buddies + one standing on the desk
flat(715, 460, 1.74, `
  <g class="buddy"><use href="#minion" transform="translate(-7,-30)"/></g>
  <g class="buddy"><use href="#minion" transform="translate(8,-36) scale(.92)"/></g>
  <rect x="-17" y="-38" width="34" height="38" rx="3" fill="#4a6fa5" ${stroke(2)}/>
  <rect x="-17" y="-38" width="34" height="6" rx="2" fill="#5a80b8"/>`, { "data-action": "minions" });
flat(822, 460, 1.83, `<g class="buddy"><use href="#minion"/></g>`, { "data-action": "minions" });

// desk front edge, legs and drawers
poly([[700,460,1.85],[1080,460,1.85],[1080,472,1.85],[700,472,1.85]], { fill: "#a0693a", stroke: OL, "stroke-width": 2 });
flat(705, 600, 1.85, `<rect x="0" y="-128" width="14" height="128" fill="#a0693a" ${stroke(2)}/>`);
flat(1061, 600, 1.85, `<rect x="0" y="-128" width="14" height="128" fill="#a0693a" ${stroke(2)}/>`);

// sneakers by the bed
flat(560, 600, 1.75, `
  <g><path d="M0 0 L0 -13 Q2 -20 11 -20 L22 -18 Q35 -11 42 -7 Q46 -4 46 0 Z" fill="#8a7f78" ${stroke(1.8)}/><rect x="0" y="-4" width="46" height="4" fill="#f4f1ea"/><path d="M12 -18 L20 -10 M17 -19 L25 -12" stroke="#f4f1ea" stroke-width="1.5"/></g>
  <g transform="translate(40,10)"><path d="M0 0 L0 -13 Q2 -20 11 -20 L22 -18 Q35 -11 42 -7 Q46 -4 46 0 Z" fill="#8a7f78" ${stroke(1.8)}/><rect x="0" y="-4" width="46" height="4" fill="#f4f1ea"/><path d="M12 -18 L20 -10 M17 -19 L25 -12" stroke="#f4f1ea" stroke-width="1.5"/></g>`);

/* =========================================================
   LIGHTS (drawn on top of the dark "night" layer)
   ========================================================= */
const G = {};
G.ceiling = flat(800, 120, 1.32, `<ellipse cx="0" cy="30" rx="500" ry="320" fill="url(#gCeil)"/>`, { class: "off" }, glows);
G.night = flat(427, 520, 1.08, `<circle cx="0" cy="-44" r="80" fill="url(#gWarm)"/>`, {}, glows);
G.shelf = flat(1172, 440, 1.06, `<circle cx="0" cy="-30" r="70" fill="url(#gWarm)"/>`, {}, glows);
G.screen = flat(BOY.X, BOY.Y, BOY.s, `<ellipse cx="38" cy="-210" rx="80" ry="70" fill="url(#gCool)" class="flicker"/>`, {}, glows);
G.desk = flat(1075, 460, 1.72, `
  <polygon points="-62,-93 -36,-73 -20,0 -135,0" fill="url(#gCone)"/>
  <ellipse cx="-78" cy="-4" rx="115" ry="42" fill="url(#gWarm)" opacity=".7"/>
  <circle cx="-48" cy="-84" r="24" fill="url(#gWarm)"/>`, {}, glows);

const state = { room: false, desk: true, night: true, shelf: true };
function applyLights() {
  document.getElementById("night").setAttribute("opacity", state.room ? 0.04 : 0.42);
  G.ceiling.classList.toggle("off", !state.room);
  G.desk.classList.toggle("off", !state.desk);
  G.night.classList.toggle("off", !state.night);
  G.shelf.classList.toggle("off", !state.shelf);
  document.getElementById("deskBulb").setAttribute("fill", state.desk ? "#fff3b0" : "#6b6f78");
}

/* =========================================================
   Interactions
   ========================================================= */
function burst(x, y, n = 10) {
  if (typeof sfx === "function") sfx("pop");
  const colors = ["#ff6b8b", "#ff8fab", "#ffc2d1", "#e05d6f"];
  for (let i = 0; i < n; i++) {
    const h = el("use", { href: "#heart", fill: colors[i % 4] }, fx);
    const dx = (Math.random() - .5) * 150, dy = 60 + Math.random() * 90, sc = 1 + Math.random() * 1.2;
    h.animate([
      { transform: `translate(${x}px,${y}px) scale(.5)`, opacity: 1 },
      { transform: `translate(${x + dx}px,${y - dy}px) scale(${sc})`, opacity: 0 },
    ], { duration: 900 + Math.random() * 700, easing: "cubic-bezier(.2,.8,.4,1)" }).onfinish = () => h.remove();
  }
}

const ACTIONS = {
  boy() {
    const [x, y] = P(BOY.X, BOY.Y - 300, BOY.s);
    burst(x, y + 10);
  },
  desklamp() { state.desk = !state.desk; applyLights(); },
  nightlamp() { state.night = !state.night; applyLights(); },
  shelflamp() { state.shelf = !state.shelf; applyLights(); },
  room() { state.room = !state.room; applyLights(); },
  minions() {
    document.querySelectorAll(".buddy").forEach((b, i) => {
      b.classList.remove("hop"); void b.getBoundingClientRect();
      setTimeout(() => b.classList.add("hop"), i * 90);
    });
  },
};

/* =========================================================
   Screen fit + swipe to look around (mobile) + photo zoom
   ========================================================= */
const sceneEl = document.getElementById("scene");
const SCENE = { w: 1600, h: 900 };
// on narrow screens, where each room is centred (bedroom: the boy + desk)
const FOCUS_X = { bedroom: 945, living: 800, kitchen: 800 };
let currentRoom = "bedroom", busy = false;
let storyMode = false;                     // true while the story (story.js) is playing
let view = { x: 0, y: 0, w: SCENE.w, h: SCENE.h };
let home = { ...view };                    // the "normal" view for this screen size
let zoomed = false, zoomAnim = null, zoomEl = null;

const aspect = () => innerWidth / innerHeight;
function setView(v) { sceneEl.setAttribute("viewBox", `${v.x} ${v.y} ${v.w} ${v.h}`); }

// Wide screens show the whole room. Taller screens show the full room height
// and crop the sides (swipe left/right to see the rest).
function computeHome() {
  const r = aspect();
  if (r >= SCENE.w / SCENE.h) return { x: 0, y: 0, w: SCENE.w, h: SCENE.h };
  const w = SCENE.h * r;
  return { x: clampX(FOCUS_X[currentRoom] - w / 2, w), y: 0, w, h: SCENE.h };
}
const clampX = (x, w) => Math.max(0, Math.min(SCENE.w - w, x));

function animateView(to, dur = 1000) {
  cancelAnimationFrame(zoomAnim);
  const from = { ...view }, t0 = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;   // ease in-out
    for (const k in view) view[k] = from[k] + (to[k] - from[k]) * e;
    setView(view);
    if (p < 1) zoomAnim = requestAnimationFrame(step);
  };
  zoomAnim = requestAnimationFrame(step);
}

// a view (same shape as the screen) centred on the element, with space around it
function viewAround(el) {
  const r = el.getBoundingClientRect();
  const inv = sceneEl.getScreenCTM().inverse();
  const a = new DOMPoint(r.left, r.top).matrixTransform(inv);
  const b = new DOMPoint(r.right, r.bottom).matrixTransform(inv);
  const cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2, ar = aspect();
  const w = Math.max((b.x - a.x) * 1.5, (b.y - a.y) * 1.5 * ar);
  return { x: cx - w / 2, y: cy - w / ar / 2, w, h: w / ar };
}

function zoomTo(el) { zoomEl = el; zoomed = true; sceneEl.classList.add("zoomed"); animateView(viewAround(el)); }
function zoomOut() { zoomed = false; sceneEl.classList.remove("zoomed"); animateView(home); }
ACTIONS.frame = zoomTo;

// swipe / drag sideways to look around when the room is wider than the screen
let drag = null, dragged = false;
sceneEl.addEventListener("pointerdown", (e) => {
  dragged = false;
  if (storyMode || zoomed || home.w >= SCENE.w) return;
  drag = { x0: e.clientX, vx: view.x };
});
addEventListener("pointermove", (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.x0;
  if (!dragged && Math.abs(dx) < 8) return;
  dragged = true;
  cancelAnimationFrame(zoomAnim);
  view.x = clampX(drag.vx - dx * (view.w / innerWidth), view.w);
  home.x = view.x;
  setView(view);
});
addEventListener("pointerup", () => { drag = null; });
addEventListener("pointercancel", () => { drag = null; });

sceneEl.addEventListener("click", (e) => {
  if (storyMode) { storyTap(); return; }         // the story handles taps itself
  if (dragged) { dragged = false; return; }      // that was a swipe, not a tap
  if (busy) return;                              // walking between rooms
  if (zoomed) { zoomOut(); return; }
  const a = e.target.closest("[data-action]");
  if (a && ACTIONS[a.dataset.action]) ACTIONS[a.dataset.action](a);
});
addEventListener("keydown", (e) => { if (e.key === "Escape" && zoomed) zoomOut(); });

// Fit the room to the screen. On resize (rotating the phone, the address bar
// hiding, ...) keep looking at the same spot instead of jumping back.
let lastAspect = 0;
function fitScreen() {
  const r = aspect();
  if (Math.abs(r - lastAspect) < 0.01) return;
  const first = lastAspect === 0;
  lastAspect = r;
  if (storyMode) { storyRefit(); return; }
  const centre = home.x + home.w / 2;
  home = computeHome();
  if (!first && home.w < SCENE.w) home.x = clampX(centre - home.w / 2, home.w);
  cancelAnimationFrame(zoomAnim);
  view = { ...home };
  setView(view);
  if (zoomed && zoomEl) { view = viewAround(zoomEl); setView(view); }   // stay on the photo
}
addEventListener("resize", fitScreen);
fitScreen();

/* =========================================================
   Start
   ========================================================= */
// Real calendar: shows this month and puts an X on every day up to today.
const MONTHSARY_DAY = 27;   // circled on the calendar every month
let calDay = "";
function buildCalendar() {
  const now = new Date();
  const key = now.toDateString();
  if (key === calDay) return;
  calDay = key;
  const y = now.getFullYear(), m = now.getMonth(), today = now.getDate();
  const month = now.toLocaleString("en-US", { month: "long" }).toUpperCase();
  const first = new Date(y, m, 1).getDay();
  const total = new Date(y, m + 1, 0).getDate();
  let h = `
    <path d="M60 2 L85 -12 L110 2" stroke="${OL}" stroke-width="1.5" fill="none"/>
    <circle cx="85" cy="-12" r="3" fill="#8a8f99"/>
    <rect x="0" y="0" width="170" height="192" rx="4" fill="#fffdf7" ${stroke(2)}/>
    <rect x="0" y="0" width="170" height="12" rx="3" fill="#d9534f" ${stroke(1.5)}/>
    <text x="85" y="34" text-anchor="middle" class="cal-month">${month} ${y}</text>`;
  "SMTWTFS".split("").forEach((d, i) => {
    h += `<text x="${13 + i * 24}" y="52" text-anchor="middle" class="cal-wd">${d}</text>`;
  });
  for (let d = 1; d <= total; d++) {
    const i = first + d - 1, cx = 13 + (i % 7) * 24, cy = 70 + Math.floor(i / 7) * 19;
    if (d <= today) {
      h += `<path d="M${cx - 8} ${cy - 12} L${cx + 8} ${cy + 4} M${cx + 8} ${cy - 12} L${cx - 8} ${cy + 4}" stroke="#e05d6f" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>`;
    }
    h += `<text x="${cx}" y="${cy}" text-anchor="middle" class="cal-day">${d}</text>`;
    if (d === MONTHSARY_DAY) {
      h += `<ellipse cx="${cx}" cy="${cy - 4}" rx="11.5" ry="9.5" fill="none" stroke="#e05d6f" stroke-width="1.8"/>`;
      h += `<text x="${Math.max(24, Math.min(146, cx))}" y="${cy + 15}" text-anchor="middle" class="cal-note">Monthsary</text>`;
    }
  }
  calendar.innerHTML = h;
}
buildCalendar();
setInterval(buildCalendar, 60000);

render();
applyLights();
