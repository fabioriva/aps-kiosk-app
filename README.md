# APS Kiosk

Interfaccia touch Sotefin per il parcheggio automatizzato. Riceve lo stato dell’impianto via WebSocket e inoltra i comandi dell’operatore al servizio di comunicazione con il PLC.

## Requisiti

- Node.js 22.12 o successivo e npm
- Servizio di comunicazione con il PLC raggiungibile

## Configurazione

Crea un file `.env` nella root prima di avviare o compilare l’app. Sostituisci gli indirizzi di esempio con quelli del tuo impianto.

```dotenv
PUBLIC_NAME=1
PUBLIC_WS=ws://localhost:8765
PUBLIC_API=http://localhost:9000
```

`PUBLIC_WS` deve essere raggiungibile dal browser del kiosk. `PUBLIC_API` deve essere raggiungibile dal server Node. Copia il video di attesa in `static/sotefin.mp4`, che è escluso da Git.

## Sviluppo

```sh
npm ci
npm run check
npm run dev
```

## Produzione

```sh
npm ci
npm run build
node build
```
