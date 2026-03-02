import { Router } from "express";
import { PLATFORM_MAP } from "../config";
import { createRiotClient } from "../services/riotClient";

const router = Router();

// GET /api/mastery/:region/:puuid?count=10
router.get("/:region/:puuid", async (req, res, next) => {
  try {
    const { region, puuid } = req.params;
    const count = Math.min(Number(req.query.count) || 10, 20);
    const host = PLATFORM_MAP[region.toLowerCase()];
    if (!host) return res.status(400).json({ error: `Invalid region: ${region}` });

    const client = createRiotClient(host);
    const { data } = await client.get(
      `/lol/champion-mastery/v4/champion-masteries/by-puuid/${puuid}/top?count=${count}`
    );
    res.json(data);
  } catch (err) {
    next(err);
  }
});

export default router;
