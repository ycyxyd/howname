/**
 * 八卦基础数据 — Eight Trigrams with classical attributions
 *
 * 主要出处：
 *   《周易·说卦传》—— 孔子十翼之一，系统阐述八卦属性、方位、象征
 *   《周易·系辞传》—— "易有太极，是生两仪，两仪生四象，四象生八卦"
 *   《周易·乾卦彖传》—— "大哉乾元，万物资始"
 *   《周易本义》—— 朱熹（南宋）注解，规范化八卦属性体系
 *   《易学启蒙》—— 朱熹、蔡元定合著，五行配八卦之权威依据
 */

export type ElementType = "金" | "木" | "水" | "火" | "土";
export type TrigramName = "乾" | "兑" | "离" | "震" | "巽" | "坎" | "艮" | "坤";

export interface Trigram {
  name:     TrigramName;
  symbol:   string;
  binary:   string;  // "111" 上→下（三爻）
  element:  ElementType;
  nature:   string;  // 自然象
  body:     string;  // 身体对应  《说卦传》第九章
  family:   string;  // 家庭成员  《说卦传》第十章
  season:   string;  // 时令      《说卦传》第五章
  dir:      string;  // 方位（后天八卦文王方位）《说卦传》第五章
  animal:   string;  // 动物      《说卦传》第八章
  color:    string;  // 颜色象征
  virtue:   string;  // 德行象征  《说卦传》
  meaning:  string;  // 综合含义
  keywords: string[];
  /** 说卦传原文 */
  shuoGua:  string;
}

/**
 * 后天八卦方位（文王八卦）
 * 出处：《周易·说卦传》第五章
 *   "帝出乎震，齐乎巽，相见乎离，致役乎坤，
 *    说言乎兑，战乎乾，劳乎坎，成言乎艮"
 *
 * 注：先天八卦（伏羲）方位不同；起名用后天八卦。
 * 出处：《周易折中》李光地（清康熙）编撰，卷首《图说》
 */
export const TRIGRAMS: Record<TrigramName, Trigram> = {
  乾: {
    name: "乾", symbol: "☰", binary: "111",
    element: "金", nature: "天", body: "首", family: "父",
    season: "秋末冬初", dir: "西北", animal: "马", color: "大赤",
    virtue: "健",
    meaning: "天、刚健、创造、君子、父亲",
    keywords: ["天","刚","健","父","君","创造","金","西北","马","首领"],
    shuoGua: "乾，健也。乾为天，为圆，为君，为父，为玉，为金，为寒，为冰，为大赤，为良马，为老马，为瘠马，为驳马，为木果。",
    // 出处：《周易·说卦传》第八章、第十一章
  },
  兑: {
    name: "兑", symbol: "☱", binary: "011",
    element: "金", nature: "泽", body: "口", family: "少女",
    season: "秋", dir: "西", animal: "羊", color: "白",
    virtue: "说（悦）",
    meaning: "喜悦、言说、泽水、少女",
    keywords: ["泽","悦","口","少女","金","西","言","喜"],
    shuoGua: "兑，说也。兑为泽，为少女，为巫，为口舌，为毁折，为附决，其于地也，为刚卤，为妾，为羊。",
    // 出处：《周易·说卦传》第八章、第十一章
  },
  离: {
    name: "离", symbol: "☲", binary: "101",
    element: "火", nature: "火", body: "目", family: "中女",
    season: "夏", dir: "南", animal: "雉（锦鸡）", color: "黄",
    virtue: "丽（附丽）",
    meaning: "光明、文明、附丽、中女、火",
    keywords: ["火","明","目","中女","文","南","光","美丽"],
    shuoGua: "离，丽也，万物皆相见，南方之卦也。离为火，为日，为电，为中女，为甲胄，为戈兵，其于人也，为大腹。",
    // 出处：《周易·说卦传》第五章、第八章、第十一章
  },
  震: {
    name: "震", symbol: "☳", binary: "001",
    element: "木", nature: "雷", body: "足", family: "长男",
    season: "春", dir: "东", animal: "龙", color: "玄黄",
    virtue: "动",
    meaning: "震动、行动、雷、长男、奋发",
    keywords: ["雷","动","足","长男","木","东","龙","奋发"],
    shuoGua: "震，动也。震为雷，为龙，为玄黄，为旉，为大涂，为长子，为决躁，为苍筤竹，为萑苇。其于马也，为善鸣，为馵足，为作足，为的颡。其于稼也，为反生。其究为健，为蕃鲜。",
    // 出处：《周易·说卦传》第八章、第十一章
  },
  巽: {
    name: "巽", symbol: "☴", binary: "110",
    element: "木", nature: "风", body: "股", family: "长女",
    season: "春末夏初", dir: "东南", animal: "鸡", color: "白",
    virtue: "入（渗入）",
    meaning: "柔顺、渗透、风、长女",
    keywords: ["风","顺","股","长女","木","东南","鸡","渗透"],
    shuoGua: "巽，入也。巽为木，为风，为长女，为绳直，为工，为白，为长，为高，为进退，为不果，为臭。其于人也，为寡发，为广颡，为多白眼，为近利市三倍。其究为躁卦。",
    // 出处：《周易·说卦传》第八章、第十一章
  },
  坎: {
    name: "坎", symbol: "☵", binary: "010",
    element: "水", nature: "水", body: "耳", family: "中男",
    season: "冬", dir: "北", animal: "豕（猪）", color: "赤",
    virtue: "陷（流动险陷）",
    meaning: "险陷、流动、智慧、中男、水",
    keywords: ["水","险","耳","中男","智","北","流","深"],
    shuoGua: "坎，陷也。坎为水，为沟渎，为隐伏，为矫輮，为弓轮，其于人也，为加忧，为心病，为耳痛，为血卦，为赤。其于马也，为美脊，为亟心，为下首，为薄蹄，为曳。其于舆也，为多眚，为通，为月，为盗。其于木也，为坚多心。",
    // 出处：《周易·说卦传》第八章、第十一章
  },
  艮: {
    name: "艮", symbol: "☶", binary: "100",
    element: "土", nature: "山", body: "手", family: "少男",
    season: "冬末春初", dir: "东北", animal: "狗", color: "黑",
    virtue: "止",
    meaning: "止、笃实、稳重、少男、山",
    keywords: ["山","止","手","少男","土","东北","狗","稳重"],
    shuoGua: "艮，止也。艮为山，为径路，为小石，为门阙，为果蓏，为阍寺，为指，为狗，为鼠，为黔喙之属。其于木也，为坚多节。",
    // 出处：《周易·说卦传》第八章、第十一章
  },
  坤: {
    name: "坤", symbol: "☷", binary: "000",
    element: "土", nature: "地", body: "腹", family: "母",
    season: "季秋（农历六月）", dir: "西南", animal: "牛", color: "黑",
    virtue: "顺",
    meaning: "柔顺、包容、厚德、母亲、大地",
    keywords: ["地","柔","腹","母","土","西南","牛","厚德"],
    shuoGua: "坤，顺也。坤为地，为母，为布，为釜，为吝啬，为均，为子母牛，为大舆，为文，为众，为柄，其于地也，为黑。",
    // 出处：《周易·说卦传》第八章、第十一章
  },
};

