"use client";
import { kdaRatio } from "@/lib/formatters";
import { useLanguage } from "@/lib/i18n";

interface Props {
  kills:   number;
  deaths:  number;
  assists: number;
}

export function KDADisplay({ kills, deaths, assists }: Props) {
  const { t }  = useLanguage();
  const ratio  = kdaRatio(kills, deaths, assists);
  const color  =
    ratio >= 5   ? "text-yellow-400" :
    ratio >= 3   ? "text-blue-400"   :
    ratio >= 1.5 ? "text-gray-200"   :
                   "text-gray-400";

  return (
    <div className="text-center">
      <p className="text-white font-medium text-sm">
        <span className="text-green-400">{kills}</span>
        <span className="text-gray-400"> / </span>
        <span className="text-red-400">{deaths}</span>
        <span className="text-gray-400"> / </span>
        <span className="text-yellow-300">{assists}</span>
      </p>
      <p className={`text-xs mt-0.5 ${color}`}>
        {deaths === 0 ? t.perfect : ratio.toFixed(2)} {t.kda}
      </p>
    </div>
  );
}
