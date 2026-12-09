/* =========================================================
   KITCHEN — furniture only for now (its story comes later).
   Uses the drawing helpers from script.js (poly, line, flat, L, R, stroke …).
   ========================================================= */
world = document.getElementById("kitchenWorld");
glows = document.getElementById("kitchenGlows");

/* ---------- room shell ---------- */
poly([[380,120,1],[1220,120,1],[1220,120,FAR],[380,120,FAR]], { fill: "#e9dfcc" });           // ceiling
poly([L(120,1),L(600,1),L(600,FAR),L(120,FAR)], { fill: "#d9cdb4" });                        // left wall
poly([R(120,1),R(600,1),R(600,FAR),R(120,FAR)], { fill: "#cdbfa4" });                        // right wall
poly([[380,600,1],[1220,600,1],[1220,600,FAR],[380,600,FAR]], { fill: "#d8d0c2" });           // tiled floor
for (let X = 380; X <= 1220; X += 70) line([[X,600,1],[X,600,FAR]], { stroke: "#b9ae9c", "stroke-width": 2 });
for (let s = 1.08; s < FAR; s *= 1.08) line([[380,600,s],[1220,600,s]], { stroke: "#b9ae9c", "stroke-width": 2 });
el("rect", { x: 380, y: 120, width: 840, height: 480, fill: "#e6dac2" });                    // back wall
const kEdge = { stroke: OL, "stroke-width": 2.5, "stroke-opacity": .4 };
line([[380,120,1],[380,120,FAR]], kEdge); line([[1220,120,1],[1220,120,FAR]], kEdge);
line([[380,600,1],[380,600,FAR]], kEdge); line([[1220,600,1],[1220,600,FAR]], kEdge);
el("rect", { x: 380, y: 120, width: 840, height: 480, fill: "none", stroke: OL, "stroke-width": 2.5, "stroke-opacity": .4 });

/* ---------- left wall: door back to the living room ---------- */
const kitchenBackDoor = el("g", { "data-action": "toLiving" });
poly([L(212,1.14),L(212,1.42),L(600,1.42),L(600,1.14)], { fill: "#f6efe2", stroke: OL, "stroke-width": 2 }, kitchenBackDoor);
poly([L(224,1.16),L(224,1.40),L(600,1.40),L(600,1.16)], { fill: "#b07c48", stroke: OL, "stroke-width": 2 }, kitchenBackDoor);
poly([L(250,1.185),L(250,1.375),L(400,1.375),L(400,1.185)], { fill: "#a06c3a", stroke: OL, "stroke-width": 1 }, kitchenBackDoor);
poly([L(425,1.185),L(425,1.375),L(575,1.375),L(575,1.185)], { fill: "#a06c3a", stroke: OL, "stroke-width": 1 }, kitchenBackDoor);
flat(386, 415, 1.365, `<ellipse rx="3.5" ry="5" fill="#d9c7a3" ${stroke(1.2)}/><rect x="-1.5" y="-16" width="3" height="30" rx="1.5" fill="#c9b48a" ${stroke(0.8)}/>`, {}, kitchenBackDoor);

/* ---------- back wall: tiles, window, cabinets ---------- */
el("rect", { x: 420, y: 395, width: 660, height: 105, fill: "#cfe6e0" });
for (let x = 420; x <= 1080; x += 30) el("line", { x1: x, y1: 395, x2: x, y2: 500, stroke: "#b5d3cc", "stroke-width": 1.5 });
for (let y = 395; y <= 500; y += 21) el("line", { x1: 420, y1: y, x2: 1080, y2: y, stroke: "#b5d3cc", "stroke-width": 1.5 });

