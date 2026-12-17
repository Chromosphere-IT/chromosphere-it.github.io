// Kleine Shell auf der Startseite. Läuft nur im Browser, sendet nichts. Ohne JavaScript bleibt die Seite vollständig.

const unix = () => Math.floor(Date.now() / 1000);

// Unix-Zeit in der Kopfzeile, mit Countdown auf 1.800.000.000 (15.01.2027, 09:00 MEZ)
const live = document.querySelector("[data-unix]");
if (live) {
  const tick = () => {
    const t = unix(), rest = 1_800_000_000 - t;
    live.textContent = rest > 0
      ? `unix ${t} · noch ${rest.toLocaleString("de-DE")} s bis 1.800.000.000`
      : `unix ${t} · 1.800.000.000 ist durch. Nächster Halt: 2038.`;
  };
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
  help: () => "ls, cd <app>, cat README, whoami, date, coffee, crank, so, ferment,\nrot13 <text>, futhark <text>, morse <text>, sudo …, clear",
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
    block.append(prompt, line + "\n" + result);
    out.append(block);
  });
}

console.log("%c◐ Chromosphere IT", "font: 700 16px monospace; color: #8fbf6a", "\nQuelltext lesen ist erlaubt, sogar erwünscht. Sicherheitslücke gefunden? ckdevel@me.com");
