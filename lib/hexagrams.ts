export interface Hexagram {
  id: number;
  name: string;
  pinyin: string;
  symbol: string;
  lines: [0 | 1, 0 | 1, 0 | 1, 0 | 1, 0 | 1, 0 | 1]; // 0=yin, 1=yang, bottom→top
  upper: string;
  lower: string;
  judgment: string;
  image: string;
  meaning: string;
  keywords: string[];
  element: "金" | "木" | "水" | "火" | "土";
  fortune: "大吉" | "吉" | "中" | "凶" | "大凶";
}

export const HEXAGRAMS: Hexagram[] = [
  {
    id: 1, name: "乾", pinyin: "qián", symbol: "☰☰",
    lines: [1,1,1,1,1,1],
    upper: "乾", lower: "乾",
    judgment: "乾，元亨利贞。",
    image: "天行健，君子以自强不息。",
    meaning: "天、刚健、阳气、创造、领导力",
    keywords: ["刚健", "创造", "领导", "成功", "天"],
    element: "金", fortune: "大吉",
  },
  {
    id: 2, name: "坤", pinyin: "kūn", symbol: "☷☷",
    lines: [0,0,0,0,0,0],
    upper: "坤", lower: "坤",
    judgment: "坤，元亨，利牝马之贞。",
    image: "地势坤，君子以厚德载物。",
    meaning: "地、柔顺、包容、孕育、母性",
    keywords: ["柔顺", "包容", "厚德", "地", "孕育"],
    element: "土", fortune: "大吉",
  },
  {
    id: 3, name: "屯", pinyin: "zhūn", symbol: "☵☳",
    lines: [1,0,0,0,1,0],
    upper: "坎", lower: "震",
    judgment: "屯，元亨利贞，勿用有攸往，利建侯。",
    image: "云雷屯，君子以经纶。",
    meaning: "草木萌生、初创艰难、奠定基础",
    keywords: ["萌生", "初创", "坚韧", "基础"],
    element: "水", fortune: "中",
  },
  {
    id: 11, name: "泰", pinyin: "tài", symbol: "☷☰",
    lines: [1,1,1,0,0,0],
    upper: "坤", lower: "乾",
    judgment: "泰，小往大来，吉亨。",
    image: "天地交泰，后以财成天地之道。",
    meaning: "通泰顺畅、阴阳交和、事业兴旺",
    keywords: ["通泰", "和顺", "兴旺", "交融"],
    element: "土", fortune: "大吉",
  },
  {
    id: 14, name: "大有", pinyin: "dà yǒu", symbol: "☰☲",
    lines: [0,1,1,1,1,1],
    upper: "离", lower: "乾",
    judgment: "大有，元亨。",
    image: "火在天上，大有，君子以遏恶扬善。",
    meaning: "大有收获、光明正大、功成名就",
    keywords: ["大有", "收获", "光明", "成就"],
    element: "火", fortune: "大吉",
  },
  {
    id: 17, name: "随", pinyin: "suí", symbol: "☱☳",
    lines: [1,0,0,0,1,1],
    upper: "兑", lower: "震",
    judgment: "随，元亨利贞，无咎。",
    image: "泽中有雷，随，君子以向晦入宴息。",
    meaning: "随时顺势、灵活应变、随机应变",
    keywords: ["随顺", "灵活", "顺势", "适应"],
    element: "金", fortune: "吉",
  },
  {
    id: 25, name: "无妄", pinyin: "wú wàng", symbol: "☰☳",
    lines: [1,0,0,1,1,1],
    upper: "乾", lower: "震",
    judgment: "无妄，元亨利贞。",
    image: "天下雷行物与无妄，先王以茂对时育万物。",
    meaning: "真诚无妄、顺天而行、诚实守信",
    keywords: ["真诚", "无妄", "顺天", "诚信"],
    element: "木", fortune: "吉",
  },
  {
    id: 31, name: "咸", pinyin: "xián", symbol: "☱☶",
    lines: [0,0,1,1,1,0],
    upper: "兑", lower: "艮",
    judgment: "咸，亨，利贞，取女吉。",
    image: "山上有泽，咸，君子以虚受人。",
    meaning: "感应交流、男女相感、包容开放",
    keywords: ["感应", "交流", "包容", "开放"],
    element: "金", fortune: "吉",
  },
  {
    id: 42, name: "益", pinyin: "yì", symbol: "☴☳",
    lines: [1,0,0,1,1,0],
    upper: "巽", lower: "震",
    judgment: "益，利有攸往，利涉大川。",
    image: "风雷益，君子以见善则迁，有过则改。",
    meaning: "增益进步、有所增益、向善而行",
    keywords: ["增益", "进步", "向善", "改进"],
    element: "木", fortune: "吉",
  },
  {
    id: 63, name: "既济", pinyin: "jì jì", symbol: "☵☲",
    lines: [1,0,1,0,1,0],
    upper: "坎", lower: "离",
    judgment: "既济，亨，小利贞，初吉终乱。",
    image: "水在火上，既济，君子以思患而预防之。",
    meaning: "功成圆满、事已成就、防患未然",
    keywords: ["圆满", "成就", "完成", "防患"],
    element: "水", fortune: "吉",
  },
  {
    id: 64, name: "未济", pinyin: "wèi jì", symbol: "☲☵",
    lines: [0,1,0,1,0,1],
    upper: "离", lower: "坎",
    judgment: "未济，亨，小狐汔济，濡其尾，无攸利。",
    image: "火在水上，未济，君子以慎辨物居方。",
    meaning: "未竟之事、继续努力、前途光明",
    keywords: ["未竟", "努力", "前途", "光明"],
    element: "火", fortune: "中",
  },
];

export function getHexagramById(id: number): Hexagram | undefined {
  return HEXAGRAMS.find((h) => h.id === id);
}

export function getRandomHexagram(): Hexagram {
  return HEXAGRAMS[Math.floor(Math.random() * HEXAGRAMS.length)];
}

export const FIVE_ELEMENTS = {
  金: { color: "#d4af37", bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-300" },
  木: { color: "#22c55e", bg: "bg-green-50",  text: "text-green-700",  border: "border-green-300"  },
  水: { color: "#3b82f6", bg: "bg-blue-50",   text: "text-blue-700",   border: "border-blue-300"   },
  火: { color: "#ef4444", bg: "bg-red-50",    text: "text-red-700",    border: "border-red-300"    },
  土: { color: "#a16207", bg: "bg-amber-50",  text: "text-amber-700",  border: "border-amber-300"  },
};
