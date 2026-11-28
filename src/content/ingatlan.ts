/**
 * ============================================================
 *  A HÁZ ADATAI — egyetlen helyen, ahonnan minden szöveg jön
 * ============================================================
 *  Amíg nincs bekötött admin felület, itt szerkeszd a tartalmat.
 *  A képek listája: src/content/media.ts
 *  A pontosítandó adatok listája: docs/adatok.md
 */

export type Fact = {
  label: string;
  value: string;
  hint?: string;
};

export type Space = {
  /** Sorszám a bemutatóban (01, 02, ...) */
  id: string;
  /** Rövid cím, ami a nagyképen megjelenik */
  title: string;
  /** Egy mondat, ami alatta fut */
  caption: string;
  /** Hosszabb leírás a panelben */
  description: string;
  /** 2-4 apró adat a panel aljára */
  details: { label: string; value: string }[];
  /** Hány m²-t tesz hozzá a bejárt területhez (a görgetős mérőhöz) */
  area: number;
};

export const ingatlan = {
  slug: "doroske-haz",

  /* ------------------------------ Alapadatok ------------------------------ */
  cim: "9021 Győr, Doroske utca 12.",
  rovidCim: "Doroske utca 12.",
  varos: "Győr",
  kerulet: "Belváros – Révfalu szomszédságában",
  tipus: "Családi ház",
  allapot: "Új építésű, azonnal beköltözhető",

  /* -------------------------------- Ár ---------------------------------- */
  ar: 189_500_000,
  arMegjegyzes: "Az ár a teljes berendezéssel együtt értendő.",
  arPerM2: 764_113,
  kozosKoltseg: "Nincs",
  illetek: "Vásárláskor illeték nem terheli az új építésű ingatlant.",

  /* ------------------------------ Paraméterek ---------------------------- */
  alapterulet: 248,
  telek: 1_240,
  szobak: 6,
  furdoszobak: 4,
  epitesEve: 2019,
  felujitasEve: 2024,
  szintek: 2,
  energetika: "A+",
  futes: "Hőszivattyú + padlófűtés",
  napelem: "9,6 kWp napelem, 10 kWh energiatároló",
  parkolo: "2 autós garázs + 2 kültéri hely",

  /* ------------------------------- Elhelyezkedés ------------------------- */
  tavolsagok: [
    { label: "Duna-part", value: "400 m" },
    { label: "Belváros (Széchenyi tér)", value: "8 perc séta" },
    { label: "Iskola / óvoda", value: "5 perc séta" },
    { label: "Bevásárlóközpont", value: "6 perc autóval" },
    { label: "M1 / M19 autópálya", value: "10 perc autóval" },
    { label: "Bécs", value: "75 perc autóval" },
  ],

  /* ------------------------------- Kapcsolat ----------------------------- */
  kapcsolat: {
    nev: "Papp Bálint",
    szerep: "Tulajdonos",
    telefon: "+36 30 123 4567",
    email: "hello@doroskehaz.hu",
    nyilatkozat:
      "A házról minden információt személyesen is megosztok, előzetes egyeztetés után.",
  },

  /* ------------------------------ Dokumentumok --------------------------- */
  dokumentumok: [
    { nev: "Tulajdoni lap (kivonat)", allapot: "Kérésre" },
    { nev: "Energetikai tanúsítvány", allapot: "Kérésre" },
    { nev: "Alaprajz (PDF)", allapot: "Kérésre" },
    { nev: "Használatbavételi engedély", allapot: "Kérésre" },
  ],
};

