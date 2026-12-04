# Intramedics website: projectregels

Publieke website van Intramedics (intramedics.eu). Beheer: Stefanie (marketing, Intramedics).

## Scheiding
- Dit project staat volledig los van Medi-invest. Gebruik nooit accounts, repositories, Vercel-teams of Sanity-projecten van Medi-invest.
- Hosting: Vercel-team van Intramedics. Code: GitHub-organisatie Intramedics.

## Doel van de website
- Beknopte publieke website. Hoofddoel: nieuwe leads (partners).
- Inhoud: Merken, Visie, Partner worden (formulier), knop naar het klantenportaal (shop.intramedics.eu).
- Bestaande klanten gebruiken het klantenportaal op shop.intramedics.eu (Marcando). Dat is geen onderdeel van dit project.
- Structuur en inhoud van de pagina's liggen nog niet vast: bouw geen nieuwe pagina's zonder akkoord van Stefanie.

## Techniek
- Astro, statische site. Lettertype Poppins via @fontsource.
- Gebruik altijd de tokens uit `src/styles/tokens.css` en de klassen uit `src/styles/base.css`. Geen losse kleurwaarden of lettergroottes.
- Het brandbook staat op `/brandbook` (`src/pages/brandbook.astro`). Werk het bij als de huisstijl verandert.
- Logo's en embleem staan in `public/brand/` (navy en wit).

## Huisstijl (kort)
- Eén merkkleur: navy #00354D. Hover/accent: #01294F. Wit als achtergrond. Neutrale tinten alleen voor vlakken en lijnen.
- Sober, veel witruimte, links uitgelijnd, ronde hoeken (kaarten 18 px, knoppen 8 px).
- De swoosh in het logo loopt altijd stijgend van links naar rechts.

## Toon
- Nederlands, warm en professioneel, aanspreken met je/jouw.
- Doelgroep: artsen, huidtherapeuten en huidexperts, en hun praktijk.
- Slogan: "Groeien doen we samen". Baseline: "Driven by skin improvement".
- Niet gebruiken: het woord "salon"; ongestaafde superlatieven ("wereldleider", "ongeëvenaard"); "Vanaf vandaag hoor je erbij"; "campagnes rond resultaat".
- Merknamen: Dermaceutic, Renophase, Emmagen, IM Pen, IM Light.
- Knoppen zeggen wat er gebeurt; geen "Lees meer" zonder context.
- Medische claims alleen onderbouwd en met vermelding van professioneel gebruik.

## Kwaliteit
- Toegankelijk: echte knoppen en links, contrast minstens AA, alt-teksten, zichtbare focus.
- Eerst gsm, daarna desktop. Geen sliders of zware animaties.
- Verzin geen cijfers, getuigenissen of voorwaarden: gebruik plaatshouders tussen haken, bv. [AANTAL].
