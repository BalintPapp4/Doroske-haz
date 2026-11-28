"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ingatlan } from "@/content/ingatlan";
import Reveal from "@/components/Reveal";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";

gsap.registerPlugin(ScrollTrigger);

export default function Location() {
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const wrap = imgWrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <section id="elhelyezkedes" className="relative bg-paper py-24 lg:py-32">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <p className="label-caps text-accent">Elhelyezkedés</p>
              <h2 className="mt-6 text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.02]">
                A város szélén,
                <br />
                <span className="italic">mégis a közepén.</span>
              </h2>
              <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-ink-soft/80">
                A Doroske utca csendes, zsákutcás részén áll a ház — a Duna-part
                és a belváros is pár perc. Reggel a folyóparton futhat, este
                nyolc perc alatt a Széchenyi téren vacsorázhat.
              </p>
            </Reveal>

            <Reveal className="mt-10" delay={0.08}>
              <dl className="divide-y divide-line border-y border-line">
                {ingatlan.tavolsagok.map((t) => (
                  <div key={t.label} className="flex items-baseline justify-between py-4">
                    <dt className="text-[0.9375rem]">{t.label}</dt>
                    <dd className="font-serif text-base text-ink-soft tabular-nums">
                      {t.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal className="mt-8" delay={0.12}>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Doroske+utca+Gy%C5%91r"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 border-b border-ink/20 pb-1 text-[0.9375rem] transition-colors hover:border-accent hover:text-accent"
              >
                Megnyitás a térképen
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <path
                    d="M3 11 11 3M11 3H5M11 3v6"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div
              ref={imgWrapRef}
              className="relative aspect-[4/5] overflow-hidden rounded-sm bg-paper-dim lg:aspect-auto lg:h-full lg:min-h-[34rem]"
            >
              <div ref={imgRef} className="absolute inset-[-8%]">
                <Image
                  src="/images/07-kert.jpg"
                  alt="A ház és kertje madártávlatból"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-paper">
                <div>
                  <p className="label-caps text-paper/60">Cím</p>
                  <p className="mt-1.5 font-serif text-lg leading-snug">{ingatlan.cim}</p>
                </div>
                <p className="label-caps shrink-0 text-paper/60">47.68° N, 17.63° E</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
