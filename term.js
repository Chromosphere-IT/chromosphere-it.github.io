// Kleine Shell auf der Startseite. Läuft nur im Browser, sendet nichts. Ohne JavaScript bleibt die Seite vollständig.

const unix = () => Math.floor(Date.now() / 1000);

// Die 13 Zahlensysteme aus BinaryClockWatch, gleiche Rechenwege wie BinaryClockCore
const bits = (n, len) => n.toString(2).padStart(len, "0");
const roman = n => {
  if (n === 0) return "N"; // nulla, wie mittelalterliche Rechner
  let r = "";
  for (const [v, s] of [[50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]]) while (n >= v) { r += s; n -= v; }
  return r;
};
const ternary = (n, len) => {
  const t = [];
  while (n !== 0) { let r = n % 3; if (r === 2) r = -1; n = (n - r) / 3; t.push(r); }
  while (t.length < len) t.push(0);
  return t.reverse().map(x => x === 1 ? "△" : x === -1 ? "▽" : "○").join("");
};
const mayaDigit = n => n === 0 ? "◎" : "•".repeat(n % 5) + "▬".repeat(Math.floor(n / 5));
const maya = n => `${mayaDigit(Math.floor(n / 20))} ${mayaDigit(n % 20)}`;
const brailleDots = [[2, 4, 5], [1], [1, 2], [1, 4], [1, 4, 5], [1, 5], [1, 2, 4], [1, 2, 4, 5], [1, 2, 5], [2, 4]];
const brailleCell = d => String.fromCodePoint(0x2800 + brailleDots[d].reduce((a, dot) => a | 1 << (dot - 1), 0));
const braille = n => "⠼" + brailleCell(Math.floor(n / 10)) + brailleCell(n % 10);
const zeckendorf = n => {
  // gierig von groß nach klein, angezeigt wie in der App von 1 bis 55
  const fibs = [55, 34, 21, 13, 8, 5, 3, 2, 1];
  return fibs.map(f => n >= f ? (n -= f, "●") : "○").reverse().join("");
};
const babylon = n => n === 0 ? "○" : "<".repeat(Math.floor(n / 10)) + "Y".repeat(n % 10);
const iching = n => String.fromCodePoint(0x4DC0 + n);

// Zisterziensische Ziffer: HHMM als eine Glyphe (1 bis 9999), Einer oben rechts, Zehner oben links, Hunderter unten rechts, Tausender unten links
const cisStrokes = { 1: [[0, 0, 1, 0]], 2: [[0, 1, 1, 1]], 3: [[0, 0, 1, 1]], 4: [[0, 1, 1, 0]], 6: [[1, 0, 1, 1]] };
cisStrokes[5] = [...cisStrokes[1], ...cisStrokes[4]];
cisStrokes[7] = [...cisStrokes[1], ...cisStrokes[6]];
cisStrokes[8] = [...cisStrokes[2], ...cisStrokes[6]];
cisStrokes[9] = [...cisStrokes[1], ...cisStrokes[2], ...cisStrokes[6]];
const cistercian = (h, m) => {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "-1.4 -0.4 2.8 3.8");
  svg.setAttribute("class", "cis");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", `zisterziensische Ziffer ${h * 100 + m}`);
  const line = (x1, y1, x2, y2) => {
    const l = document.createElementNS(ns, "line");
    Object.entries({ x1, y1, x2, y2 }).forEach(([k, v]) => l.setAttribute(k, v));
    svg.append(l);
  };
  line(0, 0, 0, 3);
  const digits = [m % 10, Math.floor(m / 10), h % 10, Math.floor(h / 10)];
  digits.forEach((d, i) => (cisStrokes[d] ?? []).forEach(([x1, y1, x2, y2]) => {
    const fx = i % 2 ? -1 : 1, fy = y => i >= 2 ? 3 - y : y;
    line(x1 * fx, fy(y1), x2 * fx, fy(y2));
  }));
  return svg;
};

