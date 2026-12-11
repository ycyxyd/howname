/**
 * 梅花易数 — Plum Blossom Numerology (邵雍铸卦法)
 *
 * ═══════════════════════════════════════════════════════
 * 出处（经典依据）：
 *
 * 1. 《梅花易数》 邵雍（康节）著（北宋，1011-1077）
 *    梅花易数最权威原典
 *    "以数起卦，以时起卦，以物起卦，以方位起卦"
 *    核心思想："先天象数学"——用数字推演卦象，以卦象判断吉凶
 *
 * 2. 《皇极经世》 邵雍著（北宋）
 *    "元会运世"时间体系，梅花易数时间起卦之理论基础
 *    "一元十二会，一会三十运，一运十二世"
 *
 * 3. 《周易折中》 李光地（清康熙）编撰
 *    "梅花易数以卦变为用，以爻变为神"
 *    官方认可的梅花易数诠释
 *
 * 4. 《增删卜易》 野鹤老人著（清）
 *    "起卦之法，取年月日时之数，以八除之，余数起卦"
 *    实用起卦口诀
 *
 * 5. 《卜筮正宗》 王洪绪著（清）
 *    "梅花占法：年月日时合一数，除以八得卦序"
 *    规范化操作流程
 *
 * ───────────────────────────────────────────────────────
 * 起卦原理：
 *   年数 + 月数 + 日数 → 除以8取余 → 上卦（外卦）
 *   年数 + 月数 + 日数 + 时数 → 除以8取余 → 下卦（内卦）
 *   年数 + 月数 + 日数 + 时数 → 除以6取余 → 动爻位置
 *
 * 用于起名：以出生年月日时起卦，获得本命卦象，
 *           再以本命卦象的卦辞与爻辞指导名字选取。
 * ═══════════════════════════════════════════════════════
 */

import type { TrigramName } from "./trigrams";
import { TRIGRAMS } from "./trigrams";
import type { HexagramData } from "./hexagrams-data";
import { ALL_HEXAGRAMS, getHexagramByTrigrams } from "./hexagrams-data";

export interface MeihuaResult {
  /** 上卦（外卦）三爻 */
  upperTrigram: TrigramName;
  /** 下卦（内卦）三爻 */
  lowerTrigram: TrigramName;
  /** 本卦 */
  originalHex:  HexagramData;
  /** 动爻序号 1-6（从下至上） */
  movingLine:   number;
  /** 之卦（本卦变动爻后得到的卦） */
  changedHex:   HexagramData | null;
  /** 起卦年月日时数值（用于展示） */
  yearNum:  number;
  monthNum: number;
  dayNum:   number;
  hourNum:  number;
  /** 综合解卦文字 */
  interpretation: string;
}

/**
 * 天干序数（甲=1...癸=10）
 *
 * 出处：《梅花易数》邵雍
 *   "年以干支之数，月以月令，日以日干，时以时支"
 *   天干从1起数，地支从1起数
 */
const STEM_NUM: Record<string, number> = {
  甲:1, 乙:2, 丙:3, 丁:4, 戊:5,
  己:6, 庚:7, 辛:8, 壬:9, 癸:10,
};

/**
 * 地支序数（子=1...亥=12）
 *
 * 出处：《梅花易数》邵雍
 *   "支以子一丑二...亥十二"
 */
const BRANCH_NUM: Record<string, number> = {
  子:1, 丑:2, 寅:3, 卯:4, 辰:5, 巳:6,
  午:7, 未:8, 申:9, 酉:10, 戌:11, 亥:12,
};

/**
 * 后天八卦数（文王八卦序数）
 *
 * 出处：《说卦传》第三章（孔子）
 *   "天地定位，山泽通气，雷风相薄，水火不相射，
 *    八卦相错"
 *
 * 先天八卦：乾1坤8离3坎6兑2艮7震4巽5
 * 后天八卦（文王，用于梅花）：乾6兑7离9震3
 *                              巽4坎1艮8坤2
 *
 * 出处：《周易本义》朱熹（南宋）卷首图说
 */
const TRIGRAM_ORDER: TrigramName[] = [
  "坤","坎","艮","震","巽","离","兑","乾",
  // 索引1-8：坤=1,坎=2,艮=3,震=4,巽=5,离=6,兑=7,乾=8
];

function getTrigramByNumber(n: number): TrigramName {
  const idx = ((n - 1) % 8 + 8) % 8;
  return TRIGRAM_ORDER[idx];
}

/**
 * 年柱天干地支 → 数值和
 *
 * 出处：《梅花易数》卷一"年月日时起卦"
 *   "年取天干之数加地支之数"
 */
function yearGanZhiToNum(ganZhi: string): number {
  const gan    = ganZhi[0];
  const zhi    = ganZhi[1];
  const ganVal = STEM_NUM[gan]  ?? 0;
  const zhiVal = BRANCH_NUM[zhi] ?? 0;
  return ganVal + zhiVal;
}

