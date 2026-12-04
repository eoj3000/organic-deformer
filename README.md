# Organic Deformer

Browser-App von Joe Zander Studio: 3D-Dateien (STL, OBJ, 3MF) laden und mit Schiebereglern organisch verformen – verdrehen, biegen, Beulen, Stacheln, Welle, Schmelzen und mehr. Vor dem Export prüft die App die Druckbarkeit (geschlossene Hülle, Überschneidungen, Wandstärke, Druckraum Bambu Lab X2D) und repariert automatisch.

Die Dateien werden nur im Browser verarbeitet, nichts wird hochgeladen.

## Online nutzen

Nach dem Einschalten von GitHub Pages (Settings → Pages → Branch `main`, Ordner `/ (root)` → Save):

https://eoj3000.github.io/organic-deformer/

## Dateien

- `index.html` – die App (Oberfläche)
- `app.js` – fertig gebautes Programm, inklusive three.js
- `src/` – Quellcode (`app.js`, `printcheck.js`)

## Neu bauen (nur bei Änderungen am Quellcode)

```
npm install
npm run build
```
