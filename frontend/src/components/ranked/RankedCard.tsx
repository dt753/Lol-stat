"use client";
import Image from "next/image";
import { formatWinrate } from "@/lib/formatters";
import { TIER_COLORS } from "@/lib/constants";
import { ddragon } from "@/lib/ddragon";
import { useLanguage } from "@/lib/i18n";
import type { LeagueEntry } from "@/types/riot";

interface Props {
  entry: LeagueEntry;
}

export function RankedCard({ entry }: Props) {
  const { t }      = useLanguage();
  const tierColor  = TIER_COLORS[entry.tier] ?? "text-gray-300";
  const winrate    = formatWinrate(entry.wins, entry.losses);
  const winRatePct = entry.wins + entry.losses > 0
    ? Math.round((entry.wins / (entry.wins + entry.losses)) * 100)
    : 0;
  const total      = entry.wins + entry.losses;
  const queueLabel = entry.queueType === "RANKED_SOLO_5x5" ? t.soloLabel : t.flexLabel;

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex gap-4 items-center">
      {/* Tier emblem */}
      <div className="flex-shrink-0">
        <Image
          src={ddragon.tierEmblem(entry.tier)}
          alt={entry.tier}
          width={64}
          height={64}
          unoptimized
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
          {queueLabel}
        </p>

        <div className="flex items-baseline gap-2">
          <span className={`text-xl font-bold ${tierColor}`}>
            {entry.tier} {entry.rank}
          </span>
          <span className="text-gray-400 text-sm">{entry.leaguePoints} {t.lp}</span>
        </div>

        {/* Win rate bar */}
        <div className="mt-2 mb-1">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span className="text-emerald-400">{entry.wins}W</span>
            <span className="font-medium text-white">{winrate}</span>
            <span className="text-red-400">{entry.losses}L</span>
          </div>
          <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full"
              style={{ width: `${winRatePct}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 mt-1">
          <span className="text-gray-500 text-xs">{total} {t.gamesPlayed}</span>
          {entry.hotStreak && (
            <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-0.5 rounded-full">
              {t.hotStreak}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
