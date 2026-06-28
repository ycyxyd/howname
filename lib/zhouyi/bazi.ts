/**
 * Bazi (八字/Four Pillars of Destiny) — simplified but culturally accurate.
 * Derives year/month/day/hour pillars from a birth datetime and computes
 * the five-element profile and "useful god" (喜用神).
 */

import type { ElementType } from "./trigrams";
import { WU_XING_GENERATE, WU_XING_OVERCOME } from "./trigrams";

// ─── Heavenly Stems (天干) ───────────────────────────────────────────────────
export type HeavenlyStem =
  "甲" | "乙" | "丙" | "丁" | "戊" | "己" | "庚" | "辛" | "壬" | "癸";

export const STEMS: HeavenlyStem[] = ["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"];

export const STEM_ELEMENT: Record<HeavenlyStem, ElementType> = {
  甲:"木", 乙:"木", 丙:"火", 丁:"火", 戊:"土",
  己:"土", 庚:"金", 辛:"金", 壬:"水", 癸:"水",
};

export const STEM_YIN_YANG: Record<HeavenlyStem, "阳" | "阴"> = {
  甲:"阳", 乙:"阴", 丙:"阳", 丁:"阴", 戊:"阳",
  己:"阴", 庚:"阳", 辛:"阴", 壬:"阳", 癸:"阴",
};

// ─── Earthly Branches (地支) ─────────────────────────────────────────────────
export type EarthlyBranch =
  "子" | "丑" | "寅" | "卯" | "辰" | "巳" | "午" | "未" | "申" | "酉" | "戌" | "亥";

