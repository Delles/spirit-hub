import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EnergiaZileiClient } from "./client";
import { BreadcrumbSchema } from "@/components/shared/breadcrumb-schema";
import { Card } from "@/components/ui/card";

// Static page - daily content computed client-side via DailyContentProvider
export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Energia Zilei - Ghid Energetic Zilnic | SpiritHub.ro",
  description:
    "Descoperă energia zilei de astăzi bazată pe tradiția planetară. Află ce teme, activități și energii favorizează ziua curentă pentru a-ți alinia acțiunile cu ritmul cosmic.",
  openGraph: {
    title: "Energia Zilei - Ghid Energetic Zilnic | SpiritHub.ro",
    description:
      "Descoperă energia zilei de astăzi și aliniază-ți acțiunile cu ritmul cosmic.",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Energia Zilei - SpiritHub.ro",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Energia Zilei - Ghid Energetic Zilnic | SpiritHub.ro",
    description: "Descoperă energia zilei de astăzi și aliniază-ți acțiunile cu ritmul cosmic.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://www.spirithub.ro/bioritm/energia-zilei",
  },
};

const PLANETARY_DAYS = [
  {
    day: "Luni",
    symbol: "Luna",
    summary:
      "Zi asociată cu sensibilitatea, intuiția și observarea reacțiilor emoționale. Este un reper bun pentru a păstra limite clare în discuții și a evita deciziile luate în grabă.",
  },
  {
    day: "Marți",
    symbol: "Marte",
    summary:
      "Zi orientată spre inițiativă, curaj și pași concreți în sarcinile amânate. Accentul simbolic cade pe mișcare, lucru aplicat și fermitate exprimată fără iritare.",
  },
  {
    day: "Miercuri",
    symbol: "Mercur",
    summary:
      "Zi dedicată comunicării, clarității mentale, învățării și organizării informațiilor. Se potrivește pentru dialog practic, verificarea detaliilor și punerea ordinii în notițe.",
  },
  {
    day: "Joi",
    symbol: "Jupiter",
    summary:
      "Zi legată de perspectivă amplă, planificare pe termen lung și deschidere spre studiu. Îndeamnă la obiective curajoase, dar ancorate în pași realiști și măsură.",
  },
  {
    day: "Vineri",
    symbol: "Venus",
    summary:
      "Zi asociată cu relațiile, diplomația, colaborarea și bucuriile simple. Favorizează conversațiile calme, gesturile de apreciere și încheierea echilibrată a săptămânii de lucru.",
  },
  {
    day: "Sâmbătă",
    symbol: "Saturn",
    summary:
      "Zi orientată spre răbdare, structură, disciplină și responsabilitate practică. Este un moment potrivit pentru administrare, ordine și consolidarea proiectelor începute.",
  },
  {
    day: "Duminică",
    symbol: "Soarele",
    summary:
      "Zi asociată cu vitalitatea, claritatea și odihna asumată. Susține încetinirea ritmului, timpul la lumină naturală și refacerea înainte de o nouă săptămână.",
  },
] as const;

