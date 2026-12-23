import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DailyWidgetsClient } from "@/components/landing/daily-widgets-client";
import { MoonPhaseHeader } from "@/components/landing/moon-phase-header";
import { DateHeader } from "@/components/landing/date-header";
import { JsonLd, SPIRITHUB_ORGANIZATION } from "@/components/shared/json-ld";
import { Card } from "@/components/ui/card";
import { guides } from "@/data/guides";

export const dynamic = "force-static";

const FEATURED_TOOLS = [
  {
    href: "/numerologie/calea-vietii",
    category: "Numerologie din data nașterii",
    title: "Calea Vieții",
    description:
      "Calculează cifra de bază pornind de la ziua, luna și anul nașterii, cu păstrarea numerelor maestre 11, 22 și 33 și interpretare detaliată în limba română.",
    cta: "Calculează Calea Vieții",
  },
  {
    href: "/numerologie/an-personal",
    category: "Ciclu anual de 9 etape",
    title: "An Personal",
    description:
      "Află tema simbolică a anului calendaristic curent combinând ziua și luna nașterii cu anul ales, redus la o singură cifră de la 1 la 9.",
    cta: "Află Anul Personal",
  },
  {
    href: "/numerologie/compatibilitate",
    category: "Analiză în doi",
    title: "Compatibilitate numerologică",
    description:
      "Compară simultan Calea Vieții și Numărul Destinului pentru două persoane și citește punctele de armonie și zonele de ajustare.",
    cta: "Verifică compatibilitatea",
  },
  {
    href: "/numerologie/nume-destin",
    category: "Tabel pitagoreic românesc",
    title: "Numărul Destinului",
    description:
      "Transformă literele numelui complet, inclusiv diacriticele românești, într-o interpretare simbolică despre aptitudini și stil de exprimare.",
    cta: "Calculează din nume",
  },
] as const;

export const metadata: Metadata = {
  title: "SpiritHub.ro - Numerologie și Ghidaj Zilnic",
  description:
    "Descoperă energia zilei, calculează-ți numărul destinului și explorează compatibilitatea numerologică. Instrumente gratuite, rapide și fără cont.",
  keywords: [
    "numerologie online",
    "ghidaj zilnic",
    "energia zilei",
    "mesaj zilnic",
    "calea vieții",
    "compatibilitate numerologică",
  ],
  alternates: {
    canonical: "https://www.spirithub.ro/",
  },
  openGraph: {
    title: "SpiritHub.ro - Numerologie și Ghidaj Zilnic",
    description:
      "Instrumente gratuite de numerologie, energia zilei și ghidaj zilnic, disponibile rapid și fără cont.",
    url: "https://www.spirithub.ro/",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SpiritHub.ro - Numerologie și Ghidaj Zilnic",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SpiritHub.ro - Numerologie și Ghidaj Zilnic",
    description: "Instrumente gratuite de numerologie, energia zilei și ghidaj zilnic.",
    images: ["/og-image.jpg"],
  },
};

