import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import NumarZilnicClient from "./client";
import { JsonLd } from "@/components/shared/json-ld";
import { FAQSection } from "@/components/shared/faq-section";
import { generateFAQJsonLd } from "@/lib/faq-schema";
import { BreadcrumbSchema } from "@/components/shared/breadcrumb-schema";
import { Card } from "@/components/ui/card";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Numărul Zilei - Numerologie Zilnică | SpiritHub.ro",
  description:
    "Descoperă numărul zilei de astăzi și primește îndrumări numerologice pentru ziua curentă. Fiecare zi aduce o energie nouă și perspective fresh.",
  openGraph: {
    title: "Numărul Zilei - Numerologie Zilnică | SpiritHub.ro",
    description:
      "Descoperă numărul zilei de astăzi și primește îndrumări numerologice pentru ziua curentă.",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Numărul Zilei - SpiritHub.ro",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Numărul Zilei - Numerologie Zilnică | SpiritHub.ro",
    description: "Descoperă numărul zilei de astăzi și primește îndrumări numerologice.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://www.spirithub.ro/numerologie/numar-zilnic",
  },
};

const DAILY_DIGITS = [
  { digit: "1", theme: "Inițiativă, pornirea proiectelor noi și decizii asumate clar." },
  { digit: "2", theme: "Cooperare, diplomație, răbdare și ascultare atentă în dialog." },
  { digit: "3", theme: "Exprimare clară, creativitate, conversații și prezentarea ideilor." },
  { digit: "4", theme: "Organizare, disciplină, pași practici și punerea ordinii în detalii." },
  { digit: "5", theme: "Adaptabilitate, flexibilitate, curiozitate și gestionarea schimbărilor." },
  { digit: "6", theme: "Responsabilitate, grijă față de familie și echilibru în angajamente." },
  { digit: "7", theme: "Analiză, studiu individual, liniște și clarificarea gândurilor." },
  { digit: "8", theme: "Eficiență, administrarea resurselor și obiective măsurabile." },
  { digit: "9", theme: "Finalizare, bilanț, ordine și încheierea sarcinilor restante." },
] as const;

const faqs = [
  {
    question: "Ce este Numărul Zilei?",
    answer:
      "Numărul Zilei este o cifră simbolică calculată din data calendaristică curentă. Funcționează ca temă scurtă de reflecție și organizare, de exemplu cifra 1 pentru începuturi sau cifra 9 pentru finalizarea sarcinilor restante.",
  },
  {
    question: "Cum mă ajută tema numerologică a zilei?",
    answer:
      "Tema zilei oferă o întrebare simplă de observare, nu o predicție. Într-o zi cu numărul 5 poți fi mai atent la flexibilitate și ajustări de program, iar într-o zi cu numărul 6 poți acorda prioritate responsabilităților practice și celor apropiați.",
  },
  {
    question: "Se schimbă semnificația numărului de la o zi la alta?",
    answer:
      "Semnificația de bază a fiecărei cifre de la 1 la 9 rămâne stabilă, dar contextul personal diferă. Pentru o perspectivă legată de data ta de naștere, poți combina Numărul Zilei cu Anul Personal.",
  },
];

export default function NumarZilnicPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Acasă", url: "https://www.spirithub.ro" },
          { name: "Numerologie", url: "https://www.spirithub.ro/numerologie" },
          { name: "Numărul Zilei" },
        ]}
      />
      <JsonLd data={generateFAQJsonLd(faqs)} />

      <div className="flex flex-col min-h-screen">
        <NumarZilnicClient />

        <section
          className="container mx-auto px-4 pb-8"
          aria-labelledby="daily-number-method-heading"
        >
          <Card className="mx-auto max-w-4xl space-y-6 p-6">
            <div className="space-y-2">
              <h2 id="daily-number-method-heading" className="text-xl font-semibold text-white">
                Cum se calculează Numărul Zilei și ce reprezintă cifrele 1 la 9
              </h2>
              <p className="text-sm leading-relaxed text-[#E0E0E0]/85">
                Numărul Zilei pe SpiritHub.ro este calculat determinist pentru data curentă din
                România, combinând ziua, luna și Anul Universal (anul calendaristic redus prin
                adunarea cifrelor). Dacă rezultatul intermediar sau final este 11, 22 sau 33, acesta
                este păstrat ca număr maestru; în rest, suma se reduce până la o cifră între 1 și 9.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm leading-relaxed text-[#E0E0E0]/85 space-y-1.5">
              <h3 className="text-base font-semibold text-white">Exemplu complet de calcul</h3>
              <p>
                Pentru data de 14 mai 2026: reducem mai întâi anul 2026 la Anul Universal (2 + 0 + 2
                + 6 = 10, apoi 1 + 0 = 1). Adunăm apoi ziua (14), luna (5) și Anul Universal (1),
                obținând 20. Reducem 2 + 0 și rezultatul este Numărul Zilei 2.
              </p>
            </div>

            <dl className="grid gap-3 sm:grid-cols-3">
              {DAILY_DIGITS.map((item) => (
                <div
                  key={item.digit}
                  className="rounded-xl border border-white/10 bg-black/20 p-3.5 space-y-1"
                >
                  <dt className="text-sm font-semibold text-white">Numărul {item.digit}</dt>
                  <dd className="text-xs leading-relaxed text-[#E0E0E0]/80">{item.theme}</dd>
                </div>
              ))}
            </dl>

            <p className="text-sm leading-relaxed text-[#E0E0E0]/80">
              Interpretarea are caracter simbolic și recreativ. Pentru o lectură personalizată după
              data nașterii sau pentru pași practici de utilizare zilnică, poți continua cu resursele
              de mai jos.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <Link
                href="/numerologie/an-personal"
                className="group rounded-xl border border-white/10 bg-black/20 p-4 transition-colors hover:border-[#9F2BFF]/50 hover:bg-[#9F2BFF]/5"
              >
                <h3 className="text-sm font-semibold text-white group-hover:text-[#A5B4FC]">
                  Calculator An Personal
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#E0E0E0]/75">
                  Află cifra anuală 1 la 9 calculată din ziua și luna nașterii tale.
                </p>
                <span className="mt-3 inline-flex items-center text-xs font-medium text-[#9F2BFF]">
                  Calculează Anul Personal
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>

              <Link
                href="/ghiduri/energia-zilei-cum-sa-o-folosesti"
                className="group rounded-xl border border-white/10 bg-black/20 p-4 transition-colors hover:border-[#9F2BFF]/50 hover:bg-[#9F2BFF]/5"
              >
                <h3 className="text-sm font-semibold text-white group-hover:text-[#A5B4FC]">
                  Energia zilei: cum să o folosești
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#E0E0E0]/75">
                  Vezi cum transformi temele zilnice într-o rutină simplă de reflecție.
                </p>
                <span className="mt-3 inline-flex items-center text-xs font-medium text-[#9F2BFF]">
                  Citește ghidul
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </Card>
        </section>

        <div className="container mx-auto px-4 pb-12">
          <div className="max-w-4xl mx-auto">
            <FAQSection faqs={faqs} />
          </div>
        </div>
      </div>
    </>
  );
}
