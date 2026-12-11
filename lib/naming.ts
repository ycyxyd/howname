/**
 * Name generation facade — wraps the Zhou Yi engine.
 * Call generateNames() from UI code; it handles bazi, hexagram selection, and scoring.
 */

import { analyzeBazi } from "./zhouyi/bazi";
import { generateMappedNames, type NameWithHexagram } from "./zhouyi/name-mapping";
import { analyzeNameCharacters, type AvoidNote, type CharAnalysis } from "./zhouyi/character-db";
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
  /** 字源解析（字义 / 出处 / 避讳） */
  charAnalysis: CharAnalysis[];
  /** 避讳提醒汇总 */
  avoidNotes:   AvoidNote[];
}

export interface GenerateParams {
  surname:   string;
  gender?:   "male" | "female" | "neutral";
  birthDate?: string;   // "YYYY-MM-DD"
  birthHour?: number;   // 0-23
  keywords?: string[];
  style?:    string;
  count?:    number;
  wordCount?: number;   // requested given-name length (baby only)
  round?:    number;    // batch counter so "换一批" varies the candidate order
}

import { getNameStrokes } from "./zhouyi/strokes";

/** Map UI style preference to keywords that exist in the hexagram vocabulary. */
const STYLE_KEYWORDS: Record<string, string> = {
  classic:  "文德",
  literary: "文采",
  modern:   "创新",
  grand:    "刚健",
};

/** Parse "YYYY-MM-DD" as a local calendar date (avoids UTC/locale drift). */
function parseLocalDate(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

export async function generateNames(
  type:   NamingType,
  params: GenerateParams,
): Promise<NameResult[]> {
  // Simulate async (would be API call in production)
  await new Promise((r) => setTimeout(r, 1600 + Math.random() * 600));

  const bazi = params.birthDate
    ? analyzeBazi(parseLocalDate(params.birthDate) ?? new Date(), params.birthHour ?? 12)
    : null;

  const keywords = [...(params.keywords ?? [])];
  const styleKeyword = params.style ? STYLE_KEYWORDS[params.style] : undefined;
  if (styleKeyword && !keywords.includes(styleKeyword)) keywords.push(styleKeyword);

  const mapped = generateMappedNames(
    type,
    params.surname || "王",
    bazi,
    keywords,
    params.gender ?? "neutral",
    params.count ?? 10,
    params.wordCount,
    params.round ?? 0,
  );

  return mapped.map((m): NameResult => {
    const givenLen    = m.givenName.length;
    const surnameLen  = m.name.length - givenLen;
    const pinyinParts = m.pinyin.split(" ").filter(Boolean).slice(-givenLen);
    const chars = m.name.split("").map((c, i) => ({
      char:    c,
      pinyin:  i < surnameLen ? "—" : (pinyinParts[i - surnameLen] ?? "—"),
      strokes: getNameStrokes(c)[0],
      meaning: m.hexagram.keywords[i % m.hexagram.keywords.length] ?? "吉祥",
      wuxing:  m.hexagram.element,
    }));

    // 名字用字（不含姓氏）的字源与避讳分析
    const givenChars = chars.slice(surnameLen).map((c) => ({ char: c.char, strokes: c.strokes }));
    const { analyses: charAnalysis, avoidNotes } = analyzeNameCharacters(givenChars, bazi);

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
      charAnalysis,
      avoidNotes,
    };
  });
}
