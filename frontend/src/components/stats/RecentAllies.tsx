"use client";
import Image from "next/image";
import { makeDDragon } from "@/lib/ddragon";
import { useLanguage } from "@/lib/i18n";
import type { AllyStats } from "@/types/app";

interface Props {
  allies:    AllyStats[];
  ddVersion: string;
}

export function RecentAllies({ allies, ddVersion }: Props) {
  const { t } = useLanguage();
  const dd    = makeDDragon(ddVersion);

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-800">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
          {t.alliesTitle}
        </span>
      </div>

      <div className="px-3 py-2">
        {allies.length === 0 ? (
          <p className="text-gray-500 text-xs py-3 text-center">{t.noAllies}</p>
        ) : (
          <div className="space-y-2">
            {allies.map((ally) => {
              const winRate = ally.games > 0
                ? Math.round((ally.wins / ally.games) * 100)
                : 0;
              const wrColor =
                winRate >= 60 ? "text-emerald-400" :
                winRate >= 50 ? "text-blue-400"    :
                "text-gray-400";

              return (
                <div key={ally.puuid} className="flex items-center gap-2 py-1.5">
                  <div className="flex -space-x-1.5 flex-shrink-0">
                    {ally.champions.slice(0, 3).map((champ) => (
                      <Image
                        key={champ}
                        src={dd.championIcon(champ)}
                        alt={champ}
                        width={24}
                        height={24}
                        title={champ}
                        className="rounded-full border border-gray-800"
                        unoptimized
                      />
                    ))}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-white text-xs font-medium truncate">{ally.summonerName}</p>
                    <p className="text-gray-500 text-xs">
                      <span className={wrColor}>{winRate}%</span>
                      <span className="mx-1">·</span>
                      {ally.games} {t.gamesLabel}
                    </p>
                  </div>

                  <div className="text-right flex-shrink-0 text-xs">
                    <span className="text-emerald-400">{ally.wins}W</span>
                    <span className="text-gray-600 mx-0.5">/</span>
                    <span className="text-red-400">{ally.games - ally.wins}L</span>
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