/* ------------------------------------------------------------------------ */
/*  A bemutató jelenetei — ezek jelennek meg a görgetős részben.            */
/*  A képek hozzárendelése: src/content/media.ts (ugyanebben a sorrendben). */
/* ------------------------------------------------------------------------ */
export const spaces: Space[] = [
  {
    id: "01",
    title: "Belépés",
    caption: "Tölgyfa ajtó, három méter belmagasság, déli fény.",
    description:
      "A ház előszobája szándékosan szűk, hogy a nappali nyílása még nagyobbnak hasson. A padló végig tömör tölgy, a falak mély, meleg fehérben.",
    details: [
      { label: "Padló", value: "Tömör tölgy" },
      { label: "Belmagasság", value: "3,1 m" },
    ],
    area: 14,
  },
  {
    id: "02",
    title: "Nappali",
    caption: "Hat méter széles üvegfal a kertre, két irányból.",
    description:
      "A nappali és az étkező egyetlen tér, 68 m²-en. A déli üvegfal délutánonként a kertet hozza be; télen a kandalló adja vissza a meleget.",
    details: [
      { label: "Alapterület", value: "68 m²" },
      { label: "Tájolás", value: "Délnyugati" },
      { label: "Kandalló", value: "Faégetős" },
    ],
    area: 68,
  },
  {
    id: "03",
    title: "Konyha",
    caption: "Színpadra tett konyhasziget, ahol mindenki körülállja.",
    description:
      "Négy méteres sziget, kőből. A háztartási gépek rejtve, a kamra külön helyiségben. A konyha közvetlenül a teraszra nyílik.",
    details: [
      { label: "Sziget", value: "4 m, terméskő" },
      { label: "Gépek", value: "Miele / Bosch" },
      { label: "Kamra", value: "6 m²" },
    ],
    area: 34,
  },
  {
    id: "04",
    title: "Hálószoba",
    caption: "Csendes, északra néző szoba a kert felé.",
    description:
      "A szülői háló saját gardróbbal és fürdőszobával zárul. Az ablakok északra néznek, így reggel sem kell korán kelni.",
    details: [
      { label: "Alapterület", value: "24 m²" },
      { label: "Gardrób", value: "Beépített, 8 m²" },
      { label: "Fürdő", value: "Saját, kőburkolat" },
    ],
    area: 34,
  },
  {
    id: "05",
    title: "Fürdő",
    caption: "Szabadon álló kád, természetes kő, semmi felesleg.",
    description:
      "A fő fürdőszoba a ház legnyugodtabb pontja: szabadon álló kád, walk-in zuhany, törölközőszárító. A burkolat horvát kő.",
    details: [
      { label: "Alapterület", value: "14 m²" },
      { label: "Burkolat", value: "Természetes kő" },
      { label: "Fűtés", value: "Padlófűtés" },
    ],
    area: 14,
  },
  {
    id: "06",
    title: "Terasz",
    caption: "Fedett terasz, medence és 1 240 m² kert.",
    description:
      "A ház hátsó traktusa egy fedett teraszban folytatódik, ami a medencéhez és a gyepes kerthez vezet. A kertben automata öntözés és kerti ház.",
    details: [
      { label: "Terasz", value: "32 m², fedett" },
      { label: "Medence", value: "8 × 3,5 m" },
      { label: "Kert", value: "Automatikus öntözés" },
    ],
    area: 32,
  },
];

/* ------------------------------- GYIK ---------------------------------- */
export const gyik = [
  {
    kerdes: "Miért adjuk el a házat?",
    valasz:
      "Külföldre költözünk, ezért válnak meg tőle. A házat magunknak építettük, minden anyagot és részletet mi választottunk.",
  },
  {
    kerdes: "Mennyi a rezsije?",
    valasz:
      "A napelem és a hőszivattyú miatt a havi rezsi átlagosan 18–25 ezer forint körül alakult az elmúlt évben.",
  },
  {
    kerdes: "Mikor lehet beköltözni?",
    valasz:
      "Az adásvétel után azonnal. A ház berendezett, a bútorokról külön lehet egyeztetni.",
  },
  {
    kerdes: "Van parkolási lehetőség?",
    valasz:
      "Két autós garázs és két kültéri hely tartozik a telekhez, az utcán is van szabad parkoló.",
  },
  {
    kerdes: "Hogyan lehet megnézni?",
    valasz:
      "Az oldalon foglalj időpontot, vagy hívj telefonon. Hétvégén is szívesen fogadunk.",
  },
];
