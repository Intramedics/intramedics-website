// Inhoud van de startpagina. Plaatshouders staan tussen [haken] en moeten bevestigd worden.

export const merken = [
  { id: 'dermaceutic', naam: 'Dermaceutic', logo: 'dermaceutic.png', w: 414, h: 70, hoogte: 25 },
  { id: 'renophase', naam: 'Renophase', logo: 'renophase.svg', w: 4601, h: 974, hoogte: 32 },
  { id: 'imlight', naam: 'IM Light', logo: 'imlight.png', w: 700, h: 190, hoogte: 31 },
  { id: 'emmagen', naam: 'Emmagen', logo: 'emmagen.png', w: 700, h: 156, hoogte: 29 },
  { id: 'impen', naam: 'IM Pen', logo: 'impen.png', w: 695, h: 200, hoogte: 32 },
  { id: 'preime', naam: 'Préime', logo: 'preime.png', w: 700, h: 246, hoogte: 40 },
  { id: 'theraderm', naam: 'Theraderm', logo: 'theraderm.png', w: 545, h: 200, hoogte: 35 },
] as const;

export type MerkId = (typeof merken)[number]['id'];
export const merk = (id: MerkId) => merken.find((m) => m.id === id)!;

export const merkenlijst = 'Dermaceutic, Renophase, Emmagen, IM Devices, Préime en Theraderm';

export const pijlers = [
  ['Innoveren', 'Vertrekken vanuit wetenschap en klinische relevantie.'],
  ['Opleiden', 'Investeren in kennis en professionele ontwikkeling.'],
  ['Begeleiden', 'Samen bouwen aan duurzame praktijkgroei.'],
];

// Voorbereiden is bijna altijd Renophase + IM Light; herstellen Emmagen of Renophase + IM Light.
const voor: MerkId[] = ['renophase', 'imlight'];
const herstel: MerkId[] = ['renophase', 'emmagen', 'imlight'];

export const huidvragen: { id: string; naam: string; tekst: string; behandelen: MerkId[] }[] = [
  { id: 'pigmentatie', naam: 'Pigmentatie', tekst: 'Inflammatie kan pigment aanwakkeren. Daarom eerst de huid tot rust brengen, dan een Dermaceutic Medical Peel op maat en thuisverzorging die het resultaat vasthoudt.', behandelen: ['dermaceutic'] },
  { id: 'huidveroudering', naam: 'Huidveroudering', tekst: 'Laaggradige inflammatie speelt mee in huidveroudering. Eerst de huidbarrière versterken, dan gericht stimuleren met Dermaceutic Medical Peels en IM Pen microneedling.', behandelen: ['dermaceutic', 'preime', 'impen'] },
  { id: 'acne', naam: 'Acne', tekst: 'Acne is inflammatie. Eerst de reactieve huid tot rust brengen, dan stap voor stap behandelen met Dermaceutic Medical Peels en IM Pen microneedling.', behandelen: ['dermaceutic', 'impen'] },
  { id: 'huidherstel', naam: 'Huidherstel', tekst: 'Een verstoorde huidbarrière houdt inflammatie in stand. Herstel en hydratatie zijn de basis voor elke volgende behandeling.', behandelen: ['dermaceutic', 'impen'] },
  { id: 'gevoelige-huid', naam: 'Gevoelige huid', tekst: 'Een reactieve huid vraagt eerst rust: inflammatie temperen en de huidbarrière versterken. Corrigeren komt pas daarna.', behandelen: ['dermaceutic'] },
  { id: 'huidstevigheid', naam: 'Huidstevigheid', tekst: 'Stevigheid bouw je op in de diepere huidlagen. Op een voorbereide huid stimuleer je gericht met IM Pen microneedling en innovatieve behandeloplossingen.', behandelen: ['preime', 'impen'] },
];
export const fasen = (v: (typeof huidvragen)[number]) => [
  ['Voorbereiden', voor],
  ['Behandelen', v.behandelen],
  ['Herstellen', herstel],
] as [string, MerkId[]][];

