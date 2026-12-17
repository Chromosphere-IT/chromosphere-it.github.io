# chromosphere-it.github.io

Zentrale Website von Chromosphere IT: Übersicht der Apps, Support-Seiten, Datenschutzerklärungen und Impressum. Live unter https://chromosphere.de/ (GitHub Pages, Branch `main`, Wurzelverzeichnis, eigene Domain per `CNAME`). `https://chromosphere-it.github.io/` leitet dorthin weiter, alte Store-Links bleiben gültig. DNS bei Alfahosting: A/AAAA auf GitHub Pages, `www` als CNAME auf `chromosphere-it.github.io`, MX und SPF für Tutanota unverändert.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `index.html` | Startseite als Terminal: `cat README`, `ls -l apps/` (eine Zeile pro App), Kontakt, kleine Shell, Hinweis zur Website selbst |
| `term.js` | Nur Startseite: Unix-Zeit mit Countdown auf 1.800.000.000 und eine kleine Shell (`help` zeigt die Befehle, Ostereier inklusive). Läuft nur im Browser, sendet nichts; ohne JavaScript bleibt die Seite vollständig |
| `impressum.html` | Impressum nach § 5 DDG |
| `<app>/index.html` | Support-Seite der App |
| `<app>/privacy.html` | Datenschutzerklärung der App, nennt den Verantwortlichen |
| `style.css` | Gemeinsames Stylesheet im Terminal-Stil (seit 2026-12-17, vorher Neumorphism wie der Blog `ckoys.github.io`): Palette „Kiefer und Moos“ (hell `#f6f4ec`, dunkel `#11150f`, Akzent Moos `#8fbf6a`), hell/dunkel per `prefers-color-scheme`, durchgehend Fira Code, flach, Überschriften mit Markdown-Rauten, Menü als Verzeichnisse, zentrierte Spalte (max. 980 px). Akzentfarbe pro App über die Body-Klasse (`jera`, `bcw`, `rista`, `chrrpy`, `soo`, `crankoid`), im hellen Modus automatisch abgedunkelt (Kontrast mind. 4,5:1) |
| `fonts/` | Fira Code als woff2 (Latin, Latin Extended), selbst gehostet, Lizenz `fonts/OFL.txt` |
| `logo.png` | Logo (180×180), gleichzeitig Favicon und `apple-touch-icon` |
| `.nojekyll` | Schaltet Jekyll ab, die Seiten werden unverändert ausgeliefert |

Apps: `jera/`, `binaryclockwatch/`, `rista/`, `crankoid/` (Playdate, Download auf itch.io, Bestenliste auf crankoid.de).

## Regeln

- Jede Seite ist zweisprachig: Deutsch zuerst, danach Englisch in `<div lang="en">`.
- Einzige Kontaktadresse ist `ckdevel@me.com`.
- Keine externen Ressourcen (Fonts, CDNs, Skripte, Tracking). Außer den App-Store-Links wird nichts von außen geladen.
- Kein Gedankenstrich („—“) im Text.
- Jede Seite verlinkt im Footer das Impressum und hat die Favicon-Links im `<head>`.

## Neue App hinzufügen

1. `jera/` kopieren und in `<app>/` umbenennen, Texte, `<title>`, App-Store-Link und `aria-current` im Menü anpassen.
2. In `style.css` eine Akzentfarbe `body.<klasse>` ergänzen.
3. In `index.html` eine Zeile `<div class="row" style="--h:#…">` unter `ls -l apps/` ergänzen, den App-Ordner im Array `apps` in `term.js` nachtragen und in **allen** Seiten den Menüpunkt in `<nav class="menu">` nachtragen (Links sind wurzelrelativ, z.B. `/jera/`).
4. In App Store Connect die Support-URL `https://chromosphere.de/<app>/` und die Datenschutz-URL `https://chromosphere.de/<app>/privacy.html` eintragen, außerdem in `fastlane/metadata/*/support_url.txt` und `privacy_url.txt`.
5. Lokal prüfen (`python3 -m http.server`) und in Safari ansehen, dann pushen. Pages baut in weniger als einer Minute.

## Alte Adressen

Diese Repos sind nur noch Weiterleitungen. Nicht umbenennen, nicht löschen, Pages nicht abschalten, weil live Store-Versionen darauf verweisen:

| Alte URL | Ziel |
|---|---|
| `ckoys.github.io/jera-legal/#support` | `/jera/` |
| `ckoys.github.io/jera-legal/#datenschutz` | `/jera/privacy.html` |
| `ckoys.github.io/jera-legal/#privacy` | `/jera/privacy.html#privacy` |
| `ckoys.github.io/BinaryClockWatch-Support/` (+ `privacy.html`) | `/binaryclockwatch/` (+ `privacy.html`) |
| `chromosphere-it.github.io/Rista-Support/` (+ `privacy.html`) | `/rista/` (+ `privacy.html`) |

Die Weiterleitung passiert per JavaScript (`location.replace`, wertet bei Jera den Hash aus), mit `<noscript>`-Meta-Refresh und sichtbarem Link als Rückfallebene. Jera 1.0.2 und BinaryClockWatch 1.0.1 zeigen im Store noch auf die alten URLs, weil App Store Connect die URLs einer live Version sperrt (409). Die nächste Version bekommt die Hub-URLs.
