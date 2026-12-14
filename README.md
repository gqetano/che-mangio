# Che mangio?

Mappa dei locali scelti dai food blogger, partendo da Roma.

- `index.html`: l'app. `admin.html`: strumento per aggiungere locali.
- `data.js`: blogger e locali (l'unico file da modificare per i contenuti).
- `basemap.js`: mappa di base del centro di Roma incorporata, così funziona anche dove le tile esterne sono bloccate.
- `mapstyle.js`: stile grigio minimal. Online aggiunge le tile di OpenFreeMap e i nomi delle vie.
- `tools/bundle.py`: crea la versione tutto-in-uno (`python3 tools/bundle.py index.html che-mangio.html`).

Istruzioni in italiano: vedi `LEGGIMI.md`.

Dati mappa © OpenStreetMap contributors (ODbL), tramite Overture Maps. Tile online: OpenFreeMap.
