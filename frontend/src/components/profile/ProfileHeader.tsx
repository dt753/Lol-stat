import Image from "next/image";
import { makeDDragon } from "@/lib/ddragon";
import type { RiotAccount, Summoner } from "@/types/riot";

interface Props {
  account:   RiotAccount;
  summoner:  Summoner;
  region:    string;
  ddVersion: string;
}

export function ProfileHeader({ account, summoner, region, ddVersion }: Props) {
  const dd = makeDDragon(ddVersion);
  return (
    <div className="flex items-center gap-5 bg-gray-900 rounded-xl p-5 border border-gray-800">
      <div className="relative">
        <Image
          src={dd.profileIcon(summoner.profileIconId)}
          alt="Profile icon"
          width={80}
          height={80}
          className="rounded-full border-2 border-gray-600"
          unoptimized
        />
        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-gray-700
                         text-xs text-white px-2 py-0.5 rounded-full border border-gray-600">
          {summoner.summonerLevel}
        </span>
      </div>
      <div>
        <h1 className="text-2xl font-bold text-white">
          {account.gameName}
          <span className="text-gray-400 font-normal text-lg ml-1">#{account.tagLine}</span>
        </h1>
        <p className="text-gray-400 text-sm uppercase tracking-wider mt-0.5">{region.toUpperCase()}</p>
      </div>
    </div>
  );
}
