/* =========================================================
   PEOPLE — front-view cartoon characters for the story.
   person({...}) returns SVG markup. Origin (0,0) = between the feet.
   Head centre is at (0,-262), shoulders at y -220, hips at y -126.
   ========================================================= */
const SK = "#f6c9a3", SK_DARK = "#eab48c";   // skin tones

const OUTFITS = {
  hoodie:     { top: "#5d6168", shade: "#4c5056", pants: "#3b4a6b", hood: true },
  work:       { top: "#cfe0f0", shade: "#b4c9de", pants: "#3b3f4a", collar: "#ffffff", lanyard: true },
  polo:       { top: "#f7f5ef", shade: "#dcd6c8", pants: "#3b4a6b", collar: "#3b6fd1", polo: true, short: true, sleeveTop: "#3b6fd1" },
  jacket:     { top: "#26262b", shade: "#18181c", pants: "#3b4a6b", jacket: true },
  herHome:    { top: "#f2a7b8", shade: "#e08fa3", pants: "#7d6a9e", short: true },
  herDate:    { top: "#2b2b30", shade: "#1f1f24", pants: "#3d3d4a", short: true },
  friendGuy:  { top: "#4a7fd1", shade: "#3b6bb5", pants: "#4a4a55", short: true },
  friendGirl: { top: "#f2c86b", shade: "#ddb257", pants: "#5a6b8c", short: true },
};
const HAIR = { boy: "#7a4a28", girl: "#17120f", friendGuy: "#1f1a17", friendGirl: "#6b4226" };

