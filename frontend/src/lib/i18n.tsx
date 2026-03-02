"use client";
import { createContext, useContext, useState, useEffect } from "react";

export type Lang = "en" | "ru";

export type T = {
  tabSummary:        string;
  tabChampions:      string;
  tabMastery:        string;
  qAll:              string;
  qSolo:             string;
  qFlex:             string;
  queueNames:        Record<number, string>;
  queueFallback:     (id: number) => string;
  victory:           string;
  defeat:            string;
  cs:                string;
  dmg:               string;
  kda:               string;
  perfect:           string;
  lastNGames:        (n: number) => string;
  avgKDA:            string;
  avgCS:             string;
  soloLabel:         string;
  flexLabel:         string;
  lp:                string;
  gamesPlayed:       string;
  hotStreak:         string;
  noRanked:          string;
  champSectionTitle: string;
  noSoloMatches:     string;
  noFlexMatches:     string;
  alliesTitle:       string;
  noAllies:          string;
  gamesLabel:        string;
  masteryTitle:      string;
  level:             string;
  pts:               string;
  chest:             string;
  champTabTitle:     string;
  noChampData:       string;
  colChampion:       string;
  colGames:          string;
  colWinRate:        string;
  colKDA:            string;
  colAvgCS:          string;
  colAvgDmg:         string;
  recentMatches:     string;
  noMatchesQueue:    string;
  failedLoad:        string;
  homeTitle:         string;
  homeSubtitle:      string;
  searchButton:      string;
  searchError:       string;
  errorTitle:        string;
  errorHint:         string;
  backToSearch:      string;
  footerText:        string;
  footerLegal:       string;
};

const en: T = {
  tabSummary:        "Summary",
  tabChampions:      "Champions",
  tabMastery:        "Mastery",
  qAll:              "All",
  qSolo:             "Solo/Duo",
  qFlex:             "Flex",
  queueNames: {
    420:  "Ranked Solo/Duo",
    440:  "Ranked Flex",
    400:  "Normal Draft",
    430:  "Normal Blind",
    450:  "ARAM",
    700:  "Clash",
    900:  "URF",
    1020: "One for All",
    1400: "Ultimate Spellbook",
    1900: "URF",
    2000: "Tutorials",
  },
  queueFallback:     (id) => `Queue ${id}`,
  victory:           "Victory",
  defeat:            "Defeat",
  cs:                "CS",
  dmg:               "dmg",
  kda:               "KDA",
  perfect:           "Perfect",
  lastNGames:        (n) => `Last ${n} games`,
  avgKDA:            "KDA",
  avgCS:             "Avg CS",
  soloLabel:         "Ranked Solo / Duo",
  flexLabel:         "Ranked Flex",
  lp:                "LP",
  gamesPlayed:       "games",
  hotStreak:         "Hot Streak 🔥",
  noRanked:          "No ranked data available.",
  champSectionTitle: "Champions",
  noSoloMatches:     "No Solo/Duo matches found",
  noFlexMatches:     "No Flex matches found",
  alliesTitle:       "Recent Allies",
  noAllies:          "No frequent allies found",
  gamesLabel:        "games",
  masteryTitle:      "Top Champions",
  level:             "Level",
  pts:               "pts",
  chest:             "Chest",
  champTabTitle:     "Champion Stats (Last 30 Games — All Queues)",
  noChampData:       "No match data yet.",
  colChampion:       "Champion",
  colGames:          "Games",
  colWinRate:        "Win Rate",
  colKDA:            "KDA",
  colAvgCS:          "Avg CS",
  colAvgDmg:         "Avg Dmg",
  recentMatches:     "Recent Matches",
  noMatchesQueue:    "No matches for this queue type",
  failedLoad:        "Failed to load matches",
  homeTitle:         "LoL Stats",
  homeSubtitle:      "Search a player by Riot ID (e.g. Faker#KR1)",
  searchButton:      "Search",
  searchError:       "Enter a valid Riot ID like: Faker#KR1",
  errorTitle:        "Something went wrong",
  errorHint:         "Make sure the Riot ID is correct and the region matches the player\u2019s account.",
  backToSearch:      "Back to Search",
  footerText:        "LoL Stats isn\u2019t endorsed by Riot Games and doesn\u2019t reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, League of Legends and all associated properties are trademarks or registered trademarks of Riot Games, Inc.",
  footerLegal:       "Riot Games Legal",
};

