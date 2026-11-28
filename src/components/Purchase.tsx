import { ingatlan, gyik } from "@/content/ingatlan";
import Reveal from "@/components/Reveal";
import { formatHuf } from "@/lib/format";

const steps = [
  {
    n: "01",
    title: "Megtekintés",
    text: "Egyeztetett időpontban, személyesen. Végigmegyünk a házon, és minden kérdésre válaszolunk.",
  },
  {
    n: "02",
    title: "Ajánlat",
    text: "Írásos ajánlat az árról és a feltételekről. Az ár a berendezéssel együtt értendő, tárgyalási alap.",
  },
  {
    n: "03",
    title: "Ügyvéd, szerződés",
    text: "Közös ügyvédi iroda, adásvételi szerződés, tulajdoni lap és energetikai tanúsítvány ellenőrzése.",
  },
  {
    n: "04",
    title: "Fizetés, átadás",
    text: "Foglaló, majd a vételár kiegyenlítése banki átutalással. Kulcsátadás a földhivatali bejegyzés után.",
  },
];

export default function Purchase() {
  return (
    <section id="vetel" className="relative bg-ink py-24 text-paper lg:py-32">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-24">
          <div>
            <Reveal>
              <p className="label-caps text-accent-soft">Vétel</p>
              <h2 className="mt-6 text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.02]">
                Átlátható
                <br />
                <span className="italic text-paper/85">folyamat.</span>
              </h2>
              <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-paper/70">
                Nincs ügynökség a kettőnk között: a tulajdonossal tárgyal
                közvetlenül. A lépések fixek, a költségek előre ismertek.
              </p>
            </Reveal>

            <Reveal className="mt-10" delay={0.08}>
              <dl className="divide-y divide-paper/15 border-y border-paper/15">
                <div className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="label-caps text-paper/50">Irányár</dt>
                  <dd className="font-serif text-2xl">{formatHuf(ingatlan.ar)}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="label-caps text-paper/50">Foglaló</dt>
                  <dd className="text-[0.9375rem]">A vételár 5%-a, szerződésben rögzítve</dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="label-caps text-paper/50">Illeték</dt>
                  <dd className="max-w-[16rem] text-right text-[0.9375rem] text-paper/80">
                    {ingatlan.illetek}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="label-caps text-paper/50">Átadás</dt>
                  <dd className="text-[0.9375rem]">Vételár kiegyenlítése után, azonnal</dd>
                </div>
              </dl>
            </Reveal>

            <Reveal className="mt-8" delay={0.12}>
              <p className="label-caps mb-4 text-paper/50">Dokumentumok</p>
              <ul className="flex flex-wrap gap-2">
                {ingatlan.dokumentumok.map((doc) => (
                  <li
                    key={doc.nev}
                    className="rounded-full border border-paper/20 px-4 py-2 text-[0.8125rem] text-paper/75"
                  >
                    {doc.nev}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-paper/45">
                A dokumentumokat a megtekintés előtt vagy alatt is átadjuk.
              </p>
            </Reveal>
          </div>

          <div>
            <ol className="space-y-0">
              {steps.map((step, i) => (
                <Reveal key={step.n} delay={i * 0.05}>
                  <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 border-t border-paper/15 py-6 first:border-t-0 first:pt-0 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-x-10">
                    <span className="label-caps pt-1 text-paper/40 tabular-nums">
                      {step.n}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl tracking-tight">{step.title}</h3>
                      <p className="mt-2.5 max-w-md text-[0.9375rem] leading-relaxed text-paper/65">
                        {step.text}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>

            <Reveal className="mt-10" delay={0.1}>
              <div className="border-t border-paper/15 pt-8">
                <h3 className="font-serif text-2xl tracking-tight">Gyakori kérdések</h3>
                <dl className="mt-5 divide-y divide-paper/15 border-y border-paper/15">
                  {gyik.map((item) => (
                    <details key={item.kerdes} className="group py-4">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[0.9375rem] text-paper/90 [&::-webkit-details-marker]:hidden">
                        {item.kerdes}
                        <span className="relative block h-3 w-3 shrink-0" aria-hidden>
                          <span className="absolute top-1/2 left-0 block h-px w-full -translate-y-1/2 bg-paper/60" />
                          <span className="absolute top-0 left-1/2 block h-full w-px -translate-x-1/2 bg-paper/60 transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
                        </span>
                      </summary>
                      <dd className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-paper/60">
                        {item.valasz}
                      </dd>
                    </details>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
