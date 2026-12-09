/* =========================================================
   STORY — PART 1: how we met online
   1. scrolling in bed  2. "yow" / "Bot?"  3. texting all day
   4. Spider-Man night  5. September 27
   ========================================================= */

// a person that can switch expressions/poses: variants(x, y, scale, { key: personOptions, ... })
function variants(parent, x, y, s, list, cls = "") {
  const g = ctx.add("", { transform: `translate(${x} ${y}) scale(${s})` }, parent);
  const inner = ctx.add("", { class: cls }, g);
  const parts = {};
  for (const k in list) {
    parts[k] = ctx.add(person(list[k]), { style: "display:none" }, inner);
  }
  const api = {
    g, inner,
    show(k) { for (const n in parts) parts[n].style.display = n === k ? "" : "none"; return api; },
    cls(c) { inner.setAttribute("class", c); return api; },
  };
  return api.show(Object.keys(list)[0]);
}

// little message bubbles that pop out of a phone and float up
function popBubble(parent, x, y, me = true) {
  const g = ctx.add(`<rect x="-34" y="-20" width="68" height="40" rx="18" fill="${me ? "#8b5cff" : "#ffffff"}" ${S2(2)}/>
    <circle cx="-14" cy="0" r="4.5" fill="${me ? "#fff" : "#9a92b0"}"/><circle cx="0" cy="0" r="4.5" fill="${me ? "#fff" : "#9a92b0"}"/><circle cx="14" cy="0" r="4.5" fill="${me ? "#fff" : "#9a92b0"}"/>`,
    { transform: `translate(${x} ${y})` }, parent);
  const inner = document.createElementNS(NS, "g");
  while (g.firstChild) inner.appendChild(g.firstChild);
  g.appendChild(inner);
  ctx.anim(inner, [{ transform: "translate(0px,20px) scale(.2)", opacity: 0 }, { transform: "translate(0px,0px) scale(1.1)", opacity: 1, offset: .25 },
    { transform: "translate(0px,-60px) scale(1)", opacity: 1, offset: .75 }, { transform: "translate(0px,-90px) scale(.9)", opacity: 0 }], { duration: 1800, easing: "ease-out" });
  return g;
}

