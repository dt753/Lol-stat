"use client";
import { useLanguage } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex gap-0.5 bg-gray-800 rounded-lg p-0.5">
      <button
        onClick={() => setLang("en")}
        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors
          ${lang === "en"
            ? "bg-indigo-600 text-white"
            : "text-gray-400 hover:text-white"
          }`}
      >
        EN
      </button>
      <button
        onClick={() => setLang("ru")}
        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors
          ${lang === "ru"
            ? "bg-indigo-600 text-white"
            : "text-gray-400 hover:text-white"
          }`}
      >
        RU
      </button>
    </div>
  );
}