// window above the sink
flat(760, 300, 1, `
  <rect x="-96" y="-76" width="192" height="146" fill="#f6efe2" ${stroke(2)}/>
  <rect x="-86" y="-66" width="172" height="126" fill="url(#gGlass)"/>
  <circle cx="44" cy="-34" r="12" fill="#fff6d5"/><circle cx="49" cy="-38" r="10.5" fill="#18234a"/>
  <circle class="twinkle" cx="-50" cy="-40" r="1.6" fill="#fff"/>
  <circle class="twinkle" cx="-20" cy="-20" r="1.2" fill="#fff" style="animation-delay:1.2s"/>
  <circle class="twinkle" cx="10" cy="-50" r="1.4" fill="#fff" style="animation-delay:2s"/>
  <line x1="0" y1="-66" x2="0" y2="60" stroke="#f6efe2" stroke-width="6"/>
  <path d="M-100 -80 L100 -80 L100 -40 Q75 -30 50 -40 Q25 -30 0 -40 Q-25 -30 -50 -40 Q-75 -30 -100 -40 Z" fill="#e88d8d" ${stroke(2)}/>
  <rect x="-100" y="70" width="200" height="8" rx="2" fill="#f6efe2" ${stroke(1.5)}/>
  <path d="M-80 70 L-84 52 L-66 52 L-70 70 Z" fill="#c9845a" ${stroke(1.2)}/>
  <path d="M-75 52 Q-86 38 -82 30 Q-74 40 -75 52 Q-70 36 -62 32 Q-64 44 -75 52" fill="#5f9e5a" ${stroke(1.2)}/>`);

// upper cabinets (we see their undersides)
for (const [x0, x1] of [[560, 650], [880, 1060]]) {
  poly([[x0,330,1],[x1,330,1],[x1,330,1.1],[x0,330,1.1]], { fill: "#c9b79a", stroke: OL, "stroke-width": 1.5 });
  const w = x1 - x0;
  let doors = "";
  for (let i = 0; i < 2; i++) {
    const dx = i * w / 2;
    doors += `<rect x="${dx + 6}" y="6" width="${w / 2 - 12}" height="98" rx="4" fill="#f4ead8" ${stroke(1.5)}/>
              <rect x="${i === 0 ? dx + w / 2 - 18 : dx + 12}" y="78" width="6" height="18" rx="3" fill="#b89a6a"/>`;
  }
  flat(x0, 220, 1.1, `<rect x="0" y="0" width="${w}" height="110" fill="#efe3cf" ${stroke(2)}/>${doors}`);
}

// range hood above the stove
flat(490, 330, 1.02, `<path d="M-60 0 L60 0 L40 -40 L-40 -40 Z" fill="#c4c9cf" ${stroke(2)}/><rect x="-22" y="-110" width="44" height="70" fill="#b5bbc2" ${stroke(2)}/>`);

/* ---------- counters: stove + sink ---------- */
poly([[420,500,1],[1080,500,1],[1080,500,1.16],[420,500,1.16]], { fill: "#f6f1e8", stroke: OL, "stroke-width": 2 });  // counter top
poly([[430,500,1.02],[552,500,1.02],[552,500,1.12],[430,500,1.12]], { fill: "#2d2f33", stroke: OL, "stroke-width": 1.5 });  // cooktop
flat(460, 500, 1.06, `<ellipse rx="16" ry="4" fill="none" stroke="#6b6f78" stroke-width="2"/>`);
flat(520, 500, 1.06, `<ellipse rx="16" ry="4" fill="none" stroke="#6b6f78" stroke-width="2"/>`);
flat(490, 500, 1.1, `
  <rect x="-26" y="-30" width="52" height="30" rx="5" fill="#d96b5f" ${stroke(2)}/>
  <ellipse cx="0" cy="-30" rx="28" ry="5" fill="#c55a4f" ${stroke(1.5)}/>
  <rect x="-5" y="-40" width="10" height="7" rx="3" fill="#3d4148"/>
  <path d="M-26 -22 L-38 -24 M26 -22 L38 -24" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>`);
poly([[700,500,1.03],[820,500,1.03],[820,500,1.11],[700,500,1.11]], { fill: "#aeb8be", stroke: OL, "stroke-width": 1.5 });  // sink
flat(760, 500, 1.01, `<path d="M0 0 L0 -44 Q0 -56 14 -56 Q26 -56 26 -44 L26 -36" stroke="${OL}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M0 0 L0 -44 Q0 -56 14 -56 Q26 -56 26 -44 L26 -36" stroke="#c4c9cf" stroke-width="4" fill="none" stroke-linecap="round"/>`);
let base = "";
for (let i = 0; i < 6; i++) base += `<rect x="${i * 110 + 6}" y="10" width="98" height="78" rx="4" fill="#f4ead8" ${stroke(1.5)}/><rect x="${i * 110 + 47}" y="18" width="16" height="5" rx="2.5" fill="#b89a6a"/>`;
flat(420, 504, 1.15, `<rect x="0" y="0" width="660" height="96" fill="#efe3cf" ${stroke(2)}/>${base}`);

