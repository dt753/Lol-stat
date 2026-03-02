"use client";
import Image from "next/image";
import { makeDDragon, SPELL_ID_MAP } from "@/lib/ddragon";
import { formatDuration, timeAgo } from "@/lib/formatters";
import { useLanguage } from "@/lib/i18n";
import { KDADisplay } from "./KDADisplay";
import type { MatchSummary } from "@/types/app";

interface Props {
  match:     MatchSummary;
  ddVersion: string;
}

function fmtDmg(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

export function MatchCard({ match, ddVersion }: Props) {
  const { t }  = useLanguage();
  const dd     = makeDDragon(ddVersion);
  const bg     = match.win
    ? "bg-blue-950/40 border-blue-800/40"
    : "bg-red-950/40 border-red-800/40";

  const winLabel = match.win
    ? <span className="text-emerald-400 font-semibold text-sm">{t.victory}</span>
    : <span className="text-red-400 font-semibold text-sm">{t.defeat}</span>;

  const queueName  = t.queueNames[match.queueId] ?? t.queueFallback(match.queueId);
  const spell1Name = SPELL_ID_MAP[match.summoner1Id] ?? "SummonerFlash";
  const spell2Name = SPELL_ID_MAP[match.summoner2Id] ?? "SummonerFlash";

  return (
    <div className={`flex items-center gap-3 rounded-xl p-3 border ${bg}`}>
      {/* Champion icon */}
      <div className="flex-shrink-0">
        <Image
          src={dd.championIcon(match.championName)}
          alt={match.championName}
          width={48}
          height={48}
          className="rounded-full border border-gray-600"
          unoptimized
        />
      </div>

      {/* Spells */}
      <div className="flex flex-col gap-1 flex-shrink-0">
        <Image
          src={dd.spellIconByName(spell1Name)}
          alt={spell1Name}
          width={20}
          height={20}
          className="rounded"
          unoptimized
        />
        <Image
          src={dd.spellIconByName(spell2Name)}
          alt={spell2Name}
          width={20}
          height={20}
          className="rounded"
          unoptimized
        />
      </div>

      {/* Win / Queue / Time */}
      <div className="flex-shrink-0 w-[88px]">
        {winLabel}
        <p className="text-gray-400 text-xs mt-0.5">{queueName}</p>
        <p className="text-gray-500 text-xs">{timeAgo(match.gameCreation)}</p>
        <p className="text-gray-500 text-xs">{formatDuration(match.duration)}</p>
      </div>

      {/* KDA + CS + Dmg */}
      <div className="flex-shrink-0 w-[90px]">
        <KDADisplay kills={match.kills} deaths={match.deaths} assists={match.assists} />
        <p className="text-gray-400 text-xs text-center mt-1">{match.cs} {t.cs}</p>
        <p className="text-gray-500 text-xs text-center">{fmtDmg(match.damageDealt)} {t.dmg}</p>
      </div>

      {/* Items */}
      <div className="flex flex-wrap gap-1 max-w-[148px]">
        {match.items.map((itemId, i) => {
          const src = dd.itemIcon(itemId);
          return src ? (
            <Image
              key={i}
              src={src}
              alt={`Item ${itemId}`}
              width={22}
              height={22}
              className="rounded"
              unoptimized
            />
          ) : (
            <div key={i} className="w-[22px] h-[22px] bg-gray-800 rounded" />
          );
        })}
      </div>

      {/* Participants */}
      <div className="flex-shrink-0 flex flex-col gap-1.5 ml-auto pl-2 border-l border-gray-700/50">
        {/* Allies */}
        <div className="flex flex-col gap-0.5">
          {[{ championName: match.championName, summonerName: "You", puuid: "" }, ...match.teammates].map((p, i) => (
            <div key={i} className="flex items-center gap-1">
              <Image
                src={dd.championIcon(p.championName)}
                alt={p.championName}
                width={16}
                height={16}
                className="rounded flex-shrink-0"
                unoptimized
              />
              <span className={`text-[11px] truncate max-w-[72px] ${i === 0 ? "text-white font-medium" : "text-gray-400"}`}>
                {p.summonerName}
              </span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-700/60" />

        {/* Opponents */}
        <div className="flex flex-col gap-0.5">
          {match.opponents.map((p, i) => (
            <div key={i} className="flex items-center gap-1">
              <Image
                src={dd.championIcon(p.championName)}
                alt={p.championName}
                width={16}
                height={16}
                className="rounded flex-shrink-0"
                unoptimized
              />
              <span className="text-[11px] text-gray-500 truncate max-w-[72px]">
                {p.summonerName}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