export const onderdelen = [
  ['Intramedics', 'Distributie van professionele merken en begeleiding van partners.'],
  ['Art Medico Clinic', 'Onze huidpraktijk, waar we protocollen en combinaties toepassen en evalueren.'],
  ['IM Academy', 'Opleiding en kennisdeling, in Gent en Hilversum.'],
  ['Emmagenics', 'Productontwikkeling vanuit vragen uit de praktijk.'],
];

export const wie = [
  { id: 'arts', label: 'Ik ben arts', kort: 'arts' },
  { id: 'huidtherapeut', label: 'Ik ben huidtherapeut', kort: 'huidtherapeut' },
  { id: 'huidexpert', label: 'Ik ben huidexpert', kort: 'huidexpert' },
  { id: 'starter', label: 'Ik start mijn praktijk', kort: 'starter' },
];

export const pijnpunten: { id: string; vraag: string; titel: string; waarom: string; merken: MerkId[]; stap: string }[] = [
  { id: 'reactief', vraag: 'Huiden reageren te sterk of herstellen traag', titel: 'Begin bij de basis: de huid voorbereiden.', waarom: 'Een huid in evenwicht reageert beter en veiliger op elke prikkel. Daarom start je met voorbereiden, niet met corrigeren.', merken: ['renophase', 'imlight'], stap: 'een gesprek over voorbereiding met Renophase en IM Light.' },
  { id: 'resultaat', vraag: 'Mijn resultaten kunnen beter of houden niet lang stand', titel: 'Werk aan het herstel na je behandeling.', waarom: 'Het resultaat ontstaat in de weken na de behandeling. Met herstel in de praktijk en thuis houd je het langer vast.', merken: ['emmagen', 'renophase', 'imlight'], stap: 'een gesprek over nazorg en herstel bij je behandelingen.' },
  { id: 'nieuw', vraag: 'Ik wil een nieuwe behandeling aanbieden', titel: 'Breid je behandelmenu uit, in de juiste volgorde.', waarom: 'Een nieuwe techniek levert pas meer op als ze aansluit op wat je al doet en op wat de huid nodig heeft.', merken: ['dermaceutic', 'impen', 'preime'], stap: 'een demonstratie in je praktijk, in Hilversum of in Sint-Denijs-Westrem.' },
  { id: 'thuis', vraag: 'Mijn klanten nemen weinig thuisverzorging mee', titel: 'Maak thuisverzorging deel van de behandeling.', waarom: 'Wie begrijpt waarom de verzorging thuis telt, neemt ze ook mee. Het advies hoort bij het behandelplan, niet bij de kassa.', merken: ['dermaceutic', 'emmagen', 'renophase'], stap: 'een gesprek over een behandelplan met verzorging voor thuis.' },
  { id: 'combineren', vraag: 'Ik wil leren combineren, maar mis houvast', titel: 'Leer combineren met een vaste volgorde.', waarom: 'Combineren is geen doel op zich. Met voorbereiden, behandelen en herstellen weet je welke stap een huid nodig heeft, en welke niet.', merken: ['renophase', 'dermaceutic', 'impen', 'emmagen'], stap: 'een praktijkdag Learning by doing in de IM Academy.' },
  { id: 'starten', vraag: 'Ik start een praktijk en zoek een sterke basis', titel: 'Start met een doordachte basis.', waarom: 'Begin met een beperkt aanbod dat klopt, en bouw stap voor stap uit, met opleiding erbij.', merken: ['renophase', 'dermaceutic', 'emmagen'], stap: 'een kennismakingsgesprek over een startaanbod binnen je bevoegdheid.' },
];

export const academy = [
  ['Learning by doing', 'Praktijkdagen in kleine groep, met de producten en toestellen in je handen.'],
  ['Masterclasses en Advanced Course', 'Verdieping met artsen, huidtherapeuten en sprekers uit het vak.'],
  ['Webinars en IM Academy Magazine', 'Kort op de bal: nieuwe inzichten en protocollen zodra ze er zijn.'],
];

