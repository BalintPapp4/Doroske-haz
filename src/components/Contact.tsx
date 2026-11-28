"use client";

import Image from "next/image";
import { useState } from "react";
import { ingatlan } from "@/content/ingatlan";
import { closingMedia } from "@/content/media";
import Reveal from "@/components/Reveal";

/**
 * Kapcsolat + megtekintési időpont.
 *
 * Amíg nincs bekötött backend / e-mail szolgáltatás, az űrlap a látogató
 * levelezőprogramjában nyit egy előre kitöltött e-mailt. A bekötés helye:
 * docs/kepek-feltoltese.md → „Űrlap bekötése”.
 */
export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("nev") ?? "").trim();
    const phone = String(form.get("telefon") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const when = String(form.get("idopont") ?? "").trim();
    const message = String(form.get("uzenet") ?? "").trim();

    const subject = encodeURIComponent(`Megtekintési kérés — ${ingatlan.rovidCim}`);
    const body = encodeURIComponent(
      [
        `Név: ${name}`,
        `Telefon: ${phone}`,
        `E-mail: ${email}`,
        `Kívánt időpont: ${when}`,
        "",
        message,
      ].join("\n"),
    );

    window.location.href = `mailto:${ingatlan.kapcsolat.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="kapcsolat" className="relative bg-paper">
      {/* Zárókép */}
      <div className="relative h-[52svh] min-h-[22rem] w-full overflow-hidden bg-ink">
        <Image
          src={closingMedia.src}
          alt={closingMedia.alt}
          fill
          sizes="100vw"
          quality={80}
          className="object-cover opacity-90"
          style={{ objectPosition: closingMedia.focus }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-ink/30" />
        <div className="container-page absolute inset-x-0 bottom-0 pb-10">
          <p className="label-caps text-paper/60">
            {ingatlan.varos} · {ingatlan.kerulet}
          </p>
          <p className="mt-3 max-w-3xl font-serif text-[clamp(1.8rem,4.4vw,3.6rem)] leading-[1.02] text-paper">
            A legjobb rész az, amikor{" "}
            <span className="italic text-paper/80">belép a kapun.</span>
          </p>
        </div>
      </div>

      <div className="container-page py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-24">
          <div>
            <Reveal>
              <p className="label-caps text-accent">Kapcsolat</p>
              <h2 className="mt-6 text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.03]">
                Foglaljon
                <br />
                <span className="italic">időpontot.</span>
              </h2>
              <p className="mt-6 max-w-sm text-[1.0625rem] leading-relaxed text-ink-soft/80">
                {ingatlan.kapcsolat.nyilatkozat}
              </p>
            </Reveal>

            <Reveal className="mt-10" delay={0.08}>
              <dl className="space-y-5">
                <div>
                  <dt className="label-caps text-stone">Tulajdonos</dt>
                  <dd className="mt-1.5 text-[0.9375rem]">
                    {ingatlan.kapcsolat.nev} · {ingatlan.kapcsolat.szerep}
                  </dd>
                </div>
                <div>
                  <dt className="label-caps text-stone">Telefon</dt>
                  <dd className="mt-1.5">
                    <a
                      href={`tel:${ingatlan.kapcsolat.telefon.replace(/\s/g, "")}`}
                      className="font-serif text-2xl tracking-tight transition-colors hover:text-accent"
                    >
                      {ingatlan.kapcsolat.telefon}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="label-caps text-stone">E-mail</dt>
                  <dd className="mt-1.5">
                    <a
                      href={`mailto:${ingatlan.kapcsolat.email}`}
                      className="text-[0.9375rem] underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      {ingatlan.kapcsolat.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.06}>
            <form onSubmit={onSubmit} className="rounded-sm border border-line bg-paper-dim/50 p-6 sm:p-8 lg:p-10">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Név" name="nev" required autoComplete="name" />
                <Field
                  label="Telefon"
                  name="telefon"
                  type="tel"
                  autoComplete="tel"
                  required
                />
                <Field
                  label="E-mail"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="sm:col-span-2"
                />
                <Field
                  label="Kívánt időpont"
                  name="idopont"
                  placeholder="pl. jövő szombat délelőtt"
                  className="sm:col-span-2"
                />
                <label className="sm:col-span-2">
                  <span className="label-caps mb-2 block text-stone">Üzenet</span>
                  <textarea
                    name="uzenet"
                    rows={4}
                    placeholder="Kérdés vagy megjegyzés (nem kötelező)"
                    className="w-full resize-none rounded-sm border border-line bg-paper px-4 py-3 text-[0.9375rem] outline-none transition-colors placeholder:text-stone/70 focus:border-ink"
                  />
                </label>
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-[20rem] text-xs leading-relaxed text-stone">
                  A küldéssel megnyílik a levelezőprogramja egy előre kitöltött
                  e-maillel. Az adatait csak a megkeresés megválaszolására használjuk.
                </p>
                <button
                  type="submit"
                  className="label-caps shrink-0 rounded-full bg-ink px-7 py-4 text-paper transition-colors hover:bg-accent"
                >
                  Időpontot kérek
                </button>
              </div>

              <p aria-live="polite" className="mt-4 min-h-5 text-sm text-accent">
                {sent
                  ? "Köszönjük! Ha a levelezőprogram nem nyílt meg, írjon a megadott e-mail-címre."
                  : ""}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  className = "",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  className?: string;
  placeholder?: string;
}) {
  return (
    <label className={className}>
      <span className="label-caps mb-2 block text-stone">
        {label}
        {required && <span className="text-accent"> *</span>}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="w-full rounded-sm border border-line bg-paper px-4 py-3 text-[0.9375rem] outline-none transition-colors placeholder:text-stone/70 focus:border-ink"
      />
    </label>
  );
}
