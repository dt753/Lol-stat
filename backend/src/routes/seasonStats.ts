import { Router } from "express";
import axios from "axios";
import { REGIONAL_MAP } from "../config";
import { createRiotClient } from "../services/riotClient";

const router = Router();

// Season 2025 (Split 1) start: January 9, 2025 00:00:00 UTC
const SEASON_START = 1736380800;

// Max IDs to fetch per queue
const MAX_PER_QUEUE = 100;

// Batch size for match detail fetches (keep low to respect dev-key limits)
const BATCH_SIZE = 5;

interface ChampionRow {
  championName: string;
  games:        number;
  wins:         number;
  kills:        number;
  deaths:       number;
  assists:      number;
  cs:           number;
  damageDealt:  number;
}

function sleep(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

type RiotClient = ReturnType<typeof createRiotClient>;

/** Fetch a URL, retrying on 429 using the Retry-After header. */
async function fetchWithRetry(client: RiotClient, url: string): Promise<unknown> {
  for (;;) {
    try {
      const { data } = await client.get(url);
      return data;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 429) {
        const after = parseInt(String(err.response.headers?.["retry-after"] ?? "10"), 10);
        await sleep((isNaN(after) ? 10 : after) * 1000);
      } else {
        throw err;
      }
    }
  }
}

async function fetchQueueIds(client: RiotClient, puuid: string, queueId: number): Promise<string[]> {
  const ids: string[] = [];
  let start = 0;
  while (ids.length < MAX_PER_QUEUE) {
    const count     = Math.min(MAX_PER_QUEUE - ids.length, 100);
    const data = await fetchWithRetry(
      client,
      `/lol/match/v5/matches/by-puuid/${puuid}/ids` +
      `?queue=${queueId}&startTime=${SEASON_START}&start=${start}&count=${count}`,
    ) as string[];
    ids.push(...data);
    if (data.length < count) break;
    start += count;
  }
  return ids;
}

function addToMap(
  map: Record<string, ChampionRow>,
  championName: string,
  win: boolean,
  kills: number, deaths: number, assists: number,
  cs: number, damageDealt: number,
) {
  const row = (map[championName] ??= {
    championName,
    games: 0, wins: 0,
    kills: 0, deaths: 0, assists: 0,
    cs: 0, damageDealt: 0,
  });
  row.games++;
  if (win) row.wins++;
  row.kills       += kills;
  row.deaths      += deaths;
  row.assists     += assists;
  row.cs          += cs;
  row.damageDealt += damageDealt;
}

// GET /api/season-stats/:region/:puuid
router.get("/:region/:puuid", async (req, res, next) => {
  try {
    const { region, puuid } = req.params;
    const host = REGIONAL_MAP[region.toLowerCase()];
    if (!host) return res.status(400).json({ error: `Invalid region: ${region}` });

    const client = createRiotClient(host);

    // Fetch ranked IDs sequentially to avoid bursting rate limit at startup
    const soloIds = await fetchQueueIds(client, puuid, 420);
    const flexIds = await fetchQueueIds(client, puuid, 440);

    const tagged = [
      ...soloIds.map((id) => ({ id, queueId: 420 })),
      ...flexIds.map((id) => ({ id, queueId: 440 })),
    ];

    const soloMap: Record<string, ChampionRow> = {};
    const flexMap: Record<string, ChampionRow> = {};

    // Process match details in small batches; each request retries on 429
    for (let i = 0; i < tagged.length; i += BATCH_SIZE) {
      const batch = tagged.slice(i, i + BATCH_SIZE);

      const results = await Promise.allSettled(
        batch.map(({ id }) => fetchWithRetry(client, `/lol/match/v5/matches/${id}`)),
      );

      results.forEach((result, idx) => {
        if (result.status !== "fulfilled") return;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const match = result.value as any;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const p = match.info.participants.find((x: any) => x.puuid === puuid);
        if (!p) return;

        const map = batch[idx].queueId === 420 ? soloMap : flexMap;
        addToMap(
          map,
          p.championName, p.win,
          p.kills, p.deaths, p.assists,
          p.totalMinionsKilled + p.neutralMinionsKilled,
          p.totalDamageDealtToChampions,
        );
      });

      // Brief pause between batches to be gentle on the rate limit
      if (i + BATCH_SIZE < tagged.length) await sleep(200);
    }

    res.json({
      solo:       Object.values(soloMap).sort((a, b) => b.games - a.games),
      flex:       Object.values(flexMap).sort((a, b) => b.games - a.games),
      totalGames: soloIds.length + flexIds.length,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
