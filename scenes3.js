/* =========================================================
   STORY — PART 3: November, and finding our way back
   11. November: we broke up   12. crying at the office
   13. she messages me, we say sorry   14. video calls
   15. playing games together   then: home + 3rd monthsary + The End
   ========================================================= */

// two rooms side by side (left = his, right = hers). Returns { L, R } person switchers.
let splitIds = 0;
const TR_SCALE = 1.15;                                   // how big the two rooms are drawn
const TR_HEAD_Y = 450 - 560 * TR_SCALE + (816 - 262) * TR_SCALE;   // where their heads are
function twoRooms(parent, L, R, { time = "night" } = {}) {
  const id = "tr" + (++splitIds);
  ctx.add(`<defs><clipPath id="${id}L"><rect x="-400" y="-200" width="1196" height="1300"/></clipPath>
    <clipPath id="${id}R"><rect x="804" y="-200" width="1196" height="1300"/></clipPath></defs>`, {}, parent);
  // each room is zoomed so the bed (and the person in it) fills its half
  const k = TR_SCALE, oy = 450 - 560 * k;
  const side = (clip, cx, hers, list) => {
    const g = ctx.add("", { "clip-path": `url(#${clip})` }, parent);
    const t = `translate(${cx - 800 * k} ${oy}) scale(${k})`;
    ctx.add(bedroomBg({ time, hers }), { transform: t }, g);
    const p = variants(g, cx, oy + 816 * k, k, list);
    ctx.add(bedFront({ hers }), { transform: t }, g);
    ctx.add(`<ellipse cx="${cx}" cy="${oy + 580 * k}" rx="${90 * k}" ry="${80 * k}" fill="url(#gCool)" opacity=".8"/>`, {}, g);
    return p;
  };
  const out = { L: side(id + "L", 400, false, L), R: side(id + "R", 1200, true, R) };
  ctx.add(`<rect x="796" y="-200" width="8" height="1300" fill="#fff"/>`, {}, parent);
  return out;
}
const HIM_P = (o) => ({ hair: "boy", outfit: "hoodie", sit: true, ...o });
const HER_P = (o) => ({ hair: "girl", outfit: "herHome", sit: true, ...o });

// a big heart made of two halves (to break apart or come back together)
function bigHeart(parent, x, y, s) {
  const half = (dir) => `<path d="M0,8 C${-14 * dir},-2 ${-10 * dir},-14 0,-7 L-2,-3 L1.5,0 L-1.5,3.5 L0.5,6 Z" fill="#ff6b8b" stroke="${OL}" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>`;
  const g = ctx.add("", { transform: `translate(${x} ${y}) scale(${s})` }, parent);
  const left = ctx.add(half(1), {}, g), right = ctx.add(half(-1), {}, g);
  return { g, left, right };
}

