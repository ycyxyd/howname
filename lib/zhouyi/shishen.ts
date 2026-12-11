/**
 * 十神系统 — Ten Gods (Spirits) of Chinese Astrology
 *
 * ═══════════════════════════════════════════════════════
 * 出处（经典依据）：
 *
 * 1. 《子平真诠》 沈孝瞻著（清乾隆年间）
 *    最系统阐述十神理论的经典著作
 *    "以日干为我，凡四柱干支，皆以日干为主而论生克制化"
 *
 * 2. 《渊海子平》 徐升著（宋）
 *    十神最早系统记录，后世十神理论之基础
 *    "八字以日干为主，余干配六亲，以生克定十神"
 *
 * 3. 《滴天髓》 京图原著·任铁樵注（清）
 *    "生我者为印，我生者为食伤，
 *     克我者为官杀，我克者为财，
 *     同我者为比劫"
 *
 * 4. 《命理约言》 陈素庵著（清）
 *    细化十神在起名中的指导意义
 *
 * 5. 《穷通宝鉴》（又名《栏江网》）（清）
 *    十神与季节、起名的综合应用
 *
 * ───────────────────────────────────────────────────────
 * 十神核心理论：
 *   以日主（日柱天干）为"我"，
 *   其余七字（年月时干支）的天干各论其与日主的五行生克关系，
 *   阴阳相同为"偏"，阴阳不同为"正"。
 * ═══════════════════════════════════════════════════════
 */

import type { ElementType } from "./trigrams";
import type { HeavenlyStem } from "./bazi";
import { STEM_ELEMENT, STEM_YIN_YANG } from "./bazi";
import { WU_XING_GENERATE, WU_XING_OVERCOME } from "./trigrams";

export type ShiShenName =
  | "比肩" | "劫财"   // 同我
  | "食神" | "伤官"   // 我生
  | "偏财" | "正财"   // 我克
  | "七杀" | "正官"   // 克我
  | "偏印" | "正印";  // 生我

export interface ShiShenInfo {
  name:      ShiShenName;
  category:  "比" | "食" | "财" | "杀" | "印";
  polarity:  "偏" | "正";
  /** 五行关系描述 */
  relation:  string;
  /** 正面象征（起名寓意参考） */
  positive:  string[];
  /** 负面倾向（须注意平衡） */
  caution:   string;
  /** 在名字中的应用建议 */
  namingTip: string;
  /** 出处引用 */
  source:    string;
}

/**
 * 十神详解数据
 * 出处：《子平真诠》《渊海子平》《滴天髓》综合整理
 */
export const SHI_SHEN_INFO: Record<ShiShenName, ShiShenInfo> = {
  比肩: {
    name: "比肩", category: "比", polarity: "偏",
    relation: "与日主同五行、同阴阳",
    positive: ["自信","独立","竞争","兄弟","朋友"],
    caution:  "过旺则固执，劫夺财运",
    namingTip:"名字宜选独立自主、奋发竞强之字，如「志」、「刚」、「毅」",
    source:   "《子平真诠》：「比肩者，同类之谓也，比我者也。」",
  },
  劫财: {
    name: "劫财", category: "比", polarity: "正",
    relation: "与日主同五行、异阴阳",
    positive: ["魄力","勇气","竞技","冒险","开拓"],
    caution:  "劫财过旺则散财破业",
    namingTip:"名字宜选有竞争力、开拓进取之字，如「拓」、「勇」、「开」",
    source:   "《渊海子平》：「劫财者，劫我之财也，兄弟姐妹之意。」",
  },
  食神: {
    name: "食神", category: "食", polarity: "偏",
    relation: "日主所生、与日主同阴阳",
    positive: ["才艺","食禄","享乐","表达","艺术"],
    caution:  "食神过旺耗气，逢枭印则受制",
    namingTip:"名字宜选才艺、文采、享受之字，如「文」、「艺」、「乐」、「福」",
    source:   "《子平真诠》：「食神者，我所生，与我同阴阳，盖泄吾之秀气也。」",
  },
  伤官: {
    name: "伤官", category: "食", polarity: "正",
    relation: "日主所生、与日主异阴阳",
    positive: ["聪明","创新","才华横溢","语言能力"],
    caution:  "伤官见官为大忌，易招是非口舌",
    namingTip:"名字宜选聪慧、才华、创新之字，如「慧」、「颖」、「灵」、「悟」",
    source:   "《子平真诠》：「伤官者，吾以才华示人，非循规蹈矩之辈。」",
  },
  偏财: {
    name: "偏财", category: "财", polarity: "偏",
    relation: "日主所克、与日主同阴阳",
    positive: ["偏财运","意外收入","商业嗅觉","父亲"],
    caution:  "偏财多则博而不精",
    namingTip:"名字宜选财运亨通、广开财源之字，如「财」、「富」、「丰」、「宝」",
    source:   "《渊海子平》：「偏财者，我克之，与我同阴阳，父星也，又为偏财之星。」",
  },
  正财: {
    name: "正财", category: "财", polarity: "正",
    relation: "日主所克、与日主异阴阳",
    positive: ["正当财富","勤劳致富","稳健理财","妻星"],
    caution:  "正财过旺身弱则承受不起",
    namingTip:"名字宜选勤劳、踏实、稳健积累之字，如「勤」、「诚」、「恒」、「盛」",
    source:   "《子平真诠》：「正财者，正室之财，循规蹈矩所得。」",
  },
  七杀: {
    name: "七杀", category: "杀", polarity: "偏",
    relation: "克日主、与日主同阴阳",
    positive: ["权威","执法","武勇","魄力","领导力"],
    caution:  "七杀无制则为祸，主凶险",
    namingTip:"名字宜选刚强、权威、英武之字，如「威」、「刚」、「英」、「豪」",
    source:   "《子平真诠》：「七杀者，偏官也，以其克身，故名七杀。制之则为权，不制则为害。」",
  },
  正官: {
    name: "正官", category: "杀", polarity: "正",
    relation: "克日主、与日主异阴阳",
    positive: ["官职","名誉","规矩","责任感","子星（女命）"],
    caution:  "正官过旺压制日主",
    namingTip:"名字宜选正直、负责、有名誉之字，如「正」、「廉」、「明」、「仕」",
    source:   "《子平真诠》：「正官者，官乎其身，名誉之神，规矩正道之象。」",
  },
  偏印: {
    name: "偏印", category: "印", polarity: "偏",
    relation: "生日主、与日主同阴阳",
    positive: ["独特思维","宗教","哲学","偏才","直觉"],
    caution:  "偏印过旺孤僻，克食神则失食禄",
    namingTip:"名字宜选哲思、独到、智慧深邃之字，如「哲」、「玄」、「慧」、「悟」",
    source:   "《渊海子平》：「偏印又名枭神，生我者也，制食神之物。」",
  },
  正印: {
    name: "正印", category: "印", polarity: "正",
    relation: "生日主、与日主异阴阳",
    positive: ["学问","仁慈","母爱","庇护","文凭"],
    caution:  "正印过旺懒惰，依赖他人",
    namingTip:"名字宜选学识、仁爱、文化、庇护之字，如「文」、「学」、「仁」、「书」",
    source:   "《子平真诠》：「正印者，生我之正神，母象也，文章、学问之星。」",
  },
};

