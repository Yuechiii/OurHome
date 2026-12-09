/* =========================================================
   STORY — PART 2: our first date in October, then home
   6. meeting at the restaurant  7. coffee shop  8. zombie arcade
   9. photobooth  10. bus goodbye   (the home scenes are at the end of scenes3.js)
   ========================================================= */

/* ---------- 6. October: meeting outside the restaurant ---------- */
addScene({
  name: "october",
  end: 9400,
  run(c) {
    const cal = c.shot("cal");
    calendarCard(cal, 9, 2026);

    const street = c.shot("street", `
      <rect x="-400" y="-200" width="2400" height="900" fill="#a8dcf7"/>
      <ellipse cx="1350" cy="140" rx="70" ry="24" fill="#fff" opacity=".9"/><ellipse cx="1400" cy="125" rx="44" ry="22" fill="#fff" opacity=".9"/>
      <rect x="-400" y="700" width="2400" height="140" fill="#d9cfbf"/>
      <rect x="-400" y="836" width="2400" height="400" fill="#70757e"/>
      <rect x="-400" y="830" width="2400" height="10" fill="#b9ae9c"/>
      <!-- a red and yellow fast-food restaurant -->
      <rect x="100" y="210" width="760" height="500" fill="#d7262e" ${S2(3)}/>
      <rect x="100" y="210" width="760" height="96" fill="#ffd23f" ${S2(3)}/>
      <rect x="300" y="228" width="360" height="60" rx="30" fill="#d7262e" ${S2(2.4)}/>
      <circle cx="480" cy="258" r="20" fill="#ffd23f" ${S2(2)}/>
      <path d="M100 306 L860 306 L840 350 L120 350 Z" fill="#fff" ${S2(2.4)}/>
      <path d="M160 306 L180 350 M240 306 L260 350 M320 306 L340 350 M400 306 L420 350 M480 306 L500 350 M560 306 L580 350 M640 306 L660 350 M720 306 L740 350" stroke="#d7262e" stroke-width="18"/>
      <rect x="140" y="380" width="300" height="240" fill="#ffe9b0" ${S2(2.4)}/>
      <rect x="620" y="380" width="200" height="330" fill="#ffe9b0" ${S2(2.4)}/>
      <line x1="720" y1="380" x2="720" y2="710" stroke="${OL}" stroke-width="2.4"/>
      <line x1="290" y1="380" x2="290" y2="620" stroke="${OL}" stroke-width="2.4"/>
      <circle cx="200" cy="470" r="22" fill="#f3b36b"/><circle cx="380" cy="500" r="18" fill="#f3b36b"/>
      <rect x="470" y="560" width="110" height="140" rx="10" fill="#4e8a4b" ${S2(2)}/>
      <!-- trees and a lamp post -->
      <rect x="1490" y="420" width="22" height="290" fill="#8b5a3c" ${S2(2)}/><circle cx="1500" cy="400" r="80" fill="#6cbf68" ${S2(2)}/>
      <rect x="930" y="300" width="10" height="400" fill="#4a4f57"/><circle cx="935" cy="296" r="16" fill="#fff6d5" ${S2(2)}/>`);
    const him = variants(street, 1000, 820, 1.05, {
      wait: { hair: "boy", outfit: "jacket", expr: "smile", arms: "phone" },
      shy: { hair: "boy", outfit: "jacket", expr: "shy", arms: "down" },
      wave: { hair: "boy", outfit: "jacket", expr: "happy", arms: ["down", "wave"] },
    });
    // her and her friend walking in from the right
    const group = c.add("", {}, street);
    const her = variants(group, 1270, 820, 1.02, {
      walk: { hair: "girl", outfit: "herDate", expr: "smile", walk: true },
      shy: { hair: "girl", outfit: "herDate", expr: "shy", arms: ["wave", "down"] },
      shy2: { hair: "girl", outfit: "herDate", expr: "shy", arms: "down" },
    });
    const fGuy = variants(group, 1440, 820, 1.05, {
      walk: { hair: "friendGuy", outfit: "friendGuy", expr: "smile", walk: true },
      stand: { hair: "friendGuy", outfit: "friendGuy", expr: "happy", arms: ["hip", "down"] },
    });

    return [
      [0, () => { c.show("cal"); c.cam(800, 450, 1); c.cam(800, 470, 1.15, 1600); }],
      [1800, () => { c.show("street"); him.show("wait"); c.cam(1000, 500, 1.25);
        c.anim(group, [{ transform: "translateX(700px)" }, { transform: "translateX(0px)" }], { duration: 3000, easing: "ease-out" }); }],
      ...Array.from({ length: 8 }, (_, i) => [1900 + i * 360, () => c.sfx("step")]),
      [4800, () => { her.show("shy"); fGuy.show("stand"); him.show("wave"); c.cam(1180, 480, 1.2, 600); }],
      [5800, () => { him.show("shy"); c.cam(1000, 545, 2.5, 700); }],
      [7000, () => { her.show("shy2"); c.cam(1270, 552, 2.5, 700); }],
      [8200, () => { c.cam(1140, 500, 1.4, 700); c.burst(1135, 470, 12); }],
    ];
  },
});