/* ---------- 1. Scrolling in bed at night ---------- */
addScene({
  name: "scrolling",
  end: 7200,
  run(c) {
    const room = c.shot("room", bedroomBg({ time: "night" }));
    variants(room, 800, 816, 1, { a: { hair: "boy", outfit: "hoodie", expr: "smile", arms: "phone", sit: true } }, "breathe-slow");
    c.add(bedFront() + `<ellipse cx="800" cy="580" rx="90" ry="80" fill="url(#gCool)" opacity=".9"/>`, {}, room);

    // the phone: a social feed scrolling by
    const phone = c.shot("phone", `<rect x="-400" y="-200" width="2400" height="1300" fill="#1b1f2a"/>
      <defs><clipPath id="feedClip"><rect x="604" y="152" width="392" height="692" rx="4"/></clipPath>
        <linearGradient id="gApp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7b5cff"/><stop offset="1" stop-color="#e05cb8"/></linearGradient></defs>
      <rect x="586" y="36" width="428" height="828" rx="50" fill="#15171c" ${S2(3)}/>
      <rect x="604" y="56" width="392" height="788" rx="36" fill="#eef1f6"/>`);
    const clip = c.add("", { "clip-path": "url(#feedClip)" }, phone);
    const feed = c.add("", {}, clip);
    const pastel = ["#9fd3f5", "#ffd6a5", "#c9e4c5", "#f6c1d1", "#d7c9f5", "#ffe8a3"];
    for (let i = 0; i < 7; i++) {
      const y = 170 + i * 320;
      if (i === 3) {   // the chat app card
        c.add(`<rect x="616" y="${y}" width="368" height="300" rx="18" fill="url(#gApp)" ${S2(2)}/>
          <rect x="650" y="${y + 36}" width="96" height="96" rx="24" fill="#fff" ${S2(2)}/>
          <path d="M672 ${y + 64} h52 a10 10 0 0 1 10 10 v22 a10 10 0 0 1 -10 10 h-30 l-14 12 v-12 h-8 a10 10 0 0 1 -10 -10 v-22 a10 10 0 0 1 10 -10 Z" fill="#8b5cff"/>
          <g transform="translate(698 ${y + 85}) scale(1.1)"><use href="#heart" fill="#fff"/></g>
          <rect x="768" y="${y + 52}" width="170" height="16" rx="8" fill="#fff"/>
          <rect x="768" y="${y + 82}" width="120" height="12" rx="6" fill="#fff" opacity=".7"/>
          <rect x="768" y="${y + 104}" width="140" height="12" rx="6" fill="#fff" opacity=".7"/>
          <rect id="appBtn" x="700" y="${y + 200}" width="200" height="56" rx="28" fill="#fff" ${S2(2)}/>
          <rect x="760" y="${y + 222}" width="80" height="12" rx="6" fill="#8b5cff"/>`, {}, feed);
      } else {
        c.add(`<rect x="616" y="${y}" width="368" height="300" rx="18" fill="#fff" stroke="#dde2ea" stroke-width="2"/>
          <circle cx="652" cy="${y + 38}" r="20" fill="${pastel[(i + 2) % 6]}"/>
          <rect x="684" y="${y + 26}" width="130" height="11" rx="5.5" fill="#c9d0dc"/><rect x="684" y="${y + 44}" width="80" height="9" rx="4.5" fill="#dde2ea"/>
          <rect x="632" y="${y + 74}" width="336" height="170" rx="10" fill="${pastel[i % 6]}"/>
          <circle cx="${700 + i * 30}" cy="${y + 130}" r="26" fill="#fff" opacity=".6"/>
          <path d="M632 ${y + 244} L720 ${y + 170} L790 ${y + 220} L860 ${y + 160} L968 ${y + 244} Z" fill="#fff" opacity=".45"/>
          <g transform="translate(652 ${y + 272}) scale(.9)"><use href="#heart" fill="#ff6b8b"/></g>
          <circle cx="690" cy="${y + 272}" r="8" fill="none" stroke="#9aa3b5" stroke-width="2.5"/>`, {}, feed);
      }
    }
    c.add(`<rect x="604" y="56" width="392" height="96" rx="36" fill="#4a72c4"/><rect x="604" y="110" width="392" height="42" fill="#4a72c4"/>
      <rect x="752" y="62" width="96" height="16" rx="8" fill="#15171c"/>
      <rect x="630" y="100" width="120" height="18" rx="9" fill="#fff"/>
      <circle cx="920" cy="112" r="16" fill="#fff" opacity=".85"/><circle cx="964" cy="112" r="16" fill="#fff" opacity=".85"/>`, {}, phone);
    const tap = c.add(`<circle cx="800" cy="0" r="10" fill="#fff" opacity="0"/>`, {}, phone).firstElementChild;
    const open = c.add(`<rect x="604" y="56" width="392" height="788" rx="36" fill="url(#gApp)"/>
      <rect x="750" y="390" width="100" height="100" rx="26" fill="#fff"/>
      <g transform="translate(800 440) scale(2.2)"><use href="#heart" fill="#8b5cff"/></g>`, { opacity: 0 }, phone);

    return [
      [0, () => { c.show("room"); c.cam(800, 450, 1); c.cam(800, 560, 1.9, 2600); }],
      [2700, () => { c.show("phone"); c.cam(800, 450, 1); c.anim(feed, [{ transform: "translateY(0px)" }, { transform: "translateY(-880px)" }], { duration: 3000, easing: "cubic-bezier(.2,.7,.3,1)" }); }],
      [5900, () => {
        c.sfx("tap");
        tap.setAttribute("cy", 170 + 3 * 320 + 228 - 880);
        c.anim(tap, [{ opacity: .9, transform: "scale(.5)" }, { opacity: 0, transform: "scale(4)" }], { duration: 600, easing: "ease-out" });
        tap.style.transformBox = "fill-box"; tap.style.transformOrigin = "center";
      }],
      [6400, () => { c.anim(open, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 }); c.sfx("chime"); }],
    ];
  },
});

