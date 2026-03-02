import { Request, Response, NextFunction } from "express";
import { AxiosError } from "axios";

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof AxiosError) {
    const status = err.response?.status ?? 500;
    const message =
      status === 404 ? "Summoner not found" :
      status === 429 ? "Rate limit exceeded – try again in a moment" :
      status === 403 ? "API key invalid or expired" :
      "Riot API error";
    return res.status(status).json({ error: message });
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
}