/* ---------- faces (centred on the head centre) ---------- */
function faceOf(expr = "smile") {
  const eyes = {
    normal: `<ellipse cx="-11" cy="2" rx="3.3" ry="3.8" fill="#2b1d14" class="blink"/><ellipse cx="11" cy="2" rx="3.3" ry="3.8" fill="#2b1d14" class="blink"/>`,
    happy:  `<path d="M-15 4 Q-11 -3 -7 4 M7 4 Q11 -3 15 4" stroke="#2b1d14" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
    closed: `<path d="M-15 2 Q-11 7 -7 2 M7 2 Q11 7 15 2" stroke="#2b1d14" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    wide:   `<circle cx="-11" cy="2" r="4.4" fill="#2b1d14"/><circle cx="11" cy="2" r="4.4" fill="#2b1d14"/><circle cx="-9.5" cy="0.5" r="1.4" fill="#fff"/><circle cx="12.5" cy="0.5" r="1.4" fill="#fff"/>`,
    side:   `<ellipse cx="-8" cy="2" rx="3.3" ry="3.8" fill="#2b1d14" class="blink"/><ellipse cx="14" cy="2" rx="3.3" ry="3.8" fill="#2b1d14" class="blink"/>`,
    sideL:  `<ellipse cx="-14" cy="2" rx="3.3" ry="3.8" fill="#2b1d14" class="blink"/><ellipse cx="8" cy="2" rx="3.3" ry="3.8" fill="#2b1d14" class="blink"/>`,
  };
  const brows = {
    normal: `<path d="M-17 -8 L-7 -7 M7 -7 L17 -8" stroke="#3b2414" stroke-width="2.4" stroke-linecap="round"/>`,
    sad:    `<path d="M-17 -6 L-7 -10 M7 -10 L17 -6" stroke="#3b2414" stroke-width="2.4" stroke-linecap="round"/>`,
    raised: `<path d="M-17 -8 L-7 -7 M7 -11 L17 -14" stroke="#3b2414" stroke-width="2.4" stroke-linecap="round"/>`,
    up:     `<path d="M-17 -11 L-7 -12 M7 -12 L17 -11" stroke="#3b2414" stroke-width="2.4" stroke-linecap="round"/>`,
    focus:  `<path d="M-17 -10 L-7 -6 M7 -6 L17 -10" stroke="#3b2414" stroke-width="2.4" stroke-linecap="round"/>`,
  };
  const mouths = {
    smile: `<path d="M-6 14 Q1 20 8 13" stroke="#2b1d14" stroke-width="2.3" fill="none" stroke-linecap="round"/>`,
    big:   `<path d="M-9 12 Q0 28 9 12 Z" fill="#7a2c3a" stroke="#2b1d14" stroke-width="2" stroke-linejoin="round"/><path d="M-4 20 Q0 24 4 20" fill="#e8758a"/>`,
    o:     `<ellipse cx="1" cy="16" rx="4" ry="5" fill="#7a2c3a" stroke="#2b1d14" stroke-width="1.8"/>`,
    flat:  `<path d="M-5 16 L5 16" stroke="#2b1d14" stroke-width="2.3" stroke-linecap="round"/>`,
    sad:   `<path d="M-6 18 Q0 13 6 18" stroke="#2b1d14" stroke-width="2.3" fill="none" stroke-linecap="round"/>`,
    shy:   `<path d="M-4 15 Q0 18 4 15" stroke="#2b1d14" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
    pout:  `<path d="M-4 15 Q0 11 4 15 Q0 19 -4 15 Z" fill="#c8566b" stroke="#2b1d14" stroke-width="1.6"/>`,
  };
  const E = {
    smile:     ["normal", "normal", "smile", .45],
    happy:     ["happy", "normal", "big", .55],
    laugh:     ["happy", "up", "big", .6],
    shy:       ["normal", "normal", "shy", .8],
    puzzled:   ["normal", "raised", "flat", .3],
    surprised: ["wide", "up", "o", .5],
    sleepy:    ["closed", "normal", "shy", .35],
    sad:       ["normal", "sad", "sad", .4],
    cry:       ["closed", "sad", "sad", .55],
    focus:     ["normal", "focus", "flat", .3],
    pout:      ["normal", "normal", "pout", .5],
    look:      ["side", "normal", "shy", .6],
    lookL:     ["sideL", "normal", "shy", .7],
    tearful:   ["normal", "sad", "sad", .45],
    happyTears:["happy", "up", "big", .65],
  }[expr] || ["normal", "normal", "smile", .45];
  let f = eyes[E[0]] + brows[E[1]] + mouths[E[2]] +
    `<circle cx="-18" cy="11" r="5.5" fill="#ff8fa8" opacity="${E[3]}"/><circle cx="18" cy="11" r="5.5" fill="#ff8fa8" opacity="${E[3]}"/>`;
  if (expr === "tearful") {   // one tear slowly rolls down the cheek
    f += `<g class="tearOnce"><path d="M12 8 Q9 14 12 17 Q15 14 12 8 Z" fill="#8fd3ff" stroke="#3b6b8f" stroke-width="1"/></g>`;
  }
  if (expr === "cry" || expr === "happyTears") {
    f += `<g class="tear"><path d="M-12 8 Q-15 14 -12 17 Q-9 14 -12 8 Z" fill="#8fd3ff" stroke="#3b6b8f" stroke-width="1"/></g>
          <g class="tear" style="animation-delay:.6s"><path d="M12 8 Q9 14 12 17 Q15 14 12 8 Z" fill="#8fd3ff" stroke="#3b6b8f" stroke-width="1"/></g>`;
  }
  return f;
}

/* ---------- hair behind the head (long hair) ---------- */
function hairBack(kind) {
  if (kind === "girl") return `<path d="M-33 -6 Q-40 -42 0 -42 Q40 -42 33 -6 L42 92 Q0 104 -42 92 Z" fill="${HAIR.girl}" stroke="${OL}" stroke-width="2.2" stroke-linejoin="round"/>`;
  if (kind === "friendGirl") return `<path d="M-30 -10 Q-34 -40 0 -40 Q34 -40 30 -10 L34 36 Q0 44 -34 36 Z" fill="${HAIR.friendGirl}" stroke="${OL}" stroke-width="2.2"/>`;
  return "";
}

/* ---------- the head (centred on 0,0) ---------- */
function headOf(kind, expr) {
  const S = `stroke="${OL}" stroke-width="2.4" stroke-linejoin="round"`;
  let h = "";
  if (kind === "boy" || kind === "friendGuy")
    h += `<circle cx="-29" cy="2" r="7" fill="${SK_DARK}" ${S}/><circle cx="29" cy="2" r="7" fill="${SK_DARK}" ${S}/>`;
  h += `<circle cx="0" cy="0" r="30" fill="${SK}" ${S}/>`;
  h += faceOf(expr);
  if (kind === "boy")
    h += `<path d="M-31 -2 Q-36 -36 -12 -37 Q-15 -50 0 -43 Q9 -56 17 -41 Q34 -46 31 -26 Q40 -16 31 3 Q27 -16 17 -19 Q8 -9 -2 -19 Q-14 -9 -24 -16 Q-28 -8 -31 -2 Z" fill="${HAIR.boy}" ${S}/>`;
  if (kind === "girl")
    h += `<path d="M-31 6 Q-34 -34 0 -35 Q34 -34 31 6 Q27 -14 12 -20 Q3 -12 -4 -22 Q-20 -16 -31 6 Z" fill="${HAIR.girl}" ${S}/>
          <path d="M-31 2 Q-37 44 -31 86 L-23 84 Q-27 44 -24 8 Z M31 2 Q37 44 31 86 L23 84 Q27 44 24 8 Z" fill="${HAIR.girl}" ${S}/>`;
  if (kind === "friendGuy")
    h += `<path d="M-30 -4 Q-32 -34 0 -34 Q32 -34 30 -4 Q24 -20 0 -22 Q-24 -20 -30 -4 Z" fill="${HAIR.friendGuy}" ${S}/>`;
  if (kind === "friendGirl")
    h += `<path d="M-31 4 Q-33 -33 0 -34 Q33 -33 31 4 Q20 -18 0 -20 Q-20 -18 -31 4 Z" fill="${HAIR.friendGirl}" ${S}/>`;
  return h;
}

/* ---------- arms ---------- */
function armOf(side, pose, o) {
  const sx = side * 36, sy = -220;
  const P = {
    down:  [`M${sx} ${sy} Q${side * 50} -180 ${side * 44} -134`, side * 44, -130],
    phone: [`M${sx} ${sy} Q${side * 48} -176 ${side * 13} -172`, side * 13, -172],
    wave:  [`M${sx} ${sy} Q${side * 64} -246 ${side * 64} -298`, side * 64, -304],
    up:    [`M${sx} ${sy} Q${side * 64} -246 ${side * 66} -300`, side * 66, -306],
    gun:   [`M${sx} ${sy} Q${side * 34} -190 ${side * 7} -186`, side * 7, -186],
    mouth: [`M${sx} ${sy} Q${side * 40} -186 ${side * 8} -238`, side * 8, -242],
    cup:   [`M${sx} ${sy} Q${side * 46} -178 ${side * 16} -170`, side * 16, -170],
    peace: [`M${sx} ${sy} Q${side * 66} -232 ${side * 40} -286`, side * 40, -292],
    hip:   [`M${sx} ${sy} Q${side * 64} -186 ${side * 34} -150`, side * 34, -150],
    table: [`M${sx} ${sy} Q${side * 48} -176 ${side * 22} -150`, side * 22, -148],
    wipe:  [`M${sx} ${sy} Q${side * 46} -196 ${side * 15} -250`, side * 15, -256],
  }[pose] || [`M${sx} ${sy} Q${side * 50} -180 ${side * 44} -134`, side * 44, -130];
  const sleeve = o.short ? SK : o.top;
  let a = `<path d="${P[0]}" stroke="${OL}" stroke-width="16" fill="none" stroke-linecap="round"/>
           <path d="${P[0]}" stroke="${sleeve}" stroke-width="11.5" fill="none" stroke-linecap="round"/>`;
  if (o.short) {
    const cx = sx - side * 2, cy = sy + 6;
    a += `<ellipse cx="${cx}" cy="${cy}" rx="10" ry="13" fill="${o.top}" stroke="${OL}" stroke-width="2"/>`;
    // coloured upper part of the sleeve (his photobooth polo)
    if (o.sleeveTop) a += `<path d="M${cx - 10} ${cy} A10 13 0 0 1 ${cx + 10} ${cy} Z" fill="${o.sleeveTop}" stroke="${OL}" stroke-width="2" stroke-linejoin="round"/>`;
  }
  if (pose === "peace") {
    a += `<path d="M${P[1] - 3} ${P[2] - 4} L${P[1] - 7} ${P[2] - 20} M${P[1] + 3} ${P[2] - 4} L${P[1] + 6} ${P[2] - 20}" stroke="${OL}" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M${P[1] - 3} ${P[2] - 4} L${P[1] - 7} ${P[2] - 20} M${P[1] + 3} ${P[2] - 4} L${P[1] + 6} ${P[2] - 20}" stroke="${SK}" stroke-width="3.6" stroke-linecap="round"/>`;
  }
  a += `<circle cx="${P[1]}" cy="${P[2]}" r="7.5" fill="${SK}" stroke="${OL}" stroke-width="2"/>`;
  if (pose === "wave") {
    // shoulder is the bottom corner of this arm's box, so it swings from the shoulder
    return `<g class="waving" style="transform-origin:${side > 0 ? "0% 100%" : "100% 100%"}">${a}</g>`;
  }
  return a;
}

