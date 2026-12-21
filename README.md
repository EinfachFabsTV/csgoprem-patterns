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
| Five-SeveN \| Case Hardened | #1 (2) · #2 (1) · Rank 1 (6) · Rank 2 (12) · Rank 3 (35) · Rank 4 (30) · Rank 5 (71) |
| ★ Karambit \| Case Hardened | #1 (1) · Tier 1 (11) · Tier 2 (29) · Tier 3 (58) · Tier 4 (54) |
| ★ M9 Bayonet \| Case Hardened | #1 (1) · Rank 1 (13) · Rank 2 (29) · Rank 3 (44) · Rank 4 (61) |
| ★ Skeleton Knife \| Case Hardened | #1 (1) · Tier 1 (6) · Tier 2 (16) · Tier 3 (38) · Tier 4 (69) |
