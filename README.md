# Doroske-ház

Görgetésre épülő bemutatóoldal egy eladó családi házhoz (Győr, Doroske utca).

A látogató lefelé görget, és a ház helyiségein halad át: a képek függönyként
úsznak egymásra, közben látszik az ár, a négyzetméterek, az alaprajz, a
környék és a vétel menete.

> **Állapot:** kezdeti, működő verzió. A képek egyelőre AI-generált
> helykitöltők, az adatok (ár, cím, telefon) **mintaadatok** — a végleges
> értékeket lásd: [`docs/adatok.md`](docs/adatok.md).

---

## Futtatás

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # éles build
npm run typecheck  # TypeScript ellenőrzés
```

Node 20+ ajánlott.

---

## Mi hol van

```
src/
  app/
    layout.tsx        metadata, betűtípusok, sima görgetés
    page.tsx          a szekciók sorrendje
    globals.css       design tokenek, tipográfia, bejárás stílusok
  components/
    Nav.tsx           fejléc (görgetésre elbújik)
    Hero.tsx          nyitókép, ár, alapterület
    Walkthrough.tsx   ★ a görgetős bejárás (GSAP + ScrollTrigger)
    Facts.tsx         számok, részletes adatok
    FloorPlan.tsx     alaprajz + helyiséglista + nagyítás
    Location.tsx      környék, távolságok, parallax kép
    Purchase.tsx      vétel menete, GYIK
    Contact.tsx       kapcsolat + időpontkérő űrlap
    Footer.tsx
    Reveal.tsx        belépő animáció mérésre
    CountUp.tsx       felszámoló számok
    SmoothScroll.tsx  Lenis + GSAP szinkron
  content/
    ingatlan.ts       ★ minden szöveg, ár, adat, helyiség, GYIK
    media.ts          ★ a képek listája és sorrendje
  lib/
    format.ts         magyar számformázás (189 500 000 Ft)
public/images/        a fotók
docs/
  adatok.md           mit kell pontosítani élesítés előtt
  kepek-feltoltese.md képfeltöltés / admin / Drive — döntési jegyzet
```

## A görgetős bejárás működése

- A szekció magassága `jelenetek száma × 85vh`, a „színpad” közben rögzítve
  marad (`position: sticky`), a görgetést egy GSAP idővonalra képezzük.
- Váltáskor a következő helyiség képe `clip-path`-tal alulról húzódik fel,
  a bejövő kép kicsit közelebbről érkezik (mélységérzet), a felirat utána úszik be.
- Jobb oldali mutató: kattintásra a Lenis odagördít a jelenethez.
- Fent látszik a **bejárt négyzetméter** számláló.
- `prefers-reduced-motion: reduce` esetén nincs rögzítés: a helyiségek egyszerűen
  egymás alá kerülnek, animáció nélkül.
- JavaScript nélkül is látszik az első jelenet (a többi a CSS miatt rejtve).

### Új helyiség hozzáadása

1. `src/content/ingatlan.ts` → `spaces` tömb: új elem (cím, leírás, adatok, `area`).
2. `src/content/media.ts` → `sceneMedia`: ugyanabban a sorrendben a kép.
3. A képet tedd a `public/images/` mappába.

A jelenetek száma és a görgetés hossza automatikusan igazodik.

---

## Ami még hátra van

- [ ] Végleges fotók (a helykitöltők cseréje) — `docs/kepek-feltoltese.md`
- [ ] Valós adatok (ár, telefon, e-mail, pontos cím) — `docs/adatok.md`
- [ ] Képfeltöltés: saját admin felület vagy Drive — döntés után bekötés
- [ ] Videós átvezetések a helyiségek között (a `videoSrc` mező helye kész)
- [ ] Űrlap éles bekötése (Resend / Formspree)
- [ ] Deploy (Vercel) + saját domain

## Technológia

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 ·
GSAP 3 + ScrollTrigger · Lenis · Fraunces + Instrument Sans (helyben tárolt)