/* ---------- the whole person ----------
   o = { hair:"boy"|"girl"|"friendGuy"|"friendGirl", outfit:"hoodie"|..., expr:"smile"|...,
         arms:"down"|"phone"|... (or [left, right]), sit:false, walk:false, back:false } */
function person(opt) {
  const o = { hair: "boy", outfit: "hoodie", expr: "smile", arms: "down", ...opt };
  const fit = OUTFITS[o.outfit] || OUTFITS.hoodie;
  const [aL, aR] = Array.isArray(o.arms) ? o.arms : [o.arms, o.arms];
  const S = `stroke="${OL}" stroke-width="2.4" stroke-linejoin="round"`;
  let p = "";

  if (o.back) return personBack(o, fit, aL, aR);

  p += `<g transform="translate(0 -262)">${hairBack(o.hair)}</g>`;
  if (!o.sit) {
    p += `<g class="${o.walk ? "legL" : ""}"><path d="M-30 -130 L-6 -130 L-7 -12 L-29 -12 Z" fill="${fit.pants}" ${S}/><ellipse cx="-19" cy="-7" rx="15" ry="7" fill="#e9e4dc" ${S}/></g>
          <g class="${o.walk ? "legR" : ""}"><path d="M6 -130 L30 -130 L29 -12 L7 -12 Z" fill="${fit.pants}" ${S}/><ellipse cx="19" cy="-7" rx="15" ry="7" fill="#e9e4dc" ${S}/></g>`;
  }
  // arms that go behind the body
  const behind = ["down", "hip"];
  if (behind.includes(aL)) p += armOf(-1, aL, fit);
  if (behind.includes(aR)) p += armOf(1, aR, fit);
  // torso
  p += `<path d="M-40 -212 Q-40 -228 -26 -230 L26 -230 Q40 -228 40 -212 L36 -124 Q0 -118 -36 -124 Z" fill="${fit.top}" ${S}/>`;
  p += `<rect x="-8" y="-244" width="16" height="16" fill="${SK_DARK}"/>`;
  if (fit.hood) {
    p += `<path d="M-24 -230 Q0 -210 24 -230 Q12 -246 0 -240 Q-12 -246 -24 -230 Z" fill="${fit.shade}" ${S}/>
          <path d="M-8 -222 L-9 -190 M8 -222 L9 -190" stroke="#d9dce0" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M-22 -160 L22 -160 L26 -136 L-26 -136 Z" fill="${fit.shade}" stroke="${OL}" stroke-width="1.6"/>`;
  } else if (fit.jacket) {
    // open black jacket over a white shirt
    p += `<path d="M-14 -230 L14 -230 L11 -124 L-11 -124 Z" fill="#f4f1ea" stroke="${OL}" stroke-width="1.8"/>
          <path d="M-14 -230 Q-4 -214 -12 -196 L-11 -124 M14 -230 Q4 -214 12 -196 L11 -124" stroke="#3a3a42" stroke-width="3" fill="none"/>
          <path d="M-26 -230 L-14 -230 L-22 -200 Z M26 -230 L14 -230 L22 -200 Z" fill="#3a3a42" ${S}/>
          <rect x="-34" y="-160" width="14" height="4" rx="2" fill="#3a3a42"/><rect x="20" y="-160" width="14" height="4" rx="2" fill="#3a3a42"/>`;
  } else if (fit.polo) {
    p += `<path d="M-15 -230 L0 -208 L15 -230 L8 -233 L0 -220 L-8 -233 Z" fill="#ffffff" ${S}/>
          <path d="M-15 -230 L0 -208 L15 -230" stroke="${fit.collar}" stroke-width="2.6" fill="none"/>
          <circle cx="0" cy="-200" r="1.8" fill="${OL}"/><circle cx="0" cy="-190" r="1.8" fill="${OL}"/>`;
  } else if (fit.collar) {
    p += `<path d="M-16 -231 L-4 -214 L0 -226 L4 -214 L16 -231 L8 -234 L0 -226 L-8 -234 Z" fill="${fit.collar}" ${S}/>
          <path d="M0 -222 L0 -128" stroke="${fit.shade}" stroke-width="2"/>`;
    if (fit.lanyard) p += `<path d="M-12 -228 L-4 -176 M12 -228 L4 -176" stroke="#3b6fd1" stroke-width="2.6"/>
          <rect x="-11" y="-178" width="22" height="28" rx="3" fill="#fff" stroke="${OL}" stroke-width="1.6"/><rect x="-7" y="-172" width="14" height="10" fill="#9ec0ea"/>`;
  } else {
    p += `<path d="M-14 -230 Q0 -216 14 -230" stroke="${fit.shade}" stroke-width="3" fill="none"/>`;
  }
  // the head
  p += `<g transform="translate(0 -262)">${headOf(o.hair, o.expr)}</g>`;
  // phone / gun / cup held in front
  if (aL === "phone" && aR === "phone")
    p += `<rect x="-17" y="-206" width="34" height="56" rx="6" fill="#2b2f36" ${S}/><rect x="-13" y="-201" width="26" height="44" rx="3" fill="#cfe0ff"/>`;
  if (aL === "gun" && aR === "gun")
    p += `<rect x="-16" y="-200" width="32" height="22" rx="6" fill="#3a3f48" ${S}/><circle cx="0" cy="-189" r="6.5" fill="#1a1d22" stroke="#ff6b3d" stroke-width="2"/>`;
  // arms in front of the body
  if (!behind.includes(aL)) p += armOf(-1, aL, fit);
  if (!behind.includes(aR)) p += armOf(1, aR, fit);
  if (aR === "cup") p += `<rect x="6" y="-186" width="22" height="26" rx="4" fill="#fbfaf6" ${S}/><rect x="6" y="-180" width="22" height="7" fill="#c98b5a"/>`;
  return `<g class="${o.walk ? "walkbob" : ""}">${p}</g>`;
}