/* ---------- 7. Coffee shop with her friend ---------- */
addScene({
  name: "coffee",
  end: 7200,
  run(c) {
    const shop = c.shot("shop", `
      <rect x="-400" y="-200" width="2400" height="1300" fill="#ead6b8"/>
      <rect x="-400" y="560" width="2400" height="700" fill="#a8774f"/>
      <rect x="-400" y="556" width="2400" height="10" fill="#7a5230"/>
      <rect x="220" y="140" width="420" height="250" rx="8" fill="#2f3a33" stroke="#8b5a3c" stroke-width="10"/>
      <g stroke="#f1ead8" stroke-width="3" fill="none" stroke-linecap="round">
        <path d="M270 200 h70 v40 q0 22 -22 22 h-26 q-22 0 -22 -22 Z M340 214 q18 0 18 14 q0 14 -18 14"/>
        <path d="M400 210 h180 M400 240 h140 M400 270 h160 M270 320 h120 M420 320 h150 M270 350 h90"/>
      </g>
      <g transform="translate(560 296) scale(1.4)"><use href="#heart" fill="#e88d9e"/></g>
      <rect x="1000" y="130" width="380" height="300" fill="#cfe9f5" ${S2(3)}/><line x1="1190" y1="130" x2="1190" y2="430" stroke="${OL}" stroke-width="3"/>
      <path d="M1000 130 h380 v40 q-47 20 -95 0 q-47 20 -95 0 q-48 20 -95 0 q-48 20 -95 0 Z" fill="#c56b6b" ${S2(2)}/>
      <line x1="560" y1="-200" x2="560" y2="90" stroke="${OL}" stroke-width="2"/><path d="M530 120 Q560 80 590 120 Z" fill="#e8a05a" ${S2(2)}/>
      <line x1="1040" y1="-200" x2="1040" y2="40" stroke="${OL}" stroke-width="2"/><path d="M1010 70 Q1040 30 1070 70 Z" fill="#e8a05a" ${S2(2)}/>
      <path d="M1440 560 L1430 470 L1490 470 L1480 560 Z" fill="#c9845a" ${S2(2)}/><circle cx="1460" cy="430" r="50" fill="#5f9e5a" ${S2(2)}/>`);
    const him = variants(shop, 540, 864, 1.3, {
      sit: { hair: "boy", outfit: "jacket", expr: "smile", arms: ["table", "cup"], sit: true },
      look: { hair: "boy", outfit: "jacket", expr: "look", arms: ["table", "cup"], sit: true },
    });
    const her = variants(shop, 800, 864, 1.3, {
      sit: { hair: "girl", outfit: "herDate", expr: "smile", arms: ["table", "cup"], sit: true },
      laugh: { hair: "girl", outfit: "herDate", expr: "laugh", arms: ["table", "cup"], sit: true },
      look: { hair: "girl", outfit: "herDate", expr: "lookL", arms: ["table", "cup"], sit: true },
    });
    const friend = variants(shop, 1060, 864, 1.3, {
      talk: { hair: "friendGuy", outfit: "friendGuy", expr: "happy", arms: ["wave", "table"], sit: true },
      smile: { hair: "friendGuy", outfit: "friendGuy", expr: "smile", arms: ["table", "cup"], sit: true },
    });
    c.add(`<rect x="300" y="690" width="1000" height="34" rx="8" fill="#7a4a2b" ${S2(2.6)}/>
      <rect x="330" y="724" width="940" height="200" fill="#6b4026" ${S2(2.6)}/>
      ${[600, 840, 1080].map((x) => `<path d="M${x - 16} 690 L${x - 14} 660 L${x + 14} 660 L${x + 16} 690 Z" fill="#fbfaf6" ${S2(2)}/>
        <path class="steam" d="M${x - 4} 652 q-6 -10 0 -20 q6 -10 0 -20" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`).join("")}`, {}, shop);

    return [
      [0, () => { c.show("shop"); c.cam(800, 540, 1.15); friend.show("talk"); }],
      [1500, () => her.show("laugh").cls("giggle")],
      [2900, () => { him.show("look"); c.cam(540, 524, 2.2, 700); }],
      [4200, () => { her.show("look").cls(""); c.cam(800, 524, 2.2, 700); }],
      [5500, () => { friend.show("smile"); c.cam(800, 540, 1.2, 800); c.burst(670, 470, 9); }],
    ];
  },
});

