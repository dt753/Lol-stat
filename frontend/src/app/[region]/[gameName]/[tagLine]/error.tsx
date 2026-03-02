"use client";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

interface Props {
  error: Error;
}

export default function ProfileError({ error }: Props) {
  const { t } = useLanguage();
  return (
    <main className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center space-y-4">
        <h1 className="text-2xl font-bold text-white">{t.errorTitle}</h1>
        <p className="text-red-400 bg-red-950/30 border border-red-800/50 rounded-lg px-4 py-3 text-sm">
          {error.message}
        </p>
        <p className="text-gray-400 text-sm">{t.errorHint}</p>
        <Link
          href="/"
          className="inline-block mt-2 px-6 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg
                     text-white font-medium transition-colors"
        >
          {t.backToSearch}
        </Link>
      </div>
    </main>
  );
}
