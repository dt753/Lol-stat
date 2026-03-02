import type { RiotAccount, Summoner, LeagueEntry, MatchDto, ChampionMastery } from "@/types/riot";

const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

async function fetcher<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, { next: { revalidate: 300 } });
  if (!res.ok) {
    const body = await res.json().catch(() => ({})) as { error?: string };
    throw new Error(body.error ?? `HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export const getAccount = (region: string, gameName: string, tagLine: string) =>
  fetcher<RiotAccount>(
    `/api/account/${region}/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`
  );

export const getSummoner = (region: string, puuid: string) =>
  fetcher<Summoner>(`/api/summoner/${region}/${puuid}`);

export const getRanked = (region: string, puuid: string) =>
  fetcher<LeagueEntry[]>(`/api/ranked/${region}/${puuid}`);

export const getMatchIds = (region: string, puuid: string, count = 20) =>
  fetcher<string[]>(`/api/matches/${region}/${puuid}?count=${count}`);

export const getMatch = (region: string, matchId: string) =>
  fetcher<MatchDto>(`/api/matches/${region}/match/${matchId}`);

export const getMasteries = (region: string, puuid: string, count = 10) =>
  fetcher<ChampionMastery[]>(`/api/mastery/${region}/${puuid}?count=${count}`);
