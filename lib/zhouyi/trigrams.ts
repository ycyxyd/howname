export type ElementType = "金" | "木" | "水" | "火" | "土";
export type TrigramName = "乾" | "兑" | "离" | "震" | "巽" | "坎" | "艮" | "坤";

export interface Trigram {
  name:    TrigramName;
  symbol:  string;
  unicode: string;
  binary:  string; // "111" top→bottom
  element: ElementType;
  nature:  string;
  body:    string;  // 身体对应
  season:  string;
  dir:     string;  // 方位
  animal:  string;
  meaning: string;
  keywords: string[];
}

export const TRIGRAMS: Record<TrigramName, Trigram> = {
  乾: {
    name: "乾", symbol: "☰", unicode: "䷀", binary: "111",
    element: "金", nature: "天", body: "首",
    season: "秋", dir: "西北", animal: "马",
    meaning: "刚健、创造、天、父",
    keywords: ["天","刚","健","父","君","金","西北"],
  },
  兑: {
    name: "兑", symbol: "☱", unicode: "䷹", binary: "011",
    element: "金", nature: "泽", body: "口",
    season: "秋", dir: "西", animal: "羊",
    meaning: "喜悦、言说、泽、少女",
    keywords: ["泽","悦","口","少女","金","西"],
  },
  离: {
    name: "离", symbol: "☲", unicode: "䷀", binary: "101",
    element: "火", nature: "火", body: "目",
    season: "夏", dir: "南", animal: "雉",
    meaning: "光明、文明、火、中女",
    keywords: ["火","明","目","中女","文","南"],
  },
  震: {
    name: "震", symbol: "☳", unicode: "䷲", binary: "001",
    element: "木", nature: "雷", body: "足",
    season: "春", dir: "东", animal: "龙",
    meaning: "震动、行动、雷、长男",
    keywords: ["雷","动","足","长男","木","东"],
  },
  巽: {
    name: "巽", symbol: "☴", unicode: "䷸", binary: "110",
    element: "木", nature: "风", body: "股",
    season: "春", dir: "东南", animal: "鸡",
    meaning: "顺从、渗入、风、长女",
    keywords: ["风","顺","股","长女","木","东南"],
  },
  坎: {
    name: "坎", symbol: "☵", unicode: "䷜", binary: "010",
    element: "水", nature: "水", body: "耳",
    season: "冬", dir: "北", animal: "豕",
    meaning: "险陷、流动、水、中男",
    keywords: ["水","险","耳","中男","智","北"],
  },
  艮: {
    name: "艮", symbol: "☶", unicode: "䷳", binary: "100",
    element: "土", nature: "山", body: "手",
    season: "冬→春", dir: "东北", animal: "狗",
    meaning: "止、笃实、山、少男",
    keywords: ["山","止","手","少男","土","东北"],
  },
  坤: {
    name: "坤", symbol: "☷", unicode: "䷁", binary: "000",
    element: "土", nature: "地", body: "腹",
    season: "季秋", dir: "西南", animal: "牛",
    meaning: "柔顺、包容、地、母",
    keywords: ["地","柔","腹","母","土","西南"],
  },
};

export const TRIGRAM_BY_BINARY: Record<string, Trigram> = Object.fromEntries(
  Object.values(TRIGRAMS).map((t) => [t.binary, t])
);

/** Wu Xing generation cycle (相生) */
export const WU_XING_GENERATE: Record<ElementType, ElementType> = {
  木: "火", 火: "土", 土: "金", 金: "水", 水: "木",
};

/** Wu Xing overcoming cycle (相克) */
export const WU_XING_OVERCOME: Record<ElementType, ElementType> = {
  木: "土", 土: "水", 水: "火", 火: "金", 金: "木",
};

/** Tailwind style map for UI rendering */
export const FIVE_ELEMENTS: Record<ElementType, { color: string; bg: string; text: string; border: string }> = {
  金: { color: "#d4af37", bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-300" },
  木: { color: "#22c55e", bg: "bg-green-50",  text: "text-green-700",  border: "border-green-300"  },
  水: { color: "#3b82f6", bg: "bg-blue-50",   text: "text-blue-700",   border: "border-blue-300"   },
  火: { color: "#ef4444", bg: "bg-red-50",    text: "text-red-700",    border: "border-red-300"    },
  土: { color: "#a16207", bg: "bg-amber-50",  text: "text-amber-700",  border: "border-amber-300"  },
};

/** Score of el2 FROM el1's perspective (生+2, 克-2, 被生+1, 被克-1, same+0) */
export function elementAffinity(el1: ElementType, el2: ElementType): number {
  if (el1 === el2) return 0;
  if (WU_XING_GENERATE[el1] === el2) return 2;
  if (WU_XING_OVERCOME[el1] === el2) return -2;
  if (WU_XING_GENERATE[el2] === el1) return 1;
  if (WU_XING_OVERCOME[el2] === el1) return -1;
  return 0;
}
