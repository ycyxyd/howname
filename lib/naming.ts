/**
 * Name generation facade — wraps the Zhou Yi engine.
 * Call generateNames() from UI code; it handles bazi, hexagram selection, and scoring.
 */

import { analyzeBazi } from "./zhouyi/bazi";
import { generateMappedNames, type NameWithHexagram } from "./zhouyi/name-mapping";
import type { HexagramData } from "./zhouyi/hexagrams-data";
import type { ScoreBreakdown } from "./zhouyi/scoring";

export type NamingType = "baby" | "company" | "shop" | "website" | "test";

export interface CharacterDetail {
  char:    string;
  pinyin:  string;
  strokes: number;
  meaning: string;
  wuxing:  "金" | "木" | "水" | "火" | "土";
}

export interface NameResult {
  id:           string;
  name:         string;
  pinyin:       string;
  score:        number;
  breakdown:    ScoreBreakdown[];
  brief:        string;
  hexagram:     HexagramData;
  wuxing:       string;
  strokes:      number[];
  poetry:       string;
  poetrySource: string;
  meaning:      string;
  auspicious:   string;
  characters:   CharacterDetail[];
}

export interface GenerateParams {
  surname:   string;
  gender?:   "male" | "female" | "neutral";
  birthDate?: string;   // "YYYY-MM-DD"
  birthHour?: number;   // 0-23
  keywords?: string[];
  style?:    string;
  count?:    number;
}

import { getNameStrokes } from "./zhouyi/strokes";

export async function generateNames(
  type:   NamingType,
  params: GenerateParams,
): Promise<NameResult[]> {
  // Simulate async (would be API call in production)
  await new Promise((r) => setTimeout(r, 1600 + Math.random() * 600));

  const bazi = params.birthDate
    ? analyzeBazi(new Date(params.birthDate), params.birthHour)
    : null;

  const mapped = generateMappedNames(
    type,
    params.surname || "王",
    bazi,
    params.keywords ?? [],
    params.gender ?? "neutral",
    params.count ?? 10,
  );

  return mapped.map((m): NameResult => {
    const chars = m.name.split("").map((c, i) => ({
      char:    c,
      pinyin:  "—",
      strokes: getNameStrokes(c)[0],
      meaning: m.hexagram.keywords[i % m.hexagram.keywords.length] ?? "吉祥",
      wuxing:  m.hexagram.element,
    }));

    return {
      id:           m.id,
      name:         m.name,
      pinyin:       m.pinyin,
      score:        m.score,
      breakdown:    m.scoreDetail.breakdown,
      brief:        `${m.hexagram.name}卦 · ${m.hexagram.fortune} · ${m.hexagram.keywords.slice(0,2).join("、")}`,
      hexagram:     m.hexagram,
      wuxing:       m.wuxing,
      strokes:      chars.map((c) => c.strokes),
      poetry:       m.poetry,
      poetrySource: m.poetrySource,
      meaning:      m.meaning,
      auspicious:   m.auspicious,
      characters:   chars,
    };
  });
}
