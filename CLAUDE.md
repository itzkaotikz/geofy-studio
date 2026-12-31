# Geofy Studio – Projektanweisung für Claude Code

## Projekt
Geofy ist ein faceless Geografie-Kanal (TikTok, Reels, Shorts). Geofy Studio ist die Web-App plus Render-Pipeline dazu.
Hauptlinie hier: **Wissensvideos** (60–75 s, 9:16, 1080 × 1920, 30 fps, MP4) mit ElevenLabs-Stimme.

Der Nutzer ist **kein Entwickler**: kurz und auf Deutsch erklären, vor allem Unumkehrbaren fragen
(Push, Löschen, Installationen, Änderungen an Vault-Notizen). Gepostet wird immer von Hand nach Freigabe.

**Das Repo ist ÖFFENTLICH** (github.com/itzkaotikz/geofy-studio). Niemals committen: `.env`, API-Keys, Tokens,
MP3s, fertige MP4s, `out/`, `eingang/`, `_backup/`. Es gibt bewusst **keinen ElevenLabs-API-Key**.

## Zwei Wege
- **Handy (Standard für Shorts):** Efkan gibt die MP3 aus der ElevenLabs-App in den Claude-Chat, der Chat rendert und legt alles auf GitHub und im Vault ab. Vor Arbeit hier deshalb immer `git pull` (der Stand ändert sich laufend).
- **Mac (Claude Code):** für lange YouTube-Dokus (16:9, `KV.setFormat('16:9')`, `pipeline/srt.py`), genaue Wortzeiten mit Whisper und Vorrat/Recherche.

## Ablauf pro Video (Mac)
1. `/video <Thema>` → Recherche mit Quellen und Zahlenprüfung → Skript → Storyboard → Job in `jobs/<slug>/`
   → Skript-Notiz im Vault (`02 Skripte`, Präfix „Skript Geofy“). **Stopp:** Nutzer gibt frei und vertont selbst.
2. Nutzer legt die MP3(s) aus ElevenLabs in `eingang/<Thema>/` (eine Datei oder eine pro Kapitel).
3. `/video-render <Thema>` → Abgleich (Wortzeiten) → Render → Effekte und Mix → Cover → Caption → `out/<Thema>/`.
4. Nutzer prüft und postet von Hand. Danach Folge nach `wissen-videos/` übernehmen und in `EXAMPLES` (`js/wissen.js`) eintragen.

## Struktur
| Pfad | Inhalt |
|---|---|
| `index.html`, `js/app.js` | Web-App (Quiz, Wissen, Export), läuft auf GitHub Pages |
| `js/kv-engine.js` | **Karten-Engine** für alle Wissensvideos: Kamera, Länder, Labels, Untertitel, Satellitenstil |
| `js/wissen.js` | Wissens-Modus der App, `EXAMPLES` = Liste der fertigen Folgen |
| `js/align.js`, `js/board.js` | Abgleich im Browser, Pipeline-Board der App |
| `pipeline/` | Render-Pipeline: `page.html` (Render-Seite), `render.js` (Playwright → Bilder → ffmpeg), `align.py` (Wortzeiten), `sfx.py` (Whoosh/Pop), `captions.py`, `run_job.sh` (alles in einem) |
| `pipeline/tex/satellite.jpg` | Satellitentextur (NASA Blue Marble) |
| `jobs/<slug>/` | Ein Video = ein Job: `job.json`, `script.txt` (Absätze = Szenen), `story.js` (Szenen/Animationen), `geo.json` (Zusatz-Geodaten), `timing.json` (aus dem Abgleich) |
| `jobs/themen.json` | Themen-Warteschlange |
| `wissen-videos/` | Archiv der älteren Folgen (je Folge `<name>.js`, `.html`, `_script.txt`, `timing_*.json`, Geodaten), eigene Engine-Kopie |
| `data/world.json` | Ländergrenzen (Natural Earth 1:50m) |
| `eingang/<Thema>/` | MP3s vom Nutzer (nicht im Repo) |
| `out/<Thema>/` | Ergebnisse: Video, Cover, Caption, Vorschaubilder (nicht im Repo) |