/* ---------- 8. The arcade: shooting zombies together ---------- */
function zombie(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="zwalk">
    <path d="M-14 -70 L-12 -6 M14 -70 L12 -6" stroke="#4a3b5c" stroke-width="13" stroke-linecap="round"/>
    <path d="M-26 -140 L26 -140 L24 -66 L-24 -66 Z" fill="#7a5a40" ${S2(2)}/>
    <path d="M-24 -80 L-14 -66 L-4 -80 L6 -66 L16 -80 L24 -66" stroke="${OL}" stroke-width="2" fill="none"/>
    <path d="M-24 -130 L-54 -150 M24 -130 L54 -150" stroke="#8bc34a" stroke-width="12" stroke-linecap="round"/>
    <circle cx="0" cy="-166" r="26" fill="#8bc34a" ${S2(2.4)}/>
    <path d="M-14 -172 l8 8 m0 -8 l-8 8 M6 -172 l8 8 m0 -8 l-8 8" stroke="${OL}" stroke-width="3"/>
    <path d="M-10 -152 Q0 -146 10 -152" stroke="${OL}" stroke-width="2.4" fill="none"/>
  </g></g>`;
}
addScene({
  name: "arcade",
  mood: "fun",
  end: 8200,
  run(c) {
    const neon = (x1, y1, x2, y2, col) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="16" opacity=".25" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`;
    const room = c.shot("room", `
      <rect x="-400" y="-200" width="2400" height="1300" fill="#1a1033"/>
      ${neon(-100, 120, 1700, 120, "#ff4fd8")}${neon(-100, 160, 1700, 160, "#3de0ff")}
      ${[120, 380, 1180, 1440].map((x, i) => `<rect x="${x - 80}" y="260" width="160" height="440" rx="14" fill="#2a1d4d" ${S2(2.4)}/>
        <rect x="${x - 60}" y="290" width="120" height="100" fill="${["#ff6b8b", "#3de0ff", "#ffd166", "#7dffb0"][i]}" opacity=".85"/>
        <circle cx="${x - 20}" cy="450" r="10" fill="#ff4fd8"/><circle cx="${x + 20}" cy="450" r="10" fill="#3de0ff"/>`).join("")}
      <rect x="-400" y="700" width="2400" height="600" fill="#24164a"/>
      <path d="M-400 700 H2000" stroke="#ff4fd8" stroke-width="4" opacity=".6"/>`);
    const him = variants(room, 660, 1010, 1.5, {
      aim: { hair: "boy", outfit: "jacket", expr: "focus", arms: "gun" },
      yay: { hair: "boy", outfit: "jacket", expr: "laugh", arms: ["down", "up"] },
    });
    const her = variants(room, 940, 1010, 1.47, {
      aim: { hair: "girl", outfit: "herDate", expr: "focus", arms: "gun" },
      yay: { hair: "girl", outfit: "herDate", expr: "laugh", arms: ["up", "down"] },
    });
    c.add(`<ellipse cx="800" cy="560" rx="360" ry="220" fill="url(#gCool)" opacity=".5" class="flicker"/>`, {}, room);
    const flashes = c.add(`
      <g transform="translate(660 ${1010 - 189 * 1.5})"><path class="muzzle" d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" fill="#fff36b"/></g>
      <g transform="translate(940 ${1010 - 189 * 1.47})"><path class="muzzle" style="animation-delay:.25s" d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" fill="#fff36b"/></g>`, {}, room);

    // the game screen
    const game = c.shot("game", `
      <rect x="-400" y="-200" width="2400" height="1300" fill="#0b0716"/>
      <rect x="220" y="70" width="1160" height="760" rx="30" fill="#2a1d4d" ${S2(3)}/>
      <rect x="260" y="110" width="1080" height="680" fill="#16301f"/>
      <circle cx="1180" cy="210" r="56" fill="#e6f5c8"/>
      <path d="M260 560 Q520 500 800 540 Q1080 580 1340 520 L1340 790 L260 790 Z" fill="#203d27"/>
      <g fill="#3a4a3e" stroke="${OL}" stroke-width="2"><rect x="330" y="470" width="40" height="70" rx="16"/><rect x="1180" y="460" width="44" height="76" rx="18"/><rect x="560" y="500" width="34" height="56" rx="14"/></g>`);
    const zs = [[520, 700, 1], [800, 690, 1.15], [1080, 705, .95]].map(([x, y, s]) => c.add(zombie(x, y, s), { style: `transform-origin:${x}px ${y}px` }, game));
    const cross = (col) => c.add(`<circle r="26" fill="none" stroke="${col}" stroke-width="4"/><path d="M-38 0 h22 M16 0 h22 M0 -38 v22 M0 16 v22" stroke="${col}" stroke-width="4"/>`, {}, game);
    const ch1 = cross("#ff4fd8"), ch2 = cross("#3de0ff");
    const pow = c.add(`<path d="M0 -40 L12 -12 L42 -14 L18 6 L28 36 L0 18 L-28 36 L-18 6 L-42 -14 L-12 -12 Z" fill="#fff36b" ${S2(2)}/>`, { opacity: 0 }, game);
    const hit = (i, x, y) => {
      c.sfx("shot"); c.sfx("groan");
      c.anim(zs[i], [{ transform: "rotate(0deg)", opacity: 1 }, { transform: "rotate(-80deg) translateY(10px)", opacity: 0 }], { duration: 500, easing: "ease-in" });
      c.anim(pow, [{ transform: `translate(${x}px,${y}px) scale(.3)`, opacity: 1 }, { transform: `translate(${x}px,${y}px) scale(1.3)`, opacity: 0 }], { duration: 400 });
    };

    return [
      [0, () => { c.show("room"); him.show("aim"); her.show("aim"); c.cam(800, 560, 1.15); }],
      [1800, () => { c.show("game"); c.cam(800, 450, 1);
        zs.forEach((z) => c.anim(z, [{ transform: "scale(.8)" }, { transform: "scale(1.1)" }], { duration: 3000, easing: "linear" }));
        c.anim(ch1, [{ transform: "translate(380px,300px)" }, { transform: "translate(520px,520px)", offset: .3 }, { transform: "translate(1080px,540px)" }], { duration: 2400 });
        c.anim(ch2, [{ transform: "translate(1240px,300px)" }, { transform: "translate(800px,500px)", offset: .55 }, { transform: "translate(700px,400px)" }], { duration: 2400 }); }],
      [2550, () => hit(0, 520, 540)],
      [3150, () => hit(1, 800, 510)],
      [3950, () => hit(2, 1080, 540)],
      [4500, () => { c.show("room"); c.cam(660, 1010 - 262 * 1.5, 2.2); c.cam(665, 1010 - 262 * 1.5, 2.4, 900); }],
      [5500, () => { c.cam(940, 1010 - 262 * 1.47, 2.2); c.cam(935, 1010 - 262 * 1.47, 2.4, 900); }],
      [400, () => c.sfx("shot")], [900, () => c.sfx("shot")], [1400, () => c.sfx("shot")],
      [6500, () => { flashes.style.display = "none"; c.sfx("yay"); him.show("yay").cls("giggle"); her.show("yay").cls("giggle"); c.cam(800, 560, 1.15, 600); c.burst(800, 420, 14); }],
    ];
  },
});

