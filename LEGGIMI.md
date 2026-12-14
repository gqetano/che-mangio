# Che mangio? Demo mappa food blogger

## File
- `che-mangio.html` e `che-mangio-admin.html`: **versioni tutto-in-uno**, funzionano anche aperte da sole (telefono, anteprima, mail). Si rigenerano da index/admin + data.js: chiedi a Claude dopo aver cambiato i dati.
- `index.html`: l'app (mappa, menu "Seleziona il tuo food blogger", filtri categoria, "Vicino a me", scheda locale).
- `admin.html`: strumento per aggiungere locali (cerchi indirizzo o incolli link Google Maps, compili, copi la riga).
- `data.js`: **tutti i dati**. È l'unico file da modificare.
- `vendor/`: libreria della mappa (MapLibre), non toccare.
- `basemap.js`: la mappa grigia del centro di Roma già dentro il file (dati OpenStreetMap). Grazie a questo la mappa si vede anche nell'anteprima sul telefono. Copre circa da Monte Mario a San Giovanni / Ostiense.
- `mapstyle.js`: i colori della mappa (grigio, strade bianche). Online aggiunge anche il resto del mondo e i nomi delle vie.

## Provarla sul computer
Doppio clic su `index.html`. Il centro di Roma funziona anche senza internet; fuori da quella zona e per i nomi delle vie serve la versione online.

## Metterla online (per il telefono e per mostrarla a Tomas)
"Vicino a me" funziona solo su un indirizzo https. Il modo più veloce, gratis:
1. Vai su https://app.netlify.com/drop
2. Trascina l'intera cartella `foodmap`
3. Ti dà un link https da aprire sul telefono o mandare a Tomas.
Ogni volta che cambi `data.js`, ritrascini la cartella.

## Aggiungere i locali di Tomas
1. Apri `admin.html`.
2. Per ogni video: cerca il locale (o incolla il link Google Maps), scegli categoria, incolla il link del reel, spunta ADV se serve, "Aggiungi".
3. "Copia tutto" e incolla in `data.js` dentro `window.PLACES = [ ... ]`.
4. Cancella i 20 locali d'esempio di Tomas (quelli con `sample: true`) e il "Blogger demo".

## Aggiungere un nuovo blogger
Aggiungi un oggetto in `window.BLOGGERS` con `id`, `name`, `handle`, `city`, `instagram`, `color`. Poi usa quell'`id` nei locali.

## Dopo la demo
Il formato dati è già pensato per passare a un database (es. Supabase) con login per i blogger: ogni locale ha già il suo `blogger`.
