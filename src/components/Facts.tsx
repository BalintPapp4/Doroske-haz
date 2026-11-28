import { ingatlan } from "@/content/ingatlan";
import CountUp from "@/components/CountUp";
import Reveal from "@/components/Reveal";
import { formatHuf, formatM2 } from "@/lib/format";

const numbers = [
  { value: ingatlan.alapterulet, suffix: " m²", label: "Alapterület", note: "Két szinten" },
  { value: ingatlan.telek, suffix: " m²", label: "Telek", note: "Ősfás, kerített" },
  { value: ingatlan.szobak, suffix: "", label: "Szoba", note: `${ingatlan.furdoszobak} fürdőszoba` },
  { value: ingatlan.epitesEve, suffix: "", label: "Építés éve", note: `Felújítva ${ingatlan.felujitasEve}` },
];

export default function Facts() {
  return (
    <section id="adatok" className="relative bg-paper py-24 lg:py-32">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-24">
          {/* Bal: bevezető */}
          <div>
            <Reveal>
              <p className="label-caps text-accent">A ház számokban</p>
              <h2 className="mt-6 text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.02]">
                Minden, amit tudni
                <br />
                érdemes, <span className="italic">egy helyen.</span>
              </h2>
              <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-ink-soft/80">
                {ingatlan.allapot}. {ingatlan.kerulet}. A ház 2019-ben épült,
                2024-ben új konyhával, fürdőszobákkal és napelemmel egészült ki —
                azóta változatlan állapotban.
              </p>
            </Reveal>

            <Reveal className="mt-10" delay={0.1}>
              <div className="rounded-sm border border-line bg-paper-dim/60 p-6 lg:p-7">
                <p className="label-caps text-stone">Irányár</p>
                <p className="mt-3 font-serif text-[clamp(1.9rem,3.4vw,2.9rem)] leading-none tracking-tight">
                  {formatHuf(ingatlan.ar)}
                </p>
                <p className="mt-3 text-sm text-ink-soft/70">
                  {formatHuf(ingatlan.arPerM2)} / m² · {ingatlan.arMegjegyzes}
                </p>
                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5 text-sm">
                  <div>
                    <dt className="label-caps text-stone">Közös költség</dt>
                    <dd className="mt-1.5">{ingatlan.kozosKoltseg}</dd>
                  </div>
                  <div>
                    <dt className="label-caps text-stone">Energetika</dt>
                    <dd className="mt-1.5">{ingatlan.energetika} tanúsítvány</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>

          {/* Jobb: nagy számok */}
          <div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:gap-x-10 sm:gap-y-14">
              {numbers.map((n, i) => (
                <Reveal key={n.label} delay={i * 0.06}>
                  <div className="border-t border-line pt-5">
                    <p className="font-serif text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.9] tracking-tight">
                      <CountUp value={n.value} suffix={n.suffix} />
                    </p>
                    <p className="label-caps mt-4 text-ink">{n.label}</p>
                    <p className="mt-1.5 text-sm text-stone">{n.note}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Részletes lista */}
            <Reveal className="mt-12 lg:mt-16" delay={0.1}>
              <dl className="divide-y divide-line border-y border-line">
                {[
                  { label: "Szintek", value: `${ingatlan.szintek} szint` },
                  { label: "Fűtés", value: ingatlan.futes },
                  { label: "Napelem", value: ingatlan.napelem },
                  { label: "Parkolás", value: ingatlan.parkolo },
                  { label: "Telek", value: formatM2(ingatlan.telek) },
                  { label: "Állapot", value: ingatlan.allapot },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                  >
                    <dt className="label-caps text-stone">{row.label}</dt>
                    <dd className="text-[0.9375rem] text-ink sm:text-right">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
