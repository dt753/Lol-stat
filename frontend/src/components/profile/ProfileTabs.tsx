"use client";
import { useEffect, useState } from "react";
import { getMatchIds, getMatch } from "@/lib/api";
import { TabNav } from "@/components/ui/TabNav";
import { OverallStats } from "@/components/stats/OverallStats";
import { ChampionStatsTable } from "@/components/stats/ChampionStatsTable";
import { SidebarChampionStats } from "@/components/stats/SidebarChampionStats";
import { RecentAllies } from "@/components/stats/RecentAllies";
import { MasteryList } from "@/components/mastery/MasteryList";
import { RankedCard } from "@/components/ranked/RankedCard";
import { MatchCard } from "@/components/matches/MatchCard";
import { Skeleton } from "@/components/ui/Skeleton";
import { useLanguage } from "@/lib/i18n";
import type { MatchDto, LeagueEntry, ChampionMastery } from "@/types/riot";
import type { MatchSummary, ChampionStatsRow, AllyStats } from "@/types/app";

interface Props {
  region:    string;
  puuid:     string;
  ddVersion: string;
  ranked:    LeagueEntry[];
  masteries: ChampionMastery[];
  idToName:  Record<number, string>;
}

type QueueFilter = "all" | "solo" | "flex";
const QUEUE_ID: Record<"solo" | "flex", number> = { solo: 420, flex: 440 };

// ── Pure helpers ────────────────────────────────────────────

function extractSummary(match: MatchDto, puuid: string): MatchSummary {
  const p = match.info.participants.find((x) => x.puuid === puuid)!;
  const teammates = match.info.participants
    .filter((x) => x.teamId === p.teamId && x.puuid !== puuid)
    .map((x) => ({
      summonerName: x.riotIdGameName || x.summonerName || "Unknown",
      championName: x.championName,
      puuid:        x.puuid,
    }));
  const opponents = match.info.participants
    .filter((x) => x.teamId !== p.teamId)
    .map((x) => ({
      summonerName: x.riotIdGameName || x.summonerName || "Unknown",
      championName: x.championName,
      puuid:        x.puuid,
    }));
  return {
    matchId:          match.metadata.matchId,
    championName:     p.championName,
    championId:       p.championId,
    win:              p.win,
    kills:            p.kills,
    deaths:           p.deaths,
    assists:          p.assists,
    cs:               p.totalMinionsKilled + p.neutralMinionsKilled,
    duration:         match.info.gameDuration,
    gameCreation:     match.info.gameCreation,
    queueId:          match.info.queueId,
    items:            [p.item0, p.item1, p.item2, p.item3, p.item4, p.item5, p.item6],
    summoner1Id:      p.summoner1Id,
    summoner2Id:      p.summoner2Id,
    primaryPerkStyle: p.perks?.styles?.[0]?.style ?? 0,
    damageDealt:      p.totalDamageDealtToChampions,
    goldEarned:       p.goldEarned,
    teammates,
    opponents,
  };
}

function computeChampionStats(matches: MatchSummary[]): ChampionStatsRow[] {
  const map: Record<string, ChampionStatsRow> = {};
  for (const m of matches) {
    const r = (map[m.championName] ??= {
      championName: m.championName,
      games: 0, wins: 0,
      kills: 0, deaths: 0, assists: 0,
      cs: 0, damageDealt: 0,
    });
    r.games++;
    if (m.win) r.wins++;
    r.kills       += m.kills;
    r.deaths      += m.deaths;
    r.assists     += m.assists;
    r.cs          += m.cs;
    r.damageDealt += m.damageDealt;
  }
  return Object.values(map).sort((a, b) => b.games - a.games);
}

function computeAllyStats(matches: MatchSummary[]): AllyStats[] {
  const map: Record<string, {
    name:     string;
    puuid:    string;
    games:    number;
    wins:     number;
    champMap: Map<string, number>;
  }> = {};

  for (const m of matches) {
    for (const t of m.teammates) {
      const r = (map[t.puuid] ??= {
        name: t.summonerName, puuid: t.puuid,
        games: 0, wins: 0, champMap: new Map(),
      });
      r.games++;
      if (m.win) r.wins++;
      r.champMap.set(t.championName, (r.champMap.get(t.championName) ?? 0) + 1);
    }
  }

  return Object.values(map)
    .filter((a) => a.games >= 2)
    .map(({ champMap, name, ...rest }) => ({
      ...rest,
      summonerName: name,
      champions: [...champMap.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([c]) => c),
    }))
    .sort((a, b) => b.games - a.games)
    .slice(0, 5);
}

// ── Component ───────────────────────────────────────────────

