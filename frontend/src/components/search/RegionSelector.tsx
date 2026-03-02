"use client";
import { REGIONS } from "@/lib/constants";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function RegionSelector({ value, onChange }: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-600
                 focus:outline-none focus:border-blue-500 cursor-pointer"
    >
      {REGIONS.map((r) => (
        <option key={r.value} value={r.value}>
          {r.label}
        </option>
      ))}
    </select>
  );
}
