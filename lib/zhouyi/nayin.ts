/**
 * 纳音五行 — Nayin (Sound-納) Five Elements
 *
 * ═══════════════════════════════════════════════════════
 * 出处（经典依据）：
 *
 * 1. 《珞琭子三命消息赋》（唐代）
 *    "五行有纳音之法，以音克之，以音生之"
 *    最早将纳音五行系统化应用于命理学
 *
 * 2. 《渊海子平》 徐升著（宋）
 *    卷一"论纳音" —— 六十甲子纳音五行表的权威整理
 *    "甲子乙丑海中金，丙寅丁卯炉中火……"（六十甲子纳音歌）
 *
 * 3. 《三命通会》 万民英著（明）
 *    卷一"论纳音五行" —— 详细阐述纳音的起源和计算原理
 *    理论来源：《吕氏春秋》十二律配五行，再经汉代音律学发展
 *
 * 4. 《神峰通考》 张楠著（明）
 *    纳音五行在八字批命中的具体应用方法
 *
 * 5. 《五行大义》 萧吉著（隋）
 *    卷三"论纳音"—— 最早系统记录纳音理论的典籍
 *    "以五声十二律相配，而后得纳音"
 *
 * ───────────────────────────────────────────────────────
 * 算法原理：
 *   六十甲子 → 每两个相邻干支共用一个纳音五行
 *   计算公式（一种数理方法）：
 *     干序（甲=0...癸=9）+ 支序（子=0...亥=11）→ 纳音序号
 *     纳音序号 % 5 → 五行（木火土金水）
 *   实际使用预置表更可靠。
 * ═══════════════════════════════════════════════════════
 */

import type { ElementType } from "./trigrams";

export interface NayinEntry {
  /** 天干地支组合（两个） */
  pairs:    [string, string];
  /** 纳音五行名称（如"海中金"） */
  nayinName: string;
  /** 五行属性 */
  element:  ElementType;
  /** 象征含义 */
  meaning:  string;
  /** 命理寓意（适合起名参考） */
  namingRef: string;
}

/**
 * 六十甲子纳音五行完整表
 *
 * 出处：《渊海子平》卷一·纳音歌
 *   "甲子乙丑海中金，丙寅丁卯炉中火，
 *    戊辰己巳大林木，庚午辛未路旁土，
 *    壬申癸酉剑锋金，甲戌乙亥山头火，
 *    丙子丁丑涧下水，戊寅己卯城头土，
 *    庚辰辛巳白蜡金，壬午癸未杨柳木，
 *    甲申乙酉泉中水，丙戌丁亥屋上土，
 *    戊子己丑霹雳火，庚寅辛卯松柏木，
 *    壬辰癸巳长流水，甲午乙未沙中金，
 *    丙申丁酉山下火，戊戌己亥平地木，
 *    庚子辛丑壁上土，壬寅癸卯金箔金，
 *    甲辰乙巳覆灯火，丙午丁未天河水，
 *    戊申己酉大驿土，庚戌辛亥钗钏金，
 *    壬子癸丑桑柘木，甲寅乙卯大溪水，
 *    丙辰丁巳沙中土，戊午己未天上火，
 *    庚申辛酉石榴木，壬戌癸亥大海水。"
 */