/* ---------- 11. November: we broke up ---------- */
addScene({
  name: "november",
  mood: "sad",
  end: 11000,
  run(c) {
    const cal = c.shot("cal");
    calendarCard(cal, 10, 2026);

    const split = c.shot("split");
    const both = twoRooms(split,
      { cry: HIM_P({ expr: "cry", arms: "phone" }) },
      { cry: HER_P({ expr: "cry", arms: "phone" }) });

    // his phone: her profile → unfriend
    const phone = c.shot("phone", `<rect x="-400" y="-200" width="2400" height="1300" fill="#1b1f2a"/>
      <rect x="586" y="36" width="428" height="828" rx="50" fill="#15171c" ${S2(3)}/>
      <rect x="604" y="56" width="392" height="788" rx="36" fill="#eef1f6"/>
      <rect x="604" y="56" width="392" height="200" rx="36" fill="#4a72c4"/><rect x="604" y="200" width="392" height="56" fill="#4a72c4"/>
      <rect x="752" y="62" width="96" height="16" rx="8" fill="#15171c"/>
      <clipPath id="nvAv"><circle cx="800" cy="270" r="76"/></clipPath>
      <circle cx="800" cy="270" r="80" fill="#ffe4ec" stroke="#fff" stroke-width="8"/>
      <g clip-path="url(#nvAv)"><g transform="translate(800 296) scale(2.2)">${hairBack("girl")}${headOf("girl", "smile")}</g></g>
      <rect x="700" y="380" width="200" height="22" rx="11" fill="#c9d0dc"/>
      <rect x="740" y="414" width="120" height="14" rx="7" fill="#dde2ea"/>
      ${[0, 1, 2].map((i) => `<rect x="${640 + i * 112}" y="630" width="96" height="96" rx="12" fill="${["#f6c1d1", "#d7c9f5", "#ffe8a3"][i]}"/>`).join("")}`);
    const btnOn = c.add(`<rect x="690" y="470" width="220" height="64" rx="32" fill="#8b5cff" ${S2(2)}/>
      <circle cx="782" cy="494" r="9" fill="#fff"/><path d="M766 520 Q782 502 798 520 Z" fill="#fff"/><path d="M812 500 L822 510 L840 490" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, {}, phone);
    const btnOff = c.add(`<rect x="690" y="470" width="220" height="64" rx="32" fill="#c9ccd1" ${S2(2)}/>
      <circle cx="782" cy="494" r="9" fill="#7a7f88"/><path d="M766 520 Q782 502 798 520 Z" fill="#7a7f88"/><path d="M812 502 L840 502" stroke="#7a7f88" stroke-width="5" stroke-linecap="round"/>`, { opacity: 0 }, phone);
    const greyOut = c.add(`<rect x="604" y="56" width="392" height="788" rx="36" fill="#1b1f2a"/>`, { opacity: 0 }, phone);
    const tap = c.add(`<circle cx="800" cy="502" r="12" fill="#fff"/>`, { opacity: 0, style: "transform-box:fill-box;transform-origin:center" }, phone);

    const hs = c.shot("heart", `<rect x="-400" y="-200" width="2400" height="1300" fill="#0e0b14"/>`);
    const heart = bigHeart(hs, 800, 450, 18);

    return [
      [0, () => { c.show("cal"); c.cam(800, 450, 1); c.cam(800, 470, 1.15, 1600); }],
      [1800, () => { c.show("split"); c.cam(800, 450, 1); }],
      [3700, () => { c.show("phone"); c.cam(800, 450, 1); }],
      [4700, () => { c.sfx("tap"); c.anim(tap, [{ opacity: .9, transform: "scale(.5)" }, { opacity: 0, transform: "scale(4)" }], { duration: 500 }); }],
      [4900, () => { c.anim(btnOff, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 }); c.anim(btnOn, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 }); }],
      [5500, () => c.anim(greyOut, [{ opacity: 0 }, { opacity: .55 }], { duration: 900 })],
      [6200, () => { c.show("split"); c.cam(1200, TR_HEAD_Y + 40, 2.0); c.cam(1200, TR_HEAD_Y + 30, 2.3, 1200); }],
      [7500, () => { c.cam(400, TR_HEAD_Y + 40, 2.0); c.cam(400, TR_HEAD_Y + 30, 2.3, 1200); }],
      [8800, () => { c.show("heart"); c.cam(800, 450, 1); c.sfx("crack");
        c.anim(heart.left, [{ transform: "translate(0px,0px) rotate(0deg)" }, { transform: "translate(-3px,2px) rotate(-12deg)" }], { duration: 900, easing: "ease-out" });
        c.anim(heart.right, [{ transform: "translate(0px,0px) rotate(0deg)" }, { transform: "translate(3px,2px) rotate(12deg)" }], { duration: 900, easing: "ease-out" }); }],
    ];
  },
});

/* ---------- 12. Crying at the office ---------- */
addScene({
  name: "office",
  mood: "sad",
  end: 9200,
  run(c) {
    const office = c.shot("office", `
      <rect x="-400" y="-200" width="2400" height="1300" fill="#b9c5d0"/>
      <rect x="-400" y="600" width="2400" height="700" fill="#8f9aa6"/>
      <rect x="1040" y="110" width="420" height="320" fill="#7f8c99" ${S2(3)}/>
      <rect x="1052" y="122" width="396" height="296" fill="#9aa8b6"/>
      <g class="rain" stroke="#dfe7ef" stroke-width="2.5" stroke-linecap="round" opacity=".8">
        ${Array.from({ length: 24 }, (_, i) => `<line x1="${1070 + (i % 8) * 50}" y1="${130 + Math.floor(i / 8) * 100}" x2="${1062 + (i % 8) * 50}" y2="${160 + Math.floor(i / 8) * 100}"/>`).join("")}
      </g>
      <line x1="1250" y1="122" x2="1250" y2="418" stroke="#7f8c99" stroke-width="8"/>
      <rect x="140" y="150" width="260" height="180" fill="#e9eef3" ${S2(2)}/>
      <path d="M170 300 L230 240 L280 270 L340 200 L370 300 Z" fill="#9db8c9"/>
      <rect x="180" y="420" width="12" height="180" fill="#6b7480"/><ellipse cx="186" cy="410" rx="46" ry="40" fill="#6c9a6a" ${S2(2)}/>`);
    const him = variants(office, 760, 864, 1.3, {
      stare: { hair: "boy", outfit: "work", expr: "sad", arms: "table", sit: true },
      tear: { hair: "boy", outfit: "work", expr: "tearful", arms: "table", sit: true },
      wipe: { hair: "boy", outfit: "work", expr: "sad", arms: ["table", "wipe"], sit: true },
      after: { hair: "boy", outfit: "work", expr: "sad", arms: "table", sit: true },
    });
    c.add(`<rect x="320" y="690" width="960" height="30" rx="6" fill="#a0703f" ${S2(2.6)}/>
      <rect x="350" y="720" width="900" height="300" fill="#8f6237" ${S2(2.6)}/>
      <rect x="880" y="560" width="200" height="130" rx="8" fill="#50565f" ${S2(2.4)}/><circle cx="980" cy="625" r="10" fill="#8b9099"/>
      <rect x="440" y="660" width="150" height="30" fill="#fbfaf6" ${S2(1.6)}/><rect x="450" y="648" width="140" height="14" fill="#fbfaf6" ${S2(1.6)}/>
      <rect x="1140" y="640" width="40" height="50" rx="6" fill="#e7a3b4" ${S2(2)}/>`, {}, office);

    return [
      [0, () => { c.show("office"); him.show("stare"); c.cam(800, 500, 1.1); c.sfx("rain"); }],
      [1600, () => c.cam(760, 524, 2.6, 1800)],
      [2600, () => him.show("tear")],
      [5600, () => him.show("wipe")],
      [6700, () => { him.show("after"); c.cam(800, 500, 1.3, 1800); }],
    ];
  },
});

/* ---------- 13. One day she messages me: we say sorry, back together ---------- */
addScene({
  name: "again",
  end: 13000,
  run(c) {
    const herShot = c.shot("her", bedroomBg({ time: "night", hers: true }));
    const her = variants(herShot, 800, 816, 1, { sad: HER_P({ expr: "sad", arms: "phone" }) });
    c.add(bedFront({ hers: true }) + `<ellipse cx="800" cy="580" rx="90" ry="80" fill="url(#gCool)" opacity=".9"/>`, {}, herShot);

    const phone = c.shot("phone", `<rect x="-400" y="-200" width="2400" height="1300" fill="#1b1f2a"/>`);
    const chat = chatPhone(phone, { mine: "him" });

    const himShot = c.shot("him", bedroomBg({ time: "night" }));
    const him = variants(himShot, 800, 816, 1, {
      surprised: HIM_P({ expr: "surprised", arms: "phone" }),
      tearful: HIM_P({ expr: "tearful", arms: "phone" }),
    });
    c.add(bedFront() + `<ellipse cx="800" cy="580" rx="90" ry="80" fill="url(#gCool)" opacity=".9"/>`, {}, himShot);

    const hs = c.shot("heart", `<rect x="-400" y="-200" width="2400" height="1300" fill="#1a1022"/>`);
    const glow = c.add(`<circle cx="800" cy="440" r="260" fill="url(#gWarm)"/>`, { opacity: 0 }, hs);
    const heart = bigHeart(hs, 800, 450, 18);
    heart.left.setAttribute("transform", "translate(-3 2) rotate(-12)");
    heart.right.setAttribute("transform", "translate(3 2) rotate(12)");

    const split = c.shot("split");
    const both = twoRooms(split,
      { happy: HIM_P({ expr: "happyTears", arms: "phone" }) },
      { happy: HER_P({ expr: "happyTears", arms: "phone" }) });

    return [
      [0, () => { c.show("her"); c.cam(800, 560, 2.0); c.cam(800, 555, 2.3, 1400); }],
      [1500, () => { c.show("phone"); c.cam(800, 450, 1); c.sfx("buzz"); chat.typing("them"); }],
      [2900, () => chat.blank("them")],
      [3600, () => { c.show("him"); him.show("surprised"); c.cam(800, 560, 2.2); }],
      [4900, () => { c.show("phone"); c.cam(800, 450, 1); chat.typing("me"); }],
      [5900, () => chat.blank("me")],
      [6600, () => chat.blank("them")],
      [7300, () => chat.blank("me")],
      [8000, () => chat.blank("them")],
      [8600, () => { c.show("him"); him.show("tearful"); c.cam(800, 560, 2.2); }],
      [9800, () => { c.show("heart"); c.cam(800, 450, 1); c.sfx("mend");
        c.anim(heart.left, [{ transform: "translate(-3px,2px) rotate(-12deg)" }, { transform: "translate(0px,0px) rotate(0deg)" }], { duration: 900, easing: "ease-out" });
        c.anim(heart.right, [{ transform: "translate(3px,2px) rotate(12deg)" }, { transform: "translate(0px,0px) rotate(0deg)" }], { duration: 900, easing: "ease-out" });
        c.anim(glow, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay: 700 }); }],
      [10900, () => { c.burst(800, 420, 16); }],
      [11500, () => { c.show("split"); c.cam(800, 450, 1); c.burst(400, 360, 10); c.burst(1200, 360, 10); }],
    ];
  },
});

/* ---------- 14. Now: video calls every day ---------- */
addScene({
  name: "videocall",
  end: 8200,
  run(c) {
    const screen = c.shot("screen", `<rect x="-400" y="-200" width="2400" height="1300" fill="#0d0f16"/>
      <rect x="240" y="70" width="1120" height="720" rx="26" fill="#2b2f36" ${S2(3)}/>
      <rect x="266" y="96" width="1068" height="668" fill="#15171c"/>
      <rect x="250" y="790" width="1100" height="40" rx="10" fill="#3a3f48" ${S2(3)}/>`);
    const tile = (x, hers) => {
      const id = hers ? "vcR" : "vcL";
      c.add(`<clipPath id="${id}"><rect x="${x}" y="116" width="512" height="560" rx="18"/></clipPath>`, {}, screen);
      const g = c.add("", { "clip-path": `url(#${id})` }, screen);
      c.add(bedroomBg({ time: "night", hers }), { transform: `translate(${x + 256 - 800} -70)` }, g);
      const p = variants(g, x + 256, 760, 1.45, {
        smile: { hair: hers ? "girl" : "boy", outfit: hers ? "herHome" : "hoodie", expr: "happy", arms: "down", sit: true },
        wave: { hair: hers ? "girl" : "boy", outfit: hers ? "herHome" : "hoodie", expr: "laugh", arms: hers ? ["wave", "down"] : ["down", "wave"], sit: true },
      });
      c.add(bedFront({ hers }), { transform: `translate(${x + 256 - 800} -70)` }, g);
      // before the call connects: just their picture
      const waiting = c.add(`<rect x="${x}" y="116" width="512" height="560" fill="#22262f"/>
        <clipPath id="${id}av"><circle cx="${x + 256}" cy="370" r="70"/></clipPath>
        <circle cx="${x + 256}" cy="370" r="70" fill="#ffe4ec"/>
        <g clip-path="url(#${id}av)"><g transform="translate(${x + 256} 392) scale(1.9)">${hairBack(hers ? "girl" : "boy")}${headOf(hers ? "girl" : "boy", "smile")}</g></g>
        <circle class="pulse-ring" cx="${x + 256}" cy="370" r="90" fill="none" stroke="#7dffb0" stroke-width="5"/>`, {}, g);
      return { p, waiting };
    };
    const me = tile(282, false), you = tile(806, true);
    c.add(`<g transform="translate(800 720)">
      <circle cx="-80" cy="0" r="26" fill="#3a3f48"/><path d="M-86 -10 v14 a6 6 0 0 0 12 0 v-14 a6 6 0 0 0 -12 0 Z M-92 2 a12 12 0 0 0 24 0" fill="none" stroke="#fff" stroke-width="3"/>
      <circle cx="0" cy="0" r="30" fill="#e5484d"/><path d="M-14 2 q14 -12 28 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="80" cy="0" r="26" fill="#3a3f48"/><rect x="66" y="-9" width="20" height="18" rx="3" fill="#fff"/><path d="M86 -4 L96 -10 L96 10 L86 4 Z" fill="#fff"/>
    </g>`, {}, screen);

    return [
      [0, () => { c.show("screen"); c.cam(800, 430, 1); me.p.show("smile"); you.p.show("smile"); c.sfx("ring"); }],
      [1900, () => { c.sfx("chime"); c.anim(me.waiting, [{ opacity: 1 }, { opacity: 0 }], { duration: 400 }); c.anim(you.waiting, [{ opacity: 1 }, { opacity: 0 }], { duration: 400 }); }],
      [2700, () => { you.p.show("wave"); me.p.show("wave"); }],
      [3900, () => { c.cam(1062, 400, 1.7, 900); c.burst(1062, 330, 8); }],
      [5300, () => { c.cam(538, 400, 1.7, 900); c.burst(538, 330, 8); }],
      [6700, () => { c.cam(800, 430, 1, 900); }],
    ];
  },
});

/* ---------- 15. Playing a blocky game together ---------- */
function blocky(hers) {
  const hair = hers ? HAIR.girl : HAIR.boy, top = hers ? "#2b2b30" : "#26262b", legs = hers ? "#5b5f6a" : "#3b4a6b";
  return `<g transform="scale(1.35)"><g class="jumpy">
    <rect x="-13" y="-32" width="11" height="32" fill="${legs}" ${S2(2)}/><rect x="2" y="-32" width="11" height="32" fill="${legs}" ${S2(2)}/>
    <rect x="-34" y="-74" width="12" height="38" fill="${SK}" ${S2(2)}/><rect x="22" y="-74" width="12" height="38" fill="${SK}" ${S2(2)}/>
    <rect x="-22" y="-76" width="44" height="46" fill="${top}" ${S2(2)}/>
    ${hers ? `<rect x="-24" y="-112" width="48" height="58" fill="${hair}" ${S2(2)}/>` : ""}
    <rect x="-18" y="-112" width="36" height="36" rx="3" fill="${SK}" ${S2(2)}/>
    <rect x="-20" y="-116" width="40" height="12" fill="${hair}" ${S2(2)}/>
    <rect x="-9" y="-99" width="5" height="7" fill="${OL}"/><rect x="4" y="-99" width="5" height="7" fill="${OL}"/>
    <path d="M-6 -86 Q0 -81 6 -86" stroke="${OL}" stroke-width="2" fill="none"/>
  </g></g>`;
}
addScene({
  name: "game",
  mood: "fun",
  end: 11000,
  run(c) {
    const game = c.shot("game", `<rect x="-400" y="-200" width="2400" height="1300" fill="#0d0f16"/>
      <rect x="220" y="60" width="1160" height="740" rx="26" fill="#2b2f36" ${S2(3)}/>
      <rect x="246" y="86" width="1108" height="688" fill="#8fd3ff"/>
      <ellipse cx="420" cy="180" rx="70" ry="24" fill="#fff"/><ellipse cx="1100" cy="150" rx="90" ry="28" fill="#fff"/>
      <rect x="246" y="690" width="1108" height="84" fill="#5fb35a"/>`);
    // floating blocks to hop across, finish flag at the end
    const plats = [[330, 600], [480, 520], [630, 450], [780, 520], [930, 430], [1080, 360], [1240, 300]];
    const cols = ["#ff6b8b", "#ffd166", "#7dffb0", "#8b5cff", "#3de0ff", "#ff9f43", "#ffffff"];
    plats.forEach(([x, y], i) => c.add(`<rect x="${x - 55}" y="${y}" width="110" height="34" fill="${cols[i]}" ${S2(2.4)}/><rect x="${x - 55}" y="${y + 34}" width="110" height="10" fill="#000" opacity=".15"/>`, {}, game));
    c.add(`<rect x="1278" y="200" width="6" height="100" fill="${OL}"/>
      <g>${Array.from({ length: 12 }, (_, i) => `<rect x="${1284 + (i % 4) * 12}" y="${200 + Math.floor(i / 4) * 12}" width="12" height="12" fill="${(i + Math.floor(i / 4)) % 2 ? "#fff" : OL}"/>`).join("")}</g>`, {}, game);
    const hisA = c.add(blocky(false), {}, game), herA = c.add(blocky(true), {}, game);
    const at = (el, i, dx) => `translate(${plats[i][0] + dx}px,${plats[i][1]}px)`;
    const hop = (el, from, to, dx) => {
      c.sfx("jump");
      c.anim(el, [{ transform: at(el, from, dx) },
        { transform: `translate(${(plats[from][0] + plats[to][0]) / 2 + dx}px,${Math.min(plats[from][1], plats[to][1]) - 110}px)`, offset: .5 },
        { transform: at(el, to, dx) }], { duration: 520, easing: "ease-in-out" });
    };

    const split = c.shot("split");
    const both = twoRooms(split,
      { laugh: { hair: "boy", outfit: "hoodie", expr: "laugh", arms: "table", sit: true }, yay: { hair: "boy", outfit: "hoodie", expr: "laugh", arms: ["down", "up"], sit: true } },
      { laugh: { hair: "girl", outfit: "herHome", expr: "laugh", arms: "table", sit: true }, yay: { hair: "girl", outfit: "herHome", expr: "laugh", arms: ["up", "down"], sit: true } });
    // headsets
    [400, 1200].forEach((x) => c.add(`<g transform="translate(${x} ${TR_HEAD_Y}) scale(${TR_SCALE})">
      <path d="M-34 -4 Q-36 -46 0 -48 Q36 -46 34 -4" stroke="${OL}" stroke-width="7" fill="none"/>
      <rect x="-42" y="-12" width="14" height="26" rx="6" fill="#3a3f48" ${S2(2)}/><rect x="28" y="-12" width="14" height="26" rx="6" fill="#3a3f48" ${S2(2)}/>
      <path d="M-36 12 Q-30 30 -10 30" stroke="${OL}" stroke-width="3" fill="none"/></g>`, {}, split));

    const steps = [[0, () => { c.show("game"); c.cam(800, 430, 1);
      hisA.style.transform = at(hisA, 0, -22); herA.style.transform = at(herA, 0, 22); }]];
    // they hop up the blocks one after the other
    for (let i = 0; i < 3; i++) {
      steps.push([600 + i * 900, () => hop(hisA, i, i + 1, -22)]);
      steps.push([1000 + i * 900, () => hop(herA, i, i + 1, 22)]);
    }
    steps.push([3600, () => { c.show("split"); both.L.show("laugh"); both.R.show("laugh"); c.cam(800, 450, 1); }]);
    steps.push([5000, () => { c.show("game"); c.cam(800, 430, 1); }]);
    for (let i = 3; i < 6; i++) {
      steps.push([5200 + (i - 3) * 800, () => hop(hisA, i, i + 1, -22)]);
      steps.push([5550 + (i - 3) * 800, () => hop(herA, i, i + 1, 22)]);
    }
    steps.push([8000, () => { c.sfx("yay"); c.burst(1240, 230, 16); }]);
    steps.push([8900, () => { c.show("split"); both.L.show("yay"); both.R.show("yay"); c.cam(800, 450, 1); c.burst(400, 330, 10); c.burst(1200, 330, 10); }]);
    return steps;
  },
});

/* ---------- back in my room: zoom to the calendar, slow fade to black ---------- */
addScene({
  name: "my-room",
  room: "bedroom",
  auto: true,
  end: 9600,
  run(c) {
    return [
      [0, () => { c.cam(800, 450, 1); c.cam(800, 450, 1.05, 1200); }],
      [1300, () => c.cam(1085, 292, 3.4, 2600)],             // the calendar (27 = Monthsary)
      [5000, () => c.cam(800, 450, 1, 2400)],
      [7000, () => { const f = document.getElementById("fade"); f.style.transition = "opacity 2.5s ease"; f.style.opacity = 1; }],
    ];
  },
});

/* ---------- before December 25: "To be continued…" ---------- */
addScene({
  name: "to-be-continued",
  final: true,
  fadeIn: 1800,
  end: 0,
  skipIf: () => isUnlocked(),
  run(c) {
    localStorage.setItem(SEEN_KEY, "1");
    c.add(`<rect x="-400" y="-200" width="2400" height="1300" fill="#07060c"/>
      ${Array.from({ length: 50 }, () => `<circle class="twinkle" cx="${(Math.random() * 1600).toFixed(0)}" cy="${(Math.random() * 900).toFixed(0)}" r="${(Math.random() * 1.6 + .5).toFixed(1)}" fill="#fff" style="animation-delay:${(Math.random() * 3).toFixed(1)}s"/>`).join("")}
      <text x="800" y="420" text-anchor="middle" class="tbc">To be continued…</text>
      <g transform="translate(800 500) scale(2.4)"><use href="#heart" class="pulse-soft" fill="#ff6b8b"/></g>
      <text x="800" y="590" text-anchor="middle" class="tbc-sub">Come back on December 25</text>`);
    return [];
  },
});

/* ---------- from December 25: the cake, then the living room ---------- */
addScene({
  name: "home-kitchen",
  room: "kitchen",
  auto: true,
  fadeIn: 1500,
  end: 11000,
  skipIf: () => !isUnlocked(),
  run(c) {
    cancelAnimationFrame(cakeAnim);
    cakeSceneAt(0);
    return [[0, () => c.cam(800, 450, 1)], [600, () => playCakeScene()]];
  },
  onSkip() { cancelAnimationFrame(cakeAnim); cakeSceneAt(T.end); },
});
addScene({
  name: "home-living",
  room: "living",
  auto: true,          // after this she is free to explore the home
  end: 3000,
  skipIf: () => !isUnlocked(),
  run(c) {
    return [[0, () => { c.cam(800, 470, 1.25); c.cam(800, 450, 1, 2600); }]];
  },
});
