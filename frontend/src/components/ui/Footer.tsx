"use client";
import { useLanguage } from "@/lib/i18n";

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="text-center text-gray-600 text-xs py-6 px-4 border-t border-gray-800">
      {t.footerText}{" "}
      <a
        href="https://www.riotgames.com/en/legal"
        target="_blank"
        rel="noopener noreferrer"
        className="underline hover:text-gray-400 transition-colors"
      >
        {t.footerLegal}
      </a>
    </footer>
  );
}
