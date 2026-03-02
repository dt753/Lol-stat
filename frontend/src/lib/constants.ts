export const REGIONS = [
  { value: "euw",  label: "EUW"  },
  { value: "eune", label: "EUNE" },
  { value: "na",   label: "NA"   },
  { value: "kr",   label: "KR"   },
  { value: "jp",   label: "JP"   },
  { value: "br",   label: "BR"   },
  { value: "lan",  label: "LAN"  },
  { value: "las",  label: "LAS"  },
  { value: "oce",  label: "OCE"  },
  { value: "ru",   label: "RU"   },
] as const;

export const QUEUE_NAMES: Record<number, string> = {
  420: "Ranked Solo/Duo",
  440: "Ranked Flex",
  400: "Normal Draft",
  430: "Normal Blind",
  450: "ARAM",
  700: "Clash",
  900: "URF",
  1020: "One for All",
  1400: "Ultimate Spellbook",
};

export const TIER_ORDER = [
  "IRON", "BRONZE", "SILVER", "GOLD",
  "PLATINUM", "EMERALD", "DIAMOND",
  "MASTER", "GRANDMASTER", "CHALLENGER",
];

export const TIER_COLORS: Record<string, string> = {
  IRON:         "text-gray-400",
  BRONZE:       "text-amber-700",
  SILVER:       "text-gray-300",
  GOLD:         "text-yellow-400",
  PLATINUM:     "text-teal-400",
  EMERALD:      "text-emerald-400",
  DIAMOND:      "text-blue-400",
  MASTER:       "text-purple-400",
  GRANDMASTER:  "text-red-400",
  CHALLENGER:   "text-yellow-300",
};
