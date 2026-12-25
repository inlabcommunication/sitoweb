// Registro SEO: titolo, descrizione, canonical e dati strutturati per ogni
// pagina. Usato sia dal browser (aggiorna <head> a ogni cambio pagina) sia
// dallo script di build che genera l'HTML statico, la sitemap e robots.txt.
// Nessun import di React qui: deve poter girare anche in Node.

import { WEBSITE_CONTENT } from '../constants';
import { getClientId } from '../lib/clientUtils';
import { otherClientPages } from '../data/otherClients';
import { CLIENT_SEO, withSeoSuffix } from '../data/clientSeo';
import { GS_FAQ } from '../data/gsFaq';
// Solo il tipo: il testo degli articoli (molto pesante) si carica solo quando
// si apre il blog (src/lib/blog.ts lo registra qui) o nello script di build.
import type { BlogPost } from '../data/blogSeed';
import { cityInfo } from '../data/cities';

/** Dominio del sito. Impostalo su Vercel con VITE_SITE_URL (es. https://www.inlabcommunication.it). */
export const SITE_URL = (
  (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_SITE_URL) ||
  (typeof process !== 'undefined' && (process.env.VITE_SITE_URL || process.env.SITE_URL)) ||
  'https://sitoweb-beta.vercel.app'
).replace(/\/+$/, '');

export const BRAND = 'InLab Communication';
// ?v=2: logo nuovo del 15/12, così i social non riusano l'anteprima vecchia
export const DEFAULT_OG_IMAGE = '/og-image.png?v=2';

export const BUSINESS = {
  name: BRAND,
  email: 'inlab.communication@gmail.com',
  telephone: '+393295654319',
  // Indirizzo confermato da Nicola il 30/11 (nuova sede). Unica fonte: footer, Dove siamo, JSON-LD, llms.txt
  street: 'Via Roma, 70',
  postalCode: '74011',
  city: 'Castellaneta',
  region: 'Puglia',
  // Scheda Google dell'attività (indirizzo stabile con il cid, al posto del link share.google)
  mapsUrl: 'https://www.google.com/maps?cid=142078740296643972',
  // Per i link «come arrivare»: porta all'indirizzo, non a una ricerca generica
  directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Via+Roma+70+74011+Castellaneta+TA',
  // LinkedIn aziendale tolto: la pagina dà 404 (si rimette quando Nicola dà quella giusta)
  sameAs: [
    'https://www.instagram.com/inlab.communication/',
    'https://www.facebook.com/inlab.communication',
    'https://www.google.com/maps?cid=142078740296643972',
  ],
};

// Città con clienti reali (indicazione del titolare, 29/09/2026): hanno anche
// le pagine per servizio /{servizio}-{città}. Ginosa resta: Paresteta ha un
// negozio lì.
export const CITIES = ['Taranto', 'Palagiano', 'Palagianello', 'Mottola', 'Castellaneta', 'Laterza', 'Ginosa', 'Gravina in Puglia'];
// Città senza clienti per ora (brief SEO 02/10, punto 5, confermato da Nicola):
// solo la pagina /agenzia-comunicazione-{città}, nessuna pagina per servizio.
// Le vecchie /{servizio}-massafra restano in redirect 301 (vercel.json): la
// regola elenca solo gli slug dei servizi, quindi non tocca l'agenzia.
export const EXTRA_AGENCY_CITIES = ['Massafra', 'Bari', 'Matera', 'Gioia del Colle', 'Castellaneta Marina', 'Ferrara', 'Crispiano', 'Statte', 'Noci', 'Martina Franca', 'Grottaglie', 'San Giorgio Ionico', 'Locorotondo', 'Alberobello', 'Santeramo in Colle', 'Altamura', 'Acquaviva delle Fonti', 'Polignano a Mare', 'Montescaglioso', 'Bernalda', 'Pulsano', 'Manduria', 'Cisternino', 'Ceglie Messapica', 'Ostuni', 'Putignano', 'Castellana Grotte', 'Conversano', 'Pisticci', 'Policoro', 'Francavilla Fontana', 'Lecce', 'Nardò', 'Gallipoli', 'Fasano', 'Monopoli', 'Turi', 'Molfetta', 'Scanzano Jonico', 'Ferrandina', 'Sava', 'Galatina', 'Otranto', 'Brindisi', 'Cassano delle Murge', 'Trani', 'Barletta', 'Andria', 'Nova Siri', 'Potenza', 'Leporano', 'Lizzano', 'Copertino', 'Maglie', 'Mesagne', 'Carovigno', 'Bitonto', 'Corato', 'Tursi', 'Montalbano Jonico', "San Marzano di San Giuseppe", "Maruggio", "Tricase", "Castrignano del Capo", "Oria", "Bisceglie", "Giovinazzo", "Rutigliano", "Rotondella", "Irsina", "Ugento", "Casarano", "Leverano", "San Vito dei Normanni", "Mola di Bari", "Ruvo di Puglia", "Modugno", "Canosa di Puglia", "Melfi", "Venosa", "Carosino", "Porto Cesareo", "Squinzano", "Cellino San Marco", "Casamassima", "Terlizzi", "Noicattaro", "Margherita di Savoia", "Rionero in Vulture", "Miglionico"];
/** Parte dell'indirizzo della città: "Gravina in Puglia" → "gravina-in-puglia". */
export const citySlug = (c: string) => c.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
/** Pagine "Agenzia di comunicazione e marketing a {città}": tutte le città,
 *  Castellaneta compresa (dal 02/10, la home resta la pagina del brand). */
