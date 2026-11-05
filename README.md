# Sito XOffice

Sito aziendale e store di XOffice. Codice proprietario di X Office S.r.l.: tutti i diritti riservati.

## Struttura

- `*.html`: le pagine del sito.
- `assets/data.js`: i contenuti (progetti, archivio, prodotti, partner).
- `assets/app.js`: la logica comune (menu, footer, carrello, animazioni).
- `assets/style.css`: gli stili.
- `img/`: le immagini locali.

Il sito è statico: non richiede installazioni né build.

## Avvio in locale

```sh
python3 -m http.server 8000
```

Poi apri <http://localhost:8000>.
