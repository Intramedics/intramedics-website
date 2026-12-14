# Intramedics website: projectregels

Publieke website van Intramedics (intramedics.eu). Beheer: Stefanie (marketing, Intramedics).

## Scheiding
- Dit project staat volledig los van Medi-invest. Gebruik nooit accounts, repositories, Vercel-teams of Sanity-projecten van Medi-invest.
- Hosting: Vercel-team van Intramedics. Code: GitHub-organisatie Intramedics.

## Doel van de website
- Beknopte publieke website. Hoofddoel: nieuwe leads (partners).
- Inhoud: Merken, Visie, Partner worden (formulier), knop naar het klantenportaal (shop.intramedics.eu).
- Bestaande klanten gebruiken het klantenportaal op shop.intramedics.eu (Marcando). Dat is geen onderdeel van dit project.
- De startpagina (`src/pages/index.astro`) is gebouwd naar het prototype van december 2026; inhoud staat in `src/data/home.ts`. Andere pagina's liggen nog niet vast: bouw geen nieuwe pagina's zonder akkoord van Stefanie. Tot die er zijn, verwijst het menu naar onderdelen van de startpagina.
- Formulieren verzenden naar `PUBLIC_FORM_ENDPOINT` (omgevingsvariabele in Vercel). Zonder die variabele wordt niets verzonden en toont het formulier een melding "testversie".

## Techniek
- Astro, statische site. Lettertype Poppins via @fontsource.
- Gebruik altijd de tokens uit `src/styles/tokens.css` en de klassen uit `src/styles/base.css` en `src/styles/site.css`. Geen losse kleurwaarden of lettergroottes.
- Het brandbook staat op `/brandbook` (`src/pages/brandbook.astro`). Werk het bij als de huisstijl verandert.
- Logo's en embleem staan in `public/brand/` (navy en wit). Merklogo's (navy, op gelijk optisch gewicht) staan in `public/brand/merken/`; foto's in `src/assets/foto/`.

## Huisstijl (kort)
- Eén merkkleur: navy #00354D. Hover/accent: #01294F. Wit als achtergrond, met warme neutrale tinten (papier, zand, huid) voor vlakken en lijnen.
- Koppen: een dunne regel (300) boven een vette regel (600). Geen hoofdletterlabels.
- Boogmotief: beelden en panelen krijgen één grote ronde hoek (`--radius-arc`). Zet knoppen nooit in die hoek.
- Eén gevulde knop per blok; een tweede actie alleen als tekstlink.
- Sober, veel witruimte, links uitgelijnd, ronde hoeken (kaarten 18 px, knoppen 8 px).
- De swoosh in het logo loopt altijd stijgend van links naar rechts.

## Toon
- Nederlands, warm en professioneel, aanspreken met je/jouw.
- Doelgroep: artsen, huidtherapeuten en huidexperts, en hun praktijk.
- Slogan: "Groeien doen we samen". Baseline: "Driven by skin improvement".
- Niet gebruiken: het woord "salon"; ongestaafde superlatieven ("wereldleider", "ongeëvenaard"); "Vanaf vandaag hoor je erbij"; "campagnes rond resultaat".
- Merknamen, in deze volgorde: Dermaceutic, Renophase, Emmagen, IM Devices (toestellen: IM Pen, IM Light), Préime, Theraderm. Schrijf IM Devices altijd zonder apostrof.
- Dermaceutic-peelings heten "Medical Peel". Vermeld de klasse (medisch hulpmiddel klasse IIa) één keer per pagina, in de voetregel, niet in elke zin.
- Schrijf altijd "IM Pen microneedling" en "IM Light LED-therapie", niet microneedling of LED alleen.
- Gebruik het woord "gratis" niet.
- Onze aanpak heet Combined Therapy: elk merk heeft een rol in voorbereiden, behandelen of herstellen.
- Knoppen zeggen wat er gebeurt; geen "Lees meer" zonder context.
- Medische claims alleen onderbouwd en met vermelding van professioneel gebruik.

## Kwaliteit
- Toegankelijk: echte knoppen en links, contrast minstens AA, alt-teksten, zichtbare focus.
- Eerst gsm, daarna desktop. Geen sliders of zware animaties. Twee afgesproken uitzonderingen op de startpagina: de trage merkenband en de getuigenissen die je zelf opzij schuift (geen automatisch afspelen; alles staat stil bij "verminder beweging").
- Verzin geen cijfers, getuigenissen of voorwaarden: gebruik plaatshouders tussen haken, bv. [AANTAL].