export const AGENCY_CITIES = [...CITIES, ...EXTRA_AGENCY_CITIES];
/** Pagine servizio in più fuori da CITIES (servizio → città). Brief SEO 05/10, decisione di
 *  Nicola: solo gestione social a Massafra, Gioia del Colle e Bari; gli altri servizi no. */
export const EXTRA_SERVICE_CITIES: Record<string, string[]> = {
  'gestione-social': ['Massafra', 'Gioia del Colle', 'Bari', 'Castellaneta Marina', 'Ferrara', 'Crispiano', 'Statte', 'Noci', 'Martina Franca', 'Grottaglie', 'San Giorgio Ionico', 'Locorotondo', 'Alberobello', 'Santeramo in Colle', 'Altamura', 'Acquaviva delle Fonti', 'Polignano a Mare', 'Montescaglioso', 'Bernalda', 'Pulsano', 'Manduria', 'Cisternino', 'Ceglie Messapica', 'Ostuni', 'Putignano', 'Castellana Grotte', 'Conversano', 'Pisticci', 'Policoro', 'Francavilla Fontana', 'Lecce', 'Nardò', 'Gallipoli', 'Fasano', 'Monopoli', 'Turi', 'Molfetta', 'Scanzano Jonico', 'Ferrandina', 'Sava', 'Galatina', 'Otranto', 'Brindisi', 'Cassano delle Murge', 'Trani', 'Barletta', 'Andria', 'Nova Siri', 'Potenza', 'Leporano', 'Lizzano', 'Copertino', 'Maglie', 'Mesagne', 'Carovigno', 'Bitonto', 'Corato', 'Tursi', 'Montalbano Jonico', "San Marzano di San Giuseppe", "Maruggio", "Tricase", "Castrignano del Capo", "Oria", "Bisceglie", "Giovinazzo", "Rutigliano", "Rotondella", "Irsina", "Ugento", "Casarano", "Leverano", "San Vito dei Normanni", "Mola di Bari", "Ruvo di Puglia", "Modugno", "Canosa di Puglia", "Melfi", "Venosa", "Carosino", "Porto Cesareo", "Squinzano", "Cellino San Marco", "Casamassima", "Terlizzi", "Noicattaro", "Margherita di Savoia", "Rionero in Vulture", "Miglionico"],
};
/** Pagine servizio×città mai lette da Google: `noindex, follow` e fuori sitemap, restano
 *  online e raggiungibili dai link (analisi SEO 08/11, R2). Per annullare basta togliere
 *  il percorso da qui. Le 12 indicizzate (es. /meta-ads-taranto) non sono nell'elenco. */
export const SERVICE_CITY_NOINDEX = new Set<string>([
  '/automazioni-ai-gravina-in-puglia',
  '/automazioni-ai-palagianello',
  '/automazioni-ai-palagiano',
  '/branding-castellaneta',
  '/branding-gravina-in-puglia',
  '/branding-laterza',
  '/branding-mottola',
  '/branding-palagianello',
  '/branding-taranto',
  '/meta-ads-castellaneta',
  '/meta-ads-ginosa',
  '/meta-ads-gravina-in-puglia',
  '/meta-ads-laterza',
  '/meta-ads-mottola',
  '/meta-ads-palagiano',
  '/shooting-castellaneta',
  '/shooting-gravina-in-puglia',
  '/shooting-laterza',
  '/shooting-mottola',
  '/shooting-palagianello',
  '/shooting-palagiano',
  '/shooting-taranto',
  '/siti-web-castellaneta',
  '/siti-web-ginosa',
  '/siti-web-gravina-in-puglia',
  '/siti-web-laterza',
  '/siti-web-mottola',
  '/siti-web-palagianello',
  '/siti-web-palagiano',
  '/siti-web-taranto',
  '/video-castellaneta',
  '/video-ginosa',
  '/video-gravina-in-puglia',
  '/video-mottola',
  '/video-palagianello',
  '/video-taranto',
]);
/** Città che hanno la pagina /{servizio}-{città} per quel servizio */
export const serviceCities = (slug: string): string[] => [...CITIES, ...(EXTRA_SERVICE_CITIES[slug] || [])];
export const hasServicePage = (slug: string, city: string) => serviceCities(slug).includes(city);
/** "a Bari", "ad Altamura", "a Ostuni": "ad" solo davanti ad "a" (Direttore 13/10, regola SEO 19/10) */
export const aCity = (c: string) => (/^a/i.test(c) ? 'ad ' : 'a ') + c;
export const agencyPath = (c: string) => `/agenzia-comunicazione-${citySlug(c)}`;

export const SERVICES_SEO = [
  { slug: 'gestione-social', label: 'Gestione Social', keyword: 'gestione social media',
    description: 'Gestione social media professionale per aziende: strategia, piano editoriale, contenuti, reel e community su Instagram, Facebook, TikTok e LinkedIn.' },
  { slug: 'meta-ads', label: 'Meta Ads', keyword: 'campagne Meta Ads',
    description: 'Campagne Meta Ads su Facebook e Instagram per aziende e attività locali in Puglia: targeting, creatività, test A/B e report chiari per generare contatti.' },
  { slug: 'siti-web', label: 'Siti Web & Web App', keyword: 'realizzazione siti web',
    description: 'Realizzazione siti web, e-commerce e landing page veloci, ottimizzati SEO e pensati per portare clienti: design su misura, sviluppo e gestione.' },
  { slug: 'automazioni-ai', label: 'Automazioni AI', keyword: 'automazioni e chatbot AI',
    description: 'Chatbot, automazioni e workflow con intelligenza artificiale per aziende in Puglia: risparmi tempo, gestisci i contatti e rispondi ai clienti a ogni ora.' },
  { slug: 'shooting', label: 'Foto & Shooting', keyword: 'shooting fotografico',
    description: 'Shooting fotografici professionali per brand, prodotti, food ed eventi in provincia di Taranto: immagini curate per social, sito web e campagne.' },
  { slug: 'video', label: 'Video & Reels', keyword: 'video e reel per social',
    description: 'Produzione video e reel per social: idea, riprese, montaggio e caption. Contenuti che le persone guardano davvero, fino a milioni di views organiche.' },
  { slug: 'branding', label: 'Branding & Identità', keyword: 'branding e identità visiva',
    description: 'Branding e identità visiva per aziende e attività in Puglia: nome, logo, palette e tono di voce per un brand riconoscibile e coerente su ogni canale.' },
];