/* ---------- 2. "yow" … "Bot?" ---------- */
addScene({
  name: "yow",
  end: 9800,
  run(c) {
    const phone = c.shot("phone", `<rect x="-400" y="-200" width="2400" height="1300" fill="#1b1f2a"/>`);
    const chat = chatPhone(phone, { mine: "him" });

    const himShot = c.shot("him", bedroomBg({ time: "night" }));
    const him = variants(himShot, 800, 816, 1, {
      puzzled: { hair: "boy", outfit: "hoodie", expr: "puzzled", arms: "phone", sit: true },
      laugh: { hair: "boy", outfit: "hoodie", expr: "laugh", arms: "phone", sit: true },
    });
    c.add(bedFront() + `<ellipse cx="800" cy="580" rx="90" ry="80" fill="url(#gCool)" opacity=".9"/>`, {}, himShot);

    const herShot = c.shot("her", bedroomBg({ time: "night", hers: true }));
    const her = variants(herShot, 800, 816, 1, {
      read: { hair: "girl", outfit: "herHome", expr: "smile", arms: "phone", sit: true },
      laugh: { hair: "girl", outfit: "herHome", expr: "laugh", arms: "phone", sit: true },
    });
    c.add(bedFront({ hers: true }) + `<ellipse cx="800" cy="580" rx="90" ry="80" fill="url(#gCool)" opacity=".9"/>`, {}, herShot);

    return [
      [0, () => { c.show("phone"); c.cam(800, 450, 1); }],
      [700, () => chat.typing("them")],
      [2100, () => chat.say("them", "yow")],
      [3000, () => { c.show("him"); him.show("puzzled"); c.cam(800, 560, 2.3); c.cam(800, 545, 2.6, 1200); }],
      [4500, () => { c.show("phone"); c.cam(800, 450, 1); chat.typeIn("Bot?", 220); }],
      [5700, () => chat.send()],
      [6500, () => { c.show("her"); her.show("read"); c.cam(800, 560, 2.2); }],
      [7200, () => { her.show("laugh").cls("giggle"); }],
      [8300, () => { c.show("him"); him.show("laugh").cls("giggle"); c.cam(800, 560, 2.0); c.burst(800, 470, 8); }],
    ];
  },
});