/* ---------- 9. The photobooth (with our real photo strip) ---------- */
addScene({
  name: "photobooth",
  end: 11200,
  run(c) {
    const booth = c.shot("booth", `
      <rect x="-400" y="-200" width="2400" height="1300" fill="#f7d6e0"/>
      ${Array.from({ length: 40 }, (_, i) => `<g transform="translate(${(i % 8) * 220 - 60} ${Math.floor(i / 8) * 200 - 60}) scale(1.4)"><use href="#heart" fill="#fff" opacity=".55"/></g>`).join("")}
      <g transform="translate(800 352)">
        <rect x="-90" y="-26" width="180" height="52" rx="26" fill="#2b2b30" ${S2(2)}/>
        <circle class="light l1" cx="-50" cy="0" r="12" fill="#55505e"/><circle class="light l2" cx="0" cy="0" r="12" fill="#55505e"/><circle class="light l3" cx="50" cy="0" r="12" fill="#55505e"/>
      </g>`);
    const lights = [...booth.querySelectorAll(".light")];
    const P = (o) => ({ ...o });
    const him = variants(booth, 680, 1100, 1.9, {
      p1: P({ hair: "boy", outfit: "polo", expr: "smile", arms: "down" }),
      p2: P({ hair: "boy", outfit: "polo", expr: "happy", arms: ["down", "hip"] }),
      p3: P({ hair: "boy", outfit: "polo", expr: "laugh", arms: ["down", "peace"] }),
      p4: P({ hair: "boy", outfit: "polo", expr: "happy", arms: "down" }),
    });
    const her = variants(booth, 920, 1100, 1.86, {
      p1: P({ hair: "girl", outfit: "herDate", expr: "smile", arms: "down" }),
      p2: P({ hair: "girl", outfit: "herDate", expr: "pout", arms: ["hip", "down"] }),
      p3: P({ hair: "girl", outfit: "herDate", expr: "happy", arms: ["peace", "down"] }),
      p4: P({ hair: "girl", outfit: "herDate", expr: "happy", arms: "down" }),
    });
    const flash = c.add(`<rect x="-400" y="-200" width="2400" height="1300" fill="#fff"/>`, { opacity: 0 }, booth);

    const strip = c.shot("strip", `<rect x="-400" y="-200" width="2400" height="1300" fill="#2b2433"/>
      <rect x="460" y="60" width="680" height="56" rx="14" fill="#15121a" ${S2(3)}/>`);
    const photo = c.add(`<rect x="510" y="0" width="580" height="440" rx="10" fill="#fff" ${S2(3)}/>
      <image href="Images/web/7.jpg" x="530" y="20" width="540" height="400" preserveAspectRatio="xMidYMid slice"/>`, {}, strip);

    const steps = [[0, () => { c.show("booth"); c.cam(800, 630, 1.35); }]];
    const poses = ["p1", "p2", "p3", "p4"];
    poses.forEach((p, i) => {
      const t0 = 300 + i * 2000;
      steps.push([t0, () => {
        him.show(p); her.show(p);
        // last pose: cheek to cheek
        const close = p === "p4";
        him.g.setAttribute("transform", `translate(${close ? 742 : 680} 1100) scale(1.9)${close ? " rotate(5 0 -262)" : ""}`);
        her.g.setAttribute("transform", `translate(${close ? 858 : 920} 1100) scale(1.86)${close ? " rotate(-5 0 -262)" : ""}`);
        lights.forEach((l) => l.setAttribute("fill", "#55505e"));
      }]);
      lights.forEach((l, k) => steps.push([t0 + 400 + k * 380, () => { l.setAttribute("fill", "#ff6b8b"); c.sfx("beep"); }]));
      steps.push([t0 + 1600, () => c.sfx("shutter")]);
      steps.push([t0 + 1600, () => c.anim(flash, [{ opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 0 }], { duration: 450, fill: "none" })]);
    });
    steps.push([8400, () => { c.show("strip"); c.cam(800, 450, 1);
      c.anim(photo, [{ transform: "translateY(-380px)" }, { transform: "translateY(200px)" }], { duration: 1600, easing: "ease-out" }); }]);
    steps.push([10100, () => { c.cam(800, 420, 1.45, 1000); c.burst(800, 300, 12); }]);
    return steps;
  },
});

