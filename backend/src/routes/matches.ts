import { Router } from "express";
import { REGIONAL_MAP } from "../config";
import { createRiotClient } from "../services/riotClient";

const router = Router();

// GET /api/matches/:region/:puuid?count=20
router.get("/:region/:puuid", async (req, res, next) => {
  try {
    const { region, puuid } = req.params;
    const count = Math.min(Number(req.query.count) || 20, 100);
    const host = REGIONAL_MAP[region.toLowerCase()];
    if (!host) return res.status(400).json({ error: `Invalid region: ${region}` });

    const client = createRiotClient(host);
    const { data } = await client.get(
      `/lol/match/v5/matches/by-puuid/${puuid}/ids?count=${count}`
    );
    res.json(data);
  } catch (err) {
    next(err);
  }
});

// GET /api/matches/:region/match/:matchId
router.get("/:region/match/:matchId", async (req, res, next) => {
  try {
    const { region, matchId } = req.params;
    const host = REGIONAL_MAP[region.toLowerCase()];
    if (!host) return res.status(400).json({ error: `Invalid region: ${region}` });

    const client = createRiotClient(host);
    const { data } = await client.get(
      `/lol/match/v5/matches/${matchId}`
    );
    res.json(data);
  } catch (err) {
    next(err);
  }
});

export default router;
