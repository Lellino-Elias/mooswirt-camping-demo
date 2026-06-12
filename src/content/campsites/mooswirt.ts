import type { CampsiteConfig } from "../types";

/**
 * Campingplatz Mooswirt — Landl/Mooslandl, Steiermark.
 * Familiär geführter Campingplatz am Badesee Landl, mitten im Nationalpark Gesäuse,
 * Teil des Landhotels Mooswirt (Inhaberin Elisabeth Gössweiner). Inhalte 100 % aus
 * raw/digest dieses Leads abgeleitet. Design: Original-Palette (kein theme), Hero zentriert.
 */
const IMG = "/campsites/mooswirt";

const mooswirt: CampsiteConfig = {
  name: "Campingplatz Mooswirt",
  shortName: "Mooswirt",
  slug: "mooswirt",
  ort: "Mooslandl",
  region: "Steiermark",
  brandKind: "Camping am Badesee",
  see: "Badesee Landl",
  regionLong: "Nationalpark Gesäuse · Steirische Eisenwurzen · Österreich",

  heroVariant: "center",

  claim: "Camping am Badesee, mittendrin im Gesäuse",
  claimEmphasis: "am Badesee",
  emailDetail: "eure Lage direkt am Badesee Landl im Nationalpark Gesäuse",
  intro:
    "Familiär geführt, direkt am Badesee Landl und mitten im Nationalpark Gesäuse: Hier stellst du Zelt oder Wohnmobil ins Grüne, badest im klaren See und startest direkt ins Wandernetz.",

  statement: {
    text: "Zwischen Stellplatz und Seeufer liegen nur ein paar Schritte über die Wiese.",
    emphasis: "ein paar Schritte",
  },

  pillars: [
    {
      title: "Direkt am Badesee",
      text: "Der Naturbadesee Landl liegt unmittelbar am Platz — morgens ins kühle Wasser, dann zurück ans eigene Vorzelt.",
      image: { src: `${IMG}/gallery-6b5bbae0c4.webp`, alt: "Türkiser Badesee Landl mit Springbrunnen und Gesäusebergen" },
    },
    {
      title: "Mitten im Gesäuse",
      text: "Der einzige Nationalpark der Steiermark beginnt direkt vor der Tür — wildes Wasser, steiler Fels und Wege für jede Kondition.",
      image: { src: `${IMG}/gallery-b8e26479b7.webp`, alt: "Wanderer auf einem Grat im Nationalpark Gesäuse bei Sonnenaufgang" },
    },
    {
      title: "Familiär geführt",
      text: "Elisabeth Gössweiner und ihr Team führen Hotel, Gasthof und Campingplatz persönlich — herzlich und mit offenen Armen.",
      image: { src: `${IMG}/gallery-067d54270c.webp`, alt: "Gastgeberin in Tracht an der Rezeption des Mooswirt" },
    },
  ],

  usps: [
    "Direkt am Badesee Landl",
    "Barrierefreie Sanitäranlagen",
    "Kaufhaus & Buffet",
    "Restaurant am Platz",
    "Wellness mitbenutzbar",
    "Ganzjährig geöffnet",
  ],

  trust: {
    heading: "Mehr als nur ein Stellplatz",
    headingEmphasis: "ein Stellplatz",
    intro:
      "Hier greifen Campingplatz, Gasthof und Hotel ineinander: eigener Badesee, Sauna und Restaurant zum Mitbenutzen — und der Nationalpark Gesäuse direkt vor dem Vorzelt.",
  },

  awards: [],

  saison: { von: "Jänner", bis: "Dezember" },

  hero: {
    aerial: { src: `${IMG}/gallery-75192a48a0.webp`, alt: "Badesee Landl am Campingplatz Mooswirt mit Springbrunnen und Gesäusebergen" },
  },

  breather: {
    image: { src: `${IMG}/gallery-eae5af7674.webp`, alt: "Paar auf einer Bank am Badesee Landl im Abendlicht" },
    line: "Wenn die Sonne hinterm Gesäuse versinkt, gehört der See dir.",
  },

  camping: {
    heading: "Camping am Badesee Landl",
    intro:
      "Wiesenplätze für Zelt und Wohnmobil, kurze Wege zum Wasser und alles für den entspannten Tag: vom Kaufhaus bis zur Sauna des Hauses.",
    features: [
      {
        title: "Stellplätze im Grünen",
        text: "Ebene Wiesenplätze für Zelt, Wohnwagen und Wohnmobil — ruhig gelegen, mit kurzem Weg ans Seeufer.",
        image: { src: `${IMG}/gallery-47e72a951e-r2.webp`, alt: "Campingwiese mit Wohnwagen und Pavillon im Abendlicht" },
      },
      {
        title: "Kinderbadesee",
        text: "Ein eigener, seichter Kinderbadesee lädt die Kleinen zum gefahrlosen Planschen — der große Badesee liegt gleich daneben.",
        image: { src: `${IMG}/gallery-0126e3c721.webp`, alt: "Kinder baden am hölzernen Steg im Badesee Landl" },
      },
      {
        title: "Restaurant & Sonnenterrasse",
        text: "Im Restaurant und auf der Sonnenterrasse mit Bergblick lässt du dich verwöhnen, während die Kinder am nahen Spielplatz toben.",
        image: { src: `${IMG}/gallery-41e8f1b3b3.webp`, alt: "Sonnenterrasse des Mooswirt mit gedeckten Tischen und Bergblick" },
      },
      {
        title: "Gemütliche Gaststube",
        text: "Drinnen wartet eine getäfelte Gaststube mit Bogenfenstern — der richtige Platz für einen Regentag oder einen langen Abend.",
        image: { src: `${IMG}/gallery-6e28526837.webp`, alt: "Holzgetäfelte Gaststube des Mooswirt mit Bogenfenstern" },
      },
      {
        title: "Sauna mitbenutzen",
        text: "Sauna, Biosauna und Infrarotkabine des Hauses stehen dir als Campinggast offen — Wellness inklusive.",
        image: { src: `${IMG}/gallery-6e8396d5f7-r2.webp`, alt: "Finnische Sauna im Wellnessbereich des Landhotels Mooswirt" },
      },
      {
        title: "Sommer wie Winter",
        text: "Der Platz ist ganzjährig geöffnet — im Winter wird das Gesäuse zum stillen Tourengebiet vor der Haustür.",
        image: { src: `${IMG}/gallery-f909a363ad.webp`, alt: "Verschneite Gesäuseberge mit Skitourengeher im Winter" },
      },
    ],
  },

  mobilheime: {
    heading: "Hüttendorf am See",
    intro:
      "Lieber ein festes Dach? Zehn einfache Holzhäuschen stehen direkt am Badesee — beliebt bei Familien und Schulsportwochen.",
    items: [
      {
        name: "Holzhäuschen am Badesee",
        kind: "Hüttendorf",
        text: "Zehn einfach ausgestattete Häuschen für bis zu 36 Gäste, je mit zwei Stockbetten oder einem Doppelbett. Die Top-Sanitäranlagen sind gleich nebenan, der See nur einen Zaun entfernt.",
        image: { src: `${IMG}/gallery-0ec48be6a8.webp`, alt: "Holzhäuschen des Hüttendorfs am Badesee Landl im Abendlicht" },
        priceFrom: 20,
        features: [
          "Direkt am Badesee Landl",
          "2 Stockbetten oder Doppelbett",
          "Sanitäranlagen gleich nebenan",
          "Schlafsack mitbringen",
        ],
      },
    ],
  },

  anreise: {
    heading: "Dein Weg ins Gesäuse",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die A9 Pyhrn Autobahn bis Liezen oder St. Michael, dann via B146/B117 nach Landl-Mooslandl — der Platz liegt am Badesee, Mooslandl 41.",
      },
      {
        title: "Mit der Bahn",
        text: "Bahnhöfe Selzthal, Liezen oder Ardning; von dort bringt dich das Gesäuse-Sammeltaxi bequem bis zum Platz.",
      },
      {
        title: "Ohne eigenes Auto",
        text: "Fürs Gesäuse brauchst du kein Auto: Sanfte Mobilität per Sammeltaxi und Nationalpark-App bringt dich überallhin.",
      },
    ],
  },

  galerie: {
    heading: "Vom See bis in die Berge",
    headingEmphasis: "in die Berge",
    intro: "Ein paar Eindrücke vom Platz, vom Badesee und aus der Küche — und vom Gesäuse ringsum.",
    tag: "Nationalpark Gesäuse",
    moreCount: 12,
    images: [
      { src: `${IMG}/gallery-be3f0b40a4.webp`, alt: "Spiegelglatter Badesee Landl mit Rettungsring im Abendlicht" },
      { src: `${IMG}/gallery-2a7cc17127.webp`, alt: "Frisch angerichteter Fisch mit Salat auf der Terrasse des Mooswirt" },
      { src: `${IMG}/gallery-f2c9adff88-r2.webp`, alt: "Schlüsselanhänger mit der Aufschrift Gasthof Mooswirt" },
      { src: `${IMG}/gallery-2c505d7ad1.webp`, alt: "Landhotel Mooswirt von außen mit blühenden Balkonen" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz am See",
    headingEmphasis: "am See",
    intro: "Sag uns Zeitraum und Personenzahl — wir melden uns persönlich mit deiner Verfügbarkeit am Mooswirt.",
    pricesArePlaceholder: false,
    priceNote:
      "Hüttenpreis ab € 20 pro Person/Nacht (Erwachsene; Richtpreis 2 Erw. = € 40/Nacht), Kinder 4–14 € 12,90 — zzgl. Ortstaxe € 2,50 p. P./Nacht. Stellplatzpreise bitte direkt anfragen. Alle Angaben bestätigen wir mit der Buchung.",
    highlight: {
      title: "Direkt am Badesee",
      text: "Vom Stellplatz oder der Hütte sind es nur wenige Schritte ins Wasser.",
    },
    categories: [
      { id: "stellplatz", label: "Stellplatz" },
      { id: "huette", label: "Hütte (2 Pers.)", perNight: 40, perExtraGuest: 20 },
    ],
  },

  kontakt: {
    tel: "+43 664 1345201",
    telHref: "tel:+436641345201",
    mail: "mail@mooswirt.at",
    adresse: "Mooslandl 41 · 8921 Landl · Steiermark",
    coords: { lat: 47.6515, lng: 14.7632 },
  },

  languages: ["DE"],

  nav: [
    {
      label: "Camping",
      href: "#camping",
      children: [
        { label: "Stellplätze", href: "#camping" },
        { label: "Kinderbadesee", href: "#camping" },
      ],
    },
    { label: "Hüttendorf", href: "#mobilheime" },
    { label: "Galerie", href: "#galerie" },
    {
      label: "Preise & Anreise",
      href: "#booking",
      children: [
        { label: "Preise", href: "#booking" },
        { label: "Anreise", href: "#anreise" },
      ],
    },
  ],
};

export default mooswirt;