## Befehle
```bash
# Lokaler Server (Repo-Root), wird von render.js gebraucht
python3 -m http.server 8766
# Vorschau-Standbilder ohne Stimme
node pipeline/render.js <slug> preview            # out/<slug>/preview_t*.jpg
# Komplette Produktion eines Jobs (Stimme in jobs/<slug>/voice.mp3)
pipeline/run_job.sh <slug>
# Produktion aus dem Eingangsordner (job.json "thema" = Ordnername in eingang/)
pipeline/render_thema.sh <Thema> align     # Abgleich + Prüfung (Warnungen)
pipeline/render_thema.sh <Thema> render    # Video, Cover, Caption -> out/<Thema>/
ATEMPO=1.04 pipeline/render_thema.sh <Thema> align   # Notlösung bei Überlänge
```
Claude-Code-Befehle: `/video <Thema>` (bis zur Freigabe des Skripts) und `/video-render <Thema>` (ab MP3), siehe `.claude/commands/`.
Details: `pipeline/README.md` (job.json-Felder, Skript- und Tempo-Regeln). Vault-Pfad:
`~/Library/Mobile Documents/com~apple~CloudDocs/Claude/Memory_Claude/` (Regeln dort in `Claude Anleitung.md`).

## Regeln und Lernpunkte (aus 38+ Folgen)

### Skript
- **Ziel ≈ 65 s, also rund 160–175 Wörter inkl. Outro** (Längen-Regel seit 2026-11-27), höchstens 185 (ElevenLabs „Lennart – Energetic“ ≈ 2,4–2,6 Wörter/s; 194 Wörter ergaben 81 s).
  **Stimme „Christian Plasa – Dynamic and Vibrant“ (seit Dez. 2026): ≈ 2,15–2,4 Wörter/s**, langsamer bei vielen Zahlen/Jahreszahlen (West-Berlin: 158 Wörter = 73,5 s; Spitzbergen: 146 Wörter = 61,5 s; Polarnacht: 158 Wörter = nur 57,7 s, also 2,7 Wörter/s) → **ca. 155–165 Wörter** inkl. Outro, bei vielen Zahlen eher 150. Kommt das Video unter 60 s: Stimme mit `atempo=0.96` leicht verlangsamen.
  Notlösung bei Überlänge: Stimme mit ffmpeg `atempo=1.04` um 4 % beschleunigen.
- Mindestens knapp über 60 s, höchstens 75 s. Über 60 s zählt für Creator Rewards. **Über 75 s warnen.**
- **Hook in den ersten 2 Sekunden**: überraschende Behauptung, Szenario oder offene Frage. Keine Begrüßung, kein „Heute geht es um …“.
- Absatz = Szene, Leerzeile dazwischen (saubere Pausen für den Abgleich). 1–2 offene Schleifen („Doch hier kommt der Haken“).
- **Outro wörtlich (neu, seit „Sahara“):** „Wusstest du das schon? Gib dem Video ein Like, folg uns für mehr, und schick es jemandem, den das auch interessiert.“
  Dazu die Outro-Karte **Like · Folgen · Teilen** (Symbole blenden auf das jeweilige Wort ein).
