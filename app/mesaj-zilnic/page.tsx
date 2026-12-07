import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getDailyContent } from "@/lib/daily-content";
import { formatRomanianLongCalendarDate } from "@/lib/bucharest-calendar";
import { MainLayout } from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { OracleCard } from "@/components/oracle/oracle-card";
import { BreadcrumbSchema } from "@/components/shared/breadcrumb-schema";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mesaj Spiritual Zilnic - Reflecție și Claritate | SpiritHub.ro",
  description:
    "Citește mesajul zilnic de reflecție simbolică pe SpiritHub.ro. Un gând scurt pentru claritate și echilibru, actualizat zilnic fără cont.",
  openGraph: {
    title: "Mesaj Spiritual Zilnic | SpiritHub.ro",
    description: "Un mesaj scurt de reflecție simbolică și inspirație pentru ziua de astăzi.",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mesaj Spiritual Zilnic - SpiritHub.ro",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mesaj Spiritual Zilnic | SpiritHub.ro",
    description: "Un mesaj scurt de reflecție simbolică și inspirație pentru ziua de astăzi.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://www.spirithub.ro/mesaj-zilnic",
  },
};

const REFLECTION_STEPS = [
  {
    step: "1. Dimineața: alege o singură intenție",
    detail:
      "Citește mesajul o singură dată, fără să cauți sensuri ascunse. Reformulează ideea principală într-o acțiune simplă pentru programul tău obișnuit, cum ar fi să asculți fără grabă într-o ședință sau să închei o sarcină amânată.",
  },
  {
    step: "2. Pe parcursul zilei: observă reacțiile automate",
    detail:
      "Când apare o pauză naturală între activități, verifică dacă tema zilei se leagă de modul în care gestionezi oboseala, prioritățile sau conversațiile cu cei din jur. Scopul este atenția calmă, nu autocritica.",
  },
  {
    step: "3. Seara: fă un bilanț de două minute",
    detail:
      "Notează mental sau pe hârtie un singur detaliu care a funcționat bine astăzi și un lucru pe care îl lași pentru mâine. Încheierea clară a zilei reduce aglomerația mentală înainte de odihnă.",
  },
] as const;

const RELATED_DAILY_LINKS = [
  {
    href: "/numerologie/numar-zilnic",
    title: "Numărul Zilei",
    description: "Vezi cifra numerologică a datei de azi și formula de reducere folosită.",
  },
  {
    href: "/bioritm/energia-zilei",
    title: "Energia Zilei",
    description: "Descoperă tema planetară a zilei săptămânii și faza lunii.",
  },
  {
    href: "/ghiduri/energia-zilei-cum-sa-o-folosesti",
    title: "Ghid: cum folosești energia zilei",
    description: "Pași practici pentru dimineață și seară, fără interpretări forțate.",
  },
] as const;

export default function OraclePage() {
  const content = getDailyContent();
  const oracle = content.dailyOracle;
  const formattedDate = formatRomanianLongCalendarDate(content.date);

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Acasă", url: "https://www.spirithub.ro" },
          { name: "Mesajul Universului" },
        ]}
      />
      <MainLayout>
        <div className="py-4 sm:py-6">
          <div className="mx-auto max-w-4xl space-y-8">
            <div className="flex justify-start">
              <Link href="/" className="inline-block">
                <Button
                  variant="ghost"
                  className="gap-2 pl-0 hover:pl-2 transition-all text-white/70 hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Înapoi la Dashboard
                </Button>
              </Link>
            </div>

            <div className="space-y-4 text-center">
              <h1 className="text-3xl font-bold text-white">Mesajul Universului</h1>
              <p className="text-lg text-[#E0E0E0] leading-relaxed">
                Reflecție simbolică pentru ziua de {formattedDate}.
              </p>
            </div>

            <OracleCard oracle={oracle} />

            <div className="text-center py-2">
              <p className="text-sm text-[#E0E0E0]/70">
                Revino mâine pentru un nou mesaj. Textul se actualizează automat după calendarul
                României, fără cont și fără colectare de date personale.
              </p>
            </div>

            <section aria-labelledby="daily-reflection-heading">
              <Card className="p-6 space-y-6">
                <div className="space-y-2">
                  <h2 id="daily-reflection-heading" className="text-xl font-semibold text-white">
                    Cum folosești mesajul zilnic ca exercițiu de reflecție
                  </h2>
                  <p className="text-sm leading-relaxed text-[#E0E0E0]/85">
                    Fiecare dată calendaristică primește determinist un text scurt din colecția
                    editorială SpiritHub.ro. Valoarea mesajului nu stă în ideea că ar anticipa
                    evenimente viitoare, ci în pauza de câteva minute pe care o creează pentru a-ți
                    observa ritmul și prioritățile reale.
                  </p>
                </div>

                <ol className="grid gap-4 sm:grid-cols-3">
                  {REFLECTION_STEPS.map((item) => (
                    <li
                      key={item.step}
                      className="rounded-xl border border-white/10 bg-black/20 p-4 space-y-2"
                    >
                      <h3 className="text-sm font-semibold text-white">{item.step}</h3>
                      <p className="text-xs leading-relaxed text-[#E0E0E0]/80">{item.detail}</p>
                    </li>
                  ))}
                </ol>

                <div className="space-y-2 border-t border-white/10 pt-4 text-sm leading-relaxed text-[#E0E0E0]/85">
                  <h3 className="text-base font-semibold text-white">Limită simbolică clară</h3>
                  <p>
                    Mesajul zilnic are scop exclusiv simbolic și recreativ. Fiecare text este redactat
                    original în limba română, într-un ton echilibrat, și se asociază determinist cu
                    data calendaristică curentă pentru toți vizitatorii. Nu oferă predicții, nu
                    depinde de profiluri personale și nu înlocuiește consilierea psihologică,
                    medicală, juridică sau financiară. Pentru situații dificile ori decizii
                    importante, bazează-te întotdeauna pe informații verificate și pe sprijinul unui
                    specialist.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3 pt-2">
                  {RELATED_DAILY_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group rounded-xl border border-white/10 bg-black/20 p-4 transition-colors hover:border-[#9F2BFF]/50 hover:bg-[#9F2BFF]/5"
                    >
                      <h3 className="text-sm font-semibold text-white group-hover:text-[#A5B4FC]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#E0E0E0]/75">
                        {item.description}
                      </p>
                      <span className="mt-3 inline-flex items-center text-xs font-medium text-[#9F2BFF]">
                        Deschide
                        <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </Card>
            </section>
          </div>
        </div>
      </MainLayout>
    </>
  );
}
