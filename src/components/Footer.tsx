import { ingatlan } from "@/content/ingatlan";
import { formatHuf } from "@/lib/format";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper-dim">
      <div className="container-page py-12 lg:py-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-serif text-[clamp(2rem,4vw,3rem)] leading-none tracking-tight">
              Doroske
              <span className="text-accent">.</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-soft/70">
              {ingatlan.cim}
              <br />
              {formatHuf(ingatlan.ar)} · {ingatlan.alapterulet} m²
            </p>
          </div>

          <nav aria-label="Lábléc" className="flex flex-wrap gap-x-8 gap-y-3">
            {[
              { href: "#bemutato", label: "Bejárás" },
              { href: "#adatok", label: "Adatok" },
              { href: "#alaprajz", label: "Alaprajz" },
              { href: "#elhelyezkedes", label: "Környék" },
              { href: "#vetel", label: "Vétel" },
              { href: "#kapcsolat", label: "Kapcsolat" },
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="label-caps text-ink-soft/70 transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-stone sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Doroske-ház. Minden jog fenntartva.</p>
          <p>
            A képek a kezdeti bemutatóhoz készültek, a végleges fotók a helyszínen
            készülnek.
          </p>
        </div>
      </div>
    </footer>
  );
}