/* ---------- fridge (right of the counters) ---------- */
poly([[1095,230,1],[1095,600,1],[1095,600,1.18],[1095,230,1.18]], { fill: "#c9d0d6", stroke: OL, "stroke-width": 2 });
poly([[1095,230,1],[1205,230,1],[1205,230,1.18],[1095,230,1.18]], { fill: "#e3e8ec", stroke: OL, "stroke-width": 1.5 });
flat(1095, 230, 1.18, `
  <rect x="0" y="0" width="110" height="370" rx="8" fill="#eef1f4" ${stroke(2.5)}/>
  <line x1="0" y1="126" x2="110" y2="126" stroke="${OL}" stroke-width="2"/>
  <rect x="12" y="70" width="6" height="40" rx="3" fill="#b5bbc2" ${stroke(1)}/>
  <rect x="12" y="140" width="6" height="60" rx="3" fill="#b5bbc2" ${stroke(1)}/>
  <g transform="translate(70,40)"><use href="#heart" fill="#e86a7f"/></g>
  <circle cx="50" cy="180" r="6" fill="#ffd166" ${stroke(1)}/>`);
// ring photo on the fridge (click to zoom)
flat(1095, 230, 1.18, `
  <g transform="rotate(4 80 182)">
    <rect x="60" y="152" width="40" height="60" fill="#fff" ${stroke(1.2)}/>
    <image href="Images/web/2.jpg" x="64" y="156" width="32" height="48" preserveAspectRatio="xMidYMid slice"/>
    <circle cx="80" cy="152" r="4" fill="#e86a7f" ${stroke(1)}/>
  </g>`, { "data-action": "frame" });

/* ---------- right wall: clock showing the real time ---------- */
flat(1220, 250, 1.55, `
  <circle r="26" fill="#f6efe2" ${stroke(2.5)}/>
  <circle r="2.5" fill="${OL}"/>
  <line id="clockHour" x1="0" y1="0" x2="0" y2="-13" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>
  <line id="clockMin" x1="0" y1="0" x2="0" y2="-19" stroke="${OL}" stroke-width="2" stroke-linecap="round"/>`);
function tickClock() {
  const d = new Date(), m = d.getMinutes(), h = (d.getHours() % 12) + m / 60;
  document.getElementById("clockHour").setAttribute("transform", `rotate(${h * 30})`);
  document.getElementById("clockMin").setAttribute("transform", `rotate(${m * 6})`);
}
tickClock();
setInterval(tickClock, 30000);

/* ---------- small dining table for two ---------- */
const chair = (dir) => `
  <path d="M${dir * 40} -150 L${dir * 40} -60" stroke="${OL}" stroke-width="8" stroke-linecap="round"/>
  <path d="M${dir * 40} -150 L${dir * 40} -60" stroke="#a0703f" stroke-width="5" stroke-linecap="round"/>
  <rect x="${dir > 0 ? 0 : -44}" y="-66" width="44" height="9" rx="3" fill="#b07c48" ${stroke(1.8)}/>
  <path d="M${dir * 6} -57 L${dir * 6} 0 M${dir * 38} -57 L${dir * 38} 0" stroke="#8f6237" stroke-width="4"/>`;
flat(700, 600, 1.55, chair(-1));
flat(900, 600, 1.55, chair(1));

/* ---------- THE COUPLE at the table (side view, facing each other) ----------
   Drawn facing right; she is mirrored so she faces left. */
const SKIN = "#f6c9a3";
const legs = (pants) => `
  <path d="M-30 -70 L10 -72" stroke="${OL}" stroke-width="19" stroke-linecap="round"/>
  <path d="M-30 -70 L10 -72" stroke="${pants}" stroke-width="15" stroke-linecap="round"/>
  <path d="M10 -72 L12 -8" stroke="${OL}" stroke-width="17" stroke-linecap="round"/>
  <path d="M10 -72 L12 -8" stroke="${pants}" stroke-width="13" stroke-linecap="round"/>
  <ellipse cx="20" cy="-5" rx="13" ry="6" fill="#e9e4dc" ${stroke(1.8)}/>`;
