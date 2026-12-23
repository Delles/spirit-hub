"use client";

import { useDailyContent } from "@/components/providers/daily-content-provider";
import { OracleCard } from "@/components/oracle/oracle-card";
import { formatRomanianLongCalendarDate } from "@/lib/bucharest-calendar";

function MesajZilnicSkeleton() {
  return (
    <div className="space-y-8" aria-busy="true" aria-live="polite">
      <div className="mx-auto h-7 w-72 rounded bg-white/10 animate-pulse" />
      <div className="h-[560px] w-full rounded-xl border border-white/10 bg-black/40 animate-pulse" />
    </div>
  );
}

export function MesajZilnicClient() {
  const data = useDailyContent();

  if (!data) {
    return <MesajZilnicSkeleton />;
  }

  const formattedDate = formatRomanianLongCalendarDate(data.date);

  return (
    <div className="space-y-8">
      <p className="text-center text-lg text-[#E0E0E0] leading-relaxed">
        Reflecție simbolică pentru ziua de {formattedDate}.
      </p>
      <OracleCard oracle={data.dailyOracle} />
    </div>
  );
}