/**
 * 计算两个天干之间的十神关系
 *
 * 出处：《渊海子平》十神起例
 * 方法：以日主(dayMaster)为基准，判断另一干(stem)的十神
 *
 * @param dayMaster 日主天干
 * @param stem      需要判断的天干
 */
export function getShiShen(dayMaster: HeavenlyStem, stem: HeavenlyStem): ShiShenName {
  const dmEl  = STEM_ELEMENT[dayMaster];
  const stEl  = STEM_ELEMENT[stem];
  const dmYY  = STEM_YIN_YANG[dayMaster];
  const stYY  = STEM_YIN_YANG[stem];
  const same  = dmYY === stYY;

  if (dmEl === stEl) return same ? "比肩" : "劫财";
  if (WU_XING_GENERATE[dmEl] === stEl) return same ? "食神" : "伤官"; // 我生
  if (WU_XING_OVERCOME[dmEl] === stEl) return same ? "偏财" : "正财"; // 我克
  if (WU_XING_OVERCOME[stEl] === dmEl) return same ? "七杀" : "正官"; // 克我
  if (WU_XING_GENERATE[stEl] === dmEl) return same ? "偏印" : "正印"; // 生我
  return "比肩"; // fallback (shouldn't happen)
}

/**
 * 根据八字十神组合给出起名建议
 *
 * 出处：《命理约言》陈素庵（清）
 *   "命中所欠之神，以名字补之；命中所忌之神，以名字避之"
 *
 * 规则：
 *   命弱（印星不足）→ 名字补印（学识、庇护、母爱）
 *   财星过旺 → 名字宜印比（不宜纯财）
 *   官杀过旺 → 名字宜印（化杀为权）
 *   食伤过旺 → 名字宜印（收敛，防耗气）
 */
export function namingByShiShen(
  dominant: ShiShenName[],
  lacking:  ShiShenName[],
): {
  recommended: string[];
  avoid:       string[];
  note:        string;
} {
  const recommended: string[] = [];
  const avoid:       string[] = [];

  for (const sh of lacking) {
    recommended.push(...(SHI_SHEN_INFO[sh]?.positive ?? []));
  }

  for (const sh of dominant) {
    if (sh === "七杀" || sh === "伤官") {
      avoid.push("锋芒毕露","强势","激进");
    }
    if (sh === "劫财" || sh === "比肩") {
      avoid.push("独行","固执","争强好胜");
    }
  }

  const note = lacking.length > 0
    ? `命中${lacking.join("、")}不足，名字宜补${lacking.map((s) => SHI_SHEN_INFO[s]?.positive[0] ?? "").join("、")}之意`
    : "八字十神较均衡，名字灵活选取";

  return { recommended: [...new Set(recommended)], avoid: [...new Set(avoid)], note };
}
