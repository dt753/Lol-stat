import { Router } from "express";
import { PLATFORM_MAP } from "../config";
import { createRiotClient } from "../services/riotClient";

const router = Router();

// GET /api/summoner/:region/:puuid
router.get("/:region/:puuid", async (req, res, next) => {
  try {
    const { region, puuid } = req.params;
    const host = PLATFORM_MAP[region.toLowerCase()];
    if (!host) return res.status(400).json({ error: `Invalid region: ${region}` });

    const client = createRiotClient(host);
    const { data } = await client.get(
      `/lol/summoner/v4/summoners/by-puuid/${puuid}`
    );
    res.json(data);
  } catch (err) {
    next(err);
  }
});

export default router;