export default function DashboardPage() {
  // JSON-LD structured data for homepage
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "SpiritHub.ro",
    url: "https://www.spirithub.ro",
    description:
      "Platformă românească pentru numerologie și ghidaj zilnic. Descoperă energia zilei, numărul destinului și compatibilitatea numerologică.",
    inLanguage: "ro-RO",
  };

  return (
    <>
      {/* Multiple JSON-LD scripts for different schema types */}
      <JsonLd data={websiteJsonLd} />
      <JsonLd data={SPIRITHUB_ORGANIZATION} />
      <div className="flex min-h-screen flex-col text-foreground overflow-x-hidden selection:bg-[#9F2BFF] selection:text-white">

        <main className="flex-1 w-full relative">
          {/* Skip to main content link for screen readers */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            Sari la conținutul principal
          </a>

          {/* Page Hero / Header Section */}
          <div className="text-center pt-8 pb-4 space-y-2">
            <h1 className="text-[#E0E0E0] uppercase tracking-[0.2em] text-sm font-medium">
              Energia Zilei
            </h1>
            {/* Date - computed client-side to always show "today" */}
            <DateHeader />
            {/* Moon phase - computed client-side */}
            <MoonPhaseHeader />
          </div>

          <div id="main-content" className="flex flex-col items-center justify-start p-4 md:p-4 lg:p-6 max-w-[1200px] mx-auto">

            <Suspense fallback={
              <div className="w-full h-[600px] animate-pulse bg-white/5 rounded-xl" />
            }>
              <DailyWidgetsClient />
            </Suspense>

            <section className="w-full mt-10 space-y-5" aria-labelledby="home-tools-heading">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div className="space-y-1">
                  <h2 id="home-tools-heading" className="text-xl font-semibold text-white">
                    Instrumente gratuite de numerologie și ghidaj zilnic
                  </h2>
                  <p className="text-sm text-[#E0E0E0]/80">
                    Calcule deterministe în limba română, accesibile imediat în browser, fără cont și
                    fără date păstrate în profiluri personale.
                  </p>
                </div>
                <Link href="/numerologie" prefetch={false} className="text-sm font-medium text-[#A5B4FC] hover:text-white shrink-0">
                  Toate instrumentele
                </Link>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {FEATURED_TOOLS.map((tool) => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    prefetch={false}
                    className="group rounded-xl border border-white/10 bg-black/20 p-5 transition-colors hover:border-[#9F2BFF]/50 hover:bg-[#9F2BFF]/5"
                  >
                    <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-[#A5B4FC]">
                      {tool.category}
                    </p>
                    <h3 className="mb-2 text-base font-semibold text-white group-hover:text-[#A5B4FC]">
                      {tool.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#E0E0E0]/80">
                      {tool.description}
                    </p>
                    <div className="mt-4 flex items-center text-sm font-medium text-[#9F2BFF]">
                      {tool.cta}
                      <ArrowLeft
                        className="ml-2 h-4 w-4 rotate-180 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                ))}
              </div>

              <Link
                href="/bioritm"
                prefetch={false}
                className="group flex flex-col gap-3 rounded-xl border border-white/10 bg-black/20 p-5 transition-colors hover:border-[#9F2BFF]/50 hover:bg-[#9F2BFF]/5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#A5B4FC]">
                    Ritm simbolic zilnic
                  </p>
                  <h3 className="text-base font-semibold text-white group-hover:text-[#A5B4FC]">
                    Urmărește ciclurile fizic, emoțional și intelectual
                  </h3>
                  <p className="text-sm leading-relaxed text-[#E0E0E0]/80">
                    Explorează secțiunea dedicată ritmului personal pe 23, 28 și 33 de zile, zilele
                    de tranziție și temele planetare ale săptămânii.
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center text-sm font-medium text-[#9F2BFF]">
                  Deschide secțiunea
                  <ArrowLeft
                    className="ml-2 h-4 w-4 rotate-180 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </section>

            <section className="w-full mt-10">
              <div className="mb-4 flex items-center justify-between gap-4">
                <h2 className="text-xl font-semibold text-white">Ghiduri populare</h2>
                <Link href="/ghiduri" prefetch={false} className="text-sm font-medium text-[#A5B4FC] hover:text-white">
                  Toate ghidurile
                </Link>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {guides.map((guide) => (
                  <Link
                    key={guide.slug}
                    href={`/ghiduri/${guide.slug}`}
                    prefetch={false}
                    className="group rounded-lg border border-white/10 bg-black/20 p-4 transition-colors hover:border-[#9F2BFF]/50 hover:bg-[#9F2BFF]/5"
                  >
                    <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-[#A5B4FC]">
                      {guide.category}
                    </p>
                    <h3 className="mb-2 text-base font-semibold leading-snug text-white">
                      {guide.title}
                    </h3>
                    <div className="flex items-center text-sm font-medium text-[#9F2BFF]">
                      Citește
                      <ArrowLeft
                        className="ml-2 h-4 w-4 rotate-180 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            <section className="w-full mt-10 pb-8" aria-labelledby="home-methodology-heading">
              <Card className="p-6 space-y-4">
                <h2 id="home-methodology-heading" className="text-xl font-semibold text-white">
                  Cum funcționează SpiritHub.ro
                </h2>
                <div className="grid gap-4 md:grid-cols-2 text-sm leading-relaxed text-[#E0E0E0]/85">
                  <p>
                    SpiritHub.ro este un proiect editorial independent din România care reunește
                    instrumente de numerologie, teme zilnice și ghiduri scrise clar în limba română.
                    Calculele sunt deterministe: folosim tabelul pitagoreic adaptat la diacriticele
                    românești pentru nume, păstrăm numerele maestre 11, 22 și 33 la Calea Vieții și
                    Destin și aplicăm reducerea 1 la 9 pentru ciclul Anului Personal. Aceleași date
                    introduse produc mereu același rezultat, direct în browser, fără cont de
                    utilizator și fără profiluri ascunse.
                  </p>
                  <p>
                    Toate interpretările, fazele lunii și mesajele zilnice au caracter simbolic și
                    recreativ. Aceste instrumente nu au bază științifică și nu înlocuiesc sfatul
                    medical, psihologic, juridic sau financiar. Publicăm formulele complete și
                    exemplele lucrate în fiecare ghid, astfel încât să poți verifica ușor pașii de
                    calcul. Pentru detalii despre standardul editorial sau pentru a ne trimite
                    observații, poți consulta paginile{" "}
                    <Link href="/despre" prefetch={false} className="text-[#A5B4FC] underline underline-offset-4 hover:text-white">
                      Despre
                    </Link>{" "}
                    și{" "}
                    <Link href="/contact" prefetch={false} className="text-[#A5B4FC] underline underline-offset-4 hover:text-white">
                      Contact
                    </Link>
                    .
                  </p>
                </div>
              </Card>
            </section>

          </div>
        </main>

      </div>
    </>
  );
}
