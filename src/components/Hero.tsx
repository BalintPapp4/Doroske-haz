"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { heroMedia } from "@/content/media";
import { ingatlan } from "@/content/ingatlan";
import { formatHuf, formatM2, formatNumber } from "@/lib/format";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { useScrollTo } from "@/components/SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollTo = useScrollTo();

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    const media = mediaRef.current;
    const overlay = overlayRef.current;
    const content = contentRef.current;
    if (!root || !media || !overlay || !content) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      // Belépő: a kép lassan kifókuszál, a szöveg soronként felúszik
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

      intro
        .fromTo(
          media,
          { scale: 1.14, filter: "brightness(0.72)" },
          { scale: 1, filter: "brightness(1)", duration: 2.2, ease: "power2.out" },
        )
        .fromTo(
          content.querySelectorAll("[data-line]"),
          { yPercent: 110 },
          { yPercent: 0, duration: 1.15, stagger: 0.08 },
          0.25,
        )
        .fromTo(
          content.querySelectorAll("[data-fade]"),
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1 },
          0.75,
        );

      if (reduced) {
        intro.progress(1);
        return;
      }

      // Görgetés: parallax a képen, a tartalom elhalványul
      gsap.to(media, {
        yPercent: 18,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(overlay, {
        opacity: 0.9,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(content, {
        yPercent: -12,
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "20% top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper"
    >
      {/* Háttérkép */}
      <div ref={mediaRef} className="absolute inset-0 -z-10 will-change-transform">
        <Image
          src={heroMedia.src}
          alt={heroMedia.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: heroMedia.focus }}
        />
      </div>
      <div
        ref={overlayRef}
        className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/55 via-ink/10 to-ink/80"
      />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_50%_10%,transparent_30%,rgba(29,28,23,0.55)_100%)]" />

      {/* Felső sor */}
      <div className="container-page flex flex-1 flex-col justify-end pt-28 pb-10 lg:pb-14">
        <div ref={contentRef} className="max-w-5xl">
          <p data-fade className="label-caps mb-6 text-paper/70">
            Eladó · {ingatlan.varos} · {ingatlan.tipus}
          </p>

          <h1 className="text-[clamp(2.6rem,7.2vw,6.5rem)] leading-[0.95] tracking-[-0.03em]">
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-line className="block">
                Egy ház,
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-line className="block">
                hat helyiség,
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-line className="block italic text-paper/90">
                egy görgetés.
              </span>
            </span>
          </h1>

          <div
            data-fade
            className="mt-10 flex flex-col gap-6 border-t border-paper/20 pt-6 sm:flex-row sm:items-end sm:justify-between"
          >
            <div className="flex flex-wrap items-end gap-x-10 gap-y-4">
              <div>
                <p className="label-caps mb-1.5 text-paper/50">Irányár</p>
                <p className="font-serif text-3xl leading-none tracking-tight sm:text-4xl">
                  {formatHuf(ingatlan.ar)}
                </p>
              </div>
              <div>
                <p className="label-caps mb-1.5 text-paper/50">Alapterület</p>
                <p className="font-serif text-2xl leading-none tracking-tight sm:text-3xl">
                  {formatM2(ingatlan.alapterulet)}
                </p>
              </div>
              <div className="hidden sm:block">
                <p className="label-caps mb-1.5 text-paper/50">Telek</p>
                <p className="font-serif text-2xl leading-none tracking-tight sm:text-3xl">
                  {formatM2(ingatlan.telek)}
                </p>
              </div>
            </div>

            <a
              href="#bemutato"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#bemutato");
              }}
              className="group inline-flex w-fit items-center gap-3 rounded-full bg-paper px-6 py-3.5 text-ink transition-colors hover:bg-accent hover:text-paper"
            >
              <span className="label-caps">Kezdje a bejárást</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="transition-transform duration-500 group-hover:translate-y-0.5"
                aria-hidden
              >
                <path
                  d="M8 2v11M8 13l4.5-4.5M8 13L3.5 8.5"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Alsó csík */}
      <div className="border-t border-paper/15">
        <div className="container-page flex items-center justify-between py-4">
          <p className="label-caps hidden truncate text-paper/50 sm:block">
            {ingatlan.cim}
          </p>
          <p className="label-caps text-paper/50 sm:hidden">{ingatlan.rovidCim}</p>
          <p className="label-caps hidden shrink-0 text-paper/50 sm:block">
            {formatNumber(ingatlan.epitesEve)} · {ingatlan.energetika} energia
          </p>
          <div className="flex shrink-0 items-center gap-2 text-paper/50" aria-hidden>
            <span className="label-caps">görgessen</span>
            <span className="relative block h-8 w-px overflow-hidden bg-paper/20">
              <span className="absolute inset-x-0 top-0 h-3 animate-[scrollHint_2.4s_var(--ease-house)_infinite] bg-paper/80" />
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scrollHint {
          0%   { transform: translateY(-100%); }
          60%  { transform: translateY(280%); }
          100% { transform: translateY(280%); }
        }
      `}</style>
    </section>
  );
}
