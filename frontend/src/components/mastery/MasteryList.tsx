"use client";
import { useLanguage } from "@/lib/i18n";
import { MasteryCard } from "./MasteryCard";
import type { ChampionMastery } from "@/types/riot";

interface Props {
  masteries: ChampionMastery[];
  idToName:  Record<number, string>;
  ddVersion: string;
}

export function MasteryList({ masteries, idToName, ddVersion }: Props) {
  const { t } = useLanguage();
  if (masteries.length === 0) return null;

  return (
    <section>
      <h2 className="text-lg font-semibold text-white mb-3">{t.masteryTitle}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {masteries.map((m) => {
          const name = idToName[m.championId] ?? `Champion ${m.championId}`;
          return (
            <MasteryCard key={m.championId} mastery={m} championName={name} ddVersion={ddVersion} />
          );
        })}
      </div>
    </section>
  );
}
