# Kiindulás — mit tettem le az első körben

Rövid összefoglaló arról, mi készült el, hogy könnyű legyen továbblépni.

## Ami elkészült

- **Next.js + TypeScript + Tailwind 4** alap, magyar nyelvű tartalommal.
- **Nyitóképernyő:** a ház esti fotója, nagy tipográfia, ár, alapterület,
  telekméret, „Kezdje a bejárást” gomb.
- **Görgetős bejárás (6 helyiség):** a szekció rögzítve marad, a képek
  függönyként úsznak felülről/alulról, közben a feliratok és a helyiség-adatok
  váltanak. Jobb oldali pontokkal bármelyik helyiségre ugorhatsz. Fent a
  „bejárt m²” számláló, lent a görgetés-mérő.
- **Adatok szekció:** ár, ár/m², szoba-, fürdő-, telekszám, energetika, fűtés,
  napelem, parkolás — felszámoló animációval.
- **Alaprajz:** kép + szobák listája négyzetméterekkel + nagyítható nézet.
- **Környék:** távolságok (Duna-part, belváros, iskola, autópálya), parallax
  kertkép, térkép-link.
- **Vétel:** 4 lépés, foglaló, illeték, dokumentumok, GYIK (lenyitható).
- **Kapcsolat:** elérhetőségek + időpontkérő űrlap (jelenleg e-mailt nyit).
- **Lábléc**, minden szekció mobilra is optimalizálva.
- **Akadálymentesség:** `prefers-reduced-motion` tiszteletben tartása,
  fókuszgyűrűk, „Ugrás a tartalomra” link, szemantikus címek.

## Amire szükség van tőled

1. **Videó** a kívánt görgetés-animációról (a linked alapján finomítom).
2. **Fotók** — amint megvannak, cserélem őket; a fájlnevek fixek.
3. **Valós adatok** — ár, cím, telefon, e-mail, négyzetméterek
   (`docs/adatok.md` táblázata).
4. **Döntés a képfeltöltésről** — admin oldal vagy Drive
   (`docs/kepek-feltoltese.md`, ajánlás: admin + Vercel Blob).

## Javasolt következő lépések

1. A videó alapján a bejárás-animáció finomhangolása (sebesség, irány,
   esetleg szobánkénti videós átvezetés).
2. Végleges fotók beemelése.
3. Képfeltöltő admin oldal (ha kell) — a helye és a döntési szempontok készen.
4. Űrlap éles bekötése + deploy Vercelre.

## Megjegyzés a mintatartalomról

A fotók AI-generáltak, az adatok (ár, telefon, e-mail, távolságok) illusztratívak.
Élesítés előtt mindet cserélni kell — a `docs/adatok.md` listázza, hol.
