# Adatok — amit pontosítani kell

A `src/content/ingatlan.ts` jelenleg **mintaadatokat** tartalmaz. Az alábbi
táblázatban gyűjtöm, mi az, ami biztosan a te adatod lesz, és hol kell
átírni. Amíg nincs admin felület, ez a fájl a "szerkesztőfelület".

## Alapadatok

| Mező | Mostani érték | Hol | Megjegyzés |
| --- | --- | --- | --- |
| Cím | 9021 Győr, Doroske utca 12. | `ingatlan.cim` | Pontos házszám kell |
| Ár | 189 500 000 Ft | `ingatlan.ar` | Irányár vagy fix ár? |
| Ár/m² | 764 113 Ft | `ingatlan.arPerM2` | Az árból számolható |
| Alapterület | 248 m² | `ingatlan.alapterulet` | Négyzetméter hitelesítése |
| Telek | 1 240 m² | `ingatlan.telek` | |
| Szobák | 6 | `ingatlan.szobak` | Szoba vs. lakószoba |
| Fürdőszobák | 4 | `ingatlan.furdoszobak` | |
| Építés éve | 2019 | `ingatlan.epitesEve` | |
| Felújítás | 2024 | `ingatlan.felujitasEve` | Ha releváns |
| Energetika | A+ | `ingatlan.energetika` | Tanúsítvány szerint |
| Fűtés | Hőszivattyú + padlófűtés | `ingatlan.futes` | |
| Napelem | 9,6 kWp + 10 kWh | `ingatlan.napelem` | Ha van |
| Parkolás | 2 garázs + 2 kültéri | `ingatlan.parkolo` | |
| Közös költség | Nincs | `ingatlan.kozosKoltseg` | Családi háznál jellemzően nincs |

## Kapcsolat

| Mező | Mostani | Megjegyzés |
| --- | --- | --- |
| Név | Papp Bálint | |
| Telefon | +36 30 123 4567 | **Csere kötelező** élesítés előtt |
| E-mail | hello@doroskehaz.hu | **Csere kötelező**, ha nincs ilyen cím |
| Nyilatkozat | … | Igaz-e, hogy te vagy a tulajdonos? |

## Jogi / tartalmi ellenőrzés

- [ ] Az ár valóban irányár-e? Ha nem, a "tárgyalási alap" szöveget vedd ki
      (`Purchase.tsx` 03-as pontja).
- [ ] Az illetékre vonatkozó mondat (`illetek`) csak akkor maradjon, ha
      tényleg új építésű és tényleg illetékmentes — ha nem, törlöm.
- [ ] A tulajdoni lap / energetikai tanúsítvány említése: valóban odaadod
      kérésre?
- [ ] A szomszédos ingatlanok, a pontos telekméret, a vízparti közelség
      állításai mind igazak-e?
- [ ] A ház fotói: felhasználhatók-e a végleges oldalon, vagy kell
      engedély a fotóstól?

## Helyiségek (bemutató)

A `spaces` tömbben 6 jelenet van: Belépés, Nappali, Konyha, Hálószoba,
Fürdő, Terasz. Ha más a valós sorrend vagy más helyiségeket akarsz, itt kell
átírni — a képek hozzárendelése a `src/content/media.ts`-ben, ugyanabban a
sorrendben történik.

## Alaprajz

A `src/content/ingatlan.ts` és `src/components/FloorPlan.tsx` szobáinak
adatai a `08-alaprajz.png` ábráról származnak, de a méretek becsültek. A
végleges alaprajz PDF-et küldd, ha megvan — a szobák neveit és a
négyzetmétereket onnan pontosítom.
