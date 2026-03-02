import { Router } from "express";
import { REGIONAL_MAP } from "../config";
import { createRiotClient } from "../services/riotClient";

const router = Router();

// GET /api/account/:region/:gameName/:tagLine
router.get("/:region/:gameName/:tagLine", async (req, res, next) => {
  try {
    const { region, gameName, tagLine } = req.params;
    const host = REGIONAL_MAP[region.toLowerCase()];
    if (!host) return res.status(400).json({ error: `Invalid region: ${region}` });

    const client = createRiotClient(host);
    const { data } = await client.get(
      `/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`
    );
    res.json(data);
  } catch (err) {
    next(err);
  }
});

export default router;