// Clienti e casi studio: predefiniti dal codice, sostituiti da quelli salvati in
// dashboard quando disponibili (browser dopo il caricamento, build via REST).
let siteClients: any[] = ((WEBSITE_CONTENT as any).clients?.items || []) as any[];
let siteCases: any[] = ((WEBSITE_CONTENT as any).cases?.items || []) as any[];
// "Altri clienti": pagina /cliente/… per tutti; noindex e fuori sitemap finché la scheda non è pubblicata
let siteOtherClients: any[] = ((WEBSITE_CONTENT as any).otherClients?.items || []) as any[];
export const registerContent = (content: any) => {
  if (Array.isArray(content?.clients?.items)) siteClients = content.clients.items;
  if (Array.isArray(content?.cases?.items)) siteCases = content.cases.items;
  if (Array.isArray(content?.otherClients?.items)) siteOtherClients = content.otherClients.items;
};
const caseSeo = (c: any) => ({
  draft: c.published === false,
  id: String(c.id),
  // K3 (SEO 19/12): il title di Paresteta salvato in dashboard ha il testo vecchio esatto
  title: (c.id === 'paresteta' && c.seoTitle === "Paresteta: dal rebranding all'inaugurazione"
    ? "Paresteta Ginosa: dal rebranding all'inaugurazione" : c.seoTitle) || `${c.client}: ${c.title}`,
  description: c.seoDescription || c.problem || c.hero?.intro || c.title || '',
});

export type Seo = {
  path: string;
  title: string;
  description: string;
  canonical: string;
  image: string;
  noindex?: boolean;
  jsonLd: object[];
  /** ultima modifica reale (AAAA-MM-GG) per la sitemap; assente = non indicata */
  lastmod?: string;
  /** priorità/frequenza per la sitemap (assente = non in sitemap) */
  sitemap?: { priority: number; changefreq: 'weekly' | 'monthly' };
};

const abs = (path: string) => SITE_URL + (path === '/' ? '/' : path);
/** Aggiunge il marchio al titolo restando entro i 60 caratteri che Google mostra. */
const withBrand = (t: string) => [`${t} | ${BRAND}`, `${t} | InLab`, t].find((x) => x.length <= 60) || t;
const clip = (s: string, n = 160) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…');

const orgRef = { '@id': `${SITE_URL}/#organization` };
/** Immagine nei dati strutturati con autore e copyright (brief SEO 2026-09-30, richiesta 7). */
const imageObject = (url: string, caption?: string, size?: { width: number; height: number }) => ({
  '@type': 'ImageObject', url, contentUrl: url,
  ...(size ? { width: size.width, height: size.height } : {}),
  ...(caption ? { caption } : {}),
  creator: orgRef, creditText: 'InLab Communication', copyrightNotice: '© InLab Communication',
});