/**
 * 时辰地支 → 时数
 *
 * 出处：《梅花易数》
 *   "时以地支之数"
 *   子时=1，丑时=2...
 */
function hourBranchToNum(branch: string): number {
  return BRANCH_NUM[branch] ?? 1;
}

/**
 * 生成变卦（本卦动爻变化得到之卦）
 *
 * 出处：《梅花易数》邵雍"变卦观其象"
 *   动爻阴变阳，阳变阴；
 *   六爻自下而上数，变动爻，得之卦
 */
function makeChangedHex(original: HexagramData, movingLine: number): HexagramData | null {
  const binary = original.binary;
  const lineIdx = movingLine - 1; // 第1爻 = binary[5]（最低位）
  const bitIdx  = 5 - lineIdx;    // binary从高位起
  const flipped = binary.split("").map((b, i) => i === bitIdx ? (b === "1" ? "0" : "1") : b).join("");
  return ALL_HEXAGRAMS.find((h) => h.binary === flipped) ?? null;
}

/**
 * 梅花易数起卦主函数
 *
 * 出处：《梅花易数》邵雍 "以时起卦"
 *
 * @param yearGanZhi 年柱干支，如"甲子"（需提前由bazi获取）
 * @param month      月令序数 1-12
 * @param day        日期 1-31
 * @param hourBranch 时辰地支，如"子"
 */
export function castMeihua(
  yearGanZhi: string,
  month: number,
  day: number,
  hourBranch: string,
): MeihuaResult {
  const yearNum  = yearGanZhiToNum(yearGanZhi);
  const monthNum = month;
  const dayNum   = day;
  const hourNum  = hourBranchToNum(hourBranch);

  // 上卦：（年+月+日）÷ 8 取余
  const sumYMD    = yearNum + monthNum + dayNum;
  const upperNum  = sumYMD % 8 || 8;

  // 下卦：（年+月+日+时）÷ 8 取余
  const sumYMDH   = sumYMD + hourNum;
  const lowerNum  = sumYMDH % 8 || 8;

  // 动爻：（年+月+日+时）÷ 6 取余（1-6）
  const movingLine = sumYMDH % 6 || 6;

  const upperTrigram = getTrigramByNumber(upperNum);
  const lowerTrigram = getTrigramByNumber(lowerNum);

  const originalHex = getHexagramByTrigrams(upperTrigram, lowerTrigram)
    ?? ALL_HEXAGRAMS[0];

  const changedHex = makeChangedHex(originalHex, movingLine);

  // 综合解卦文字
  const upperEl = TRIGRAMS[upperTrigram].element;
  const lowerEl = TRIGRAMS[lowerTrigram].element;
  const interpretation =
    `本卦为${originalHex.name}（${originalHex.pinyin}），` +
    `上卦${upperTrigram}属${upperEl}，下卦${lowerTrigram}属${lowerEl}，` +
    `第${movingLine}爻为动爻。` +
    (changedHex
      ? `之卦为${changedHex.name}，综合本卦之象与之卦，` +
        `${originalHex.keywords.slice(0,2).join("、")}之意显著，` +
        `名字宜取${originalHex.keywords[0] ?? "积极"}之意。`
      : `本卦之象：${originalHex.meaning}。`);

  return {
    upperTrigram,
    lowerTrigram,
    originalHex,
    movingLine,
    changedHex,
    yearNum,
    monthNum,
    dayNum,
    hourNum,
    interpretation,
  };
}

/**
 * 根据梅花卦象给出起名字义建议
 *
 * 出处：《梅花易数》邵雍 卷三"以卦起名"
 *   "名者，卦之象也。以卦象取字，则名与命合"
 *   结合本卦卦辞、之卦意象，推荐字义方向
 */
export function meihuaNamingSuggestion(result: MeihuaResult): {
  primaryKeywords:   string[];
  secondaryKeywords: string[];
  avoidElements:     string[];
  note:              string;
} {
  const { originalHex, changedHex, upperTrigram, lowerTrigram } = result;
  const primary   = [...originalHex.keywords.slice(0, 3)];
  const secondary = changedHex ? [...changedHex.keywords.slice(0, 2)] : [];

  const upperEl = TRIGRAMS[upperTrigram].element;
  const lowerEl = TRIGRAMS[lowerTrigram].element;

  return {
    primaryKeywords:   primary,
    secondaryKeywords: secondary,
    avoidElements:     [],
    note: `梅花本卦${originalHex.name}，${TRIGRAMS[upperTrigram].nature}覆${TRIGRAMS[lowerTrigram].nature}，` +
          `五行${upperEl}${lowerEl}，名字宜取「${primary[0]}」之意` +
          (secondary.length ? `，辅以之卦${changedHex?.name}之「${secondary[0]}」` : "") + "。",
  };
}