export const BRANCHES: EarthlyBranch[] = ["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];

export const BRANCH_ELEMENT: Record<EarthlyBranch, ElementType> = {
  子:"水", 丑:"土", 寅:"木", 卯:"木", 辰:"土",
  巳:"火", 午:"火", 未:"土", 申:"金", 酉:"金",
  戌:"土", 亥:"水",
};

export const BRANCH_ANIMAL: Record<EarthlyBranch, string> = {
  子:"鼠", 丑:"牛", 寅:"虎", 卯:"兔", 辰:"龙",
  巳:"蛇", 午:"马", 未:"羊", 申:"猴", 酉:"鸡",
  戌:"狗", 亥:"猪",
};

// Hidden stems (藏干) — main only (simplified)
export const BRANCH_HIDDEN: Record<EarthlyBranch, HeavenlyStem> = {
  子:"癸", 丑:"己", 寅:"甲", 卯:"乙", 辰:"戊",
  巳:"丙", 午:"丁", 未:"己", 申:"庚", 酉:"辛",
  戌:"戊", 亥:"壬",
};

export interface BaziPillar {
  stem:   HeavenlyStem;
  branch: EarthlyBranch;
  label:  string;
}

export interface BaziChart {
  year:    BaziPillar;
  month:   BaziPillar;
  day:     BaziPillar;
  hour:    BaziPillar;
  elements: Record<ElementType, number>; // raw count across all 8 characters
  dominant: ElementType;
  lacking:  ElementType[];
  useful:   ElementType[];   // 喜用神
  avoid:    ElementType[];   // 忌神
}

// ─── Year Pillar ─────────────────────────────────────────────────────────────
// Sexagenary cycle starts at 甲子 = 4 BC (traditional), but for simplicity
// we anchor: year 1984 → 甲子 (index 0 in 60-year cycle).
const CYCLE_ANCHOR = 1984;

function stemForYear(year: number): HeavenlyStem {
  const idx = ((year - CYCLE_ANCHOR) % 10 + 10) % 10;
  return STEMS[idx];
}

function branchForYear(year: number): EarthlyBranch {
  const idx = ((year - CYCLE_ANCHOR) % 12 + 12) % 12;
  return BRANCHES[idx];
}

// ─── Month Pillar ─────────────────────────────────────────────────────────────
// Traditional: month branch = 寅 for month 1 (Feb, after lichun). Simplified:
// we map calendar month 1-12 → offset into branches starting at 寅 (index 2).
const MONTH_BRANCH_START = 2; // 寅

function branchForMonth(month: number): EarthlyBranch {
  return BRANCHES[(MONTH_BRANCH_START + month - 1) % 12];
}

// Month stem depends on year stem (五虎遁年起月法)
const YEAR_STEM_MONTH_START: Record<number, number> = {
  0:2, 1:4, 2:6, 3:8, 4:0, 5:2, 6:4, 7:6, 8:8, 9:0,
}; // index of first month stem given year stem index

function stemForMonth(yearStemIdx: number, month: number): HeavenlyStem {
  const start = YEAR_STEM_MONTH_START[yearStemIdx] ?? 0;
  const idx   = (start + month - 1) % 10;
  return STEMS[idx];
}

// ─── Day Pillar ───────────────────────────────────────────────────────────────
// Reference: 2000-01-01 (Julian Day 2451545) was 甲申 (index 20 in 60).
function julianDay(y: number, m: number, d: number): number {
  const a = Math.floor((14 - m) / 12);
  const yr = y + 4800 - a;
  const mo = m + 12 * a - 3;
  return d + Math.floor((153 * mo + 2) / 5) + 365 * yr +
         Math.floor(yr / 4) - Math.floor(yr / 100) + Math.floor(yr / 400) - 32045;
}

const REF_JD  = julianDay(2000, 1, 1); // 2451545
const REF_DAY = 20; // 甲申 = index 20 (stem 甲=0, branch 申=8) in 60-cycle

function pillarForDay(y: number, m: number, d: number): BaziPillar {
  const jd  = julianDay(y, m, d);
  const off = ((jd - REF_JD) % 60 + 60) % 60;
  const idx = (REF_DAY + off) % 60;
  const stem   = STEMS[idx % 10];
  const branch = BRANCHES[idx % 12];
  return { stem, branch, label: stem + branch };
}

// ─── Hour Pillar ─────────────────────────────────────────────────────────────
// 子时 = 23:00-01:00, 丑时 = 01:00-03:00 …  (2h each)
// hour 0-23 → 子(0)丑(1)寅(2)…亥(11), where midnight=子
function branchForHour(hour: number): EarthlyBranch {
  const idx = hour === 23 ? 0 : Math.floor((hour + 1) / 2) % 12;
  return BRANCHES[idx];
}

// 五鼠遁日起时法
const DAY_STEM_HOUR_START: Record<number, number> = {
  0:0, 1:2, 2:4, 3:6, 4:8, 5:0, 6:2, 7:4, 8:6, 9:8,
};

function stemForHour(dayStemIdx: number, hourBranchIdx: number): HeavenlyStem {
  const start = DAY_STEM_HOUR_START[dayStemIdx] ?? 0;
  return STEMS[(start + hourBranchIdx) % 10];
}

// ─── Main API ─────────────────────────────────────────────────────────────────
export function analyzeBazi(date: Date, hour?: number): BaziChart {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const h = hour ?? date.getHours();

  // Year
  const yStem   = stemForYear(y);
  const yBranch = branchForYear(y);

  // Month
  const mBranch  = branchForMonth(m);
  const mStemIdx = (STEMS.indexOf(yStem) as number);
  const mStem    = stemForMonth(mStemIdx, m);

  // Day
  const dayPillar = pillarForDay(y, m, d);

  // Hour
  const hBranch    = branchForHour(h);
  const hBranchIdx = BRANCHES.indexOf(hBranch);
  const dStemIdx   = STEMS.indexOf(dayPillar.stem) as number;
  const hStem      = stemForHour(dStemIdx, hBranchIdx);

  const pillars: BaziPillar[] = [
    { stem: yStem,          branch: yBranch,          label: yStem  + yBranch  },
    { stem: mStem,          branch: mBranch,           label: mStem  + mBranch  },
    { stem: dayPillar.stem, branch: dayPillar.branch,  label: dayPillar.label   },
    { stem: hStem,          branch: hBranch,           label: hStem  + hBranch  },
  ];

  // Element counts (stems × 1, branches × 1, hidden stems × 0.5 — simplified)
  const elements: Record<ElementType, number> = { 金:0, 木:0, 水:0, 火:0, 土:0 };

  for (const p of pillars) {
    elements[STEM_ELEMENT[p.stem]]   += 1;
    elements[BRANCH_ELEMENT[p.branch]] += 1;
    elements[STEM_ELEMENT[BRANCH_HIDDEN[p.branch]]] += 0.5;
  }

  // Dominant = highest
  const sorted  = (Object.keys(elements) as ElementType[]).sort((a, b) => elements[b] - elements[a]);
  const dominant = sorted[0];

  // Lacking = below average threshold
  const avg     = Object.values(elements).reduce((a, b) => a + b, 0) / 5;
  const lacking = sorted.filter((e) => elements[e] < avg * 0.6) as ElementType[];

  // Useful = elements that generate what's lacking (补弱)
  const useful: Set<ElementType> = new Set();
  for (const l of lacking) {
    // Element that generates l
    const generator = (Object.keys(WU_XING_GENERATE) as ElementType[]).find(
      (k) => WU_XING_GENERATE[k] === l
    );
    if (generator) useful.add(generator);
    useful.add(l); // the lacking element itself
  }

  // Avoid = elements that are already over-represented or overcome lacking ones
  const avoid: Set<ElementType> = new Set();
  avoid.add(dominant);
  for (const l of lacking) {
    const overcomer = (Object.keys(WU_XING_OVERCOME) as ElementType[]).find(
      (k) => WU_XING_OVERCOME[k] === l
    );
    if (overcomer) avoid.add(overcomer);
  }

  return {
    year:  pillars[0],
    month: pillars[1],
    day:   pillars[2],
    hour:  pillars[3],
    elements,
    dominant,
    lacking,
    useful: [...useful],
    avoid:  [...avoid].filter((e) => !useful.has(e)),
  };
}

export function baziToString(chart: BaziChart): string {
  return [chart.year.label, chart.month.label, chart.day.label, chart.hour.label].join(" ");
}