const face = (eyeX) => `
  <ellipse cx="${eyeX}" cy="-184" rx="2.4" ry="2.9" fill="#2b1d14" class="blink"/>
  <circle cx="${eyeX - 2}" cy="-174" r="4" fill="#ff9fb5" opacity=".5"/>
  <path d="M${eyeX - 2} -171 Q${eyeX + 4} -165 ${eyeX + 9} -172" stroke="#2b1d14" stroke-width="2" fill="none" stroke-linecap="round"/>`;

const HIM_HEAD = `
  <g class="head">
    <circle cx="-18" cy="-182" r="22" fill="${SKIN}" ${stroke(2.2)}/>
    <path d="M-41 -180 Q-44 -206 -18 -207 Q4 -207 4 -192 Q-6 -198 -12 -191 Q-20 -195 -27 -186 Q-30 -176 -37 -172 Z" fill="#7a4a28" ${stroke(2.2)}/>
    <path d="M-32 -204 Q-28 -215 -19 -207 Q-12 -217 -4 -205" fill="#7a4a28" ${stroke(2)}/>
    <circle cx="-26" cy="-179" r="3.5" fill="#efb88e" stroke="#c98f6b" stroke-width="1"/>
    ${face(-5)}
  </g>`;
const HIM_SIDE = `
  ${legs("#3b4a6b")}
  <path d="M-46 -64 Q-50 -122 -38 -150 L-6 -152 Q4 -120 -2 -64 Z" fill="#5d6168" ${stroke(2.2)}/>
  <path d="M-38 -150 Q-52 -146 -48 -126 Q-44 -136 -33 -139 Z" fill="#4c5056" ${stroke(1.5)}/>
  <rect x="-25" y="-164" width="11" height="14" fill="#eab48c"/>
  ${HIM_HEAD}`;
const HER_HAIR_BACK = `<path d="M-42 -186 Q-48 -150 -45 -110 L-24 -112 Q-26 -150 -18 -178 Z" fill="#17120f" ${stroke(2)}/>`;
const HER_HEAD = `
  <g class="head">
    <circle cx="-17" cy="-181" r="21" fill="${SKIN}" ${stroke(2.2)}/>
    <path d="M-40 -178 Q-42 -205 -16 -205 Q7 -205 6 -186 Q-4 -193 -11 -190 Q-16 -184 -24 -180 Q-30 -170 -36 -164 Z" fill="#17120f" ${stroke(2.2)}/>
    ${face(-4)}
    <path d="M-2 -187 L1 -190" stroke="#2b1d14" stroke-width="1.5" stroke-linecap="round"/>
  </g>`;
const HER_SIDE = `
  ${legs("#3d3d4a")}
  ${HER_HAIR_BACK}
  <path d="M-44 -64 Q-48 -118 -36 -146 L-8 -148 Q2 -118 -2 -64 Z" fill="#2b2b30" ${stroke(2.2)}/>
  <path d="M-46 -150 Q-50 -128 -46 -104 L-36 -106 Q-38 -130 -34 -150 Z" fill="#17120f" ${stroke(1.5)}/>
  <rect x="-24" y="-162" width="10" height="13" fill="#eab48c"/>
  ${HER_HEAD}`;
const himSeat = flat(700, 600, 1.55, HIM_SIDE, { "data-action": "couple" });
const herSeat = flat(900, 600, 1.55, `<g transform="scale(-1 1)"><g id="herLean">${HER_SIDE}</g></g>`, { "data-action": "couple" });