// Nicola e Ilaria (autori): una sola identità (Person con @id) usata in /chi-siamo,
// nelle pagine autore, in Organization.member e negli articoli.
export const AUTHORS = [
  { slug: 'nicola-carpignano-social-media-manager-palagianello', name: 'Nicola Carpignano', jobTitle: 'Social media manager',
    // brief SEO 10/10: "Nicola Carpignano social media manager Palagianello"
    subtitle: 'Social media manager · Palagianello e Castellaneta (TA)',
    title: 'Nicola Carpignano, social media manager a Palagianello | InLab',
    description: 'Nicola Carpignano è social media manager, libero professionista: lavora con Ilaria Gemma come InLab Communication. È di Palagianello, lavora tra Palagianello, Castellaneta e Taranto.',
    alumniOf: 'Sapienza Università di Roma',
    knowsAbout: ['Comunicazione e marketing', 'Psicologia della comunicazione', 'Digital marketing', 'Social media marketing', 'Analisi dati',
      'Social media management', 'Marketing degli eventi', 'Netnografia', 'Comunicazione digitale nel recruiting', 'Rappresentazioni sociali'],
    // Dati confermati da Nicola (brief SEO 02/10, punto 4)
    vatID: '03411970738',
    homeLocation: 'Palagianello',
    facts: ['Nicola Carpignano è un social media manager di Palagianello, libero professionista: lavora con Ilaria Gemma sotto il nome InLab Communication, a Castellaneta (TA).',
      'Si è laureato in Psicologia all\'Università di Bari e si è specializzato in Psicologia della comunicazione e del marketing alla Sapienza Università di Roma.',
      'Docente di Marketing e Social Media in due master di EA Formazione (Bari): il Master in Management degli Eventi e il Master in Social Media Manager.',
      'Nella ricerca universitaria ha studiato lo stile della comunicazione online: come si parla di lavoro, recruiting e temi sociali sui social.'],
    inBreve: 'Originario di Palagianello (TA), ha studiato Psicologia a Bari e si è specializzato in Psicologia della comunicazione e del marketing alla Sapienza di Roma. Oggi guida strategia e social di InLab Communication e insegna Marketing e Social Media nei master di EA Formazione.',
    // Bio rivista dall'Addetto al Blog su richiesta di Nicola (docs/blog-reports/2026-10-02-bio-nicola.md)
    researchIntro: 'Il suo interesse per i social parte dallo studio dello stile comunicativo. Con l\'Università di Bari ha analizzato la comunicazione del recruiting digitale con un metodo netnografico. Con la Sapienza ha studiato come i giornali di diverso orientamento politico raccontano l\'immigrazione su Facebook.',
    teaching: { name: 'Docente di Marketing e Social Media', description: 'Master in Management degli Eventi e Master in Social Media Manager di EA Formazione (Bari)', location: 'Bari' },
    research: [{
      authors: ['Papapicco C.', 'Mininni G.', 'Carpignano N.'], year: '2019',
      title: '"#Melomerito": a Netnographic Study on Communication in Digital Recruiting',
      publisher: 'Università degli Studi di Bari Aldo Moro',
      url: 'https://www.researchgate.net/publication/331529739_Melomerito_a_Netnographic_Study_on_Communication_in_Digital_Recruiting',
    }, {
      authors: ['De Rosa A. M. S.', 'Bocci E.', 'Carpignano N.'], year: '2020',
      title: 'Polemical social representations about "immigration" in journal articles of different political positioning via Facebook',
      book: 'Political and economic self-constitution: media, political culture and democracy',
      publisher: 'Institute of Social Sciences (Belgrado)', pages: '58-64',
      url: 'https://iris.uniroma1.it/handle/11573/1544870',
    }],
    // Profili confermati da Nicola (brief SEO 02/10, punto 7)
    sameAs: ['https://www.linkedin.com/in/nicola-carpignano/', 'https://www.instagram.com/nicocarpignano/', 'https://www.facebook.com/nico.carpignano/'] },
  { slug: 'ilaria-gemma', name: 'Ilaria Gemma', jobTitle: 'Content creator e comunicazione visiva',
    title: 'Ilaria Gemma: content creator, foto e video a Castellaneta',
    description: 'Ilaria Gemma, fotografa e content creator a Castellaneta (TA), lavora con Nicola Carpignano sotto il nome InLab Communication: foto, video, reel e comunicazione visiva per i brand locali.',
    vatID: '03476860733',
    alumniOf: '',
    knowsAbout: ['Comunicazione', 'Video editing', 'Fotografia', 'Content creation'],
    sameAs: ['https://www.instagram.com/ilari_3/', 'https://www.instagram.com/ilari.image/'] },
] as AuthorData[];
/** Dicitura legale di Nicola (brief SEO 10/12, F10): piè di pagina, Chi siamo e llms.txt.
 *  Le partite IVA vengono da AUTHORS, non sono scritte a mano. */
const vatOf = (slug: string) => AUTHORS.find((a) => a.slug === slug)?.vatID || '';
export const LEGAL_NOTICE = `InLab è un nome commerciale utilizzato da Nicola Carpignano, Social Media Manager (P. IVA ${vatOf('nicola-carpignano-social-media-manager-palagianello')}), e Ilaria Gemma, fotografa (P. IVA ${vatOf('ilaria-gemma')}), professionisti autonomi titolari di distinte partite IVA, che collaborano nella realizzazione di progetti di comunicazione e servizi creativi. Ciascun professionista opera in autonomia e risponde delle proprie prestazioni professionali.`;
type Research = { authors: string[]; year: string; title: string; book?: string; publisher: string; pages?: string; url: string };
type AuthorData = {
  slug: string; name: string; jobTitle: string; /** riga sotto il nome nella pagina autore (se manca: jobTitle) */ subtitle?: string; title: string; description: string; alumniOf: string;
  knowsAbout: string[]; sameAs: string[];
  homeLocation?: string; facts?: string[]; inBreve?: string; researchIntro?: string;
  /** Partita IVA (solo cifre), data da Nicola */
  vatID?: string;
  teaching?: { name: string; description: string; location: string }; research?: Research[];
};
export type Author = AuthorData;
export const authorPath = (slug: string) => `/autori/${slug}`;
/** Autore da nome visualizzato (es. firma di un articolo); undefined se non è Nicola o Ilaria. */
export const authorByName = (name?: string) => AUTHORS.find((a) => a.name.toLowerCase() === String(name || '').trim().toLowerCase());
const personId = (a: Author) => `${SITE_URL}${authorPath(a.slug)}#person`;
const personRef = (a: Author) => ({ '@type': 'Person', '@id': personId(a), name: a.name, url: SITE_URL + authorPath(a.slug) });
const personJsonLd = (a: Author) => ({
  '@context': 'https://schema.org', '@type': 'Person', '@id': personId(a), name: a.name,
  url: SITE_URL + authorPath(a.slug), jobTitle: a.jobTitle, worksFor: orgRef,
  workLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: 'Castellaneta', addressRegion: 'TA', addressCountry: 'IT' } },
  ...(a.alumniOf ? { alumniOf: { '@type': 'CollegeOrUniversity', name: a.alumniOf } } : {}),
  knowsAbout: a.knowsAbout, sameAs: a.sameAs,
  ...(a.vatID ? { vatID: `IT${a.vatID}` } : {}),
  ...(a.homeLocation ? { homeLocation: { '@type': 'Place', name: a.homeLocation,
    address: { '@type': 'PostalAddress', addressLocality: a.homeLocation, addressRegion: 'TA', addressCountry: 'IT' } } } : {}),
  ...(a.teaching ? { hasOccupation: { '@type': 'Occupation', name: a.teaching.name, description: a.teaching.description,
    occupationLocation: { '@type': 'City', name: a.teaching.location } } } : {}),
});
/** Pubblicazioni dell'autore, collegate alla sua Person con @id. */
const researchJsonLd = (a: Author) => (a.research || []).map((r) => ({
  '@context': 'https://schema.org', '@type': 'ScholarlyArticle', headline: r.title, url: r.url, datePublished: r.year,
  author: r.authors.map((n) => n.startsWith(a.name.split(' ').pop()!) ? { '@id': personId(a) } : { '@type': 'Person', name: n }),
  ...(r.book
    ? { isPartOf: { '@type': 'Book', name: r.book, publisher: { '@type': 'Organization', name: r.publisher } } }
    : { publisher: { '@type': 'Organization', name: r.publisher } }),
  ...(r.pages ? { pagination: r.pages } : {}),
  inLanguage: 'en',
}));