const systems = [
  ["bcd", "BCD", (h, m) => `${bits(Math.floor(h / 10), 4)} ${bits(h % 10, 4)} : ${bits(Math.floor(m / 10), 4)} ${bits(m % 10, 4)}`],
  ["binaer", "Binär", (h, m) => `${bits(h, 5)} : ${bits(m, 6)}`],
  ["gray", "Gray-Code", (h, m) => `${bits(h ^ h >> 1, 5)} : ${bits(m ^ m >> 1, 6)}`],
  ["hex", "Hexadezimal", (h, m) => `${h.toString(16).toUpperCase().padStart(2, "0")}:${m.toString(16).toUpperCase().padStart(2, "0")}`],
  ["oktal", "Oktal", (h, m) => `${h.toString(8).padStart(2, "0")}:${m.toString(8).padStart(2, "0")}`],
  ["roemisch", "Römisch", (h, m) => `${roman(h)} : ${roman(m)}`],
  ["zisterziensisch", "Zisterziensisch", cistercian],
  ["ternaer", "Balanciert ternär", (h, m) => `${ternary(h, 4)} : ${ternary(m, 5)}`],
  ["maya", "Maya", (h, m) => `${maya(h)} : ${maya(m)}`],
  ["braille", "Braille", (h, m) => `${braille(h)} : ${braille(m)}`],
  ["fibonacci", "Fibonacci", (h, m) => `${zeckendorf(h)} : ${zeckendorf(m)}`],
  ["babylonisch", "Babylonisch", (h, m) => `${babylon(h)} : ${babylon(m)}`],
  ["iging", "I Ging", (h, m) => `${iching(h)} : ${iching(m)}`],
];
const now = () => { const d = new Date(); return [d.getHours(), d.getMinutes()]; };

console.assert(roman(48) === "XLVIII" && bits(23 ^ 23 >> 1, 5) === "11100" && braille(7) === "⠼⠚⠛" && zeckendorf(4) === "●○●○○○○○○" && ternary(5, 3) === "△▽▽" && ternary(4, 3) === "○△△", "Zahlensystem kaputt");

// Kopfzeile: Unix-Zeit mit Countdown auf 1.800.000.000 (15.01.2027, 09:00 MEZ); Klick schaltet durch die 13 Systeme
const live = document.querySelector("[data-unix]");
if (live) {
  let mode = -1;
  const tick = () => {
    if (mode < 0) {
      const t = unix(), rest = 1_800_000_000 - t;
      live.textContent = rest > 0
        ? `unix ${t} · noch ${rest.toLocaleString("de-DE")} s bis 1.800.000.000`
        : `unix ${t} · 1.800.000.000 ist durch. Nächster Halt: 2038.`;
      return;
    }
    const [, name, fmt] = systems[mode];
    const value = fmt(...now());
    live.replaceChildren(`${name.toLowerCase()} `, value);
  };
  live.addEventListener("click", () => { mode = mode + 1 < systems.length ? mode + 1 : -1; tick(); });
  tick();
  setInterval(tick, 1000);
  live.hidden = false;
}

const futhark = { a: "ᚨ", b: "ᛒ", c: "ᚲ", d: "ᛞ", e: "ᛖ", f: "ᚠ", g: "ᚷ", h: "ᚺ", i: "ᛁ", j: "ᛃ", k: "ᚲ", l: "ᛚ", m: "ᛗ", n: "ᚾ", o: "ᛟ", p: "ᛈ", q: "ᚲ", r: "ᚱ", s: "ᛊ", t: "ᛏ", u: "ᚢ", v: "ᚹ", w: "ᚹ", x: "ᚲᛊ", y: "ᛁ", z: "ᛉ" };
const morse = { A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..", J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..", 0: "-----", 1: ".----", 2: "..---", 3: "...--", 4: "....-", 5: ".....", 6: "-....", 7: "--...", 8: "---..", 9: "----.", " ": "/" };
const apps = ["jera", "binaryclockwatch", "rista", "chrrpy", "soo", "crankoid"];

const rot13 = s => s.replace(/[a-z]/gi, c => {
  const base = c <= "Z" ? 65 : 97;
  return String.fromCharCode(base + (c.charCodeAt(0) - base + 13) % 26);
});

console.assert(rot13("Hallo, Welt!") === "Unyyb, Jryg!" && rot13(rot13("xyzXYZ")) === "xyzXYZ", "rot13 kaputt");

