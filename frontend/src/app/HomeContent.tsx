"use client";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n";
import { SearchForm } from "@/components/search/SearchForm";

export function HomeContent() {
  const { t } = useLanguage();
  return (
    <main className="min-h-screen bg-gray-950 flex flex-col items-center px-4">
      {/* Banner */}
      <div className="w-full max-w-5xl mt-6 rounded-2xl overflow-hidden">
        <Image
          src="/banner.jpg"
          alt="LoL Stats Banner"
          width={1280}
          height={480}
          className="w-full object-cover max-h-64"
          priority
          unoptimized
        />
      </div>

      {/* Search */}
      <div className="w-full max-w-md mt-12">
        <h1 className="text-4xl font-bold text-center text-white mb-2">{t.homeTitle}</h1>
        <p className="text-center text-gray-400 mb-8 text-sm">{t.homeSubtitle}</p>
        <SearchForm />
      </div>
    </main>
  );
}
