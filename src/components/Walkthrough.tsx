"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sceneMedia } from "@/content/media";
import { spaces } from "@/content/ingatlan";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { useLenis } from "@/components/SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

const SCENES = spaces.map((space, i) => ({
  ...space,
  media: sceneMedia[i],
}));

const LAST = SCENES.length - 1;

/** A bejárt terület mérője: minden jelenet hozzáadja a saját négyzetméterét */
const CUMULATIVE = SCENES.reduce<number[]>((acc, scene, i) => {
  acc.push((acc[i - 1] ?? 0) + scene.area);
  return acc;
}, []);

/** A bemutatott helyiségek összes négyzetmétere (nem a teljes ház) */
const TOTAL = CUMULATIVE[LAST];

/**
 * A ház bejárása görgetésre.
 *
 * A szekció "színpada" rögzítve marad a képernyőn, miközben a látogató
 * lefelé görget. A helyiségek függönyként húzódnak fel egymásra, a feliratok
 * a függöny után úsznak be — így a görgetés ajtónyitáshoz hasonlít.
 */
export default function Walkthrough() {
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLElement | null)[]>([]);
  const stRef = useRef<ScrollTrigger | null>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const { lenis } = useLenis();

  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    const pin = pinRef.current;
    if (!root || !pin) return;

    const layers = layerRefs.current.filter(Boolean) as HTMLElement[];

    const setHeight = () => {
      root.style.height = `${Math.round(SCENES.length * 85)}svh`;
    };

    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(isReduced);

    if (isReduced) {
      root.dataset.motion = "reduced";
      root.style.height = "";
      return;
    }

    root.dataset.motion = "on";
    setHeight();

    const ctx = gsap.context(() => {
      // Kiinduló állapot: az első jelenet látszik, a többi a függöny mögött vár.
      layers.forEach((layer, i) => {
        const media = layer.querySelector<HTMLElement>("[data-media]");
        const copy = layer.querySelectorAll<HTMLElement>("[data-copy-item]");
        if (i === 0) {
          gsap.set(media, { clipPath: "inset(0% 0% 0% 0%)" });
          gsap.set(copy, { autoAlpha: 1, y: 0 });
        } else {
          gsap.set(media, { clipPath: "inset(100% 0% 0% 0%)" });
          gsap.set(copy, { autoAlpha: 0, y: 30 });
        }
        gsap.set(layer, { autoAlpha: 1 });
      });

      const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });

      for (let i = 0; i < LAST; i++) {
        const current = layers[i];
        const next = layers[i + 1];
        if (!current || !next) continue;

        const nextMedia = next.querySelector<HTMLElement>("[data-media]");
        const nextImg = next.querySelector<HTMLElement>("[data-media-img]");
        const curImg = current.querySelector<HTMLElement>("[data-media-img]");
        const curCopy = current.querySelectorAll<HTMLElement>("[data-copy-item]");
        const nextCopy = next.querySelectorAll<HTMLElement>("[data-copy-item]");

        // A régi felirat gyorsan eltűnik, mielőtt a függöny elindul
        tl.to(
          curCopy,
          { autoAlpha: 0, y: -24, duration: 0.06, stagger: 0.015, ease: "power2.in" },
          i + 0.48,
        );

        // A következő helyiség alulról húzódik fel, mint egy függöny
        tl.to(
          nextMedia,
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.35, ease: "power3.inOut" },
          i + 0.55,
        );

        // Mélységérzet: a bejövő kép közelebbről érkezik, a kimenő távolodik
        tl.fromTo(
          nextImg,
          { scale: 1.18, yPercent: 5 },
          { scale: 1, yPercent: 0, duration: 0.42, ease: "power3.inOut" },
          i + 0.55,
        );
        tl.to(
          curImg,
          { scale: 1.06, yPercent: -2, duration: 0.42, ease: "power3.inOut" },
          i + 0.55,
        );

        // Az új felirat a függöny után úszik be
        tl.fromTo(
          nextCopy,
          { autoAlpha: 0, y: 30 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.16,
            stagger: 0.03,
            ease: "power3.out",
          },
          i + 0.93,
        );

        // A menü és a számláló akkor vált, amikor a függöny már lezárult
        tl.call(() => setActive(i + 1), [], i + 0.9);
      }

      // A jelenetek száma legyen az idővonal hossza, hogy a görgetés
      // aránya pontosan egy jelenet/egység legyen (nincs időbeli csúszás).
      tl.totalDuration(LAST);

      // A görgetést az idővonalra képezzük
      const st = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: () => `+=${Math.max(1, root.offsetHeight - window.innerHeight)}`,
        scrub: 0.8,
        animation: tl,
        invalidateOnRefresh: true,
        onRefresh: setHeight,
        onUpdate: (self) => {
          if (progressRef.current) {
            progressRef.current.style.transform = `scaleX(${self.progress})`;
          }
        },
      });

      stRef.current = st;

      // Mobil böngészők címsávjának változása → újramérés
      const onResize = () => {
        setHeight();
        ScrollTrigger.refresh();
      };
      window.addEventListener("resize", onResize, { passive: true });
      const ro = new ResizeObserver(() => ScrollTrigger.refresh());
      ro.observe(pin);

      return () => {
        window.removeEventListener("resize", onResize);
        ro.disconnect();
      };
    }, root);

    return () => {
      stRef.current = null;
      root.style.height = "";
      ctx.revert();
    };
  }, []);

  /** Menüpont → a jelenet görgetési pozíciója */
  const goToScene = (index: number) => {
    const st = stRef.current;
    const scene = document.querySelectorAll<HTMLElement>(".walk-scene")[index];

    if (!st) {
      scene?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const target = st.start + (st.end - st.start) * (index / LAST) + 2;
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.7 });
    } else {
      window.scrollTo({ top: target, behavior: "smooth" });
    }
  };

  const current = SCENES[active] ?? SCENES[0];

  return (
    <section
      id="bemutato"
      ref={rootRef}
      data-motion="on"
      className="walk relative bg-ink text-paper"
      aria-label="A ház bejárása"
    >
      <div
        ref={pinRef}
        className="walk-stage sticky top-0 h-[100svh] w-full overflow-hidden"
      >
        {SCENES.map((scene, i) => (
          <article
            key={scene.id}
            ref={(el) => {
              layerRefs.current[i] = el;
            }}
            className="walk-scene absolute inset-0"
            aria-hidden={!reduced && i !== active}
          >
            {/* Kép — ezen fut a függöny-animáció */}
            <div
              data-media
              className="walk-media absolute inset-0 overflow-hidden"
              style={{ willChange: "clip-path" }}
            >
              <div data-media-img className="absolute inset-0 will-change-transform">
                <Image
                  src={scene.media.src}
                  alt={scene.media.alt}
                  fill
                  priority={i === 0}
                  sizes="100vw"
                  quality={82}
                  className="object-cover"
                  style={{ objectPosition: scene.media.focus }}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/40" />
              <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_50%,transparent_35%,rgba(20,19,15,0.45)_100%)]" />

              <span
                aria-hidden
                className="pointer-events-none absolute top-[16%] right-[7%] hidden font-serif text-[clamp(6rem,13vw,14rem)] leading-none text-paper/10 select-none lg:block"
              >
                {scene.id}
              </span>
            </div>

            {/* Feliratok */}
            <div className="walk-copy absolute inset-x-0 bottom-0">
              <div className="container-page pb-10 sm:pb-14 lg:pb-16">
                <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                  <div className="max-w-2xl">
                    <p
                      data-copy-item
                      className="label-caps mb-4 flex items-center gap-3 text-paper/60"
                    >
                      <span className="tabular-nums">
                        {String(i + 1).padStart(2, "0")} /{" "}
                        {String(SCENES.length).padStart(2, "0")}
                      </span>
                      <span className="block h-px w-10 bg-paper/30" />
                      <span>{scene.title}</span>
                    </p>
                    <h2
                      data-copy-item
                      className="text-[clamp(2rem,6vw,5rem)] leading-[0.95] tracking-[-0.03em]"
                    >
                      {scene.title}
                    </h2>
                    <p
                      data-copy-item
                      className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-paper/75 sm:mt-4 sm:text-lg"
                    >
                      {scene.caption}
                    </p>
                  </div>

                  <div
                    data-copy-item
                    className="max-w-sm border-t border-paper/20 pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
                  >
                    <p className="line-clamp-3 text-[0.8125rem] leading-relaxed text-paper/70 sm:line-clamp-none sm:text-[0.9375rem]">
                      {scene.description}
                    </p>
                    <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-3 sm:mt-5 sm:gap-x-8">
                      {scene.details.map((d) => (
                        <div key={d.label}>
                          <dt className="label-caps text-paper/45">{d.label}</dt>
                          <dd className="mt-1 font-serif text-lg leading-none">
                            {d.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}

        {/* Helyiség-választó */}
        <nav
          aria-label="Helyiségek"
          className="absolute top-1/2 right-4 z-20 -translate-y-1/2 sm:right-6 lg:right-8"
        >
          <ul className="flex flex-col items-end gap-4">
            {SCENES.map((scene, i) => (
              <li key={scene.id}>
                <button
                  type="button"
                  onClick={() => goToScene(i)}
                  aria-label={`Ugrás: ${scene.title}`}
                  aria-current={i === active}
                  className="group flex items-center gap-3"
                >
                  <span
                    className={`label-caps hidden transition-all duration-500 sm:block ${
                      i === active
                        ? "translate-x-0 text-paper opacity-100"
                        : "translate-x-2 text-paper/50 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  >
                    {scene.title}
                  </span>
                  <span
                    className={`block h-px transition-all duration-500 ${
                      i === active
                        ? "w-9 bg-paper"
                        : "w-4 bg-paper/40 group-hover:w-6 group-hover:bg-paper/80"
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Felső sor: szakasz + bejárt terület */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-ink/70 to-transparent pt-14 lg:pt-16">
          <div className="container-page flex items-center justify-between gap-4 pb-4">
            <p className="label-caps text-paper/60">A ház bejárása</p>
            <div className="flex items-center gap-6">
              <p className="label-caps text-paper/60 lg:hidden">
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(SCENES.length).padStart(2, "0")} — {current.title}
              </p>
              <p className="label-caps hidden items-baseline gap-2 text-paper/60 sm:flex">
                <span className="tabular-nums text-paper">{CUMULATIVE[active]}</span>
                <span>/ {TOTAL} m² bejárva</span>
              </p>
            </div>
          </div>
        </div>

        {/* Görgetés-mérő a színpad alján */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] bg-paper/10">
          <span
            ref={progressRef}
            className="block h-full origin-left bg-accent-soft"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        {/* Belépő tipp a legelső jeleneten */}
        {active === 0 && (
          <p className="pointer-events-none absolute inset-x-0 top-[7.2rem] z-10 text-center lg:top-[8rem]">
            <span className="label-caps text-paper/45">
              görgessen — a helyiségek egymásra úsznak
            </span>
          </p>
        )}
      </div>
    </section>
  );
}