export const NAYIN_TABLE: NayinEntry[] = [
  {
    pairs: ["甲子","乙丑"], nayinName: "海中金", element: "金",
    meaning: "潜藏于深海之金，尚未发掘，蕴藏无穷",
    namingRef: "宜取含水、深、藏、潜、泽之字，忌锋芒毕露",
  },
  {
    pairs: ["丙寅","丁卯"], nayinName: "炉中火", element: "火",
    meaning: "熔炉中炽燃之火，可冶炼万物",
    namingRef: "宜取明亮、温暖、熔炼、向上之字，忌冷湿",
  },
  {
    pairs: ["戊辰","己巳"], nayinName: "大林木", element: "木",
    meaning: "参天大树，根深叶茂，威仪堂堂",
    namingRef: "宜取高大、茂盛、刚直、生长之字",
  },
  {
    pairs: ["庚午","辛未"], nayinName: "路旁土", element: "土",
    meaning: "路旁坚实之土，承载往来行人",
    namingRef: "宜取实在、承载、踏实、通达之字",
  },
  {
    pairs: ["壬申","癸酉"], nayinName: "剑锋金", element: "金",
    meaning: "宝剑之锋，锐利无比",
    namingRef: "宜取锐利、果断、英武之字，忌阴柔绵软",
  },
  {
    pairs: ["甲戌","乙亥"], nayinName: "山头火", element: "火",
    meaning: "山顶之火，高照四方，光明远大",
    namingRef: "宜取高远、光明、坚定、照耀之字",
  },
  {
    pairs: ["丙子","丁丑"], nayinName: "涧下水", element: "水",
    meaning: "山涧溪流，清澈幽深",
    namingRef: "宜取清、流、幽、澈、灵动之字",
  },
  {
    pairs: ["戊寅","己卯"], nayinName: "城头土", element: "土",
    meaning: "城墙高筑之土，坚固稳重，守护一方",
    namingRef: "宜取坚守、稳重、保护、方正之字",
  },
  {
    pairs: ["庚辰","辛巳"], nayinName: "白蜡金", element: "金",
    meaning: "洁白如蜡之金，纯洁明亮",
    namingRef: "宜取纯洁、精致、光泽、华美之字",
  },
  {
    pairs: ["壬午","癸未"], nayinName: "杨柳木", element: "木",
    meaning: "柔软婀娜的杨柳，随风摇曳",
    namingRef: "宜取柔韧、优美、适应、清雅之字",
  },
  {
    pairs: ["甲申","乙酉"], nayinName: "泉中水", element: "水",
    meaning: "甘泉涌出，滋养万物",
    namingRef: "宜取清泉、润泽、源源不绝、奉献之字",
  },
  {
    pairs: ["丙戌","丁亥"], nayinName: "屋上土", element: "土",
    meaning: "房屋覆土，遮风避雨，庇护安宁",
    namingRef: "宜取安家、庇护、温暖、宁静之字",
  },
  {
    pairs: ["戊子","己丑"], nayinName: "霹雳火", element: "火",
    meaning: "雷电闪光之火，震撼有力，惊天动地",
    namingRef: "宜取奔放、震动、奋发、振兴之字，宜刚不宜柔",
  },
  {
    pairs: ["庚寅","辛卯"], nayinName: "松柏木", element: "木",
    meaning: "松柏常青，坚韧不拔，历经风霜",
    namingRef: "宜取坚毅、长青、不屈、品格高洁之字",
  },
  {
    pairs: ["壬辰","癸巳"], nayinName: "长流水", element: "水",
    meaning: "长江大河，奔流不息，源远流长",
    namingRef: "宜取奔涌、远大、不息、浩瀚之字",
  },
  {
    pairs: ["甲午","乙未"], nayinName: "沙中金", element: "金",
    meaning: "沙里淘金，历经磨练方显价值",
    namingRef: "宜取磨砺、价值、珍贵、历练之字",
  },
  {
    pairs: ["丙申","丁酉"], nayinName: "山下火", element: "火",
    meaning: "山脚薪火，温暖有余，用途广泛",
    namingRef: "宜取温暖、实用、燃烧、照明之字",
  },
  {
    pairs: ["戊戌","己亥"], nayinName: "平地木", element: "木",
    meaning: "平地生长之木，普及广泛，平实无华",
    namingRef: "宜取平实、广布、亲民、茂盛之字",
  },
  {
    pairs: ["庚子","辛丑"], nayinName: "壁上土", element: "土",
    meaning: "墙壁之土，整齐规矩，有则有方",
    namingRef: "宜取规矩、整洁、方正、守则之字",
  },
  {
    pairs: ["壬寅","癸卯"], nayinName: "金箔金", element: "金",
    meaning: "金箔薄而闪亮，华美珍贵",
    namingRef: "宜取华美、珍稀、装饰、光辉之字",
  },
  {
    pairs: ["甲辰","乙巳"], nayinName: "覆灯火", element: "火",
    meaning: "灯焰覆罩，明亮柔和，照亮近处",
    namingRef: "宜取温和、明亮、照耀近处、守护之字",
  },
  {
    pairs: ["丙午","丁未"], nayinName: "天河水", element: "水",
    meaning: "天上银河，浩瀚无垠，神圣高远",
    namingRef: "宜取高远、浩瀚、神圣、灵秀之字",
  },
  {
    pairs: ["戊申","己酉"], nayinName: "大驿土", element: "土",
    meaning: "驿站大道之土，四通八达，广结人缘",
    namingRef: "宜取通达、广结、行远、交流之字",
  },
  {
    pairs: ["庚戌","辛亥"], nayinName: "钗钏金", element: "金",
    meaning: "首饰之金，精致华美，女性之象",
    namingRef: "宜取精致、华美、温婉、雅丽之字（尤适女名）",
  },
  {
    pairs: ["壬子","癸丑"], nayinName: "桑柘木", element: "木",
    meaning: "桑树柘树，有用之材，养蚕丝绸之源",
    namingRef: "宜取实用、奉献、勤劳、有益之字",
  },
  {
    pairs: ["甲寅","乙卯"], nayinName: "大溪水", element: "水",
    meaning: "大溪奔流，活泼有力，滋养两岸",
    namingRef: "宜取活泼、奔涌、滋养、开阔之字",
  },
  {
    pairs: ["丙辰","丁巳"], nayinName: "沙中土", element: "土",
    meaning: "细沙之中土质，散而不凝，需积累方成",
    namingRef: "宜取积累、聚合、坚持、沉淀之字",
  },
  {
    pairs: ["戊午","己未"], nayinName: "天上火", element: "火",
    meaning: "日光天火，最为炽盛，普照万物",
    namingRef: "宜取光明、普照、炽热、领导之字，此为火中最旺",
  },
  {
    pairs: ["庚申","辛酉"], nayinName: "石榴木", element: "木",
    meaning: "石榴树木，多子多福，硕果累累",
    namingRef: "宜取丰盛、多子、喜庆、富饶之字",
  },
  {
    pairs: ["壬戌","癸亥"], nayinName: "大海水", element: "水",
    meaning: "大海汪洋，包容万物，深不可测",
    namingRef: "宜取博大、包容、深厚、无边之字",
  },
];