/* ---------- 3. The next day: getting ready for work, texting all day ---------- */
addScene({
  name: "allday",
  end: 10500,
  run(c) {
    const morning = c.shot("morning", bedroomBg({ time: "morning" }) + `
      <circle cx="1350" cy="250" r="44" fill="#fff" ${S2(3)}/><line x1="1350" y1="250" x2="1350" y2="218" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>
      <line x1="1350" y1="250" x2="1336" y2="262" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`);
    variants(morning, 800, 880, 1.15, { a: { hair: "boy", outfit: "work", expr: "happy", arms: "phone" } }, "breathe-slow");
    const pops = c.add("", {}, morning);

    // split screen: him at work (left) and her (right), messages flying between them
    const split = c.shot("split", `
      <defs><clipPath id="leftHalf"><rect x="-400" y="-200" width="1196" height="1300"/></clipPath><clipPath id="rightHalf"><rect x="804" y="-200" width="1196" height="1300"/></clipPath></defs>`);
    // each side has a window; the sky in both goes morning → sunset → night
    c.add(`<rect x="-400" y="-200" width="1200" height="1300" fill="#d6dde6"/><rect x="800" y="-200" width="1200" height="1300" fill="#f3d2dc"/>
      <clipPath id="winL"><rect x="150" y="110" width="500" height="300" rx="8"/></clipPath><clipPath id="winR"><rect x="950" y="110" width="500" height="300" rx="8"/></clipPath>`, {}, split);
    const skyLayers = (clip) => {
      const g = c.add("", { "clip-path": `url(#${clip})` }, split);
      c.add(`<rect x="-400" y="0" width="2400" height="500" fill="#9fd3f5"/>`, {}, g);
      const set = c.add(`<rect x="-400" y="0" width="2400" height="500" fill="#f3a27a"/>`, { opacity: 0 }, g);
      const night = c.add(`<rect x="-400" y="0" width="2400" height="500" fill="#1c2450"/>
        <circle class="twinkle" cx="${clip === "winL" ? 260 : 1060}" cy="170" r="2.5" fill="#fff"/><circle class="twinkle" cx="${clip === "winL" ? 560 : 1360}" cy="220" r="2.5" fill="#fff"/>`, { opacity: 0 }, g);
      const sunG = c.add(`<circle r="34" fill="#ffd166" ${S2(2)}/>`, {}, g).firstElementChild;
      return { set, night, sunG, x0: clip === "winL" ? 180 : 980 };
    };
    const skies = [skyLayers("winL"), skyLayers("winR")];
    c.add(`<rect x="150" y="110" width="500" height="300" rx="8" fill="none" stroke="#fff" stroke-width="14"/><line x1="400" y1="110" x2="400" y2="410" stroke="#fff" stroke-width="10"/>
      <rect x="950" y="110" width="500" height="300" rx="8" fill="none" stroke="#fff" stroke-width="14"/><line x1="1200" y1="110" x2="1200" y2="410" stroke="#fff" stroke-width="10"/>`, {}, split);
    // his side: office; her side: her bed
    c.add(`<g clip-path="url(#rightHalf)"><path d="M900 560 Q900 520 940 520 L1460 520 Q1500 520 1500 560 L1500 720 L900 720 Z" fill="#c97a93" ${S2(2.4)}/></g>`, {}, split);
    variants(split, 400, 860, 1, { a: { hair: "boy", outfit: "work", expr: "happy", arms: "phone", sit: true } }, "breathe-slow");
    c.add(`<g clip-path="url(#leftHalf)"><rect x="40" y="700" width="720" height="40" rx="6" fill="#9aa7b6" ${S2(2.4)}/><rect x="70" y="740" width="660" height="200" fill="#8592a3" ${S2(2.4)}/>
        <rect x="520" y="610" width="130" height="90" rx="6" fill="#3a3f48" ${S2(2)}/><rect x="560" y="700" width="50" height="8" fill="#3a3f48"/></g>`, {}, split);
    variants(split, 1200, 860, 1, { a: { hair: "girl", outfit: "herHome", expr: "happy", arms: "phone", sit: true } }, "breathe-slow");
    c.add(`<g clip-path="url(#rightHalf)"><path d="M860 700 L1540 700 L1560 900 L840 900 Z" fill="#f6b8c8" ${S2(2.4)}/></g>
      <rect x="796" y="-200" width="8" height="1300" fill="#fff"/>`, {}, split);
    const fly = c.add("", {}, split);
    const send = (fromLeft) => {
      const g = c.add(`<rect x="-30" y="-18" width="60" height="36" rx="16" fill="${fromLeft ? "#8b5cff" : "#fff"}" ${S2(2)}/>
        <circle cx="-12" cy="0" r="4" fill="${fromLeft ? "#fff" : "#9a92b0"}"/><circle cx="0" cy="0" r="4" fill="${fromLeft ? "#fff" : "#9a92b0"}"/><circle cx="12" cy="0" r="4" fill="${fromLeft ? "#fff" : "#9a92b0"}"/>`, {}, fly);
      const a = fromLeft ? [400, 640] : [1200, 640], b = fromLeft ? [1200, 640] : [400, 640];
      c.anim(g, [{ transform: `translate(${a[0]}px,${a[1]}px) scale(.3)`, opacity: 0 },
        { transform: `translate(${(a[0] + b[0]) / 2}px,420px) scale(1.2)`, opacity: 1, offset: .5 },
        { transform: `translate(${b[0]}px,${b[1]}px) scale(.3)`, opacity: 0 }], { duration: 1300, easing: "ease-in-out" });
    };

    const steps = [
      [0, () => { c.show("morning"); c.cam(800, 560, 1.5); c.cam(800, 520, 1.25, 3000); }],
      [500, () => { popBubble(pops, 860, 600, false); c.sfx("buzz"); }],
      [1300, () => { popBubble(pops, 740, 580, true); c.sfx("msgMe"); }],
      [2100, () => { popBubble(pops, 870, 560, false); c.sfx("buzz"); }],
      [3300, () => {
        c.show("split"); c.cam(800, 450, 1);
        skies.forEach((k) => {
          c.anim(k.sunG, [{ transform: `translate(${k.x0}px,380px)` }, { transform: `translate(${k.x0 + 220}px,170px)`, offset: .5 }, { transform: `translate(${k.x0 + 440}px,400px)` }], { duration: 6500, easing: "linear" });
          c.anim(k.set, [{ opacity: 0 }, { opacity: 0, offset: .35 }, { opacity: 1, offset: .65 }, { opacity: 1 }], { duration: 6500 });
          c.anim(k.night, [{ opacity: 0 }, { opacity: 0, offset: .7 }, { opacity: 1 }], { duration: 6500 });
        });
      }],
    ];
    for (let i = 0; i < 9; i++) steps.push([3600 + i * 720, () => { send(i % 2 === 0); c.sfx(i % 2 === 0 ? "msgMe" : "msgThem"); }]);
    return steps;
  },
});