export function ProfileTabs({ region, puuid, ddVersion, ranked, masteries, idToName }: Props) {
  const { t } = useLanguage();
  const [tab,         setTab]         = useState("summary");
  const [matches,     setMatches]     = useState<MatchSummary[]>([]);
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState("");
  const [queueFilter, setQueueFilter] = useState<QueueFilter>("all");

  const TABS = [
    { id: "summary",   label: t.tabSummary   },
    { id: "champions", label: t.tabChampions },
    { id: "mastery",   label: t.tabMastery   },
  ];

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const ids = await getMatchIds(region, puuid, 20);
        // Fetch in batches of 10 to stay within rate limits
        const details = [];
        for (let i = 0; i < ids.length; i += 10) {
          const batch = await Promise.all(ids.slice(i, i + 10).map((id) => getMatch(region, id)));
          details.push(...batch);
        }
        if (!cancelled) {
          setMatches(details.map((m) => extractSummary(m, puuid)));
          setLoading(false);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : t.failedLoad);
          setLoading(false);
        }
      }
    }
    load();
    return () => { cancelled = true; };
  }, [region, puuid]);

  const soloEntry = ranked.find((e) => e.queueType === "RANKED_SOLO_5x5");
  const flexEntry = ranked.find((e) => e.queueType === "RANKED_FLEX_SR");

  const filteredMatches = queueFilter === "all"
    ? matches
    : matches.filter((m) => m.queueId === QUEUE_ID[queueFilter]);

  const champStats = computeChampionStats(matches);
  const allyStats  = computeAllyStats(matches);

  const loadingSkeletons = (
    <div className="space-y-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <Skeleton key={i} className="h-20 w-full" />
      ))}
    </div>
  );

  const errorBanner = error ? (
    <p className="text-red-400 text-sm bg-red-950/30 border border-red-800/50 rounded-lg p-4">
      {error}
    </p>
  ) : null;

  return (
    <div className="space-y-4">
      <TabNav tabs={TABS} active={tab} onChange={setTab} />

      {/* ── SUMMARY ── */}
      {tab === "summary" && (
        <div className="flex flex-col lg:flex-row gap-4 items-start">

          {/* Main column: overall stats + match list */}
          <div className="flex-1 min-w-0 space-y-3">

            {/* Overall stats (responds to queue filter) */}
            {!loading && !error && <OverallStats matches={filteredMatches} />}

            {/* Queue filter pills */}
            <div className="flex gap-1.5">
              {(["all", "solo", "flex"] as QueueFilter[]).map((q) => (
                <button
                  key={q}
                  onClick={() => setQueueFilter(q)}
                  className={`px-3 py-1 text-xs rounded-full font-medium transition-colors
                    ${queueFilter === q
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-800 text-gray-400 hover:text-white"
                    }`}
                >
                  {q === "all" ? t.qAll : q === "solo" ? t.qSolo : t.qFlex}
                </button>
              ))}
            </div>

            {loading    && loadingSkeletons}
            {errorBanner}
            {!loading && !error && (
              <div className="space-y-2">
                {filteredMatches.length === 0 ? (
                  <p className="text-gray-500 text-sm py-4 text-center">
                    {t.noMatchesQueue}
                  </p>
                ) : (
                  filteredMatches.map((m) => (
                    <MatchCard key={m.matchId} match={m} ddVersion={ddVersion} />
                  ))
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-72 flex-shrink-0 space-y-3">
            {ranked.length === 0 && (
              <p className="text-gray-500 text-xs text-center py-2">{t.noRanked}</p>
            )}
            {soloEntry && <RankedCard entry={soloEntry} />}
            {flexEntry && <RankedCard entry={flexEntry} />}

            {!loading && !error && (
              <SidebarChampionStats matches={matches} ddVersion={ddVersion} />
            )}
            {loading && (
              <Skeleton className="h-40 w-full rounded-xl" />
            )}

            {!loading && !error && (
              <RecentAllies allies={allyStats} ddVersion={ddVersion} />
            )}
            {loading && (
              <Skeleton className="h-32 w-full rounded-xl" />
            )}
          </div>
        </div>
      )}

      {/* ── CHAMPIONS ── */}
      {tab === "champions" && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
            {t.champTabTitle}
          </h3>
          {loading     && loadingSkeletons}
          {errorBanner}
          {!loading && !error && (
            <ChampionStatsTable stats={champStats} ddVersion={ddVersion} />
          )}
        </div>
      )}

      {/* ── MASTERY ── */}
      {tab === "mastery" && (
        <MasteryList masteries={masteries} idToName={idToName} ddVersion={ddVersion} />
      )}
    </div>
  );
}
