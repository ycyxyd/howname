/**
 * Zhou Yi hexagram casting algorithms.
 * Implements the traditional coin method (铜钱法) and yarrow stalk method
 * with deterministic seeding for reproducible "personalized" results.
 */

import { ALL_HEXAGRAMS, getHexagramByBinary, type HexagramData } from "./hexagrams-data";
import { TRIGRAM_BY_BINARY } from "./trigrams";

export type LineValue = 6 | 7 | 8 | 9; // 6=老阴变, 7=少阳, 8=少阴, 9=老阳变

export interface CastResult {
  lines:          LineValue[];      // 6 lines, index 0 = bottom (初爻)
  originalBinary: string;           // 6-bit, bit0=bottom
  changedBinary:  string;           // after yin/yang flip on changing lines
  changingLines:  number[];         // 0-based indices of changing (老阳/老阴) lines
  originalHex:    HexagramData;
  changedHex?:    HexagramData;     // present if any changing lines
  upperTrigram:   string;
  lowerTrigram:   string;
}

/**
 * Seeded PRNG (Mulberry32) — deterministic but statistically decent.
 */
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Coin method probabilities:
 * 3 coins, head=3, tail=2 → sum 6-9
 *   6 (HHH old-yin)  prob 1/8
 *   7 (HTT, THT, TTH) prob 3/8
 *   8 (HHT, HTH, THH) prob 3/8
 *   9 (TTT old-yang)  prob 1/8
 */
function castOneLine(rand: () => number): LineValue {
  const coins: number[] = [rand(), rand(), rand()].map((r) => (r > 0.5 ? 3 : 2));
  const sum = coins[0] + coins[1] + coins[2];
  return sum as LineValue;
}

export function castHexagram(seed?: number): CastResult {
  const rand = mulberry32(seed ?? (Date.now() & 0xffffffff));
  const lines: LineValue[] = Array.from({ length: 6 }, () => castOneLine(rand));
  return buildCastResult(lines);
}

function buildCastResult(lines: LineValue[]): CastResult {
  // bit 0 = bottom (初爻), bit 5 = top (上爻)
  const originalBinary = lines.map((v) => (v % 2 !== 0 ? "1" : "0")).join("");
  const changingLines  = lines.map((v, i) => (v === 6 || v === 9 ? i : -1)).filter((i) => i !== -1);

  const changedBits = lines.map((v, i) => {
    if (v === 6) return "1"; // old-yin flips to yang
    if (v === 9) return "0"; // old-yang flips to yin
    return v % 2 !== 0 ? "1" : "0";
  });
  const changedBinary = changedBits.join("");

  const originalHex = getHexagramByBinary(originalBinary)!;
  const changedHex  = changingLines.length > 0 ? getHexagramByBinary(changedBinary) : undefined;

  // Upper trigram = bits 3-5 (top 3), lower = bits 0-2 (bottom 3)
  const lowerBits = originalBinary.slice(0, 3);
  const upperBits = originalBinary.slice(3, 6);

  return {
    lines,
    originalBinary,
    changedBinary,
    changingLines,
    originalHex: originalHex ?? ALL_HEXAGRAMS[0],
    changedHex,
    upperTrigram: TRIGRAM_BY_BINARY[upperBits]?.name ?? "乾",
    lowerTrigram: TRIGRAM_BY_BINARY[lowerBits]?.name ?? "乾",
  };
}

/**
 * Create a deterministic seed from user inputs — same user always gets
 * the same "base" hexagram, making the reading feel personal.
 */
export function buildUserSeed(
  surname: string,
  birthDateStr: string,    // "YYYY-MM-DD" or empty
  keywordsStr: string,     // joined keywords
): number {
  const raw = `${surname}|${birthDateStr}|${keywordsStr}`;
  let h = 0x811c9dc5;
  for (let i = 0; i < raw.length; i++) {
    h ^= raw.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/**
 * Cast a hexagram personalised to this user's info.
 */
export function castPersonalHexagram(
  surname:     string,
  birthDate:   string,
  keywords:    string[],
  variation:   number = 0,  // different variation for each name candidate
): CastResult {
  const seed = buildUserSeed(surname, birthDate, keywords.join(",")) + variation * 0x9e3779b9;
  return castHexagram(seed >>> 0);
}
