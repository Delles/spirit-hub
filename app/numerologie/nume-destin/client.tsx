"use client";

import { useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { getDestinyResult } from "@/lib/numerology-results";
import { trackTelemetryEvent } from "@/lib/telemetry";
import { NumerologyForm, type NumerologyFormData } from "@/components/numerologie/numerology-form";
import { DestinyCard } from "@/components/numerologie/destiny-card";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { ErrorMessage } from "@/components/shared/error-message";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AdSlot } from "@/components/monetization/ad-slot";
import { adSlots } from "@/config/monetization";
import Link from "next/link";
import { User, Calendar, Compass, Heart, ArrowLeft } from "lucide-react";

export default function NumeDestinClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const nameParam = searchParams.get("name");

  // Derive values from URL params - reactive to URL changes (back/forward navigation, shared links)
  const name = nameParam || "";
  const result = nameParam ? getDestinyResult(nameParam) : null;
  const destinyNumber = result?.number ?? null;
  const hasSubmitted = result !== null;

  // Clean up invalid URL params (e.g., names with no letters, only numbers)
  useEffect(() => {
    if (nameParam && destinyNumber === null) {
      // Invalid name param - clean up URL without adding to history
      router.replace(pathname);
    }
  }, [nameParam, destinyNumber, router, pathname]);

  const interpretation = nameParam ? result?.interpretation ?? null : undefined;

  const handleSubmit = (data: NumerologyFormData) => {
    if (data.type === "destiny") {
      trackTelemetryEvent({
        event: "calc_complete",
        route: pathname,
        tool: "nume-destin",
      });
      // Update URL - derived values will automatically reflect the new params
      const params = new URLSearchParams(searchParams);
      params.set("name", data.name);
      router.push(`${pathname}?${params.toString()}`);
    }
  };

  // Reset function to go back to form view
  const handleReset = () => {
    // Clear URL params - derived values will automatically reset
    router.push(pathname);
  };

  // Determine if we should show results view
  const showResults = hasSubmitted && interpretation && destinyNumber !== null;

  return (
    <div className="py-8">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Show form view when no results yet */}
        {!showResults && (
          <>
            {/* Page Introduction */}
            <div className="space-y-4 text-center">
              <h1 className="text-3xl font-bold text-white">Calculator Număr Destin</h1>
              <p className="text-lg text-[#E0E0E0] leading-relaxed">
                Calculat din numele complet, Numărul Destinului oferă o perspectivă simbolică asupra
                aptitudinilor, modului de exprimare și direcțiilor tale personale.
              </p>
            </div>

            {/* Form Section */}
            <div>
              <NumerologyForm
                type="destiny"
                onSubmit={handleSubmit}
                isLoading={interpretation === undefined && hasSubmitted}
              />
            </div>

            {/* Loading State */}
            {interpretation === undefined && hasSubmitted && (
              <LoadingSpinner text="Se încarcă interpretarea..." />
            )}

            {/* Error State */}
            {interpretation === null && hasSubmitted && (
              <ErrorMessage
                title="Eroare la încărcare"
                message="Nu am putut încărca interpretarea. Te rugăm să încerci din nou."
              />
            )}
          </>
        )}

        {/* Results View - only shown after successful calculation */}
        {showResults && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
            <Link href="/numerologie" className="inline-block">
              <Button
                variant="ghost"
                className="gap-2 pl-0 hover:pl-2 transition-all text-white/70 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
                Înapoi la Numerologie
              </Button>
            </Link>

            <DestinyCard
              number={destinyNumber}
              interpretation={interpretation}
              name={name}
            />

            <AdSlot slotId={adSlots.resultInline} />

            {/* CTA Section - Explore More */}
            <Card className="p-6 space-y-6">
              {/* Calculate for Different Name */}
              <div className="text-center border-b border-white/10 pb-6">
                <p className="text-lg font-medium text-[#9F2BFF]">
                  Vrei să calculezi pentru alt nume?
                </p>
                <p className="text-sm text-[#E0E0E0] mt-2 mb-4">
                  Poți calcula Numărul Destinului pentru oricine, introducând numele complet.
                </p>
                <Button
                  variant="secondary"
                  onClick={handleReset}
                  className="gap-2"
                >
                  <User className="w-4 h-4" />
                  Calculează pentru alt nume
                </Button>
              </div>

              {/* Explore Other Calculators */}
              <div className="space-y-4">
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-white">
                    Explorează Numerologia
                  </h3>
                  <p className="text-sm text-[#E0E0E0] mt-1">
                    Alte calculatoare numerologice disponibile pe SpiritHub
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <Link href="/numerologie/calea-vietii" className="group">
                    <Card className="p-4 h-full transition-all duration-300 hover:border-[#9F2BFF]/50 hover:bg-[#9F2BFF]/5">
                      <div className="flex flex-col items-center text-center space-y-3">
                        <div className="w-12 h-12 rounded-full bg-[#9F2BFF]/10 border border-[#9F2BFF]/40 flex items-center justify-center group-hover:bg-[#9F2BFF]/20 transition-colors">
                          <Compass className="w-5 h-5 text-[#9F2BFF]" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-semibold text-white text-sm">Calea Vieții</h4>
                          <p className="text-xs text-[#E0E0E0]/70">
                            Calculat din data completă a nașterii
                          </p>
                        </div>
                        <span className="text-xs font-medium text-[#9F2BFF] flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          Calculează
                          <ArrowLeft className="w-3 h-3 rotate-180" />
                        </span>
                      </div>
                    </Card>
                  </Link>

                  <Link href="/numerologie/numar-zilnic" className="group">
                    <Card className="p-6 h-full transition-all duration-300 hover:border-[#9F2BFF]/50 hover:bg-[#9F2BFF]/5">
                      <div className="flex flex-col items-center text-center space-y-3">
                        <div className="w-12 h-12 rounded-full bg-[#9F2BFF]/10 border border-[#9F2BFF]/40 flex items-center justify-center group-hover:bg-[#9F2BFF]/20 transition-colors">
                          <Calendar className="w-5 h-5 text-[#9F2BFF]" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-semibold text-white text-sm">Numărul Zilei</h4>
                          <p className="text-xs text-[#E0E0E0]/70">
                            Interpretarea simbolică pentru data de azi
                          </p>
                        </div>
                        <span className="text-xs font-medium text-[#9F2BFF] flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          Descoperă
                          <ArrowLeft className="w-3 h-3 rotate-180" />
                        </span>
                      </div>
                    </Card>
                  </Link>

                  <Link href="/numerologie/compatibilitate" className="group">
                    <Card className="p-4 h-full transition-all duration-300 hover:border-[#9F2BFF]/50 hover:bg-[#9F2BFF]/5">
                      <div className="flex flex-col items-center text-center space-y-3">
                        <div className="w-12 h-12 rounded-full bg-[#9F2BFF]/10 border border-[#9F2BFF]/40 flex items-center justify-center group-hover:bg-[#9F2BFF]/20 transition-colors">
                          <Heart className="w-5 h-5 text-[#9F2BFF]" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-semibold text-white text-sm">Compatibilitate</h4>
                          <p className="text-xs text-[#E0E0E0]/70">
                            Compară două profiluri numerologice
                          </p>
                        </div>
                        <span className="text-xs font-medium text-[#9F2BFF] flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          Calculează
                          <ArrowLeft className="w-3 h-3 rotate-180" />
                        </span>
                      </div>
                    </Card>
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