// her standing / walking pose (drawn before the table so she walks behind it)
const herWalker = flat(900, 600, 1.55, `
  <g id="gwBody"><g transform="scale(-1 1)">
    <g id="gwLegBack"><path d="M0 -125 L2 -14" stroke="${OL}" stroke-width="19" stroke-linecap="round"/><path d="M0 -125 L2 -14" stroke="#2e2e3a" stroke-width="15" stroke-linecap="round"/><ellipse cx="10" cy="-6" rx="14" ry="6.5" fill="#e9e4dc" ${stroke(1.8)}/></g>
    <g id="gwLegFront"><path d="M0 -125 L2 -14" stroke="${OL}" stroke-width="19" stroke-linecap="round"/><path d="M0 -125 L2 -14" stroke="#3d3d4a" stroke-width="15" stroke-linecap="round"/><ellipse cx="10" cy="-6" rx="14" ry="6.5" fill="#e9e4dc" ${stroke(1.8)}/></g>
    <g id="gwUpper">
      <g transform="translate(17 -60)">${HER_HAIR_BACK}</g>
      <path d="M-20 -116 Q-24 -178 -12 -208 L12 -208 Q22 -178 20 -116 Z" fill="#2b2b30" ${stroke(2.2)}/>
      <rect x="-5" y="-222" width="10" height="14" fill="#eab48c"/>
      <g transform="translate(17 -60)">${HER_HEAD}</g>
      <g id="gwArm">
        <path d="M2 -196 Q8 -162 6 -132" stroke="${OL}" stroke-width="13" fill="none" stroke-linecap="round"/>
        <path d="M2 -196 Q8 -162 6 -132" stroke="${SKIN}" stroke-width="9" fill="none" stroke-linecap="round"/>
        <ellipse cx="3" cy="-192" rx="8" ry="11" fill="#2b2b30" ${stroke(1.5)}/>
        <circle cx="6" cy="-128" r="6" fill="${SKIN}" ${stroke(1.8)}/>
      </g>
    </g>
  </g></g>`, { "data-action": "couple" });

/* ---------- table + 3rd monthsary cake ---------- */
flat(800, 600, 1.6, `
  <ellipse cx="0" cy="-92" rx="80" ry="16" fill="#c08b55" ${stroke(2.5)}/>
  <rect x="-6" y="-88" width="12" height="80" fill="#8f6237" ${stroke(1.5)}/>
  <ellipse cx="0" cy="-4" rx="30" ry="6" fill="#8f6237" ${stroke(1.5)}/>
  <ellipse cx="-52" cy="-93" rx="15" ry="4" fill="#fbfaf6" ${stroke(1.5)}/>
  <ellipse cx="52" cy="-93" rx="15" ry="4" fill="#fbfaf6" ${stroke(1.5)}/>
  <path d="M-38 -96 L-30 -91 M38 -96 L30 -91" stroke="#b5bbc2" stroke-width="2" stroke-linecap="round"/>`);
const CAKE = `
  <ellipse cx="0" cy="-95" rx="40" ry="6" fill="#fbfaf6" ${stroke(1.8)}/>
  <rect x="-32" y="-126" width="64" height="31" rx="5" fill="#ff9fb5" ${stroke(2)}/>
  <path d="M-32 -120 Q-32 -126 -26 -126 L26 -126 Q32 -126 32 -120 L32 -116 Q28 -110 24 -116 Q20 -108 14 -116 Q8 -110 2 -116 Q-4 -108 -10 -116 Q-16 -110 -22 -116 Q-27 -109 -32 -116 Z" fill="#fff6f0"/>
  <rect x="-20" y="-147" width="40" height="22" rx="4" fill="#ff7a9a" ${stroke(2)}/>
  <path d="M-20 -142 Q-20 -147 -15 -147 L15 -147 Q20 -147 20 -142 L20 -139 Q16 -134 12 -139 Q8 -133 3 -139 Q-2 -134 -7 -139 Q-12 -133 -16 -139 Q-19 -135 -20 -139 Z" fill="#fff6f0"/>
  <circle cx="-22" cy="-104" r="2" fill="#ffd166"/><circle cx="-8" cy="-100" r="2" fill="#8fd3ff"/>
  <circle cx="8" cy="-104" r="2" fill="#ffd166"/><circle cx="22" cy="-100" r="2" fill="#8fd3ff"/>
  <g transform="translate(-11,-110) scale(.55)"><use href="#heart" fill="#e05d6f"/></g>
  <g transform="translate(11,-110) scale(.55)"><use href="#heart" fill="#e05d6f"/></g>
  <text x="0" y="-149" text-anchor="middle" class="cake-num">3</text>
  <line x1="0" y1="-166" x2="0" y2="-170" stroke="${OL}" stroke-width="1.2"/>
  <path class="flame" d="M0 -184 Q5 -177 0 -170 Q-5 -177 0 -184 Z" fill="#ffb703"/>`;
const tableCake = flat(800, 600, 1.6, CAKE, { "data-action": "cake" });

