import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Doroske-ház — 248 m² családi ház Győrben",
    template: "%s · Doroske-ház",
  },
  description:
    "Görgetve bejárható családi ház Győr belvárosában: 248 m², 1 240 m² telek, 6 szoba, medence. Alaprajz, energiaadatok, megtekintési időpont.",
  keywords: [
    "eladó családi ház",
    "Győr ingatlan",
    "Doroske utca",
    "új építésű ház",
    "medencés ház",
  ],
  openGraph: {
    type: "website",
    locale: "hu_HU",
    url: siteUrl,
    siteName: "Doroske-ház",
    title: "Doroske-ház — 248 m² családi ház Győrben",
    description:
      "Egy ház, hat helyiség, egy görgetés. 248 m², 1 240 m² telek, Győr belvárosában.",
    images: [{ url: "/images/hero.jpg", width: 1600, height: 900, alt: "A Doroske-ház" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Doroske-ház — 248 m² családi ház Győrben",
    description: "Egy ház, hat helyiség, egy görgetés.",
    images: ["/images/hero.jpg"],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#f4efe4",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hu">
      <body className="grain antialiased">
        <a
          href="#tartalom"
          className="label-caps sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper"
        >
          Ugrás a tartalomra
        </a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
