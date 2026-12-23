import { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, BookOpen } from "lucide-react";
import CaleaVietiiClient from "./client";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { JsonLd, generateWebApplicationJsonLd } from "@/components/shared/json-ld";
import { FAQSection } from "@/components/shared/faq-section";
import { generateFAQJsonLd } from "@/lib/faq-schema";
import { BreadcrumbSchema } from "@/components/shared/breadcrumb-schema";
import { Card } from "@/components/ui/card";
import { getLifePathReference, LIFE_PATH_NUMBERS } from "@/data/numerology-reference";

import { redirect } from "next/navigation";
import { parseISO, isValid } from "date-fns";

export const metadata: Metadata = {
  title: "Calculator Calea Vieții - Numerologie | SpiritHub.ro",
  description: "Calculează numărul Căii Vieții și descoperă scopul și direcția ta în viață. Interpretări detaliate pentru toate numerele de la 1 la 9, 11, 22 și 33.",
  openGraph: {
    title: "Calculator Calea Vieții - Numerologie | SpiritHub.ro",
    description: "Calculează numărul Căii Vieții și descoperă scopul și direcția ta în viață.",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Calculator Calea Vieții - SpiritHub.ro",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Calculator Calea Vieții - Numerologie | SpiritHub.ro",
    description: "Calculează numărul Căii Vieții și descoperă scopul și direcția ta în viață.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://www.spirithub.ro/numerologie/calea-vietii",
  },
};

// FAQ Content for Calea Vietii
const faqs = [
  {
    question: "Ce este Calea Vieții în numerologie?",
    answer: "Calea Vieții este cel mai important indicator numerologic, calculat din data nașterii. Ea dezvăluie direcția majoră a vieții tale, oportunitățile, provocările și trăsăturile principale de personalitate."
  },
  {
    question: "Cum se calculează Numărul Căii Vieții?",
    answer: "Se adună toate cifrele din data nașterii (zi, lună, an) până se obține o singură cifră (1-9), cu excepția numerelor maestre 11, 22 și 33 care nu se reduc. De exemplu, pentru 25.12.1990: 2+5 + 1+2 + 1+9+9+0 = 7 + 3 + 19 (1+9=10=1) = 7+3+1 = 11."
  },
  {
    question: "Ce înseamnă dacă am un Număr Maestru (11, 22, 33)?",
    answer: "Numerele Maestre indică un potențial spiritual ridicat și misiuni de viață speciale. Ele vin cu vibrații mai intense și provocări mai mari, cerând maturitate și conștientizare pentru a fi manifestate pozitiv."
  }
];

interface PageProps {
  searchParams: Promise<{ date?: string }>;
}

/**
 * Validation helper
 */
function isDateValid(dateStr?: string): boolean {
  if (!dateStr) return true; // Optional param
  try {
    const date = parseISO(dateStr);
    return isValid(date);
  } catch {
    return false;
  }
}

export default async function CaleaVietiiPage({ searchParams }: PageProps) {
  const { date } = await searchParams;

  // Validate date param on server
  if (date && !isDateValid(date)) {
    redirect("/numerologie/calea-vietii");
  }

  return (
    <>
      <BreadcrumbSchema items={[
        { name: "Acasă", url: "https://www.spirithub.ro" },
        { name: "Numerologie", url: "https://www.spirithub.ro/numerologie" },
        { name: "Calea Vieții" }
      ]} />
      <JsonLd data={generateFAQJsonLd(faqs)} />
      <JsonLd
        data={generateWebApplicationJsonLd({
          name: "Calculator Calea Vieții",
          description:
            "Calculează numărul Căii Vieții și descoperă scopul și direcția ta în viață. Interpretări detaliate pentru toate numerele de la 1 la 9, 11, 22 și 33.",
          url: "https://www.spirithub.ro/numerologie/calea-vietii",
        })}
      />

      <div className="flex flex-col min-h-screen">
        <Suspense fallback={<LoadingSpinner text="Se încarcă..." />}>
          <CaleaVietiiClient />
        </Suspense>

        <section
          className="container mx-auto px-4 pb-12"
          aria-labelledby="life-path-reference-directory"
        >
          <div className="mx-auto max-w-4xl space-y-8">
            <Card className="space-y-4 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2
                  id="life-path-reference-directory"
                  className="text-xl font-semibold text-white"
                >
                  Ghid complet pentru fiecare Calea Vieții (1-9, 11, 22, 33)
                </h2>
                <Link
                  href="/ghiduri/ce-este-calea-vietii-in-numerologie"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A5B4FC] hover:text-white"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Cum se calculează
                </Link>
              </div>
              <p className="text-sm leading-relaxed text-[#E0E0E0]/85">
                Calea Vieții se obține reducând separat ziua, luna și anul nașterii (cu păstrarea
                numerelor maestre 11, 22 și 33) și adunând cele trei componente. Alege numărul tău
                pentru un ghid practic cu exemplu verificat de calcul, dinamică profesională,
                relații și limite simbolice de interpretare.
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {LIFE_PATH_NUMBERS.map((num) => {
                  const ref = getLifePathReference(num);
                  return (
                    <Link
                      key={num}
                      href={`/numerologie/calea-vietii/${num}`}
                      className="group rounded-xl border border-white/10 bg-black/20 p-3.5 transition-colors hover:border-[#9F2BFF]/50 hover:bg-[#9F2BFF]/10"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-white">{num}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 text-[#A5B4FC] transition-transform group-hover:translate-x-0.5 group-hover:text-white"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1 text-xs font-medium text-[#A5B4FC] group-hover:text-white">
                        {ref.interpretation.hero.title}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </Card>

            <FAQSection faqs={faqs} />
          </div>
        </section>
      </div>
    </>
  );
}