// their arms resting on the table, hands near the cake
const arm = (sleeve, bare) => `
  <path d="M-22 -142 Q-16 -104 22 -92" stroke="${OL}" stroke-width="14" fill="none" stroke-linecap="round"/>
  <path d="M-22 -142 Q-16 -104 22 -92" stroke="${bare ? SKIN : sleeve}" stroke-width="10" fill="none" stroke-linecap="round"/>
  ${bare ? `<ellipse cx="-20" cy="-136" rx="8" ry="11" fill="${sleeve}" ${stroke(1.5)}/>` : ""}
  <circle cx="26" cy="-92" r="6.5" fill="${SKIN}" ${stroke(1.8)}/>`;
const himArm = flat(700, 600, 1.55, arm("#5d6168", false), { "data-action": "couple" });
const herArm = flat(900, 600, 1.55, `<g transform="scale(-1 1)"><g id="herArmLean">${arm("#2b2b30", true)}</g></g>`, { "data-action": "couple" });
// her breath + the candle smoke (on the cake)
flat(800, 600, 1.6, `
  <g id="puff" opacity="0">
    <path d="M78 -178 Q68 -182 58 -178" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <path d="M56 -171 Q46 -175 36 -171" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <path d="M38 -183 Q30 -186 22 -183" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  </g>
  <g id="smoke" opacity="0"><path d="M0 -172 Q-6 -182 0 -190 Q6 -198 0 -206 Q-5 -212 -1 -220" stroke="#d8d8d8" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`);

ACTIONS.cake = () => { const [x, y] = P(800, 430, 1.6); burst(x, y, 14); };

/* ---------- him walking in with the cake (standing pose, facing right) ---------- */
const leg = (pants) => `
  <path d="M0 -125 L2 -14" stroke="${OL}" stroke-width="19" stroke-linecap="round"/>
  <path d="M0 -125 L2 -14" stroke="${pants}" stroke-width="15" stroke-linecap="round"/>
  <ellipse cx="10" cy="-6" rx="14" ry="6.5" fill="#e9e4dc" ${stroke(1.8)}/>`;
const walker = flat(700, 600, 1.55, `
  <g id="wkBody">
    <g id="wkLegBack">${leg("#2f3b57")}</g>
    <g id="wkLegFront">${leg("#3b4a6b")}</g>
    <g id="wkUpper">
      <path d="M-22 -116 Q-26 -180 -14 -212 L14 -212 Q24 -180 22 -116 Z" fill="#5d6168" ${stroke(2.2)}/>
      <path d="M-14 -212 Q-30 -208 -26 -188 Q-22 -198 -10 -200 Z" fill="#4c5056" ${stroke(1.5)}/>
      <rect x="-5" y="-226" width="11" height="16" fill="#eab48c"/>
      <g transform="translate(18 -60)">${HIM_HEAD}</g>
      <g id="wkArm">
        <path d="M6 -198 Q14 -160 40 -142" stroke="${OL}" stroke-width="14" fill="none" stroke-linecap="round"/>
        <path d="M6 -198 Q14 -160 40 -142" stroke="#5d6168" stroke-width="10" fill="none" stroke-linecap="round"/>
        <circle cx="46" cy="-140" r="6.5" fill="${SKIN}" ${stroke(1.8)}/>
      </g>
      <g id="wkHugArm" opacity="0">
        <path d="M6 -198 Q30 -204 52 -186" stroke="${OL}" stroke-width="14" fill="none" stroke-linecap="round"/>
        <path d="M6 -198 Q30 -204 52 -186" stroke="#5d6168" stroke-width="10" fill="none" stroke-linecap="round"/>
        <circle cx="54" cy="-183" r="6.5" fill="${SKIN}" ${stroke(1.8)}/>
      </g>
    </g>
  </g>
  <g id="wkCake"><g transform="translate(0 95)">${CAKE}</g></g>`, { "data-action": "couple" });

// her arm around him (drawn after him so it sits on his back)
const herHugArm = flat(900, 600, 1.55, `
  <g id="gwHugWrap" opacity="0">
    <path d="M3 -190 Q18 -152 50 -148" stroke="${OL}" stroke-width="13" fill="none" stroke-linecap="round"/>
    <path d="M3 -190 Q18 -152 50 -148" stroke="${SKIN}" stroke-width="9" fill="none" stroke-linecap="round"/>
    <ellipse cx="3" cy="-192" rx="8" ry="11" fill="#2b2b30" ${stroke(1.5)}/>
    <circle cx="52" cy="-148" r="6" fill="${SKIN}" ${stroke(1.8)}/>
  </g>`, { "data-action": "couple" });