/* ---------- seen from behind (used outside the bus) ---------- */
function personBack(o, fit, aL, aR) {
  const S = `stroke="${OL}" stroke-width="2.4" stroke-linejoin="round"`;
  let p = `<path d="M-30 -130 L-6 -130 L-7 -12 L-29 -12 Z" fill="${fit.pants}" ${S}/><ellipse cx="-19" cy="-7" rx="15" ry="7" fill="#e9e4dc" ${S}/>
           <path d="M6 -130 L30 -130 L29 -12 L7 -12 Z" fill="${fit.pants}" ${S}/><ellipse cx="19" cy="-7" rx="15" ry="7" fill="#e9e4dc" ${S}/>`;
  if (aL !== "wave") p += armOf(-1, "down", fit);
  if (aR !== "wave") p += armOf(1, "down", fit);
  p += `<path d="M-40 -212 Q-40 -228 -26 -230 L26 -230 Q40 -228 40 -212 L36 -124 Q0 -118 -36 -124 Z" fill="${fit.top}" ${S}/>`;
  if (aL === "wave") p += armOf(-1, "wave", fit);
  if (aR === "wave") p += armOf(1, "wave", fit);
  if (o.hair === "girl") {
    // back of the head + long hair down the back
    p += `<g transform="translate(0 -262)">
          <path d="M-31 -2 Q-34 -34 0 -34 Q34 -34 31 -2 L38 92 Q0 104 -38 92 Z" fill="${HAIR.girl}" ${S}/>
          <path d="M-14 -24 Q-18 30 -14 86 M0 -30 Q2 30 0 92 M14 -24 Q18 30 14 86" stroke="#2c2622" stroke-width="2" fill="none"/>
        </g>`;
  } else {
    // short hair: neck, ears and the back of the head
    p += `<rect x="-8" y="-244" width="16" height="16" fill="${SK_DARK}"/>
        <g transform="translate(0 -262)">
          <circle cx="-29" cy="2" r="7" fill="${SK_DARK}" ${S}/><circle cx="29" cy="2" r="7" fill="${SK_DARK}" ${S}/>
          <circle cx="0" cy="0" r="30" fill="${HAIR[o.hair] || HAIR.boy}" ${S}/>
          <path d="M-22 18 Q0 28 22 18" stroke="${SK_DARK}" stroke-width="5" fill="none" stroke-linecap="round"/>
        </g>`;
  }
  return `<g>${p}</g>`;
}