export const organizationJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': ['ProfessionalService', 'LocalBusiness'],
  '@id': `${SITE_URL}/#organization`,
  name: BRAND,
  description: 'Studio creativo di comunicazione con sede a Castellaneta (Taranto): gestione social, video e reel, Meta Ads, siti web, branding e automazioni AI per aziende in Puglia e non solo.',
  // Distingue InLab da realtà con nomi simili (Google e i sistemi AI le confondevano)
  alternateName: ['InLab Communication Castellaneta', 'InLab Castellaneta'],
  disambiguatingDescription: 'InLab Communication è il nome commerciale con cui collaborano due liberi professionisti di Castellaneta, in provincia di Taranto (Puglia): Nicola Carpignano e Ilaria Gemma. Non è collegato ad altre realtà con nomi simili, come inlab di inDrive, InLab Comunicazione di Forlì o laboratori universitari chiamati InLab.',
  member: AUTHORS.map(personRef),
  knowsLanguage: 'it',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png?v=2`,
  image: abs(DEFAULT_OG_IMAGE),
  email: BUSINESS.email,
  telephone: BUSINESS.telephone,
  contactPoint: { '@type': 'ContactPoint', telephone: BUSINESS.telephone, email: BUSINESS.email, contactType: 'customer service', areaServed: 'IT', availableLanguage: 'Italian' },
  hasMap: BUSINESS.mapsUrl,
  address: { '@type': 'PostalAddress', streetAddress: BUSINESS.street, addressLocality: BUSINESS.city, postalCode: BUSINESS.postalCode, addressRegion: 'TA', addressCountry: 'IT' },
  // centro di Castellaneta (brief SEO 10/10): da sostituire con le coordinate esatte della scheda Google
  geo: { '@type': 'GeoCoordinates', latitude: 40.6307844, longitude: 16.9335399 },
  // città con clienti reali e città seguite (AGENCY_CITIES), più Puglia e Italia
  areaServed: [...AGENCY_CITIES.map((name) => ({ '@type': 'City', name })), { '@type': 'AdministrativeArea', name: 'Puglia' }, { '@type': 'Country', name: 'Italia' }],
  sameAs: BUSINESS.sameAs,
  knowsAbout: SERVICES_SEO.map((s) => s.label),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servizi di comunicazione digitale',
    itemListElement: SERVICES_SEO.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.label, url: abs('/' + s.slug) },
    })),
  },
});

const breadcrumb = (items: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...items].map(([name, path], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: abs(path),
  })),
});

const webPage = (path: string, title: string, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': abs(path) + '#webpage',
  url: abs(path),
  name: title,
  description,
  inLanguage: 'it-IT',
  isPartOf: { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: BRAND },
  about: orgRef,
});

// Articoli del blog: quelli nel codice + quelli pubblicati dalla dashboard
// (registrati dal browser dopo il caricamento e dallo script di build).
let blogPosts: BlogPost[] = [];
// Nel browser gli articoli arrivano con il codice del blog, dopo il primo
// calcolo della SEO: finché non sono registrati, la SEO di /blog/… resta quella
// dell'HTML statico (mai il noindex del ramo "pagina sconosciuta"), poi chi
// ascolta la riapplica (segnalazione SEO 26/10: 3 articoli esclusi da Google).
let blogReady = false;
const blogListeners = new Set<() => void>();
export const registerBlogPosts = (posts: BlogPost[]) => {
  blogPosts = posts.filter((p) => p.published);
  blogReady = true;
  blogListeners.forEach((fn) => fn());
};
export const onBlogPostsChange = (fn: () => void) => { blogListeners.add(fn); return () => { blogListeners.delete(fn); }; };
/** La SEO di questa pagina si può calcolare adesso? (falso per /blog/… finché gli articoli non sono registrati) */
export const seoReady = (path: string) => blogReady || !path.startsWith('/blog/');
export const getBlogPosts = () => blogPosts;
const plain = (md: string) => md.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[#>*_`]/g, '').replace(/\s+/g, ' ').trim();

const clients = () => {
  const main = siteClients.filter((c) => c && c.name).map((c, i) => ({ ...c, id: getClientId(c, i) }));
  return [...main, ...otherClientPages(siteOtherClients, new Set(main.map((c) => c.id)))];
};
const cases = () => siteCases.filter((c) => c && c.id && c.client).map(caseSeo);