const $k = (id) => document.getElementById(id);
const setT = (id, t) => $k(id).setAttribute("transform", t);
const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
const ph = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));   // 0→1 between a and b
let cakeAnim = null;

/* The little story (times in ms):
   he walks in with the cake → puts it down → she leans in and blows the candle
   → she gets up and walks to him → they hug. */
const T = {
  walk: [0, 2800], place: [2800, 3700],
  leanIn: [4000, 4400], puff: [4300, 4900], flameOut: [4600, 4800], smoke: [4750, 5900], leanOut: [5000, 5400],
  himStep: [5400, 6000], herStand: [5600, 6000], herWalk: [6000, 7800], hug: [7800, 8400], end: 10000,
};
const START = -240, STOP = -22, STOP2 = -55;   // his positions (local units)
const HER_TARGET = -205;                       // how far she walks (local units)
const HOLD = { x: 54, y: -143 };                // cake in his hands
const TABLE = { x: 100, y: -90 };                // cake on the table

const walkLegs = (id, t, p, amp) => {
  const swing = Math.sin(t / 170) * amp * (p > 0 && p < 1 ? 1 - Math.max(0, p - 0.85) / 0.15 : 0);
  setT(id + "LegFront", `rotate(${swing} 0 -125)`);
  setT(id + "LegBack", `rotate(${-swing} 0 -125)`);
  return p > 0 && p < 1 ? -Math.abs(Math.sin(t / 170)) * 4 : 0;   // little bounce
};

// draw the scene as it looks t ms after it starts
function cakeSceneAt(t) {
  const pWalk = ph(t, ...T.walk), pPlace = ph(t, ...T.place), pStep = ph(t, ...T.himStep);
  const pHug = ease(ph(t, ...T.hug));

  /* him */
  himSeat.style.opacity = himArm.style.opacity = 0;
  walker.style.opacity = 1;
  let x = START + (STOP - START) * (1 - Math.pow(1 - pWalk, 1.6)) + (STOP2 - STOP) * ease(pStep);
  const bobHim = t < T.walk[1] ? walkLegs("wk", t, pWalk, 20) : walkLegs("wk", t, pStep, 12);
  setT("wkBody", `translate(${x} ${bobHim})`);
  setT("wkUpper", `rotate(${24 * Math.sin(Math.PI * ease(pPlace)) + 4 * pHug} 0 -120)`);
  $k("wkArm").style.opacity = 1 - pHug;
  $k("wkHugArm").style.opacity = pHug;

  /* the cake: in his hands → on the table */
  const q = ease(pPlace);
  const cx = STOP + HOLD.x + (TABLE.x - STOP - HOLD.x) * q;
  const cy = (t < T.walk[1] ? HOLD.y + bobHim : HOLD.y + (TABLE.y - HOLD.y) * q - Math.sin(Math.PI * q) * 20);
  setT("wkCake", `translate(${t < T.walk[1] ? x + HOLD.x : cx} ${cy}) scale(${1 + 0.03 * q})`);
  const onTable = t >= T.place[1];
  $k("wkCake").style.opacity = onTable ? 0 : 1;
  tableCake.style.opacity = onTable ? 1 : 0;

  /* her blowing the candle */
  const lean = 14 * (ease(ph(t, ...T.leanIn)) - ease(ph(t, ...T.leanOut)));
  setT("herLean", `rotate(${lean} -24 -66)`);
  setT("herArmLean", `rotate(${lean} -24 -66)`);
  const pPuff = ph(t, ...T.puff);
  $k("puff").setAttribute("opacity", pPuff > 0 && pPuff < 1 ? 0.85 * Math.sin(Math.PI * pPuff) : 0);
  setT("puff", `translate(${-24 * ((pPuff * 3) % 1)} 0)`);
  const flame = 1 - ph(t, ...T.flameOut);
  tableCake.querySelector(".flame").style.opacity = flame;
  const pSmoke = ph(t, ...T.smoke);
  $k("smoke").setAttribute("opacity", pSmoke > 0 && pSmoke < 1 ? 0.8 * Math.sin(Math.PI * pSmoke) : 0);
  setT("smoke", `translate(0 ${-18 * pSmoke})`);
  KG.candle.classList.toggle("off", !(onTable && flame > 0.5));

  /* her standing up and walking to him */
  const pStand = ph(t, ...T.herStand), pHerWalk = ph(t, ...T.herWalk);
  herSeat.style.opacity = herArm.style.opacity = 1 - pStand;
  herWalker.style.opacity = pStand;
  const dx = HER_TARGET * (1 - Math.pow(1 - pHerWalk, 1.5));
  const bobHer = walkLegs("gw", t, pHerWalk, 18);
  setT("gwBody", `translate(${dx} ${bobHer})`);
  setT("gwUpper", `rotate(${4 * pHug} 0 -120)`);
  $k("gwArm").style.opacity = 1 - pHug;
  setT("gwHugWrap", `translate(${dx} 0) scale(-1 1) rotate(${4 * pHug} 0 -120)`);
  $k("gwHugWrap").setAttribute("opacity", pHug);

  return t >= T.end;
}

