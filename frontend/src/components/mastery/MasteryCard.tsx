"use client";
import Image from "next/image";
import { makeDDragon } from "@/lib/ddragon";
import { formatMasteryPoints } from "@/lib/formatters";
import { useLanguage } from "@/lib/i18n";
import type { ChampionMastery } from "@/types/riot";

interface Props {
  mastery:      ChampionMastery;
  championName: string;
  ddVersion:    string;
}

export function MasteryCard({ mastery, championName, ddVersion }: Props) {
  const { t } = useLanguage();
  const dd    = makeDDragon(ddVersion);
  return (
    <div className="flex items-center gap-3 bg-gray-900 rounded-xl p-3 border border-gray-800">
      <Image
        src={dd.championIcon(championName)}
        alt={championName}
        width={48}
        height={48}
        className="rounded-full border border-gray-600 flex-shrink-0"
        unoptimized
      />
      <div className="flex-1 min-w-0">
        <p className="text-white font-medium text-sm truncate">{championName}</p>
        <p className="text-gray-400 text-xs">
          {t.level} {mastery.championLevel} · {formatMasteryPoints(mastery.championPoints)} {t.pts}
        </p>
      </div>
      {mastery.chestGranted && (
        <span className="text-xs text-yellow-400 bg-yellow-400/10 px-2 py-0.5 rounded-full flex-shrink-0">
          {t.chest}
        </span>
      )}
    </div>
  );
}
