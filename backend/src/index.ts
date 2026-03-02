import "dotenv/config";
import express from "express";
import cors from "cors";
import { errorHandler } from "./middleware/errorHandler";
import { rateLimiter } from "./middleware/rateLimiter";
import accountRouter  from "./routes/account";
import summonerRouter from "./routes/summoner";
import rankedRouter   from "./routes/ranked";
import matchesRouter  from "./routes/matches";
import masteryRouter  from "./routes/mastery";

const app = express();

app.use(cors({ origin: process.env.ALLOWED_ORIGIN ?? "http://localhost:3000" }));
app.use(express.json());
app.use(rateLimiter);

app.use("/api/account",  accountRouter);
app.use("/api/summoner", summonerRouter);
app.use("/api/ranked",   rankedRouter);
app.use("/api/matches",  matchesRouter);
app.use("/api/mastery",  masteryRouter);

app.use(errorHandler);

const PORT = process.env.PORT ?? 4000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
