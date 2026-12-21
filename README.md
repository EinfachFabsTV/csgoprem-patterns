# csgoprem-patterns

Pattern-Listen für **CSGOPremier Tools**. Die Erweiterung lädt [`patterns.json`](patterns.json) beim Start und danach höchstens alle 6 Stunden. Im Popup → Market gibt es dazu „Listen jetzt laden“. Neue Skins und Stufen kommen so ohne Update der Erweiterung bei allen an.

> Das Repo muss **öffentlich** sein. Die Erweiterung liest die Datei ohne Anmeldung von `raw.githubusercontent.com`.

## Aufbau

```json
{
  "version": 1,
  "updated": "2026-12-21",
  "skins": [
    {
      "name": "★ Karambit | Case Hardened",
      "tiers": [
        { "label": "#1", "patterns": [387] },
        { "label": "Tier 1", "patterns": [73, 151, "900-955"] }
      ]
    }
  ]
}
```

| Feld | Bedeutung |
|---|---|
| `updated` | Stand der Datei, wird im Popup angezeigt. |
| `skins[].name` | Name wie auf csgopremier.com: `Waffe \| Skin`, Messer und Handschuhe mit `★ `. StatTrak™, Souvenir und Zustand werden ignoriert. |
| `skins[].tiers` | Stufen **in der Reihenfolge des Rangs**. Steht ein Pattern in mehreren Stufen, gilt die erste. |
| `tiers[].label` | Name der Stufe, höchstens 40 Zeichen. `#1`, `#2`, …, `High Tier`, `Tier 1` und `Rank 1` werden gold markiert. |
| `tiers[].patterns` | Pattern-Nummern (0–1000): Zahlen, Bereiche wie `"900-955"` oder ein Text wie `"73, 151 900-955"`. |

## Regeln

- Steht ein Skin hier und auch fest in der Erweiterung, gilt die Fassung aus dieser Datei.
- Ein fehlerhafter Skin wird übersprungen, die anderen gelten trotzdem. Ist die Datei kaputt oder nicht erreichbar, behält die Erweiterung den letzten Stand.
- Die Datei enthält nur Daten. Code wird nie geladen.

## Ändern

1. `patterns.json` bearbeiten, direkt auf GitHub oder lokal.
2. Lokal prüfen mit `node tools/check.js`. Bei jedem Push prüft auch die Action „patterns.json prüfen“, ein roter Haken zeigt den Fehler.
3. `updated` auf das heutige Datum setzen.

Nach spätestens 6 Stunden haben alle Nutzer den neuen Stand, mit „Listen jetzt laden“ sofort.

## Enthalten

| Skin | Stufen |
|---|---|
| AK-47 \| Case Hardened | #1 (1) · High Tier (6) · Rank 1 (13) · Rank 2 (53) · Rank 3 (30) |
| Five-SeveN \| Case Hardened | #1 (2) · #2 (1) · … · Rank 5 (71) (7 Stufen) |
| ★ Karambit \| Case Hardened | #1 (1) · Tier 1 (11) · Tier 2 (29) · Tier 3 (58) · Tier 4 (54) |
| ★ M9 Bayonet \| Case Hardened | #1 (1) · Rank 1 (13) · Rank 2 (29) · Rank 3 (44) · Rank 4 (61) |
| ★ Skeleton Knife \| Case Hardened | #1 (1) · Tier 1 (6) · Tier 2 (16) · Tier 3 (38) · Tier 4 (69) |
| Glock-18 \| Fade | 100% (31) · 99% (56) · … · 90% (50) (11 Stufen) |
| ★ Butterfly Knife \| Fade | 100% (24) · 99% (48) · … · 90% (48) (11 Stufen) |
| ★ Skeleton Knife \| Fade | 100% (24) · 99% (48) · … · 90% (48) (11 Stufen) |
| ★ Karambit \| Fade | 100% (24) · 99% (64) · … · 90% (30) (11 Stufen) |
| ★ Talon Knife \| Fade | 100% (24) · 99% (64) · … · 90% (30) (11 Stufen) |
| ★ M9 Bayonet \| Fade | 100% (28) · 99% (61) · … · 90% (45) (11 Stufen) |
| ★ Bayonet \| Fade | 100% (31) · 99% (56) · … · 90% (50) (11 Stufen) |

## version.json

[`version.json`](version.json) nennt die Version von CSGOPremier Tools, die gerade im **Chrome Web Store** freigegeben ist. Store-Installationen lesen sie zusätzlich zur Store-Abfrage von Chrome, die oft gedrosselt wird, und zeigen dann „Version X ist da“.

```json
{ "version": "0.14.1" }
```

Erst ändern, wenn Google die Version im Store freigegeben hat. Vorher kann Chrome sie noch nicht laden.