export const TRIGRAM_BY_BINARY: Record<string, Trigram> = Object.fromEntries(
  Object.values(TRIGRAMS).map((t) => [t.binary, t])
);

/**
 * 五行相生（相生序列）
 *
 * 出处：《尚书·洪范》"五行：一曰水，二曰火，三曰木，四曰金，五曰土"
 *       《春秋繁露·五行之义》董仲舒（西汉）
 *       《黄帝内经·素问·五运行大论》"木生火，火生土，土生金，金生水，水生木"
 *
 * 口诀：木生火，火生土，土生金，金生水，水生木。
 */
export const WU_XING_GENERATE: Record<ElementType, ElementType> = {
  木: "火", 火: "土", 土: "金", 金: "水", 水: "木",
};

/**
 * 五行相克（相克序列）
 *
 * 出处：《黄帝内经·素问·宝命全形论》
 *       《春秋繁露·五行相胜》董仲舒（西汉）"木胜土，土胜水，水胜火，火胜金，金胜木"
 *
 * 口诀：木克土，土克水，水克火，火克金，金克木。
 */
export const WU_XING_OVERCOME: Record<ElementType, ElementType> = {
  木: "土", 土: "水", 水: "火", 火: "金", 金: "木",
};

/**
 * 五行相泄（我生者为泄我）
 * 出处：《滴天髓》任铁樵注 "生我者为印，我生者为食伤，克我者为官杀，我克者为财，同我者为比劫"
 */
export const WU_XING_DRAIN: Record<ElementType, ElementType> = {
  木: "火", 火: "土", 土: "金", 金: "水", 水: "木",
  // 与相生方向相同——我生者泄我之气
};

/** Tailwind style tokens for UI */
export const FIVE_ELEMENTS: Record<ElementType, { color: string; bg: string; text: string; border: string }> = {
  金: { color: "#d4af37", bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-300" },
  木: { color: "#22c55e", bg: "bg-green-50",  text: "text-green-700",  border: "border-green-300"  },
  水: { color: "#3b82f6", bg: "bg-blue-50",   text: "text-blue-700",   border: "border-blue-300"   },
  火: { color: "#ef4444", bg: "bg-red-50",    text: "text-red-700",    border: "border-red-300"    },
  土: { color: "#a16207", bg: "bg-amber-50",  text: "text-amber-700",  border: "border-amber-300"  },
};

/**
 * 两个五行之间的亲和度评分
 *
 * 出处：《渊海子平》（宋·徐升）五行生克制化理论
 *       《三命通会》（明·万民英）喜忌分析框架
 *
 * 评分逻辑：
 *   生（相生）→ +2   我生彼（泄我，中等）→ +1
 *   克（相克）→ -2   我克彼（耗我，微）→ -1
 *   同         →  0
 */
export function elementAffinity(el1: ElementType, el2: ElementType): number {
  if (el1 === el2) return 0;
  if (WU_XING_GENERATE[el1] === el2) return 2;  // el1 生 el2
  if (WU_XING_OVERCOME[el1] === el2) return -2; // el1 克 el2
  if (WU_XING_GENERATE[el2] === el1) return 1;  // el2 生 el1（被生）
  if (WU_XING_OVERCOME[el2] === el1) return -1; // el2 克 el1（被克）
  return 0;
}

/**
 * 五行与季节对应（旺相休囚死）
 *
 * 出处：《素问·四气调神大论》；《三命通会·五行旺相休囚死》
 *
 * 春：木旺、火相、土死、金囚、水休
 * 夏：火旺、土相、金死、水囚、木休
 * 秋：金旺、水相、木死、火囚、土休
 * 冬：水旺、木相、火死、土囚、金休
 * 四季末（辰戌丑未）：土旺
 */
export type SeasonName = "春" | "夏" | "秋" | "冬";

export const ELEMENT_SEASON_STRENGTH: Record<SeasonName, Record<ElementType, number>> = {
  春: { 木:4, 火:3, 土:1, 金:2, 水:2 }, // 旺4 相3 休2 囚2 死1
  夏: { 火:4, 土:3, 金:1, 水:2, 木:2 },
  秋: { 金:4, 水:3, 木:1, 火:2, 土:2 },
  冬: { 水:4, 木:3, 火:1, 土:2, 金:2 },
};
