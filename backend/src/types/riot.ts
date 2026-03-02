// ---- Account API ----
export interface RiotAccount {
  puuid:    string;
  gameName: string;
  tagLine:  string;
}

// ---- Summoner API ----
export interface Summoner {
  id:            string;
  accountId:     string;
  puuid:         string;
  profileIconId: number;
  revisionDate:  number;
  summonerLevel: number;
}

// ---- Ranked API ----
export interface LeagueEntry {
  leagueId:     string;
  queueType:    "RANKED_SOLO_5x5" | "RANKED_FLEX_SR";
  tier:         string;
  rank:         string;
  summonerId:   string;
  leaguePoints: number;
  wins:         number;
  losses:       number;
  hotStreak:    boolean;
  veteran:      boolean;
  freshBlood:   boolean;
  inactive:     boolean;
  miniSeries?:  MiniSeries;
}

export interface MiniSeries {
  losses:   number;
  progress: string;
  target:   number;
  wins:     number;
}

// ---- Match API ----
export interface MatchDto {
  metadata: MatchMetadata;
  info:     MatchInfo;
}

export interface MatchMetadata {
  dataVersion:  string;
  matchId:      string;
  participants: string[];
}

export interface MatchInfo {
  gameCreation:         number;
  gameDuration:         number;
  gameEndTimestamp:     number;
  gameId:               number;
  gameMode:             string;
  gameName:             string;
  gameStartTimestamp:   number;
  gameType:             string;
  gameVersion:          string;
  mapId:                number;
  participants:         MatchParticipant[];
  platformId:           string;
  queueId:              number;
  teams:                MatchTeam[];
  tournamentCode?:      string;
}

export interface MatchParticipant {
  assists:                      number;
  championId:                   number;
  championName:                 string;
  deaths:                       number;
  goldEarned:                   number;
  item0:  number;
  item1:  number;
  item2:  number;
  item3:  number;
  item4:  number;
  item5:  number;
  item6:  number;
  kills:                        number;
  lane:                         string;
  neutralMinionsKilled:         number;
  participantId:                number;
  profileIcon:                  number;
  puuid:                        string;
  riotIdGameName:               string;
  riotIdTagline:                string;
  role:                         string;
  summonerId:                   string;
  summonerName:                 string;
  teamId:                       100 | 200;
  totalDamageDealtToChampions:  number;
  totalMinionsKilled:           number;
  visionScore:                  number;
  win:                          boolean;
  perks:                        ParticipantPerks;
  summoner1Id:                  number;
  summoner2Id:                  number;
}

export interface ParticipantPerks {
  statPerks: { defense: number; flex: number; offense: number };
  styles:    PerkStyleDto[];
}

export interface PerkStyleDto {
  description: string;
  selections:  PerkStyleSelectionDto[];
  style:       number;
}

export interface PerkStyleSelectionDto {
  perk: number;
  var1: number;
  var2: number;
  var3: number;
}

export interface MatchTeam {
  bans:       BanDto[];
  objectives: ObjectivesDto;
  teamId:     100 | 200;
  win:        boolean;
}

export interface BanDto {
  championId: number;
  pickTurn:   number;
}

export interface ObjectivesDto {
  baron:      ObjectiveDto;
  champion:   ObjectiveDto;
  dragon:     ObjectiveDto;
  horde:      ObjectiveDto;
  inhibitor:  ObjectiveDto;
  riftHerald: ObjectiveDto;
  tower:      ObjectiveDto;
}

export interface ObjectiveDto {
  first: boolean;
  kills: number;
}

// ---- Champion Mastery ----
export interface ChampionMastery {
  puuid:                           string;
  championPointsUntilNextLevel:    number;
  chestGranted:                    boolean;
  championId:                      number;
  lastPlayTime:                    number;
  championLevel:                   number;
  championPoints:                  number;
  championPointsSinceLastLevel:    number;
  tokensEarned:                    number;
}
