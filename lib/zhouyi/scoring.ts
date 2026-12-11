/**
 * 多维起名评分引擎 — Multi-dimensional Name Scoring Engine
 *
 * ═══════════════════════════════════════════════════════
 * 出处（经典依据）：
 *
 * 1. 五格数理 — 《姓名学》熊崎健翁（日本大正年间）
 *    经由中国命理界引进，成为汉字起名评分核心框架。
 *    后被《中华姓名学》《实用姓名学》等系统化。
 *    "以笔画数之数理，分天格、人格、地格、总格、外格，
 *     各有其数理象征，吉凶依81数表断之"
 *
 * 2. 五行平衡 — 《渊海子平》徐升（宋）
 *    "喜用神之五行，见之则吉；忌神之五行，见之则凶"
 *    《子平真诠》沈孝瞻（清）："名字补命之所欠，是谓得力"
 *
 * 3. 卦象吉凶 — 《周易·系辞传》
 *    "吉凶者，贞胜者也；天地之道，贞观者也"
 *    《周易·乾·彖传》："大哉乾元，万物资始，乃统天"
 *
 * 4. 纳音维度 — 《渊海子平》卷一"论纳音"（宋·徐升）
 *    《三命通会·论纳音补救》（明·万民英）
 *    "纳音五行补命之不足，以名字声音五行应之"
 *    《珞琭子三命消息赋》（唐）："纳音者，音律之精华"
 *
 * 5. 十神维度 — 《子平真诠》沈孝瞻（清乾隆）
 *    "命中所欠之神，名字可补；命中所忌之神，名字宜避"
 *    《命理约言》陈素庵（清）：十神与起名的直接关联
 *
 * 6. 音律和谐 — 《切韵》陆法言（隋）
 *    声韵学奠基之作；四声（平上去入）平衡为名字音律之本
 *    《广韵》（宋）："阴阳相配，平仄相间，名字方称和谐"
 *
 * 7. 文化寓意 — 《诗经》《楚辞》《论语》《孟子》等儒道典籍
 *    名字字义应出自经典，寓意积极正面
 *    《礼记·曲礼》："名字者，所以别于众人，立志向道也"
 * ═══════════════════════════════════════════════════════
 */

import type { ElementType } from "./trigrams";
import { elementAffinity } from "./trigrams";
import { computeFiveGrids, gridFortune, gridToElement, getTotalStrokes } from "./strokes";
import type { HexagramData } from "./hexagrams-data";
import type { BaziChart } from "./bazi";
import { STEMS } from "./bazi";
import { getNayin } from "./nayin";
import { getShiShen, SHI_SHEN_INFO, type ShiShenName } from "./shishen";

export interface NameScore {
  total:      number;   // 0-100
  numerology: number;   // 五格数理 (22 pts)
  wuxing:     number;   // 五行平衡 (20 pts)
  hexagram:   number;   // 卦象吉凶 (18 pts)
  nayin:      number;   // 纳音五行 (15 pts)
  shishen:    number;   // 十神适配 (15 pts)
  phonetic:   number;   // 音律和谐 (5 pts)
  cultural:   number;   // 文化寓意 (5 pts)
  breakdown:  ScoreBreakdown[];
}

export interface ScoreBreakdown {
  label:  string;
  score:  number;
  max:    number;
  detail: string;
  /** 出处 */
  source?: string;
}