/* ---------- 10. The bus goodbye ---------- */
addScene({
  name: "bus",
  mood: "sad",
  end: 10400,
  run(c) {
    const night = `<rect x="-400" y="-200" width="2400" height="1300" fill="#141a33"/>
      ${Array.from({ length: 30 }, () => `<circle class="twinkle" cx="${(Math.random() * 1800 - 100).toFixed(0)}" cy="${(Math.random() * 300).toFixed(0)}" r="1.6" fill="#fff" style="animation-delay:${(Math.random() * 3).toFixed(1)}s"/>`).join("")}
      <rect x="-400" y="740" width="2400" height="600" fill="#3a3f4a"/>
      <rect x="-400" y="730" width="2400" height="14" fill="#8a8f99"/>`;
    const lamp = (x) => `<rect x="${x - 5}" y="260" width="10" height="480" fill="#4a4f57"/><path d="M${x - 30} 268 L${x + 30} 268 L${x + 18} 250 L${x - 18} 250 Z" fill="#c9ccd1" ${S2(2)}/>
      <polygon points="${x - 26},270 ${x + 26},270 ${x + 160},740 ${x - 160},740" fill="#fff3c4" opacity=".14"/>`;

    // A: outside — the bus, him at the window, her waving (seen from behind)
    const out = c.shot("out", night + lamp(1450));
    const bus = c.add("", {}, out);
    c.add(`<rect x="200" y="300" width="1120" height="420" rx="36" fill="#e8e2d0" ${S2(3)}/>
      <rect x="200" y="560" width="1120" height="40" fill="#2f9e9b"/>
      <rect x="200" y="620" width="1120" height="18" fill="#2f9e9b" opacity=".6"/>`, {}, bus);
    const wins = [250, 420, 590, 760, 930, 1100];
    wins.forEach((x) => c.add(`<rect x="${x}" y="340" width="150" height="180" rx="14" fill="#2a3550" ${S2(2.4)}/>`, {}, bus));
    const inWin = c.add(`<defs><clipPath id="busWin"><rect x="930" y="340" width="150" height="180" rx="14"/></clipPath></defs>`, {}, bus);
    const himBus = variants(c.add("", { "clip-path": "url(#busWin)" }, bus), 1005, 640, .62, {
      wave: { hair: "boy", outfit: "jacket", expr: "sad", arms: ["down", "wave"], sit: true },
      sad: { hair: "boy", outfit: "jacket", expr: "sad", arms: "down", sit: true },
    });
    c.add(`${wins.map((x) => `<rect x="${x}" y="340" width="150" height="180" rx="14" fill="#9fc3ff" opacity=".18"/>`).join("")}
      <circle cx="330" cy="720" r="52" fill="#2b2b30" ${S2(3)}/><circle cx="330" cy="720" r="20" fill="#8a8f99"/>
      <circle cx="1180" cy="720" r="52" fill="#2b2b30" ${S2(3)}/><circle cx="1180" cy="720" r="20" fill="#8a8f99"/>
      <rect x="1290" y="560" width="30" height="40" rx="6" fill="#ffd166" ${S2(2)}/>`, {}, bus);
    // her (waving) and her friend beside her, seen from behind
    c.add(`<g transform="translate(1090 925) scale(1.22)">${person({ hair: "friendGuy", outfit: "friendGuy", back: true, arms: "down" })}</g>
      <g transform="translate(1260 930) scale(1.2)">${person({ hair: "girl", outfit: "herDate", back: true, arms: ["down", "wave"] })}</g>`, {}, out);

    // B: from inside the bus, looking out of the window at her
    const pov = c.shot("pov");
    const outside = c.add(night + lamp(800), { style: "transform-origin: 800px 740px" }, pov);
    variants(outside, 740, 960, 1.5, { cry: { hair: "girl", outfit: "herDate", expr: "cry", arms: ["down", "wave"] } });
    variants(outside, 960, 960, 1.52, { sad: { hair: "friendGuy", outfit: "friendGuy", expr: "smile", arms: ["down", "wave"] } });
    c.add(`<path fill-rule="evenodd" d="M-400 -200 H2000 V1100 H-400 Z M380 130 Q380 90 420 90 H1180 Q1220 90 1220 130 V770 Q1220 810 1180 810 H420 Q380 810 380 770 Z" fill="#1c1f29"/>
      <rect x="380" y="90" width="840" height="720" rx="40" fill="#9fc3ff" opacity=".12"/>
      <rect x="380" y="90" width="840" height="720" rx="40" fill="none" stroke="#3a3f4a" stroke-width="14"/>`, {}, pov);

    return [
      [0, () => { c.show("out"); himBus.show("wave"); c.cam(800, 500, 1); }],
      [2400, () => { c.show("pov"); c.cam(800, 450, 1); c.cam(800, 520, 1.35, 1800); }],
      [3700, () => c.sfx("bus")],
      [3800, () => c.anim(outside, [{ transform: "translateX(0px) scale(1)" }, { transform: "translateX(420px) scale(.8)" }], { duration: 3000, easing: "ease-in" })],
      [6200, () => { c.show("out"); himBus.show("sad"); c.cam(1005, 430, 3.2); c.cam(1005, 435, 3.6, 1300); }],
      [7600, () => { c.cam(800, 500, 1, 700); }],
      [8200, () => c.sfx("bus")],
      [8300, () => c.anim(bus, [{ transform: "translateX(0px)" }, { transform: "translateX(-1700px)" }], { duration: 2000, easing: "ease-in" })],
    ];
  },
});

