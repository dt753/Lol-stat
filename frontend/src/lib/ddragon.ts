export const DD_VERSION = "15.4.1"; // fallback only

export async function getDDVersion(): Promise<string> {
  try {
    const res = await fetch(
      "https://ddragon.leagueoflegends.com/api/versions.json",
      { next: { revalidate: 86400 } }
    );
    const versions = await res.json() as string[];
    return versions[0];
  } catch {
    return DD_VERSION;
  }
}

export function makeDDragon(version: string) {
  const base = `https://ddragon.leagueoflegends.com/cdn/${version}`;
  return {
    championIcon:    (championName: string) => `${base}/img/champion/${championName}.png`,
    profileIcon:     (iconId: number)       => `${base}/img/profileicon/${iconId}.png`,
    itemIcon:        (itemId: number)       => itemId > 0 ? `${base}/img/item/${itemId}.png` : null,
    spellIconByName: (spellName: string)    => `${base}/img/spell/${spellName}.png`,
    tierEmblem:      (tier: string)         =>
      `https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-shared-components/global/default/images/${tier.toLowerCase()}.png`,
  };
}

// Keep old export for RankedCard (tier emblem doesn't need version)
export const ddragon = makeDDragon(DD_VERSION);

// Map of summoner spell ID → name (common spells)
export const SPELL_ID_MAP: Record<number, string> = {
  1:  "SummonerBoost",
  3:  "SummonerExhaust",
  4:  "SummonerFlash",
  6:  "SummonerHaste",
  7:  "SummonerHeal",
  11: "SummonerSmite",
  12: "SummonerTeleport",
  13: "SummonerMana",
  14: "SummonerDot",
  21: "SummonerBarrier",
  32: "SummonerSnowball",
};
