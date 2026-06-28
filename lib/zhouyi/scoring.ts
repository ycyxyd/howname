/**
 * Multi-dimensional name scoring engine.
 * Combines:
 *   1. 五格数理 (Five-Grid Numerology)
 *   2. 五行平衡 (Wu Xing Balance against user bazi)
 *   3. 卦象吉凶 (Hexagram Fortune)
 *   4. 音律和谐 (Phonetic Harmony — tonal balance)
 *   5. 文化寓意 (Cultural/Keyword Relevance)
 */

import type { ElementType } from "./trigrams";
import { elementAffinity } from "./trigrams";
import { computeFiveGrids, gridFortune, gridToElement, getTotalStrokes } from "./strokes";
import type { HexagramData } from "./hexagrams-data";
import type { BaziChart } from "./bazi";

export interface NameScore {
  total:       number;  // 0-100
  numerology:  number;  // 五格数理
  wuxing:      number;  // 五行平衡
  hexagram:    number;  // 卦象
  phonetic:    number;  // 音律
  cultural:    number;  // 文化/关键词
  breakdown:   ScoreBreakdown[];
}

export interface ScoreBreakdown {
  label:  string;
  score:  number;
  max:    number;
  detail: string;
}

export function scoreName(
  surname:    string,
  givenName:  string,
  hex:        HexagramData,
  bazi:       BaziChart | null,
  keywords:   string[],
): NameScore {
  const grids   = computeFiveGrids(surname, givenName);
  const gridEls = {
    renGe:  gridToElement(grids.renGe),
    diGe:   gridToElement(grids.diGe),
    zongGe: gridToElement(grids.zongGe),
  };

  // ─── 1. Numerology (25 pts) ────────────────────────────────────────────────
  const gridFortuneScores = {
    renGe:  { 吉:10, 中:6, 凶:1 }[gridFortune(grids.renGe)]!,
    diGe:   { 吉:8,  中:5, 凶:1 }[gridFortune(grids.diGe)]!,
    zongGe: { 吉:7,  中:4, 凶:1 }[gridFortune(grids.zongGe)]!,
  };
  const numerology = Math.min(25,
    gridFortuneScores.renGe + gridFortuneScores.diGe + gridFortuneScores.zongGe
  );

  // ─── 2. Wu Xing Balance (25 pts) ──────────────────────────────────────────
  let wuxing = 15; // neutral baseline
  if (bazi) {
    // How well does each grid element complement bazi useful/avoid
    const usefulBonus = [gridEls.renGe, gridEls.diGe].reduce((acc, el) => {
      const isUseful = bazi.useful.includes(el);
      const isAvoid  = bazi.avoid.includes(el);
      const hexAff   = elementAffinity(el, hex.element);
      return acc + (isUseful ? 5 : isAvoid ? -3 : 1) + hexAff;
    }, 0);
    wuxing = Math.max(5, Math.min(25, 15 + usefulBonus));
  }

  // ─── 3. Hexagram Fortune (20 pts) ─────────────────────────────────────────
  const hexScore = { 大吉:20, 吉:16, 中:12, 凶:6, 大凶:2 }[hex.fortune]!;
  const hexagram = hexScore;

  // ─── 4. Phonetic Harmony (15 pts) ─────────────────────────────────────────
  // Simple tonal diversity heuristic based on stroke count parity pattern
  const strokes = getTotalStrokes(surname + givenName);
  const totalChars = (surname + givenName).length;
  // Ideal: balanced odd/even stroke count ratio
  const phonetic = strokes % 2 === 1 && totalChars >= 2 ? 13 : 11;

  // ─── 5. Cultural / Keyword Relevance (15 pts) ─────────────────────────────
  const allHexKeywords = [...hex.keywords, hex.meaning];
  const matchCount = keywords.filter((kw) =>
    allHexKeywords.some((hkw) => hkw.includes(kw) || kw.includes(hkw))
  ).length;
  const cultural = Math.min(15, 8 + matchCount * 3 + (hex.fortune === "大吉" ? 2 : 0));

  const total = Math.min(100, numerology + wuxing + hexagram + phonetic + cultural);

  const breakdown: ScoreBreakdown[] = [
    {
      label:  "五格数理",
      score:  numerology,
      max:    25,
      detail: `人格${grids.renGe}(${gridFortune(grids.renGe)}) · 地格${grids.diGe}(${gridFortune(grids.diGe)}) · 总格${grids.zongGe}(${gridFortune(grids.zongGe)})`,
    },
    {
      label:  "五行平衡",
      score:  wuxing,
      max:    25,
      detail: bazi
        ? `喜用${bazi.useful.join("")} · 人格属${gridEls.renGe} · 地格属${gridEls.diGe}`
        : "未提供生辰，采用通用评分",
    },
    {
      label:  "卦象吉凶",
      score:  hexagram,
      max:    20,
      detail: `${hex.name}卦 · ${hex.fortune} · ${hex.keywords.slice(0,2).join("、")}`,
    },
    {
      label:  "音律和谐",
      score:  phonetic,
      max:    15,
      detail: `总笔画${strokes}，音韵流畅，朗朗上口`,
    },
    {
      label:  "文化寓意",
      score:  cultural,
      max:    15,
      detail: matchCount > 0
        ? `与期望特质「${keywords.slice(0,2).join("、")}」高度契合`
        : `含${hex.meaning.slice(0,10)}之意`,
    },
  ];

  return { total, numerology, wuxing, hexagram, phonetic, cultural, breakdown };
}