function playCakeScene() {
  cancelAnimationFrame(cakeAnim);
  const t0 = performance.now();
  const fired = {};
  const once = (key, at, fn, t) => { if (t >= at && !fired[key]) { fired[key] = true; fn(); } };
  const step = (now) => {
    const t = now - t0;
    const done = cakeSceneAt(t);
    once("puff", T.puff[0], () => sfx("blow"), t);
    once("hugSound", T.hug[0] + 200, () => sfx("chime"), t);
    once("blown", T.flameOut[1] + 50, () => { const [x, y] = P(800, 600 - 190, 1.6); burst(x, y, 8); }, t);
    once("hug1", T.hug[1], () => { const [x, y] = P(700 + (STOP2 + 30), 600 - 260, 1.55); burst(x, y, 14); }, t);
    once("hug2", T.hug[1] + 1100, () => { const [x, y] = P(700 + (STOP2 + 30), 600 - 260, 1.55); burst(x, y, 14); }, t);
    if (!done) cakeAnim = requestAnimationFrame(step);
  };
  cakeAnim = requestAnimationFrame(step);
}
ROOM_ENTER.kitchen = () => { cancelAnimationFrame(cakeAnim); cakeSceneAt(0); setTimeout(playCakeScene, 350); };

// pendant lamp over the table (click to toggle)
flat(800, 120, 1.5, `
  <line x1="0" y1="0" x2="0" y2="120" stroke="${OL}" stroke-width="2"/>
  <path d="M-36 152 Q-36 118 0 116 Q36 118 36 152 Z" fill="#e8a05a" ${stroke(2)}/>
  <ellipse cx="0" cy="152" rx="36" ry="5" fill="#fff3b0" ${stroke(1.5)}/>`, { "data-action": "pendant" });

/* ---------- lights ---------- */
const KG = {};
KG.pendant = flat(800, 120, 1.5, `
  <polygon points="-34,154 34,154 120,300 -120,300" fill="url(#gCone)"/>
  <ellipse cx="0" cy="300" rx="160" ry="50" fill="url(#gWarm)"/>
  <circle cx="0" cy="152" r="44" fill="url(#gWarm)"/>`, {}, glows);
KG.candle = flat(800, 600, 1.6, `<circle cx="0" cy="-178" r="40" fill="url(#gWarm)" class="flicker"/>`, {}, glows);
KG.counter = el("g", {}, glows);
flat(760, 330, 1.05, `<ellipse cx="0" cy="40" rx="360" ry="60" fill="url(#gWarm)" opacity=".5"/>`, {}, KG.counter);

const kitchenState = { pendant: true };
function applyKitchenLights() {
  document.getElementById("kitchenNight").setAttribute("opacity", kitchenState.pendant ? 0.35 : 0.5);
  KG.pendant.classList.toggle("off", !kitchenState.pendant);
}
ACTIONS.pendant = () => { kitchenState.pendant = !kitchenState.pendant; applyKitchenLights(); };

ROOM_LAYERS.kitchen = document.getElementById("roomKitchen");

cakeSceneAt(0);   // the cake scene starts from the beginning
render();
applyKitchenLights();