const commands = {
  help: () => "ls, cd <app>, cat README, whoami, date, uhr [system], coffee, crank, so, ferment,\nrot13 <text>, futhark <text>, morse <text>, sudo …, clear",
  uhr: arg => {
    const [h, m] = now();
    const pick = arg ? systems.filter(([key, name]) => key === arg.toLowerCase() || name.toLowerCase() === arg.toLowerCase()) : systems;
    if (!pick.length) return `uhr: ${arg}: unbekannt. Systeme: ${systems.map(s => s[0]).join(", ")}`;
    const lines = [`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")} in ${pick.length === 1 ? "einem" : pick.length} von 13 Systemen aus BinaryClockWatch:\n`];
    for (const [, name, fmt] of pick) lines.push(name.padEnd(18), fmt(h, m), "\n");
    lines.push("Am Handgelenk: /binaryclockwatch/");
    return lines;
  },
  ls: () => apps.map(a => a + "/").join("  "),
  cd: arg => {
    const app = arg.replace(/\/$/, "").toLowerCase();
    if (!app || app === "~") return "Du bist schon zu Hause.";
    if (!apps.includes(app)) return `cd: ${arg}: Datei oder Verzeichnis nicht gefunden`;
    location.href = `/${app}/`;
    return `wechsle nach ${app}/ …`;
  },
  cat: arg => arg === "README"
    ? "Kleine, fokussierte Apps. Ohne Konto, ohne Tracking, ohne Werbung."
    : `cat: ${arg || "?"}: Datei oder Verzeichnis nicht gefunden`,
  whoami: () => "Christian. Baut in Wolgast am Peenestrom kleine Werkzeuge, die lange halten sollen.",
  date: () => `${new Date().toLocaleString("de-DE")} · unix ${unix()} · binär ${unix().toString(2)}`,
  coffee: () => "HTTP 418 I'm a teapot.\nKaffee gibt es trotzdem. Brühzeit 4:00, das Rad steht bereit.",
  crank: () => "Kurbel drehen … ◐ ◓ ◑ ◒\nCrankoid wartet auf dem Playdate.",
  so: () => "*klatscht auf den Oberschenkel* So.\nSticker »So-Geste« amtlich festgestellt. Vorgang abgeschlossen.",
  ferment: () => "Ansatz Nr. 1: Sauerkraut, 2 % Salz, Tag 3. Es blubbert. ᛃ",
  rot13: arg => arg ? rot13(arg) : "Nutzung: rot13 <text>",
  futhark: arg => arg ? [...arg.toLowerCase()].map(c => futhark[c] ?? c).join("") : "Nutzung: futhark <text>. Gründlicher macht es Rista.",
  morse: arg => arg ? [...arg.toUpperCase()].map(c => morse[c] ?? c).join(" ") : "Nutzung: morse <text>",
  sudo: () => "christian is not in the sudoers file. This incident will be reported.",
  rm: arg => arg.includes("-rf") ? "Netter Versuch. Hier gibt es nichts zu löschen, nur Apps zu benutzen." : "rm: Schreibschutz. Diese Website ist nur lesbar.",
  exit: () => "Es gibt kein Entkommen. Aber es gibt ein Impressum: /impressum.html",
};

const term = document.querySelector(".term");
if (term) {
  const out = term.querySelector(".term-out");
  const input = term.querySelector("input");
  const history = [];
  let pos = 0;
  term.hidden = false;
  input.addEventListener("keydown", e => {
    if (e.key === "ArrowUp" && pos > 0) { input.value = history[--pos]; e.preventDefault(); return; }
    if (e.key === "ArrowDown") { pos = Math.min(pos + 1, history.length); input.value = history[pos] ?? ""; e.preventDefault(); return; }
    if (e.key !== "Enter") return;
    const line = input.value.trim();
    input.value = "";
    if (!line) return;
    history.push(line);
    pos = history.length;
    const [cmd, ...rest] = line.split(/\s+/);
    if (cmd === "clear") { out.replaceChildren(); return; }
    const result = commands[cmd]?.(rest.join(" ")) ?? `${cmd}: command not found. Tipp: help`;
    // textContent, nie innerHTML: Eingaben landen nie als Markup im DOM
    const block = document.createElement("p");
    block.className = "out";
    const prompt = document.createElement("span");
    prompt.className = "p";
    prompt.textContent = "~ $ ";
    block.append(prompt, line + "\n", ...[result].flat());
    out.append(block);
  });
}

console.log("%c◐ Chromosphere IT", "font: 700 16px monospace; color: #8fbf6a", "\nQuelltext lesen ist erlaubt, sogar erwünscht. Sicherheitslücke gefunden? ckdevel@me.com");
