"use client";

import Image from "next/image";
import { useState } from "react";
import Reveal from "@/components/Reveal";
import { formatM2 } from "@/lib/format";
import { ingatlan } from "@/content/ingatlan";

const rooms = [
  { kod: "GF1", nev: "Bejárat / előtér", terulet: "9 m²" },
  { kod: "GF2", nev: "Nappali", terulet: "38 m²" },
  { kod: "GF3", nev: "Étkező", terulet: "16 m²" },
  { kod: "GF4", nev: "Konyha", terulet: "22 m²" },
  { kod: "GF5", nev: "Vendégszoba", terulet: "14 m²" },
  { kod: "GF6", nev: "Fürdő / WC", terulet: "6 m²" },
  { kod: "1F1", nev: "Galéria", terulet: "12 m²" },
  { kod: "1F2", nev: "Szülői háló", terulet: "24 m²" },
  { kod: "1F3", nev: "Erkély", terulet: "8 m²" },
  { kod: "1F4", nev: "Gyerekszobák (2)", terulet: "2 × 15 m²" },
  { kod: "1F5", nev: "Fürdő", terulet: "14 m²" },
  { kod: "1F6", nev: "Dolgozó / könyvtár", terulet: "18 m²" },
];

export default function FloorPlan() {
  const [open, setOpen] = useState(false);

  return (
    <section id="alaprajz" className="relative bg-paper-dim py-24 lg:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <p className="label-caps text-accent">Alaprajz</p>
            <h2 className="mt-6 max-w-xl text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.02]">
              Két szint, tiszta
              <br />
              <span className="italic">szerkezet.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-[0.9375rem] leading-relaxed text-ink-soft/75">
              Földszinten a közös terek, emeleten a hálószobák. Az összes
              helyiség természetes fényt kap. Összesen {formatM2(ingatlan.alapterulet)}.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-14">
          {/* Rajz */}
          <Reveal>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="group relative block w-full overflow-hidden rounded-sm border border-line bg-[#e7e1d2]"
              aria-label="Alaprajz nagyítása"
            >
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src="/images/08-alaprajz.png"
                  alt="A ház földszinti és emeleti alaprajza"
                  fill
                  loading="eager"
                  sizes="(min-width: 1024px) 62vw, 100vw"
                  className="object-contain p-2 mix-blend-multiply transition-transform duration-700 ease-[var(--ease-house)] group-hover:scale-[1.02]"
                />
              </div>
              <span className="label-caps absolute right-4 bottom-4 rounded-full border border-ink/15 bg-paper/80 px-4 py-2 backdrop-blur-sm transition-colors group-hover:bg-ink group-hover:text-paper">
                Nagyítás
              </span>
            </button>
          </Reveal>

          {/* Helyiséglista */}
          <Reveal delay={0.08}>
            <div className="border-t border-line">
              {rooms.map((room) => (
                <div
                  key={room.kod}
                  className="flex items-baseline justify-between gap-4 border-b border-line py-3.5"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="label-caps w-10 shrink-0 text-stone">{room.kod}</span>
                    <span className="text-[0.9375rem]">{room.nev}</span>
                  </div>
                  <span className="shrink-0 font-serif text-sm text-ink-soft/70 tabular-nums">
                    {room.terulet}
                  </span>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-4 py-4">
                <span className="label-caps">Összesen</span>
                <span className="font-serif text-lg">{formatM2(ingatlan.alapterulet)}</span>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-stone">
              A méretek tájékoztató jellegűek, a végleges alaprajzot az
              adásvételi szerződés melléklete tartalmazza.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Nagyított nézet */}
      {open && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Alaprajz nagyítva"
          onClick={() => setOpen(false)}
        >
          <div className="relative h-full w-full max-w-7xl">
            <Image
              src="/images/08-alaprajz.png"
              alt="A ház alaprajza nagy méretben"
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="label-caps absolute top-6 right-6 rounded-full border border-paper/30 px-5 py-3 text-paper transition-colors hover:bg-paper hover:text-ink"
          >
            Bezárás
          </button>
        </div>
      )}
    </section>
  );
}
