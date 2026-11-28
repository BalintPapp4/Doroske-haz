"use client";

import { useEffect, useRef, useState } from "react";
import { ingatlan } from "@/content/ingatlan";
import { formatHuf } from "@/lib/format";
import { useScrollTo } from "@/components/SmoothScroll";

const links = [
  { href: "#bemutato", label: "Bejárás" },
  { href: "#adatok", label: "Adatok" },
  { href: "#alaprajz", label: "Alaprajz" },
  { href: "#vetel", label: "Vétel" },
  { href: "#kapcsolat", label: "Kapcsolat" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const scrollTo = useScrollTo();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const heroEnd = window.innerHeight * 0.72;

      setScrolled(y > heroEnd);

      // A fejléc felfelé görgetésnél jön vissza, lefelé elbújik —
      // így a bejárás közben teljes képernyő marad.
      const delta = y - lastY.current;
      if (Math.abs(delta) > 6) {
        if (y > heroEnd && delta > 0) setHidden(true);
        if (delta < 0) setHidden(false);
        lastY.current = y;
      }
      if (y <= heroEnd) setHidden(false);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color,color] duration-500 ease-[var(--ease-house)] ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${
        scrolled
          ? "border-b border-line/70 bg-paper/92 text-ink backdrop-blur-md"
          : "border-b border-transparent bg-transparent text-paper"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6 lg:h-20">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("#top");
          }}
          className="flex items-baseline gap-2"
        >
          <span className="font-serif text-[1.35rem] leading-none tracking-tight">
            Doroske
            <span className={scrolled ? "text-accent" : "text-accent-soft"}>.</span>
          </span>
          <span className="label-caps hidden opacity-60 sm:inline">Győr</span>
        </a>

        <nav aria-label="Fő menü" className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.href);
              }}
              className="label-caps opacity-70 transition-opacity hover:opacity-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <span className="hidden font-serif text-base tracking-tight sm:block">
            {formatHuf(ingatlan.ar)}
          </span>
          <a
            href="#kapcsolat"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#kapcsolat");
            }}
            className={`label-caps rounded-full border px-4 py-2.5 transition-colors sm:px-5 ${
              scrolled
                ? "border-ink/20 hover:border-ink hover:bg-ink hover:text-paper"
                : "border-paper/40 hover:border-paper hover:bg-paper hover:text-ink"
            }`}
          >
            Időpont
          </a>
        </div>
      </div>
    </header>
  );
}