export const getuigenissen = [
  { foto: 'quote-gesprek', citaat: 'Zij brengen niet alleen innovatieve producten op de markt, maar investeren ook in opleiding, wetenschappelijke onderbouwing en klinische begeleiding.', naam: 'Marieke Verweij', rol: 'Huidtherapeut, Huid & Laser Utrecht', bron: 'Uit IM Academy Magazine, september 2026 · [toestemming voor gebruik op de website na te vragen]' },
  { foto: 'quote-publiek', citaat: '[Getuigenis van een arts of kliniek: wat veranderde er in de praktijk?]', naam: '[Naam]', rol: '[Functie, praktijk, plaats]', bron: '' },
  { foto: 'schrijven', citaat: '[Getuigenis van een huidexpert of starter: hoe verliep de opstart?]', naam: '[Naam]', rol: '[Functie, praktijk, plaats]', bron: '' },
];

export const noden = ['Nieuwe merken in mijn aanbod', 'Technologie: IM Pen of IM Light', 'Een praktijk opstarten', 'Overstappen van leverancier'];
export const timing = ['Zo snel mogelijk', 'Binnen 3 maanden', 'Ik oriënteer me'];

// Volgorde: wie, wat, waarom, voor wie, hoe starten, opleiding, waar, bestaande klanten.
// Elk antwoord moet los leesbaar zijn (zoekmachines en AI-assistenten nemen het apart over): noem Intramedics bij naam.
export const faq = [
  ['Wat doet Intramedics?', 'Intramedics verdeelt professionele huidverzorgingsmerken en technologie in België, Nederland en Luxemburg. Artsen, huidtherapeuten en huidexperts krijgen er ook opleiding in de IM Academy en begeleiding van hun praktijk bij.'],
  ['Welke merken verdeelt Intramedics?', 'Intramedics verdeelt Dermaceutic, Renophase, Emmagen, IM Devices (IM Pen microneedling en IM Light LED-therapie), Préime en Theraderm.'],
  ['Waarom werkt Intramedics met Combined Therapy?', 'Omdat het resultaat niet alleen afhangt van de behandeling zelf, maar ook van hoe de huid voorbereid is en hoe ze nadien herstelt. Elk merk heeft daarin een rol: Renophase en IM Light LED-therapie bereiden de huid voor, Dermaceutic Medical Peels en IM Pen microneedling behandelen, Emmagen ondersteunt het herstel.'],
  ['Wie kan partner worden van Intramedics?', '[Artsen, klinieken, huidtherapeuten, huidexperts en starters. Voorwaarden invullen.]'],
  ['Hoe word ik partner van Intramedics?', 'Vraag een kennismaking aan via het formulier op deze pagina. Je accountmanager neemt binnen 1 werkdag contact op en bekijkt met jou welke merken en opleidingen bij je praktijk passen.'],
  ['Is er een startpakket of een minimale bestelling?', '[Invullen]'],
  ['Welke opleidingen biedt de IM Academy?', 'Partners van Intramedics volgen Learning by doing, masterclasses en webinars in de IM Academy, in Gent en Hilversum, voor jou en je team.'],
  ['Waar vind ik Intramedics?', 'Intramedics HQ ligt aan de Kortrijksesteenweg 1202 B/C in Sint-Denijs-Westrem (Gent), België. Intramedics office ligt aan de Catharina van Renneslaan 20 in Hilversum, Nederland.'],
  ['Ik ben al klant. Waar bestel ik?', 'Bestaande klanten bestellen in Mijn Intramedics, het klantenportaal op shop.intramedics.eu.'],
];

export const portaal = 'https://shop.intramedics.eu';
export const telefoon = { toon: '+32 (0)9 296 62 50', href: 'tel:+3292966250' };
