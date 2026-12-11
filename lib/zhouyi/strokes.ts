/**
 * Chinese character stroke count database.
 * Covers common characters used in Chinese names.
 * Used for 三才五格 (Three Powers / Five Pillars) numerology.
 */

const STROKE_MAP: Record<string, number> = {
  // 1
  "一":1,"乙":1,"了":1,
  // 2
  "二":2,"十":2,"人":2,"又":2,"力":2,"儿":2,"入":2,"八":2,"几":2,"刀":2,
  // 3
  "三":3,"工":3,"土":3,"口":3,"山":3,"川":3,"千":3,"小":3,"子":3,"飞":3,
  // 4
  "中":4,"文":4,"天":4,"元":4,"公":4,"云":4,"友":4,"心":4,"水":4,"木":4,
  "火":4,"月":4,"日":4,"父":4,"止":4,"王":4,"风":4,"内":4,"开":4,"夫":4,
  "太":4,"比":4,"书":4,
  // 5
  "主":5,"玉":5,"生":5,"北":5,"叶":5,"古":5,"石":5,"乐":5,"本":5,"东":5,
  "平":5,"付":5,"代":5,"兰":5,"立":5,"令":5,"白":5,"用":5,"永":5,"弘":5,
  "世":5,"以":5,"冯":5,
  // 6
  "安":6,"关":6,"合":6,"华":6,"光":6,"成":6,"百":6,"伟":6,"地":6,"在":6,
  "色":6,"有":6,"行":6,"当":6,"先":6,"兴":6,"汉":6,"江":6,"年":6,"网":6,
  "好":6,"如":6,"妃":6,"达":6,"许":6,"芷":7,
  // 7
  "志":7,"男":7,"花":7,"村":7,"我":7,"你":7,"体":7,"作":7,"何":7,"声":7,
  "君":7,"希":7,"来":7,"李":7,"材":7,"吴":7,"余":7,"改":7,"运":7,"形":7,
  "张":7,"陈":7,"杨":7,"宋":7,"邓":7,
  // 8
  "明":8,"知":8,"青":8,"易":8,"金":8,"昌":8,"武":8,"岳":8,"英":8,"征":8,
  "泽":8,"学":8,"和":8,"宗":8,"玫":8,"采":8,"妹":8,"定":8,"宝":8,"承":8,
  "周":8,"林":8,"韵":8,"坤":8,"岚":7,
  // 9
  "美":9,"春":9,"南":9,"相":9,"思":9,"建":9,"度":9,"亮":9,"律":9,"品":9,
  "信":9,"保":9,"政":9,"珍":9,"前":9,"红":9,"洋":9,"泉":9,"音":9,"修":9,
  "赵":9,"胡":9,"昱":9,
  // 10
  "真":10,"海":10,"高":10,"原":10,"根":10,"格":10,"特":10,"热":10,"起":10,
  "素":10,"桂":10,"益":10,"展":10,"积":10,"桐":10,"浩":10,"家":10,"峰":10,
  "通":10,"茵":10,"徐":10,"孙":10,"郭":10,"唐":10,"宸":10,
  // 11
  "清":11,"深":11,"理":11,"晨":11,"彩":11,"雪":11,"康":11,"健":11,"梁":11,
  "梦":11,"渔":11,"望":11,"从":11,"情":11,"乾":11,"旋":11,"翊":11,"淳":11,
  "黄":11,"谢":11,"盛":11,
  // 12
  "博":12,"景":12,"晴":12,"善":12,"喜":12,"富":12,"然":12,"寒":12,"道":12,
  "雅":12,"期":12,"裕":12,"智":12,"翔":12,"朝":12,"韩":12,
  // 13
  "嘉":13,"诗":13,"瑞":13,"源":13,"新":13,"谦":13,"意":13,"锦":13,"福":13,
  "路":13,"慈":13,"煜":13,"楠":13,"溪":13,"若":13,
  // 14
  "静":14,"璇":14,"碧":14,"慧":14,"瑶":14,"爱":14,"境":14,"赫":14,"语":14,
  "嫣":14,"婉":14,
  // 15
  "潮":15,"霞":15,"德":15,"澄":15,"蕾":15,"范":15,
  // 16
  "燕":16,"颖":16,"凝":16,"澜":16,"霖":16,"熙":16,
  // 17
  "馨":17,"璐":17,"蕊":17,"翼":17,"骞":17,
  // 18
  "藤":18,
  // 19
  "疆":19,
  // 20
  "灏":20,
  // Additional common name chars (no duplicates with above)
  "朱":6,"马":10,"郑":8,
  "罗":8,"允":4,"泰":10,
  "宏":7,
  "媛":12,"竹":6,"晓":10,"涵":11,"灵":7,
  "萱":12,"佳":8,"雨":8,
  // 起名知识库常用字补充
  "初":7,"恒":9,"琢":12,"欣":8,"悦":11,
  "宁":14,"仁":4,"义":13,"诚":14,"舒":12,"亦":6,
  "鹏":19,"星":9,"驰":13,"曦":20,"鑫":24,"鹤":15,
};

export function getStrokeCount(char: string): number {
  return STROKE_MAP[char] ?? 8;
}

export function getNameStrokes(name: string): number[] {
  return name.split("").map(getStrokeCount);
}

export function getTotalStrokes(name: string): number {
  return getNameStrokes(name).reduce((a, b) => a + b, 0);
}

// ─── 三才五格 (Three Powers / Five Pillars) ──────────────────────────────────

export interface FiveGrids {
  tianGe: number;
  renGe:  number;
  diGe:   number;
  zongGe: number;
  waiGe:  number;
}

const AUSPICIOUS_NUMBERS = new Set([1,3,5,6,8,11,13,15,16,18,21,23,24,25,29,31,32,33,35,37,39,41,45,47,48,52,57,58,61,63,65,67,68]);
const INAUSPICIOUS_NUMBERS = new Set([4,9,10,12,14,19,20,22,26,28,34,36,40,44,46,54,56,62,64,66]);

export function gridFortune(n: number): "吉" | "中" | "凶" {
  const mod = n > 81 ? n % 81 : n;
  if (AUSPICIOUS_NUMBERS.has(mod)) return "吉";
  if (INAUSPICIOUS_NUMBERS.has(mod)) return "凶";
  return "中";
}

export function computeFiveGrids(surname: string, givenName: string): FiveGrids {
  const surStrokes  = getNameStrokes(surname);
  const nameStrokes = getNameStrokes(givenName);

  const surTotal  = surStrokes.reduce((a, b) => a + b, 0);
  const nameTotal = nameStrokes.reduce((a, b) => a + b, 0);

  const tianGe = surname.length === 1 ? surTotal + 1 : surTotal;
  const renGe  = surStrokes[surStrokes.length - 1] + (nameStrokes[0] ?? 0);
  const diGe   = givenName.length === 1 ? nameTotal + 1 : nameTotal;
  const zongGe = surTotal + nameTotal;
  const waiGe  = Math.max(1, zongGe - renGe + 1);

  return { tianGe, renGe, diGe, zongGe, waiGe };
}

export function gridToElement(n: number): import("./trigrams").ElementType {
  const elements: import("./trigrams").ElementType[] = ["木","火","土","金","水"];
  const idx = Math.floor(((n - 1) % 10) / 2);
  return elements[idx] ?? "土";
}
