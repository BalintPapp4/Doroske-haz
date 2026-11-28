/**
 * ============================================================
 *  A BEMUTATÓ KÉPEI — ide kerülnek a saját fotók
 * ============================================================
 *  Jelenleg AI-generált helykitöltő képek vannak a /public/images
 *  mappában. A saját fotóknál csak a fájlokat kell lecserélni
 *  (ugyanilyen néven), vagy itt átírni az útvonalakat.
 *
 *  Ajánlott méret: 1600–2400 px széles, 3:2 vagy 16:10 arány,
 *  JPG, 300 KB alatt tömörítve.
 *
 *  A sorrend megegyezik a spaces sorrendjével (src/content/ingatlan.ts).
 *  Ha később videó jön egy helyiséghez, állítsd be a videoSrc mezőt:
 *  a bemutató automatikusan videót játszik le a kép helyett.
 */

export type SceneMedia = {
  /** A kép a /public mappából */
  src: string;
  /** Alternatív szöveg (akadálymentesítés) */
  alt: string;
  /** Hol legyen a kivágás fókusza, pl. "50% 40%" */
  focus: string;
  /** Opcionális: rövid, néma, automatikusan ismétlődő videó (MP4) */
  videoSrc?: string;
};

export const sceneMedia: SceneMedia[] = [
  {
    src: "/images/01-belepes.jpg",
    alt: "Előtér tölgyfa padlóval és üvegfallal",
    focus: "50% 55%",
  },
  {
    src: "/images/02-nappali.jpg",
    alt: "Tágas nappali a kertre nyíló üvegfallal",
    focus: "50% 50%",
  },
  {
    src: "/images/03-konyha.jpg",
    alt: "Konyha terméskő szigettel",
    focus: "50% 55%",
  },
  {
    src: "/images/04-haloszoba.jpg",
    alt: "Hálószoba természetes fénnyel",
    focus: "50% 50%",
  },
  {
    src: "/images/05-furdo.jpg",
    alt: "Fürdőszoba szabadon álló káddal",
    focus: "50% 50%",
  },
  {
    src: "/images/06-terasz.jpg",
    alt: "Fedett terasz és medence a kertben",
    focus: "50% 60%",
  },
];

/** Nyitó- és záróképek (hero, adásvétel szekció) */
export const heroMedia: SceneMedia = {
  src: "/images/hero.jpg",
  alt: "A Doroske utcai ház kívülről, alkonyatban",
  focus: "50% 60%",
};

export const closingMedia: SceneMedia = {
  src: "/images/07-kert.jpg",
  alt: "A ház kertje felülről",
  focus: "50% 50%",
};
