# Sito XOffice

Sito aziendale e store di XOffice. Codice proprietario di X Office S.r.l.: tutti i diritti riservati.

## Struttura

- `*.html`: le pagine del sito.
- `assets/data.js`: i contenuti (progetti, archivio, prodotti, partner).
- `assets/app.js`: la logica comune (menu, footer, carrello, animazioni).
- `assets/style.css`: gli stili.
- `img/`: le immagini locali.
- `server/`, `netlify/functions/`: il pagamento con Stripe e le email d'ordine.
- `scripts/build.mjs`: copia il sito in `dist/` e genera il catalogo per il server da `assets/data.js`.
- `tests/`: i test della parte server.

I prezzi si modificano solo in `assets/data.js`: il server li rilegge da lì e ignora gli importi inviati dal browser.

## Avvio in locale

Per le pagine basta un server statico, ma il pagamento non funziona:

```sh
python3 -m http.server 8000
```

Per provare anche il pagamento servono Netlify CLI e le variabili elencate in `.env.example`, con le chiavi di test di Stripe:

```sh
npm install
npx netlify-cli dev
```

## Test

```sh
npm test
```

## Pubblicazione

Su Netlify vanno impostate le variabili di `.env.example`. Su Stripe va creato un webhook verso `/api/stripe-webhook` con gli eventi `checkout.session.completed` e `checkout.session.async_payment_succeeded`.