const ru: T = {
  tabSummary:        "Обзор",
  tabChampions:      "Чемпионы",
  tabMastery:        "Мастерство",
  qAll:              "Все",
  qSolo:             "Соло/Дуо",
  qFlex:             "Гибкая",
  queueNames: {
    420:  "Ранговая Соло/Дуо",
    440:  "Ранговая Гибкая",
    400:  "Обычная (драфт)",
    430:  "Обычная (слепая)",
    450:  "АРАМ",
    700:  "Столкновение",
    900:  "УРФ",
    1020: "Все как один",
    1400: "Книга заклинаний",
    1900: "УРФ",
    2000: "Обучение",
  },
  queueFallback:     (id) => `Очередь ${id}`,
  victory:           "Победа",
  defeat:            "Поражение",
  cs:                "КС",
  dmg:               "урон",
  kda:               "КДА",
  perfect:           "Идеал",
  lastNGames:        (n) => `Последние ${n} игр`,
  avgKDA:            "КДА",
  avgCS:             "Ср. КС",
  soloLabel:         "Ранговая Соло / Дуо",
  flexLabel:         "Ранговая Гибкая",
  lp:                "ОЧ",
  gamesPlayed:       "игр",
  hotStreak:         "Горячая серия 🔥",
  noRanked:          "Нет ранговых данных.",
  champSectionTitle: "Чемпионы",
  noSoloMatches:     "Нет матчей Соло/Дуо",
  noFlexMatches:     "Нет матчей Гибкой",
  alliesTitle:       "Недавние союзники",
  noAllies:          "Нет частых союзников",
  gamesLabel:        "игр",
  masteryTitle:      "Топ чемпионы",
  level:             "Уровень",
  pts:               "оч.",
  chest:             "Сундук",
  champTabTitle:     "Статистика чемпионов (последние 30 игр — все очереди)",
  noChampData:       "Нет данных о матчах.",
  colChampion:       "Чемпион",
  colGames:          "Игры",
  colWinRate:        "% Побед",
  colKDA:            "КДА",
  colAvgCS:          "Ср. КС",
  colAvgDmg:         "Ср. урон",
  recentMatches:     "Последние матчи",
  noMatchesQueue:    "Нет матчей для этой очереди",
  failedLoad:        "Не удалось загрузить матчи",
  homeTitle:         "LoL Статистика",
  homeSubtitle:      "Поиск игрока по Riot ID (например, Faker#KR1)",
  searchButton:      "Найти",
  searchError:       "Введите корректный Riot ID, например: Faker#KR1",
  errorTitle:        "Что-то пошло не так",
  errorHint:         "Убедитесь, что Riot ID верный и регион совпадает с аккаунтом игрока.",
  backToSearch:      "Назад к поиску",
  footerText:        "LoL Статистика не является официальным продуктом Riot Games и не отражает взгляды или мнения Riot Games или лиц, официально связанных с созданием продуктов Riot Games. Riot Games, League of Legends и все связанные свойства являются торговыми марками Riot Games, Inc.",
  footerLegal:       "Правила Riot Games",
};

export const allTranslations: Record<Lang, T> = { en, ru };

interface LangContextValue {
  lang:    Lang;
  setLang: (l: Lang) => void;
  t:       T;
}

const LangContext = createContext<LangContextValue>({
  lang: "en", setLang: () => {}, t: en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem("lol-lang") as Lang | null;
    if (saved === "en" || saved === "ru") setLangState(saved);
  }, []);

  function setLang(l: Lang) {
    setLangState(l);
    localStorage.setItem("lol-lang", l);
  }

  return (
    <LangContext.Provider value={{ lang, setLang, t: allTranslations[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLanguage(): LangContextValue {
  return useContext(LangContext);
}