export default function EnergiaZileiPage() {
  return (
    <>
      <BreadcrumbSchema items={[
        { name: "Acasă", url: "https://www.spirithub.ro" },
        { name: "Bioritm", url: "https://www.spirithub.ro/bioritm" },
        { name: "Energia Zilei" }
      ]} />
      <EnergiaZileiClient />

      <section
        className="mx-auto w-full max-w-4xl pb-8"
        aria-labelledby="planetary-days-heading"
      >
        <Card className="space-y-6 p-6">
          <div className="space-y-2">
            <h2 id="planetary-days-heading" className="text-xl font-semibold text-white">
              Cele șapte teme planetare ale săptămânii
            </h2>
            <p className="text-sm leading-relaxed text-[#E0E0E0]/85">
              Energia Zilei pe SpiritHub.ro folosește tradiția celor șapte zile planetare, combinată
              cu faza lunii calculată determinist pentru data curentă din România. Această temă este
              aceeași pentru toți cititorii într-o anumită zi a săptămânii și funcționează ca un
              reper simbolic de reflecție, nu ca o predicție.
            </p>
          </div>

          <dl className="grid gap-4 sm:grid-cols-2">
            {PLANETARY_DAYS.map((item) => (
              <div
                key={item.day}
                className="rounded-xl border border-white/10 bg-black/20 p-4 space-y-1.5"
              >
                <dt className="text-sm font-semibold text-white">
                  {item.day} ({item.symbol})
                </dt>
                <dd className="text-xs leading-relaxed text-[#E0E0E0]/80">{item.summary}</dd>
              </div>
            ))}
          </dl>

          <div className="space-y-2 border-t border-white/10 pt-4 text-sm leading-relaxed text-[#E0E0E0]/85">
            <h3 className="text-base font-semibold text-white">
              Cum se leagă tema zilei de bioritmul personal
            </h3>
            <p>
              În timp ce tema planetară descrie un cadru general de ritm pentru ziua din calendar,
              bioritmul personal urmărește trei curbe matematice calculate pornind de la data ta de
              naștere: ciclul fizic de 23 de zile, ciclul emoțional de 28 de zile și ciclul
              intelectual de 33 de zile. Citite împreună, cele două perspective oferă un exercițiu
              recreativ de organizare, fără pretenții științifice sau medicale.
            </p>
          </div>
        </Card>
      </section>

      <aside className="mx-auto w-full max-w-4xl pb-12" aria-labelledby="energia-guides-heading">
        <Card className="space-y-4 p-6">
          <div className="space-y-1">
            <h2 id="energia-guides-heading" className="text-xl font-semibold text-white">
              Ghiduri și instrumente pentru ritmul zilnic
            </h2>
            <p className="text-sm text-[#E0E0E0]/80">
              Află cum se combină energia zilei cu ciclurile personale de bioritm.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <Link
              href="/ghiduri/energia-zilei-cum-sa-o-folosesti"
              className="group rounded-xl border border-white/10 bg-black/20 p-4 transition-colors hover:border-[#9F2BFF]/50 hover:bg-[#9F2BFF]/5"
            >
              <h3 className="text-sm font-semibold text-white group-hover:text-[#A5B4FC]">
                Energia zilei: cum să o folosești
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#E0E0E0]/75">
                Pași simpli pentru dimineață și seară, fără interpretări forțate.
              </p>
              <span className="mt-3 inline-flex items-center text-xs font-medium text-[#9F2BFF]">
                Citește ghidul
                <ArrowLeft className="ml-1.5 h-3.5 w-3.5 rotate-180" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/ghiduri/ce-este-bioritmul"
              className="group rounded-xl border border-white/10 bg-black/20 p-4 transition-colors hover:border-[#9F2BFF]/50 hover:bg-[#9F2BFF]/5"
            >
              <h3 className="text-sm font-semibold text-white group-hover:text-[#A5B4FC]">
                Ce este bioritmul?
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#E0E0E0]/75">
                Vezi cum sunt calculate curbele fizică, emoțională și intelectuală.
              </p>
              <span className="mt-3 inline-flex items-center text-xs font-medium text-[#9F2BFF]">
                Citește ghidul
                <ArrowLeft className="ml-1.5 h-3.5 w-3.5 rotate-180" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/bioritm"
              className="group rounded-xl border border-white/10 bg-black/20 p-4 transition-colors hover:border-[#9F2BFF]/50 hover:bg-[#9F2BFF]/5"
            >
              <h3 className="text-sm font-semibold text-white group-hover:text-[#A5B4FC]">
                Calculator bioritm personal
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#E0E0E0]/75">
                Calculează ciclurile tale pentru azi și următoarele 7 zile.
              </p>
              <span className="mt-3 inline-flex items-center text-xs font-medium text-[#9F2BFF]">
                Deschide calculatorul
                <ArrowLeft className="ml-1.5 h-3.5 w-3.5 rotate-180" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </Card>
      </aside>
    </>
  );
}
