"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/lib/i18n";
import { RegionSelector } from "./RegionSelector";

export function SearchForm() {
  const [riotId, setRiotId] = useState("");
  const [region, setRegion] = useState("euw");
  const [error, setError]   = useState("");
  const router = useRouter();
  const { t }  = useLanguage();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const parts = riotId.trim().split("#");
    if (parts.length !== 2 || !parts[0] || !parts[1]) {
      setError(t.searchError);
      return;
    }
    const [gameName, tagLine] = parts;
    router.push(`/${region}/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <RegionSelector value={region} onChange={setRegion} />
      <input
        value={riotId}
        onChange={(e) => setRiotId(e.target.value)}
        placeholder="Faker#KR1"
        className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-600
                   focus:outline-none focus:border-indigo-500 placeholder-gray-500"
      />
      {error && <p className="text-red-400 text-sm">{error}</p>}
      <button
        type="submit"
        className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700
                   rounded-lg font-semibold transition-colors"
      >
        {t.searchButton}
      </button>
    </form>
  );
}
