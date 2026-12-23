import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Quote,
} from "lucide-react";
import { AdSlot } from "@/components/monetization/ad-slot";
import { BreadcrumbSchema } from "@/components/shared/breadcrumb-schema";
import { FAQSection } from "@/components/shared/faq-section";
import { JsonLd, type ArticleJsonLd } from "@/components/shared/json-ld";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { adSlots } from "@/config/monetization";
import {
  getAdjacentLifePathNumbers,
  getLifePathReference,
  LIFE_PATH_NUMBERS,
  parseLifePathNumber,
} from "@/data/numerology-reference";
import { generateFAQJsonLd } from "@/lib/faq-schema";

export const dynamic = "force-static";
export const dynamicParams = false;

const UPDATED_AT = "2026-12-07";

interface LifePathDetailPageProps {
  params: Promise<{ numar: string }>;
}

function renderEmphasisParagraphs(text: string) {
  return text.split(/\n\n+/).map((paragraph) => {
    const parts = paragraph.split(/(\*\*[^*]+\*\*)/g);
    return (
      <p key={paragraph} className="leading-relaxed text-[#E0E0E0]/90">
        {parts.map((part, index) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return (
              <strong key={index} className="font-semibold text-white">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <span key={index}>{part}</span>;
        })}
      </p>
    );
  });
}

export function generateStaticParams() {
  return LIFE_PATH_NUMBERS.map((num) => ({
    numar: String(num),
  }));
}

export async function generateMetadata({
  params,
}: LifePathDetailPageProps): Promise<Metadata> {
  const { numar } = await params;
  const parsed = parseLifePathNumber(numar);
  if (parsed === null) {
    return {};
  }

  const ref = getLifePathReference(parsed);
  const canonical = `https://www.spirithub.ro/numerologie/calea-vietii/${parsed}`;

  return {
    title: `${ref.seoTitle} | SpiritHub.ro`,
    description: ref.seoDescription,
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${ref.seoTitle} | SpiritHub.ro`,
      description: ref.seoDescription,
      type: "article",
      locale: "ro_RO",
      url: canonical,
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: ref.seoTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${ref.seoTitle} | SpiritHub.ro`,
      description: ref.seoDescription,
      images: ["/og-image.jpg"],
    },
  };
}

