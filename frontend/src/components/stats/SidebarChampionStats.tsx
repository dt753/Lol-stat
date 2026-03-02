"use client";
import { useState } from "react";
import Image from "next/image";
import { makeDDragon } from "@/lib/ddragon";
import { useLanguage } from "@/lib/i18n";
import type { MatchSummary, ChampionStatsRow } from "@/types/app";

interface Props {
  matches:   MatchSummary[];
  ddVersion: string;
}

const SOLO_ID = 420;
const FLEX_ID = 440;

function buildStats(matches: MatchSummary[], queueId: number): ChampionStatsRow[] {
  const filtered = matches.filter((m) => m.queueId === queueId);
  const map: Record<string, ChampionStatsRow> = {};
  for (const m of filtered) {
    const r = (map[m.championName] ??= {
      championName: m.championName,
      games: 0, wins: 0,
      kills: 0, deaths: 0, assists: 0,
      cs: 0, damageDealt: 0,
    });
    r.games++;
    if (m.win) r.wins++;
    r.kills   += m.kills;
    r.deaths  += m.deaths;
    r.assists += m.assists;
    r.cs      += m.cs;
    r.damageDealt += m.damageDealt;
  }
  return Object.values(map).sort((a, b) => b.games - a.games).slice(0, 5);
}

export function SidebarChampionStats({ matches, ddVersion }: Props) {
  const [queue, setQueue] = useState<"solo" | "flex">("solo");
  const { t } = useLanguage();
  const dd    = makeDDragon(ddVersion);
  const stats = buildStats(matches, queue === "solo" ? SOLO_ID : FLEX_ID);

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 pt-3 pb-0 border-b border-gray-800">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
          {t.champSectionTitle}
        </span>
        <div className="flex">
          {(["solo", "flex"] as const).map((q) => (
            <button
              key={q}
              onClick={() => setQueue(q)}
              className={`px-3 py-2 text-xs font-medium transition-colors relative
                ${queue === q ? "text-white" : "text-gray-500 hover:text-gray-300"}`}
            >
              {q === "solo" ? t.qSolo : t.qFlex}
              {queue === q && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="px-3 py-2">
        {stats.length === 0 ? (
          <p className="text-gray-500 text-xs py-3 text-center">
            {queue === "solo" ? t.noSoloMatches : t.noFlexMatches}
          </p>
        ) : (
          <div className="space-y-2">
            {stats.map((row) => {
              const winRate = Math.round((row.wins / row.games) * 100);
              const kda     = (row.deaths === 0
                ? row.kills + row.assists
                : (row.kills + row.assists) / row.deaths
              ).toFixed(2);
              const wrColor =
                winRate >= 60 ? "text-emerald-400" :
                winRate >= 50 ? "text-blue-400"    :
                "text-gray-400";

              return (
                <div key={row.championName} className="flex items-center gap-2 py-1.5">
                  <Image
                    src={dd.championIcon(row.championName)}
                    alt={row.championName}
                    width={28}
                    height={28}
                    className="rounded-full border border-gray-700 flex-shrink-0"
                    unoptimized
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-xs font-medium truncate">{row.championName}</p>
                    <p className="text-gray-500 text-xs">
                      <span className={wrColor}>{winRate}%</span>
                      <span className="mx-1">·</span>
                      {row.wins}W {row.games - row.wins}L
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-indigo-400 text-xs font-semibold">{kda}</p>
                    <p className="text-gray-500 text-xs">{t.kda}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