/* ---------- 4. Spider-Man night: each in our own room ---------- */
addScene({
  name: "spiderman",
  end: 9200,
  run(c) {
    const split = c.shot("split", `<defs>
        <clipPath id="smL"><rect x="-400" y="-200" width="1196" height="1300"/></clipPath>
        <clipPath id="smR"><rect x="804" y="-200" width="1196" height="1300"/></clipPath></defs>`);
    const laptop = `<rect x="-90" y="-70" width="180" height="110" rx="8" fill="#50565f" ${S2(2.4)}/><circle cx="0" cy="-15" r="9" fill="#8b9099"/>`;
    const side = (clip, cx, hers) => {
      const g = c.add("", { "clip-path": `url(#${clip})` }, split);
      c.add(bedroomBg({ time: "night", hers }), { transform: `translate(${cx - 496} 103) scale(.62)` }, g);
      const p = variants(g, cx, 103 + 816 * .62, .62, {
        watch: { hair: hers ? "girl" : "boy", outfit: hers ? "herHome" : "hoodie", expr: "smile", arms: "table", sit: true },
        sleep: { hair: hers ? "girl" : "boy", outfit: hers ? "herHome" : "hoodie", expr: "sleepy", arms: "table", sit: true },
        look: { hair: hers ? "girl" : "boy", outfit: hers ? "herHome" : "hoodie", expr: "look", arms: "table", sit: true },
      }, "breathe-slow");
      c.add(bedFront({ hers }), { transform: `translate(${cx - 496} 103) scale(.62)` }, g);
      c.add(`<g transform="translate(${cx} ${103 + 752 * .62}) scale(.62)">${laptop}</g>
             <ellipse cx="${cx}" cy="${103 + 560 * .62}" rx="70" ry="60" fill="url(#gTv)" class="flicker"/>`, {}, g);
      const dim = c.add(`<rect x="${cx - 400}" y="-200" width="800" height="1300" fill="#05060f"/>`, { opacity: 0 }, g);
      return { p, dim };
    };
    const L = side("smL", 400, false), R = side("smR", 1200, true);
    c.add(`<rect x="796" y="-200" width="8" height="1300" fill="#fff"/>`, {}, split);
    const zs = c.add(`<path d="M0 0 h18 l-18 20 h18" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M26 -30 h13 l-13 15 h13" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M46 -56 h10 l-10 11 h10" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
      { transform: "translate(1250 360)", opacity: 0 }, split);

    // the movie on the laptop: a hero swinging through the city at night
    const movie = c.shot("movie", `<rect x="-400" y="-200" width="2400" height="1300" fill="#0d0f16"/>
      <rect x="250" y="90" width="1100" height="690" rx="22" fill="#2b2f36" ${S2(3)}/>
      <rect x="276" y="114" width="1048" height="620" fill="#1a2350"/>
      <circle cx="1120" cy="240" r="60" fill="#fff6d5"/>
      <path d="M276 734 L276 520 L340 520 L340 440 L420 440 L420 560 L480 560 L480 380 L560 380 L560 600 L640 600 L640 470 L720 470 L720 734 Z" fill="#0f1533"/>
      <path d="M900 734 L900 500 L980 500 L980 400 L1060 400 L1060 560 L1140 560 L1140 450 L1220 450 L1220 620 L1324 620 L1324 734 Z" fill="#0f1533"/>
      <g fill="#ffd166" opacity=".8"><rect x="350" y="540" width="10" height="12"/><rect x="500" y="420" width="10" height="12"/><rect x="520" y="470" width="10" height="12"/><rect x="1000" y="440" width="10" height="12"/><rect x="1160" y="480" width="10" height="12"/><rect x="660" y="520" width="10" height="12"/></g>
      <rect x="250" y="780" width="1100" height="40" rx="10" fill="#3a3f48" ${S2(3)}/>`);
    const swing = c.add(`<line x1="800" y1="114" x2="800" y2="440" stroke="#e9eef5" stroke-width="2.5"/>
      <g transform="translate(800 470)">
        <path d="M-12 -10 L12 -10 L16 30 L-16 30 Z" fill="#c81d2e" ${S2(2)}/>
        <path d="M-12 -10 L12 -10 L10 10 L-10 10 Z" fill="#2347a8"/>
        <circle cx="0" cy="-26" r="16" fill="#c81d2e" ${S2(2)}/>
        <ellipse cx="-6" cy="-28" rx="5" ry="6" fill="#fff" ${S2(1.2)}/><ellipse cx="6" cy="-28" rx="5" ry="6" fill="#fff" ${S2(1.2)}/>
        <path d="M-12 -12 L-26 -40 M12 -12 L22 18" stroke="#c81d2e" stroke-width="7" stroke-linecap="round"/>
        <path d="M-10 30 L-22 52 M10 30 L24 44" stroke="#2347a8" stroke-width="8" stroke-linecap="round"/>
      </g>`, { style: "transform-origin: 800px 114px" }, movie);

    return [
      [0, () => { c.show("split"); L.p.show("watch"); R.p.show("watch"); c.cam(800, 450, 1); }],
      [2200, () => { c.show("movie"); c.cam(800, 430, 1); c.cam(800, 430, 1.15, 2400); c.sfx("whoosh");
        c.anim(swing, [{ transform: "rotate(-38deg)" }, { transform: "rotate(38deg)" }], { duration: 1100, iterations: 2, direction: "alternate", easing: "ease-in-out", fill: "none" }); }],
      [4600, () => { c.show("split"); c.cam(800, 450, 1); c.cam(1200, 420, 1.9, 1600); }],
      [5300, () => { R.p.show("sleep"); R.p.g.setAttribute("transform", `translate(1200 ${103 + 816 * .62}) scale(.62) rotate(-6 0 -200)`);
        c.anim(zs, [{ opacity: 0, transform: "translate(1250px,360px)" }, { opacity: 1, transform: "translate(1262px,330px)" }], { duration: 900 });
        c.anim(R.dim, [{ opacity: 0 }, { opacity: .45 }], { duration: 1600 }); }],
      [7000, () => { L.p.show("look"); c.cam(400, 420, 1.9, 900); }],
      [8000, () => { c.burst(400, 380, 8); }],
    ];
  },
});

/* ---------- 5. September 27: "Will you be my girlfriend?" ---------- */
addScene({
  name: "september27",
  end: 14200,
  run(c) {
    const cal = c.shot("cal");
    const card = calendarCard(cal, 8, 2026);
    const ring = card.circle(27);

    const phone = c.shot("phone", `<rect x="-400" y="-200" width="2400" height="1300" fill="#1b1f2a"/>`);
    const chat = chatPhone(phone, { mine: "him" });

    const herShot = c.shot("her", bedroomBg({ time: "night", hers: true }));
    const her = variants(herShot, 800, 816, 1, {
      surprised: { hair: "girl", outfit: "herHome", expr: "surprised", arms: ["phone", "mouth"], sit: true },
      shy: { hair: "girl", outfit: "herHome", expr: "shy", arms: "phone", sit: true },
    });
    c.add(bedFront({ hers: true }) + `<ellipse cx="800" cy="580" rx="90" ry="80" fill="url(#gCool)" opacity=".9"/>`, {}, herShot);

    const himShot = c.shot("him", bedroomBg({ time: "night" }));
    variants(himShot, 800, 880, 1.15, { a: { hair: "boy", outfit: "hoodie", expr: "laugh", arms: "up" } }, "giggle");

    return [
      [0, () => { c.show("cal"); c.cam(800, 450, 1); c.cam(800, 470, 1.15, 2000); }],
      [800, () => c.anim(ring, [{ strokeDashoffset: 100 }, { strokeDashoffset: 0 }], { duration: 900 })],
      [2300, () => { c.show("phone"); c.cam(800, 450, 1); chat.blank("them"); chat.blank("me"); chat.blank("them"); }],
      [2900, () => chat.typeIn("Will you be my girlfriend?", 95)],
      [5700, () => chat.send()],
      [6500, () => { c.show("her"); her.show("surprised"); c.cam(800, 560, 2.1); c.cam(800, 550, 2.4, 1400); }],
      [8100, () => her.show("shy")],
      [9000, () => { c.show("phone"); c.cam(800, 450, 1); chat.typing("them"); }],
      [10100, () => chat.stopTyping()],
      [10700, () => chat.typing("them")],
      [11900, () => chat.say("them", "Yes")],
      [12300, () => c.sfx("yay")],
      [12800, () => { c.show("him"); c.cam(800, 500, 1.3); c.burst(800, 330, 16); }],
      [13400, () => { c.burst(640, 420, 10); c.burst(960, 420, 10); }],
    ];
  },
});