export default async function LifePathDetailPage({ params }: LifePathDetailPageProps) {
  const { numar } = await params;
  const parsed = parseLifePathNumber(numar);
  if (parsed === null) {
    notFound();
  }

  const ref = getLifePathReference(parsed);
  const adjacent = getAdjacentLifePathNumbers(parsed);
  const url = `https://www.spirithub.ro/numerologie/calea-vietii/${parsed}`;

  const articleJsonLd: ArticleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ref.seoTitle,
    description: ref.seoDescription,
    image: "https://www.spirithub.ro/og-image.jpg",
    datePublished: UPDATED_AT,
    dateModified: UPDATED_AT,
    inLanguage: "ro-RO",
    mainEntityOfPage: url,
    author: {
      "@type": "Organization",
      name: "SpiritHub.ro",
      url: "https://www.spirithub.ro",
    },
    publisher: {
      "@type": "Organization",
      name: "SpiritHub.ro",
      url: "https://www.spirithub.ro",
    },
  };

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Acasă", url: "https://www.spirithub.ro" },
          { name: "Numerologie", url: "https://www.spirithub.ro/numerologie" },
          { name: "Calea Vieții", url: "https://www.spirithub.ro/numerologie/calea-vietii" },
          { name: `Calea Vieții ${parsed}` },
        ]}
      />
      <JsonLd data={articleJsonLd} />
      <JsonLd data={generateFAQJsonLd(ref.faqs)} />

      <article className="mx-auto max-w-4xl px-4 py-10">
        <Link
          href="/numerologie/calea-vietii"
          className="mb-6 inline-flex items-center text-sm font-medium text-[#A5B4FC] hover:text-white"
        >
          <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
          Înapoi la calculatorul Calea Vieții
        </Link>

        <header className="mb-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[#9F2BFF]/40 bg-[#9F2BFF]/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#A5B4FC]">
              {ref.interpretation.hero.subtitle}
            </span>
            {ref.interpretation.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="border-white/10 bg-white/5 px-3 py-1 text-xs text-[#E0E0E0]"
              >
                {tag}
              </Badge>
            ))}
          </div>

          <h1 className="text-3xl font-bold leading-tight text-white md:text-4xl">
            Calea Vieții {parsed}: {ref.interpretation.hero.title}
          </h1>
          <p className="text-base font-medium italic text-[#A5B4FC]">
            &ldquo;{ref.interpretation.hero.headline}&rdquo;
          </p>
          <p className="text-lg leading-relaxed text-[#E0E0E0]">{ref.intro}</p>
        </header>

        <div className="mb-8 grid gap-4 md:grid-cols-5">
          <Card className="space-y-3 p-5 md:col-span-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#A5B4FC]">
              <Calculator className="h-4 w-4 text-[#9F2BFF]" aria-hidden="true" />
              Exemplu verificat de calcul ({ref.workedExample.displayDate})
            </div>
            <p className="rounded-lg border border-white/10 bg-black/30 p-3 font-mono text-xs leading-relaxed text-white sm:text-sm">
              {ref.workedExample.steps}
            </p>
            <p className="text-sm leading-relaxed text-[#E0E0E0]/85">
              {ref.workedExample.summary}
            </p>
          </Card>

          <Card className="flex flex-col justify-between space-y-4 p-5 md:col-span-2">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A5B4FC]">
                Calculator gratuit
              </p>
              <h2 className="text-lg font-semibold text-white">
                Verifică numărul tău exact
              </h2>
              <p className="text-sm leading-relaxed text-[#E0E0E0]/80">
                Introdu data nașterii și obții instant Calea Vieții cu interpretarea completă.
              </p>
            </div>
            <Link
              href="/numerologie/calea-vietii"
              className="inline-flex w-fit items-center rounded-md bg-[#9F2BFF] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#8A24E0]"
            >
              Calculează Calea Vieții
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </Card>
        </div>

        <Card className="mb-10 space-y-6 p-6">
          <div className="space-y-4 text-base">
            <h2 className="text-2xl font-semibold text-white">
              Profilul esențial al Căii Vieții {parsed}
            </h2>
            {renderEmphasisParagraphs(ref.interpretation.content.main_text)}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-5">
              <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-emerald-400">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Repere care te susțin
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[#E0E0E0]/90">
                {ref.interpretation.content.dos.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-5">
              <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-amber-400">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                Capcane de evitat
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[#E0E0E0]/90">
                {ref.interpretation.content.donts.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {ref.interpretation.content.master_note && (
            <div className="rounded-xl border border-[#A5B4FC]/25 bg-[#A5B4FC]/5 p-4 text-sm leading-relaxed text-[#E0E0E0]">
              <strong className="mr-1.5 font-semibold text-[#A5B4FC]">Notă Număr Maestru:</strong>
              {ref.interpretation.content.master_note}
            </div>
          )}

          <div className="rounded-xl border border-white/10 bg-black/25 p-5 text-center">
            <Quote className="mx-auto mb-2 h-5 w-5 text-[#9F2BFF]" aria-hidden="true" />
            <p className="font-serif text-lg italic text-white">
              &ldquo;{ref.interpretation.mantra}&rdquo;
            </p>
          </div>
        </Card>

        <div className="space-y-8">
          {ref.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-2xl font-semibold text-white">{section.heading}</h2>
              <div className="space-y-4 text-base leading-relaxed text-[#E0E0E0]/85">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <AdSlot slotId={adSlots.contentFooter} className="mt-10" />

        <div className="mt-10">
          <FAQSection faqs={ref.faqs} title={`Întrebări frecvente despre Calea Vieții ${parsed}`} />
        </div>

        <nav
          aria-label="Navigare între numerele Căii Vieții"
          className="mt-10 space-y-6"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {adjacent.previous !== null ? (
              <Link href={`/numerologie/calea-vietii/${adjacent.previous}`} className="group">
                <Card className="flex items-center justify-between p-4 transition-colors hover:border-[#9F2BFF]/50 hover:bg-[#9F2BFF]/5">
                  <div className="flex items-center gap-3">
                    <ArrowLeft className="h-4 w-4 text-[#A5B4FC] group-hover:text-white" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-[#E0E0E0]/70">Numărul anterior</p>
                      <p className="font-semibold text-white">
                        Calea Vieții {adjacent.previous}
                      </p>
                    </div>
                  </div>
                </Card>
              </Link>
            ) : (
              <div />
            )}

            {adjacent.next !== null && (
              <Link href={`/numerologie/calea-vietii/${adjacent.next}`} className="group">
                <Card className="flex items-center justify-end p-4 text-right transition-colors hover:border-[#9F2BFF]/50 hover:bg-[#9F2BFF]/5">
                  <div className="flex items-center gap-3">
                    <div>
                      <p className="text-xs text-[#E0E0E0]/70">Numărul următor</p>
                      <p className="font-semibold text-white">Calea Vieții {adjacent.next}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#A5B4FC] group-hover:text-white" aria-hidden="true" />
                  </div>
                </Card>
              </Link>
            )}
          </div>

          <Card className="space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-white">
                Toate numerele Căii Vieții (1-9, 11, 22, 33)
              </h2>
              <Link
                href="/ghiduri/ce-este-calea-vietii-in-numerologie"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A5B4FC] hover:text-white"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Ghidul complet de metodologie
              </Link>
            </div>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
              {LIFE_PATH_NUMBERS.map((item) => {
                const isCurrent = item === parsed;
                return (
                  <Link
                    key={item}
                    href={`/numerologie/calea-vietii/${item}`}
                    aria-current={isCurrent ? "page" : undefined}
                    className={
                      isCurrent
                        ? "rounded-lg border border-[#9F2BFF] bg-[#9F2BFF]/20 px-3 py-2 text-center text-sm font-bold text-white"
                        : "rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-center text-sm font-medium text-[#E0E0E0] transition-colors hover:border-[#9F2BFF]/50 hover:bg-[#9F2BFF]/10 hover:text-white"
                    }
                  >
                    {item}
                  </Link>
                );
              })}
            </div>
          </Card>
        </nav>
      </article>
    </>
  );
}