// FAQPage (brief SEO GEO 03/11): solo domande già visibili nella pagina, con lo stesso testo.
const faqPage = (items: { q: string; a: string }[]) => items.length ? [{
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}] : [];
/** Domande della sezione FAQ delle pagine città (stesso ordine di CityDetails) */
const cityFaqs = (city: string) => {
  const i = cityInfo(city);
  return i ? [i.faq, i.faq2, i.faq3, ...(i.altreFaq || [])].filter((f): f is { q: string; a: string } => !!f?.q && !!f?.a) : [];
};
/** Domande della sezione "## Domande frequenti" di un articolo (### domanda + paragrafi di risposta) */
const blogFaqs = (md?: string) => {
  const sec = (md || '').split(/^## Domande frequenti\s*$/m)[1]?.split(/^## /m)[0];
  if (!sec) return [];
  return sec.split(/^### /m).slice(1).map((block) => {
    const [q, ...rest] = block.split('\n');
    // come plain(), ma lascia i ">" del testo (es. "Impostazioni > Account"): deve restare uguale a quello visibile
    const text = (t: string) => t.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim();
    return { q: text(q), a: text(rest.join(' ')) };
  }).filter((f) => f.q && f.a);
};
/** Schede cliente (principali + "Altri clienti"): per llms.txt (brief SEO GEO 03/11) */
export const getClients = () => clients();

const page = (path: string, title: string, description: string, extra: Partial<Seo> = {}, crumbs?: [string, string][]): Seo => {
  const desc = clip(description);
  return {
    path,
    title,
    description: desc,
    canonical: abs(path),
    image: abs(DEFAULT_OG_IMAGE),
    ...extra,
    jsonLd: [webPage(path, title, desc), ...(crumbs ? [breadcrumb(crumbs)] : []), ...(extra.jsonLd || [])],
  };
};

/** Tutte le pagine del sito (per prerender); in sitemap solo quelle indicizzabili. */
export const listRoutes = (): string[] => [
  '/', '/servizi', '/chi-siamo', '/dove-lavoriamo', '/clienti', '/contatti',
  ...SERVICES_SEO.map((s) => '/' + s.slug),
  ...SERVICES_SEO.flatMap((s) => serviceCities(s.slug).map((c) => `/${s.slug}-${citySlug(c)}`)),
  ...AGENCY_CITIES.map(agencyPath),
  // le bozze non hanno pagina (come un caso che non esiste): niente HTML statico né sitemap
  ...cases().filter((c) => !c.draft).map((c) => '/casi-studio/' + c.id),
  ...clients().map((c) => '/cliente/' + c.id),
  '/blog', '/privacy',
  ...AUTHORS.map((a) => authorPath(a.slug)),
  ...blogPosts.map((p) => '/blog/' + p.slug),
];

