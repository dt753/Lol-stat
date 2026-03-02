"use client";
import Image from "next/image";
import { makeDDragon } from "@/lib/ddragon";
import { useLanguage } from "@/lib/i18n";
import type { ChampionStatsRow } from "@/types/app";

interface Props {
  stats:     ChampionStatsRow[];
  ddVersion: string;
}

function fmt(n: number, decimals = 1) {
  return n.toFixed(decimals);
}

function fmtDmg(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

export function ChampionStatsTable({ stats, ddVersion }: Props) {
  const { t } = useLanguage();
  const dd    = makeDDragon(ddVersion);

  if (stats.length === 0) {
    return <p className="text-gray-400 text-sm">{t.noChampData}</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="text-gray-500 text-xs border-b border-gray-800">
            <th className="pb-2 pr-4 font-medium">{t.colChampion}</th>
            <th className="pb-2 px-3 font-medium text-center">{t.colGames}</th>
            <th className="pb-2 px-3 font-medium text-center">{t.colWinRate}</th>
            <th className="pb-2 px-3 font-medium text-center">{t.colKDA}</th>
            <th className="pb-2 px-3 font-medium text-center">{t.colAvgCS}</th>
            <th className="pb-2 px-3 font-medium text-center">{t.colAvgDmg}</th>
          </tr>
        </thead>
        <tbody>
          {stats.map((row) => {
            const winRate   = Math.round((row.wins / row.games) * 100);
            const kda       = (row.deaths === 0
              ? row.kills + row.assists
              : (row.kills + row.assists) / row.deaths
            ).toFixed(2);
            const avgK = fmt(row.kills   / row.games);
            const avgD = fmt(row.deaths  / row.games);
            const avgA = fmt(row.assists / row.games);
            const avgCs  = Math.round(row.cs          / row.games);
            const avgDmg = fmtDmg(Math.round(row.damageDealt / row.games));

            const wrColor =
              winRate >= 60 ? "text-emerald-400" :
              winRate >= 50 ? "text-blue-400"    :
              "text-gray-300";

            return (
              <tr key={row.championName} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                {/* Champion */}
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-2">
                    <Image
                      src={dd.championIcon(row.championName)}
                      alt={row.championName}
                      width={32}
                      height={32}
                      className="rounded-full border border-gray-700 flex-shrink-0"
                      unoptimized
                    />
                    <span className="text-white font-medium">{row.championName}</span>
                  </div>
                </td>

                {/* Games */}
                <td className="py-3 px-3 text-center text-gray-300">{row.games}</td>

                {/* Win Rate */}
                <td className="py-3 px-3 text-center">
                  <div className="flex flex-col items-center gap-1">
                    <span className={`font-semibold ${wrColor}`}>{winRate}%</span>
                    <div className="w-16 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 rounded-full"
                        style={{ width: `${winRate}%` }}
                      />
                    </div>
                    <span className="text-gray-500 text-xs">{row.wins}W {row.games - row.wins}L</span>
                  </div>
                </td>

                {/* KDA */}
                <td className="py-3 px-3 text-center">
                  <div className="text-gray-300 text-xs">
                    <span className="text-white">{avgK}</span>
                    <span className="text-gray-500"> / </span>
                    <span className="text-red-400">{avgD}</span>
                    <span className="text-gray-500"> / </span>
                    <span className="text-white">{avgA}</span>
                  </div>
                  <div className="text-indigo-400 font-semibold text-sm mt-0.5">{kda}</div>
                </td>

                {/* Avg CS */}
                <td className="py-3 px-3 text-center text-gray-300">{avgCs}</td>

                {/* Avg Dmg */}
                <td className="py-3 px-3 text-center text-gray-300">{avgDmg}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