/** 查找某干支的纳音五行 */
export function getNayin(ganZhi: string): NayinEntry | undefined {
  return NAYIN_TABLE.find((e) => e.pairs.includes(ganZhi));
}

/**
 * 纳音五行在起名中的应用逻辑
 *
 * 出处：《三命通会》万民英（明）"论纳音补救"
 *   "纳音所欠之五行，以名字之字义、字形、字音补之"
 *   命理家认为名字可以补充八字五行之不足
 *
 * 应用规则：
 *   1. 查年柱纳音 → 了解"本命元素"
 *   2. 结合日柱纳音 → 确定五行补泻方向
 *   3. 名字选字应补不足五行 / 回避忌讳五行
 */
export function nayinSuggestion(yearNayin: NayinEntry, dayNayin: NayinEntry): {
  complement: ElementType[];
  avoid:      ElementType[];
  note:       string;
} {
  const yearEl = yearNayin.element;
  const dayEl  = dayNayin.element;

  // 补 = 生我之元素 + 同我之元素（若弱）
  // 避 = 克我之元素
  const WU_XING_GENERATE_MAP: Record<ElementType, ElementType> = {
    木:"火", 火:"土", 土:"金", 金:"水", 水:"木",
  };
  const WU_XING_OVERCOME_MAP: Record<ElementType, ElementType> = {
    木:"土", 土:"水", 水:"火", 火:"金", 金:"木",
  };

  const generatesDay = (Object.keys(WU_XING_GENERATE_MAP) as ElementType[]).find(
    (k) => WU_XING_GENERATE_MAP[k] === dayEl
  )!;
  const overcomeDay  = (Object.keys(WU_XING_OVERCOME_MAP) as ElementType[]).find(
    (k) => WU_XING_OVERCOME_MAP[k] === dayEl
  )!;

  return {
    complement: [generatesDay, dayEl].filter((e, i, a) => a.indexOf(e) === i) as ElementType[],
    avoid:      [overcomeDay] as ElementType[],
    note:       `年柱纳音${yearNayin.nayinName}(${yearEl})，日柱纳音${dayNayin.nayinName}(${dayEl})，名字宜补${generatesDay}或${dayEl}，忌${overcomeDay}。`,
  };
}
