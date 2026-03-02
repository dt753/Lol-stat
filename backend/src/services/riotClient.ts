import axios from "axios";

export function createRiotClient(baseURL: string) {
  return axios.create({
    baseURL: `https://${baseURL}`,
    headers: {
      "X-Riot-Token": process.env.RIOT_API_KEY!,
      "Accept-Language": "en-US,en;q=0.9",
    },
    timeout: 10_000,
  });
}