- Zahlen gerundet („rund“, „etwa“), Unsicheres in `check` und in der Skript-Notiz unter „Zu prüfen“. Politisch neutral, international anerkannte Grenzen.
- **Themen-Arbeitsliste (Wunsch 2026-12-16):** Bei „nächstes Skript“ oder „neue Vorschläge“ zuerst die offenen Punkte aus der Vault-Notiz `04 Ideen/Idee Geofy Themenvorschläge Dezember 2026.md` (Abschnitt „Arbeitsliste“) nennen bzw. abarbeiten, neue Ideen dort anhängen. Erledigtes dort abhaken.
- **Vor jedem Themenvorschlag Vault prüfen (Wunsch 2026-12-24):** Jedes Thema, auch aus der Arbeitsliste, vor dem Nennen gegen `02 Skripte/`, die Videoübersicht und das Caption-Log abgleichen (Stichwortsuche im Text, nicht nur im Titel). Schon Gemachtes nicht vorschlagen; bei Teilüberschneidung das vorhandene Video dazusagen.
- **YouTube-Themen müssen packen (Feedback 2026-12-24):** Konflikt, Gefahr, Geheimnis, Verbotenes oder Wettlauf statt reiner Erklärthemen; Titel mit Sog, aber ohne falsche Versprechen. Himalaya war Efkan im Rückblick zu trocken. Liste in der Vault-Notiz `04 Ideen/Idee Geofy Langvideos YouTube.md`.
- **YouTube-Arbeitsliste (Wunsch 2026-12-24):** Bei jeder Frage nach YouTube-Vorschlägen zuerst die offenen Punkte aus `04 Ideen/Idee Geofy Langvideos YouTube.md` (Update „neue, packendere Themenliste“, 12 Themen) ausgeben, Erledigtes weglassen, bei Bedarf im selben Stil ergänzen. Efkan hat Themen und Titel dieser Liste ausdrücklich gelobt: Maßstab für neue Ideen.
- **Caption-Anfrage = Posting:** Vor jeder Caption im Vault `01 Projekte/Geofy/Geofy – Caption-Log (angefragt = gepostet).md` nachsehen. Wurde sie schon angefragt, steht im ersten Satz „Du hast die Caption schon mal angefragt (am …)“. Jede Anfrage dort eintragen.
- Caption: 1–2 Sätze Hook, endet mit „Wusstest du das schon?“, **genau 5 Hashtags**: Thema, Serie, `#geografie`, Nische, `#lernenmitspaß` (seit 2026-12-04 statt `#lernenmittiktok`, auch bei Captions alter Videos ersetzen).
- **Doku-Skripte (YouTube, Entscheidung 2026-12-31 nach Statistik-Analyse):** Titelversprechen in den ersten 10 s einlösen, Einstieg als Szene mit Person oder „du“. Keine Ankündigung („In diesem Video …“). Bis etwa 1:30 kaum Zahlen und keine Erklär- oder Geschichtsblöcke, Hintergrund erst danach. Höchstens eine wichtige Zahl pro Absatz. Schluss kurz: eine Frage, dann direkt Verweis auf eine passende, schon veröffentlichte Doku (Endbildschirm). Titel gern als suchbare Frage. Thumbnails und Titel der Dokus 1 bis 5 bleiben unverändert.

### Bild
- **Look v3 „Satellit Nachtblau“ ist Standard** für neue Videos: in `job.json` `"look": "v3"`, in story.js `big()` auf `KV.bigText` umleiten, Animationen aus `js/fx.js` (Vorlage `pipeline/story_template_v3.js`, Details in `pipeline/README.md`). Quiz bleibt Stil A · Studio.
- Ständig Bewegung: alle 2–3 s ein neues Element, 15–22 Bildmomente pro Video, jede Szene 2–4 Kamerafahrten auf Schlüsselwörter.
- **Zoomspanne pro Szene mindestens ca. 1,5°** (besser ≥ 6° Breite in `viewBox`), sonst wird das Satellitenbild unscharf.
- **Polarregionen:** Engine-Kamera nur bis **84° N / −80° S**. Antarktis und Pole in **eigenen Panels mit flächentreuer Azimutalprojektion** zeichnen (`d3.geoAzimuthalEqualArea`), nicht über die Hauptkamera.
- **Sehr kleine Inseln/Orte (< 50 km²)** nicht über die Engine-Kamera zoomen (zu klein, unscharf), sondern als vergrößertes Inset-Panel mit eigener `d3.geoMercator().fitExtent` zeichnen (Beispiel `jobs/grenz-10-diomedes/story.js`, Funktion `ipanel`).
- Gleich große Länder vergleichen: `moved()` (True-Size-Rotation), bei FRA/ESP nur Festland.
- Flächen in `geo.json`: Ringe gegen den Uhrzeigersinn, sonst füllt d3 die ganze Welt. Geodaten: Natural Earth 1:10m (gemeinfrei).
- Chips bei y = 1180, große Zahlen mit `big(ctx,txt,a,480)`, pro Moment nur eine Einblendung.

