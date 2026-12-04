# intramedics-website

Publieke website van Intramedics (intramedics.eu), gebouwd met Astro.

## Lokaal starten
```bash
npm install
npm run dev
```
Open daarna http://localhost:4321. Het brandbook staat op `/brandbook`.

## Structuur
- `src/styles/tokens.css`: kleuren, typografie, ruimte en vormen (design tokens)
- `src/styles/base.css`: basisstijl en componenten (knoppen, kaarten, keuzes, velden)
- `src/pages/brandbook.astro`: het brandbook
- `public/brand/`: logo en embleem in navy en wit
- `CLAUDE.md`: projectregels voor wie (of welke AI) aan dit project werkt

## Publiceren
Vercel (team Intramedics) bouwt automatisch elke wijziging op GitHub. Build-commando `npm run build`, uitvoermap `dist`.
