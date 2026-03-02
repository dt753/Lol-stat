"use client";
import { useLanguage } from "@/lib/i18n";
import type { MatchSummary } from "@/types/app";

interface Props {
  matches: MatchSummary[];
}

export function OverallStats({ matches }: Props) {
  const { t } = useLanguage();
  if (matches.length === 0) return null;

  const n     = matches.length;
  const wins  = matches.filter((m) => m.win).length;
  const losses = n - wins;
  const winRate = Math.round((wins / n) * 100);

  const sumK = matches.reduce((s, m) => s + m.kills, 0);
  const sumD = matches.reduce((s, m) => s + m.deaths, 0);
  const sumA = matches.reduce((s, m) => s + m.assists, 0);
  const kda  = (sumD === 0 ? sumK + sumA : (sumK + sumA) / sumD).toFixed(2);
  const avgK = (sumK / n).toFixed(1);
  const avgD = (sumD / n).toFixed(1);
  const avgA = (sumA / n).toFixed(1);
  const avgCs = Math.round(matches.reduce((s, m) => s + m.cs, 0) / n);

  const wrColor =
    winRate >= 60 ? "text-emerald-400" :
    winRate >= 50 ? "text-blue-400"    :
    "text-gray-300";

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex flex-wrap gap-6 items-center">
      {/* W / L */}
      <div className="flex flex-col items-center min-w-[80px]">
        <div className="flex gap-1.5 text-sm font-semibold">
          <span className="text-emerald-400">{wins}W</span>
          <span className="text-gray-500">/</span>
          <span className="text-red-400">{losses}L</span>
        </div>
        <span className={`text-2xl font-bold mt-0.5 ${wrColor}`}>{winRate}%</span>
        <span className="text-gray-500 text-xs mt-0.5">{t.lastNGames(n)}</span>
      </div>

      <div className="w-px h-12 bg-gray-800 hidden sm:block" />

      {/* KDA */}
      <div className="flex flex-col items-center min-w-[100px]">
        <div className="text-sm text-gray-300">
          <span className="text-white font-medium">{avgK}</span>
          <span className="text-gray-500 mx-1">/</span>
          <span className="text-red-400 font-medium">{avgD}</span>
          <span className="text-gray-500 mx-1">/</span>
          <span className="text-white font-medium">{avgA}</span>
        </div>
        <span className="text-indigo-400 font-bold text-xl mt-0.5">{kda}</span>
        <span className="text-gray-500 text-xs mt-0.5">{t.avgKDA}</span>
      </div>

      <div className="w-px h-12 bg-gray-800 hidden sm:block" />

      {/* CS */}
      <div className="flex flex-col items-center min-w-[60px]">
        <span className="text-white font-bold text-xl">{avgCs}</span>
        <span className="text-gray-500 text-xs mt-0.5">{t.avgCS}</span>
      </div>
    </div>
  );
}