### Layout (am echten TikTok-Screenshot gemessen, Video 1080 × 1920)
- Oben verdeckt bis y ≈ 250 → „geofy.“ klein, halbtransparent bei **y ≈ 292**, Titel bei **y ≈ 368**.
- Unten links Profilbild ab y ≈ 1477 (x 81–210), Name/Caption ab y ≈ 1626, rechte Leiste ab x ≈ 900.
- **Untertitel:** zentriert bei **x ≈ 555**, max. **660 px** breit, **unterste Zeile bei y ≈ 1560**, Wort für Wort. Look v3: Hanken Grotesk 800, weiß mit weichem Schatten, max. 4 Wörter,
  **aktives Wort dunkelblau auf weißer Box** (kein Pink mehr; alter Stil: 58 px mit Kontur, aktives Wort pink).
- Kein Raster, kein Fortschrittsbalken, kein Kopfbalken.

### Ton
- **Abgleich mit faster-whisper** (lokal, Modell `large-v3-turbo`, Python-Umgebung `.venv/`):
  `.venv/bin/python pipeline/align_whisper.py script.txt timing.json stimme1.mp3 [stimme2.mp3 …]` (mehrere MP3s = Kapitel).
  Prüft Länge (> 75 s), Wortanzahl, Trefferquote und **Lautstärke-Einbrüche bei den letzten Wörtern**.
- Der alte Silben-Abgleich `pipeline/align.py` ist nur noch Fallback: Er lag bei Afrika bis zu 6 s daneben (Test 2026-11-27).
  Whisper trifft das freigegebene Original auf ≈ 0,1 s.
- Mix: Stimme voll, Effekte ≈ 30–50 %, Lautheit −14 LUFS (TikTok-Standard).
- **Effekte leiser und seltener (Feedback 2026-11-30):** `pipeline/sfx.py` setzt Pops nur noch bei Kernaussagen: höchstens 2 pro Szene, mindestens 2,5 s Abstand, nicht direkt an einem Szenen-Whoosh; Pop-Lautstärke 0,30 statt 0,55, Whoosh 0,45 statt 0,6. Nicht wieder lauter machen.

### Cover
- **Überschrift nicht stauchen (Feedback 2026-12-08):** Zeilen kurz halten, im 9:16-Cover höchstens ca. **15 Zeichen pro Zeile** (lieber 4 kurze Zeilen als 3 lange, z. B. „1985 gab es|sie noch. Heute|verschwunden.“ statt „1985 gab es sie noch.“). Catchy bleibt Priorität. `render.js cover` verkleinert die Schrift bei Bedarf und warnt, wenn eine Zeile trotzdem gestaucht würde: dann kürzen.
- **Ohne Chips** rendern (kein Geisterlabel), Überschrift darf keine Karteninhalte verdecken, Frame passend wählen (`cover.time` in job.json).

- **YouTube-Thumbnails ruhig halten (Feedback 2026-12-30):** ein helles, realistisches Motiv, 2 bis 5 Wörter in Creme, nur der Punkt in Pink, kleines geofy-Logo. Keine Pfeile, keine dicken Konturen, kein Gelb („zu upgespaced“), keine Folgennummer. **Text trotzdem catchy:** Rätsel, Widerspruch oder Frage („8.849 m zu hoch.“, „Wie kam das hier hoch?“) statt Beschreibung; ergänzt den Titel, wiederholt ihn nicht. Vorlage: `jobs/doku-06-himalaya/thumbnail/w.html`.

- **YouTube-Beschreibung (Wunsch 2026-12-30):** Tags mit in die Beschreibung, aber als rund 15 passende Hashtags am Ende (die 3 wichtigsten zuerst). Keine Komma-Liste in der Beschreibung, das verstößt gegen die YouTube-Regeln; sie kommt ins Tag-Feld.

### Ablage
- Neue Folge nach Freigabe: Ordner/Dateien in `wissen-videos/` (js, html, Skript, Timing, Geodaten) und Eintrag in `EXAMPLES` in `js/wissen.js`.
- Dateinamen der Ergebnisse: `geofy_<serie>_<nr>_<thema>.mp4` und `_cover.png`.
- Vault: neue Notizen mit Frontmatter (`typ`, `erstellt`, `status`, `tags`, `quelle: claude`), Ergänzungen als `## Update JJJJ-MM-TT`. Nichts im Vault löschen oder überschreiben.

## Nach jedem Render prüfen
Vorschaubilder ansehen: Karte sichtbar? Texte überlappen nicht? Richtige Länder? Untertitel im Sicherheitsbereich? Mehr als 6 Wechsel in 15 s?
