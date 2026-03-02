import type { RiotAccount, Summoner, LeagueEntry, ChampionMastery } from "./riot";

export interface PlayerProfile {
  account:  RiotAccount;
  summoner: Summoner;
  ranked:   LeagueEntry[];
  region:   string;
}

export interface Teammate {
  summonerName: string;
  championName: string;
  puuid:        string;
}

export interface AllyStats {
  summonerName: string;
  puuid:        string;
  games:        number;
  wins:         number;
  champions:    string[];
}

export interface MatchSummary {
  matchId:          string;
  championName:     string;
  championId:       number;
  win:              boolean;
  kills:            number;
  deaths:           number;
  assists:          number;
  cs:               number;
  duration:         number;
  gameCreation:     number;
  queueId:          number;
  items:            number[];
  summoner1Id:      number;
  summoner2Id:      number;
  primaryPerkStyle: number;
  damageDealt:      number;
  goldEarned:       number;
  teammates:        Teammate[];
  opponents:        Teammate[];
}

export interface ChampionStatsRow {
  championName: string;
  games:        number;
  wins:         number;
  kills:        number;
  deaths:       number;
  assists:      number;
  cs:           number;
  damageDealt:  number;
}

export interface MasteryWithName extends ChampionMastery {
  championName: string;
}

export interface RegionOption {
  value: string;
  label: string;
}
