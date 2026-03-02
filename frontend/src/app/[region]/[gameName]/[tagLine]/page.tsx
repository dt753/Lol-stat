import { getAccount, getSummoner, getRanked, getMasteries } from "@/lib/api";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { ProfileTabs } from "@/components/profile/ProfileTabs";
import { getDDVersion } from "@/lib/ddragon";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ region: string; gameName: string; tagLine: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { gameName, tagLine, region } = await params;
  return {
    title: `${decodeURIComponent(gameName)}#${decodeURIComponent(tagLine)} — LoL Stats`,
    description: `League of Legends stats for ${decodeURIComponent(gameName)}#${decodeURIComponent(tagLine)} on ${region.toUpperCase()}`,
  };
}

async function fetchChampionMap(ddVersion: string): Promise<Record<number, string>> {
  try {
    const res = await fetch(
      `https://ddragon.leagueoflegends.com/cdn/${ddVersion}/data/en_US/champion.json`,
      { next: { revalidate: 86400 } }
    );
    const json = await res.json() as {
      data: Record<string, { key: string; name: string }>;
    };
    const map: Record<number, string> = {};
    for (const champ of Object.values(json.data)) {
      map[Number(champ.key)] = champ.name;
    }
    return map;
  } catch {
    return {};
  }
}

export default async function ProfilePage({ params }: PageProps) {
  const { region, gameName, tagLine } = await params;
  const decodedGame = decodeURIComponent(gameName);
  const decodedTag  = decodeURIComponent(tagLine);

  const [account, ddVersion] = await Promise.all([
    getAccount(region, decodedGame, decodedTag),
    getDDVersion(),
  ]);
  const summoner = await getSummoner(region, account.puuid);

  const [ranked, masteries, championMap] = await Promise.all([
    getRanked(region, account.puuid),
    getMasteries(region, account.puuid),
    fetchChampionMap(ddVersion),
  ]);

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">

        <ProfileHeader
          summoner={summoner}
          account={account}
          region={region}
          ddVersion={ddVersion}
        />

        <ProfileTabs
          region={region}
          puuid={account.puuid}
          ddVersion={ddVersion}
          ranked={ranked}
          masteries={masteries}
          idToName={championMap}
        />

      </div>
    </main>
  );
}