export const getSeo = (rawPath: string): Seo => {
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : '/';

  if (path === '/') {
    return page('/', `${BRAND} Castellaneta | Studio creativo e comunicazione`,
      'Studio creativo di comunicazione a Castellaneta (TA): social media, reel e video, siti web, branding e Meta Ads per aziende in provincia di Taranto e in Puglia.',
      { sitemap: { priority: 1, changefreq: 'weekly' } }); // i dati dell'agenzia sono già nello script "org" di index.html
  }
  if (path === '/servizi') {
    return page(path, `Servizi di comunicazione digitale | ${BRAND}`,
      'Gestione social, Meta Ads, siti web e landing page, video e reel, shooting fotografici, branding e automazioni AI: tutti i servizi di InLab Communication.',
      { sitemap: { priority: 0.9, changefreq: 'monthly' } }, [['Servizi', '/servizi']]);
  }
  if (path === '/dove-lavoriamo') {
    // Nessun dato strutturato in più (brief SEO 03/10): solo WebPage e breadcrumb
    return page(path, 'Dove lavoriamo: Castellaneta, Taranto e provincia | InLab',
      'Le città in cui lavora InLab Communication: Castellaneta, Taranto, Palagianello, Mottola, Palagiano, Ginosa e le altre. Settori e servizi per ogni città.',
      { sitemap: { priority: 0.7, changefreq: 'monthly' } }, [['Dove lavoriamo', '/dove-lavoriamo']]);
  }
  if (path === '/chi-siamo') {
    return page(path, 'Chi siamo: Nicola Carpignano e Ilaria Gemma | InLab',
      'Nicola Carpignano e Ilaria Gemma, due liberi professionisti che lavorano insieme come InLab Communication: comunicazione, social media, foto e video per le attività di Castellaneta (TA).',
      { sitemap: { priority: 0.7, changefreq: 'monthly' }, jsonLd: AUTHORS.map(personJsonLd) }, [['Chi siamo', '/chi-siamo']]);
  }
  const author = AUTHORS.find((a) => path === authorPath(a.slug));
  if (author) {
    return page(path, withBrand(author.title), author.description, {
      sitemap: { priority: 0.6, changefreq: 'monthly' },
      jsonLd: [{ '@context': 'https://schema.org', '@type': 'ProfilePage', url: abs(path), inLanguage: 'it-IT', mainEntity: personJsonLd(author) },
        ...researchJsonLd(author)],
    }, [['Chi siamo', '/chi-siamo'], [author.name, path]]);
  }
  if (path === '/clienti') {
    return page(path, `Clienti e casi studio | ${BRAND}`,
      'Clienti InLab in Puglia: ogni progetto usa tecniche diverse, coerenti con il brand, con un obiettivo comune: diventare autorevoli nel proprio settore.',
      { sitemap: { priority: 0.8, changefreq: 'monthly' } }, [['Clienti', '/clienti']]);
  }
  if (path === '/contatti') {
    return page(path, `Contatti | Richiedi un preventivo a ${BRAND}`,
      'Raccontaci il tuo progetto: social media, video, siti web o campagne. Ti rispondiamo entro 24 ore. InLab Communication, studio creativo a Castellaneta (TA).',
      { sitemap: { priority: 0.8, changefreq: 'monthly' }, jsonLd: [{ '@context': 'https://schema.org', '@type': 'ContactPage', url: abs(path), about: orgRef }] },
      [['Contatti', '/contatti']]);
  }

  const svc = SERVICES_SEO.find((s) => '/' + s.slug === path);
  if (svc) {
    // Gestione social: servizio prioritario, title e description del brief SEO 12/11 (GS-1)
    const gs = svc.slug === 'gestione-social';
    return page(path, gs ? 'Gestione social media per aziende in Puglia | InLab' : withBrand(`${svc.label} per aziende in Puglia`),
      gs ? 'Gestione social per aziende: strategia, piano editoriale, reel, foto e community su Instagram, Facebook e TikTok. Agenzia a Castellaneta, preventivo gratuito.' : svc.description, {
      sitemap: { priority: 0.9, changefreq: 'monthly' },
      jsonLd: [{
        '@context': 'https://schema.org', '@type': 'Service', name: svc.label, serviceType: svc.keyword,
        description: svc.description, url: abs(path), provider: orgRef,
        areaServed: [{ '@type': 'AdministrativeArea', name: 'Puglia' }, { '@type': 'Country', name: 'Italia' }],
      }, ...(gs ? faqPage(GS_FAQ) : [])],
    }, [['Servizi', '/servizi'], [svc.label, path]]);
  }

  for (const s of SERVICES_SEO) {
    const city = serviceCities(s.slug).find((c) => path === `/${s.slug}-${citySlug(c)}`);
    if (city) {
      // la frase finale più lunga che resta entro i 155 caratteri mostrati da Google
      const base = `${s.label} ${aCity(city)}: ${s.keyword} per aziende e attività locali`;
      const desc = [
        ", da un'agenzia con sede a Castellaneta (TA). Preventivo gratuito.",
        ", da un'agenzia di Castellaneta (TA). Preventivo gratuito.",
      ].map((t) => base + t).find((d) => d.length <= 155) || base + '.';
      // testi propri della pagina, se il brief SEO li prevede (src/data/cities.ts → paginaServizio)
      const own = cityInfo(city)?.paginaServizio?.[s.slug];
      // Gestione social (brief SEO 12/11, GS-1): "Gestione social media a {Città} | InLab",
      // senza " | InLab" se supera i 60 caratteri; Taranto con title e description propri
      // Castrignano del Capo: title con Santa Maria di Leuca, il nome che la gente cerca (SEO 23/11, lotto 8)
      // T1 (brief SEO 30/11): test del title su 5 pagine del lotto 8; San Marzano, Oria, Bisceglie e
      // Rotondella restano come controllo. Si misura entro il 28/12: per annullare basta svuotare il set.
      const GS_TITLE_TEST = new Set(['Tricase', 'Giovinazzo', 'Rutigliano', 'Maruggio', 'Irsina']);
      const gsTitle = (c: string) => c === 'Taranto' ? 'Gestione social media a Taranto | InLab'
        : c === 'Castrignano del Capo' ? 'Gestione social media a Santa Maria di Leuca | InLab'
        : GS_TITLE_TEST.has(c) ? `Social media manager ${aCity(c)}: gestione social | InLab`
        : [`Gestione social media ${aCity(c)} | InLab`, `Gestione social media ${aCity(c)}`].find((t) => t.length <= 60) || `Gestione social media ${aCity(c)}`;
      const gsTaranto = 'Gestione social media per aziende di Taranto: piano editoriale, reel, foto, community e sponsorizzate. Agenzia da Castellaneta, preventivo gratuito.';
      const isGs = s.slug === 'gestione-social';
      return page(path, isGs ? gsTitle(city) : own?.title || withBrand(`${s.label} ${aCity(city)}`),
        isGs && city === 'Taranto' ? gsTaranto : own?.description || desc, {
        ...(SERVICE_CITY_NOINDEX.has(path) ? { noindex: true } : { sitemap: { priority: 0.6, changefreq: 'monthly' } }),
        jsonLd: [{
          '@context': 'https://schema.org', '@type': 'Service', name: `${s.label} ${aCity(city)}`, serviceType: s.keyword,
          url: abs(path), provider: orgRef, areaServed: { '@type': 'City', name: city },
        }, ...faqPage(cityFaqs(city))],
      }, [['Servizi', '/servizi'], [s.label, '/' + s.slug], [city, path]]);
    }
  }

  const agencyCity = AGENCY_CITIES.find((c) => path === agencyPath(c));
  if (agencyCity) {
    const c = agencyCity;
    const title = cityInfo(c)?.title || [
      `Agenzia di comunicazione e marketing ${aCity(c)} | InLab`,
      `Agenzia comunicazione e marketing ${aCity(c)} | InLab`,
      `Agenzia di comunicazione e marketing ${aCity(c)}`,
    ].find((t) => t.length <= 60) || `Agenzia di comunicazione ${aCity(c)} | InLab`;
    const desc = cityInfo(c)?.description || (c === BUSINESS.city
      ? 'Agenzia di comunicazione e marketing con sede a Castellaneta (TA): social, video, Meta Ads, siti web e branding per attività del paese e della Marina.'
      : [
      `Agenzia di comunicazione e marketing per attività di ${c}: social, video, Meta Ads, siti web e branding. Da Castellaneta (TA), preventivo gratuito.`,
      `Agenzia di comunicazione e marketing per attività di ${c}: social, video, Meta Ads, siti web e branding. Da Castellaneta, preventivo gratuito.`,
      `Agenzia di comunicazione e marketing per attività di ${c}: social, video, Meta Ads, siti web e branding. Preventivo gratuito.`,
    ].find((d) => d.length <= 155)!);
    const seo = page(path, title, desc, {
      sitemap: { priority: 0.7, changefreq: 'monthly' },
      jsonLd: [{ '@context': 'https://schema.org', '@type': 'Service', name: `Agenzia di comunicazione e marketing ${aCity(c)}`,
        serviceType: 'agenzia di comunicazione e marketing', url: abs(path), provider: orgRef, areaServed: { '@type': 'City', name: c } }, ...faqPage(cityFaqs(c))],
    }, [['Servizi', '/servizi'], [`Agenzia ${aCity(c)}`, path]]);
    // Persona di InLab del posto citata nella pagina (sezione "casa nostra")
    const persona = AUTHORS.find((a) => a.slug === cityInfo(c)?.casaNostra?.autore);
    if (persona) (seo.jsonLd[0] as Record<string, unknown>).mentions = { '@id': personId(persona) };
    return seo;
  }

  if (path.startsWith('/casi-studio/')) {
    const cs = cases().find((c) => !c.draft && path === '/casi-studio/' + c.id);
    if (cs) {
      return page(path, withBrand(cs.title), cs.description, {
        sitemap: { priority: 0.7, changefreq: 'monthly' },
        jsonLd: [{ '@context': 'https://schema.org', '@type': 'CreativeWork', name: cs.title, description: cs.description, url: abs(path), creator: orgRef, inLanguage: 'it-IT' }],
      }, [['Clienti', '/clienti'], [cs.title.split(':')[0], path]]);
    }
  }

  if (path === '/privacy') {
    return page(path, `Privacy e cookie | ${BRAND}`,
      'Informativa privacy e cookie di InLab Communication: quali dati raccoglie il sito, perché, per quanto tempo e come esercitare i tuoi diritti.',
      { sitemap: { priority: 0.2, changefreq: 'monthly' } }, [['Privacy e cookie', '/privacy']]);
  }

  if (path === '/blog') {
    return page(path, withBrand('Blog: social, reel e siti web per attività locali'),
      'Guide pratiche e consigli su social media, reel, siti web e advertising per aziende e attività locali, scritti da Nicola Carpignano e Ilaria Gemma di InLab Communication.',
      { lastmod: blogPosts.reduce((m, p) => { const d = p.updated && p.updated > p.date ? p.updated : p.date; return d > m ? d : m; }, '') || undefined,
        sitemap: { priority: 0.7, changefreq: 'weekly' }, jsonLd: [{
        '@context': 'https://schema.org', '@type': 'Blog', name: `Blog ${BRAND}`, url: abs(path), inLanguage: 'it-IT', publisher: orgRef,
        blogPost: blogPosts.slice(0, 20).map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: abs('/blog/' + p.slug), datePublished: p.date })),
      }] }, [['Blog', '/blog']]);
  }

  if (path.startsWith('/blog/')) {
    const post = blogPosts.find((p) => path === '/blog/' + p.slug);
    if (post) {
      const desc = post.seoDescription || post.excerpt || plain(post.content);
      const image = post.cover ? (post.cover.startsWith('/') ? abs(post.cover) : post.cover) : abs(DEFAULT_OG_IMAGE);
      // nel browser gli articoli del codice arrivano senza testo: parole calcolate al build
      const words = post.content ? plain(post.content).split(' ').length : ((post as any).words ?? 0);
      const modified = post.updated && post.updated > post.date ? post.updated : post.date;
      return page(path, post.seoTitle || withBrand(post.title), desc, {
        image, lastmod: modified,
        sitemap: { priority: 0.6, changefreq: 'monthly' },
        jsonLd: [{
          '@context': 'https://schema.org', '@type': 'BlogPosting',
          headline: post.title.slice(0, 110), description: clip(desc),
          // le copertine del blog sono JPG 1600×900 (linee guida blog, §8)
          image: [imageObject(image, post.coverAlt || post.title, post.cover?.startsWith('/') ? { width: 1600, height: 900 } : undefined)],
          datePublished: post.date, dateModified: modified,
          author: authorByName(post.author) ? personRef(authorByName(post.author)!) : { '@type': 'Person', name: post.author },
          publisher: orgRef, mainEntityOfPage: abs(path), url: abs(path),
          articleSection: post.category, keywords: post.tags.join(', '), wordCount: words, inLanguage: 'it-IT',
        }, ...faqPage(blogFaqs(post.content))],
      }, [['Blog', '/blog'], [post.title, path]]);
    }
  }

  if (path.startsWith('/cliente/')) {
    const cl = clients().find((c) => path === '/cliente/' + c.id);
    if (cl) {
      const where = cl.location ? ` a ${cl.location.replace(/\s*\(TA\)/, '')}` : '';
      const seo = CLIENT_SEO[cl.id];
      const desc = cl.summary || cl.description || `${cl.name}: il lavoro di InLab Communication.`;
      return page(path, seo ? seo.title : `${cl.name}${where} | Clienti InLab`,
        seo ? withSeoSuffix(desc, seo.label) : desc,
        // scheda "Altri clienti" non ancora pubblicata: la pagina c'è, ma resta fuori da Google e dalla sitemap
        (cl as any).draft ? { noindex: true } : { sitemap: { priority: 0.5, changefreq: 'monthly' } },
        [['Clienti', '/clienti'], [cl.name, path]]);
    }
  }

  // Pagine non più collegate (portfolio dimostrativo) o sconosciute: non indicizzare
  return page(path, BRAND, 'Agenzia di comunicazione in Puglia.', { noindex: true, canonical: abs('/') });
};