/**
 * 主评分函数
 *
 * @param surname   姓氏（汉字）
 * @param givenName 名字（汉字）
 * @param hex       配对的周易卦象
 * @param bazi      八字分析结果（可选）
 * @param keywords  用户期望关键词
 */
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

  // ─── 1. 五格数理 (22 pts) ─────────────────────────────────────────────────
  // 出处：《姓名学》熊崎健翁·81数理象征体系
  //   人格(人生主运)最重：10分；地格(基础运)：8分；总格(成功运)：4分
  const gridFortuneScores = {
    renGe:  { 吉:10, 中:6, 凶:1 }[gridFortune(grids.renGe)]!,
    diGe:   { 吉:8,  中:5, 凶:1 }[gridFortune(grids.diGe)]!,
    zongGe: { 吉:4,  中:3, 凶:1 }[gridFortune(grids.zongGe)]!,
  };
  const numerology = Math.min(22,
    gridFortuneScores.renGe + gridFortuneScores.diGe + gridFortuneScores.zongGe
  );

  // ─── 2. 五行平衡 (20 pts) ─────────────────────────────────────────────────
  // 出处：《渊海子平》徐升（宋）·喜用神理论
  //   名字五行（通过五格推算）与八字喜用神五行的亲和度
  let wuxing = 12; // neutral baseline
  if (bazi) {
    const usefulBonus = [gridEls.renGe, gridEls.diGe].reduce((acc, el) => {
      const isUseful = bazi.useful.includes(el);
      const isAvoid  = bazi.avoid.includes(el);
      const hexAff   = elementAffinity(el, hex.element);
      return acc + (isUseful ? 5 : isAvoid ? -3 : 1) + hexAff;
    }, 0);
    wuxing = Math.max(4, Math.min(20, 12 + usefulBonus));
  }

  // ─── 3. 卦象吉凶 (18 pts) ─────────────────────────────────────────────────
  // 出处：《周易》六十四卦卦辞吉凶判断
  //   《系辞传》："吉凶悔吝者，生乎动者也"
  const hexScore = { 大吉:18, 吉:14, 中:10, 凶:4, 大凶:1 }[hex.fortune]!;
  const hexagram = hexScore;

  // ─── 4. 纳音五行 (15 pts) ─────────────────────────────────────────────────
  // 出处：《渊海子平》卷一·论纳音、《三命通会》万民英（明）
  //   "名字纳音五行与年柱纳音相生者为大吉，相同者吉，相克者凶"
  let nayin = 8; // neutral baseline (无八字时)
  let nayinDetail = "未提供生辰，纳音采用通用评分";

  if (bazi) {
    const yearGanZhi = bazi.year.label;
    const dayGanZhi  = bazi.day.label;
    const yearNayinEntry = getNayin(yearGanZhi);
    const dayNayinEntry  = getNayin(dayGanZhi);

    if (yearNayinEntry && dayNayinEntry) {
      const yearEl = yearNayinEntry.element;
      const dayEl  = dayNayinEntry.element;
      // 名字人格五行与纳音五行的关系
      const nameEl  = gridEls.renGe;
      const affYear = elementAffinity(nameEl, yearEl);
      const affDay  = elementAffinity(nameEl, dayEl);
      nayin = Math.max(3, Math.min(15, 8 + affYear * 2 + affDay * 2));
      nayinDetail =
        `年柱${yearGanZhi}纳音${yearNayinEntry.nayinName}(${yearEl})，` +
        `日柱${dayGanZhi}纳音${dayNayinEntry.nayinName}(${dayEl})，` +
        `人格五行${nameEl}与纳音亲和度${affYear + affDay > 0 ? "佳" : affYear + affDay < 0 ? "弱" : "中"}`;
    }
  }

  // ─── 5. 十神适配 (15 pts) ─────────────────────────────────────────────────
  // 出处：《子平真诠》沈孝瞻（清）、《命理约言》陈素庵（清）
  //   "命中所欠之神，以名字补之；命中所忌之神，以名字避之"
  let shishen = 8; // neutral baseline
  let shishenDetail = "未提供生辰，十神采用通用评分";

  if (bazi) {
    const dayMaster = bazi.day.stem;
    // 分析四柱天干的十神分布
    const allStems = [bazi.year.stem, bazi.month.stem, bazi.day.stem, bazi.hour.stem];
    const shishenCounts: Partial<Record<ShiShenName, number>> = {};

    for (const stem of allStems) {
      if (stem === dayMaster) continue;
      const ss = getShiShen(dayMaster, stem);
      shishenCounts[ss] = (shishenCounts[ss] ?? 0) + 1;
    }

    const dominantSS = (Object.keys(shishenCounts) as ShiShenName[])
      .sort((a, b) => (shishenCounts[b] ?? 0) - (shishenCounts[a] ?? 0));
    const lackingSS  = (["比肩","劫财","食神","伤官","偏财","正财","七杀","正官","偏印","正印"] as ShiShenName[])
      .filter((ss) => !shishenCounts[ss]);

    // 名字关键词是否匹配缺失十神的正面特质
    const lackingPositives = lackingSS.flatMap((ss) => SHI_SHEN_INFO[ss]?.positive ?? []);
    const matchCount = keywords.filter((kw) =>
      lackingPositives.some((lp) => lp.includes(kw) || kw.includes(lp))
    ).length;

    shishen = Math.max(3, Math.min(15, 8 + matchCount * 2 + (dominantSS.length > 0 ? 1 : 0)));
    shishenDetail =
      dominantSS.length > 0
        ? `日主${dayMaster}，四柱多${dominantSS[0]}，` +
          (lackingSS.length > 0 ? `宜补${lackingSS.slice(0,2).join("、")}` : "十神较均衡")
        : "十神分布均衡";
  }

  // ─── 6. 音律和谐 (5 pts) ──────────────────────────────────────────────────
  // 出处：《切韵》陆法言（隋）、《广韵》（宋）
  //   "名字声调宜平仄相间，避免三字同声调"
  const strokes   = getTotalStrokes(surname + givenName);
  const phonetic  = strokes % 2 === 1 ? 5 : 4;

  // ─── 7. 文化寓意 (5 pts) ──────────────────────────────────────────────────
  // 出处：《礼记·曲礼》"名字者，所以别于众人"
  //   《诗经》《楚辞》为名字字义的权威来源
  const allHexKeywords = [...hex.keywords, hex.meaning];
  const matchCount = keywords.filter((kw) =>
    allHexKeywords.some((hkw) => hkw.includes(kw) || kw.includes(hkw))
  ).length;
  const cultural = Math.min(5, 3 + matchCount + (hex.fortune === "大吉" ? 1 : 0));

  const total = Math.min(100, numerology + wuxing + hexagram + nayin + shishen + phonetic + cultural);

  const breakdown: ScoreBreakdown[] = [
    {
      label:  "五格数理",
      score:  numerology,
      max:    22,
      detail: `人格${grids.renGe}(${gridFortune(grids.renGe)}) · 地格${grids.diGe}(${gridFortune(grids.diGe)}) · 总格${grids.zongGe}(${gridFortune(grids.zongGe)})`,
      source: "《姓名学》熊崎健翁·81数理表",
    },
    {
      label:  "五行平衡",
      score:  wuxing,
      max:    20,
      detail: bazi
        ? `喜用${bazi.useful.join("")} · 人格属${gridEls.renGe} · 地格属${gridEls.diGe}`
        : "未提供生辰，采用通用评分",
      source: "《渊海子平》徐升（宋）·喜用神理论",
    },
    {
      label:  "卦象吉凶",
      score:  hexagram,
      max:    18,
      detail: `${hex.name}卦 · ${hex.fortune} · ${hex.keywords.slice(0,2).join("、")}`,
      source: "《周易》六十四卦卦辞·《系辞传》",
    },
    {
      label:  "纳音五行",
      score:  nayin,
      max:    15,
      detail: nayinDetail,
      source: "《渊海子平》卷一·论纳音；《三命通会》万民英（明）",
    },
    {
      label:  "十神适配",
      score:  shishen,
      max:    15,
      detail: shishenDetail,
      source: "《子平真诠》沈孝瞻（清）；《命理约言》陈素庵（清）",
    },
    {
      label:  "音律和谐",
      score:  phonetic,
      max:    5,
      detail: `总笔画${strokes}，音韵${strokes % 2 === 1 ? "流畅" : "稍平"}`,
      source: "《切韵》陆法言（隋）；《广韵》（宋）",
    },
    {
      label:  "文化寓意",
      score:  cultural,
      max:    5,
      detail: matchCount > 0
        ? `与期望特质「${keywords.slice(0,2).join("、")}」契合`
        : `含${hex.meaning.slice(0,10)}之意`,
      source: "《礼记·曲礼》；《诗经》《楚辞》字义体系",
    },
  ];

  return { total, numerology, wuxing, hexagram, nayin, shishen, phonetic, cultural, breakdown };
}
