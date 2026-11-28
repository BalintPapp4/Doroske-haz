# Képfeltöltés és admin — döntési jegyzet

Ez a fájl a **képfeltöltés kérdését** járja körül: melyik út illik ehhez a
projekthez, mi kell hozzá, és hogyan lehet később bekötni. A kódban erre még
nincs bekötés, csak a helye van kijelölve.

> Rövid ajánlás: **Saját admin oldal feltöltéssel (Vercel Blob vagy Drive
> proxy), a statikus képek helyére.** A Drive-ba való kézi feltöltés kényelmes,
> de a látogató oldalának gyorsasága és a képminőség miatt a saját tároló a jó
> irány. Részletek lentebb.

---

## 1. Jelenlegi állapot

- A fotók a `public/images/` mappában vannak, nevük fix (`01-belepes.jpg`, …).
- A bemutató sorrendje: `src/content/media.ts` + `src/content/ingatlan.ts`.
- A képek most **AI-generált helykitöltők** — a végleges fotóknál csak a
  fájlneveket kell ugyanígy felülírni, a kód nem változik.
- Az űrlap egyelőre `mailto:`-val nyitja a levelezőt (nincs backend).

### Kézi csere (ma is működik)

1. A fotót 1600–2400 px szélesre, 3:2 arányra vágod, JPG-be tömöríted
   (kb. 200–400 KB).
2. `public/images/02-nappali.jpg` stb. néven felülírod.
3. Ha más a fájlnév, a `src/content/media.ts`-ben írod át az útvonalat.

---

## 2. A három lehetséges út

### A) Saját admin oldal + Vercel Blob (ajánlott)

Egy jelszóval védett `/admin` oldal, ahol feltöltesz egy képet, húzol vele
sorrendet, beírsz egy alt szöveget, és mentésre a nyilvános oldal azonnal
frissül.

- **Tárolás:** Vercel Blob (van ingyenes szint), vagy S3-kompatibilis tárhely.
- **Metaadatok:** egy kis adatbázis vagy JSON (Vercel KV / Postgres / egyszerű
  fájl a repo mellett).
- **Előny:** a képek CDN-ről, optimalizálva érkeznek; nincs külső beágyazás;
  a látogató gyors oldalt kap.
- **Hátrány:** pár óra fejlesztés + egy külső szolgáltatás.

```
/admin            → bejelentkezés (jelszó, httpOnly cookie)
/admin/kepek      → feltöltés, sorrend, alt szöveg, törlés
/api/upload       → a fájl fogadása, Blob-ba mentés
```

### B) Google Drive mint tárhely (kézi feltöltés)

Te a Drive mappába töltesz, az oldal onnan olvassa a képeket egy API route-on
keresztül (service accounttal), és a Next.js optimalizálja őket.

- **Előny:** neked kényelmes, nem kell admin felület.
- **Hátrány:** a Drive nem CDN, a nagy képek lassabban töltődnek; a service
  account kulcsát titokban kell tartani; a Drive API kvótái miatt cache-elni
  kell. Hosszú távon nem ideális egy eladási oldalhoz.

### C) Vegyes: Drive a munkafolyamathoz, Blob a publikáláshoz

A Drive mappa a "nyersanyag", egy admin gomb pedig átmásolja a kiválasztott
képeket a Blobba, ahol már optimalizáltan szolgáljuk ki. Ez a legjobb
mindkét világból, de a legtöbb munka.

### Összehasonlítás

| Szempont | A) Admin + Blob | B) Drive | C) Vegyes |
| --- | --- | --- | --- |
| Neked kényelmes | közepes | jó | jó |
| Látogatónak gyors | jó | gyenge–közepes | jó |
| Beüzemelés | 1–2 nap | fél nap | 2 nap |
| Titokkezelés | 1 token | service account | 2 titok |

---

## 3. Ha az A) utat választjuk — lépések

1. **Tároló:** Vercel dashboard → Storage → Blob → `BLOB_READ_WRITE_TOKEN`.
2. **Bejelentkezés:** `ADMIN_PASSWORD` env változó + egy aláírt cookie
   (pl. `jose` csomaggal). Nincs felhasználókezelés, egy jelszó elég.
3. **Feltöltő API:** `POST /api/upload` — ellenőrzi a cookie-t, a fájlt
   Blob-ba teszi, visszaadja az URL-t.
4. **Adatok:** a feltöltött képek listája és sorrendje egy JSON-ba
   (`src/content/media.generated.ts`) vagy KV-be kerül.
5. **Admin UI:** húzható sorrend, alt szöveg, "ez legyen a nyitókép" jelölés.
6. **Publikálás:** mentés után `revalidatePath("/")`.

### Környezeti változók (előre előkészítve: `.env.example`)

```
BLOB_READ_WRITE_TOKEN=
ADMIN_PASSWORD=
```

### Ha mégis Drive (B)

```
GOOGLE_DRIVE_FOLDER_ID=
GOOGLE_SERVICE_ACCOUNT_EMAIL=
GOOGLE_PRIVATE_KEY=
```

A mappát meg kell osztani a service account e-mail-címével (olvasó jog).

---

## 4. Videó a bemutatóba

A `src/content/media.ts`-ben minden jelenethez van `videoSrc` mező. Ha kitöltöd
egy néma, 6–10 másodperces, ismétlődő MP4 útvonalával, a bemutató a kép helyett
videót játszik le (a kép marad az első kocka / tartalék). Ez a helye a későbbi
"szobából szobába" átvezetéseknek is.

Ajánlott: 1920×1080, H.264, 2–4 MB, hang nélkül.

---

## 5. Űrlap bekötése

Az űrlap most `mailto:`-t nyit. Éles bekötéshez:

- **Resend** (legegyszerűbb): API route + `RESEND_API_KEY`, e-mail a
  tulajdonosnak és visszaigazolás a látogatónak.
- vagy **Formspree / Web3Forms** (kulcs nélküli, gyors).
- Spamvédelem: honeypot mező vagy Cloudflare Turnstile.

A cseréhez csak a `src/components/Contact.tsx` `onSubmit` függvényét kell
átírni egy `fetch("/api/contact", …)` hívásra.
