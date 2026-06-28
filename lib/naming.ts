import { HEXAGRAMS, getRandomHexagram } from "./hexagrams";
import type { Hexagram } from "./hexagrams";

export type NamingType = "baby" | "company" | "shop" | "website" | "test";

export interface NameResult {
  id: string;
  name: string;
  pinyin: string;
  score: number;
  brief: string;
  hexagram: Hexagram;
  wuxing: string;
  strokes: number[];
  poetry: string;
  poetrySource: string;
  meaning: string;
  auspicious: string;
  characters: CharacterDetail[];
}

export interface CharacterDetail {
  char: string;
  pinyin: string;
  strokes: number;
  meaning: string;
  wuxing: "金" | "木" | "水" | "火" | "土";
}

const BABY_NAMES_MALE = [
  { name: "浩然", pinyin: "hào rán", poetry: "浩然之气，至大至刚", poetrySource: "《孟子·公孙丑上》" },
  { name: "修远", pinyin: "xiū yuǎn", poetry: "路漫漫其修远兮，吾将上下而求索", poetrySource: "屈原《离骚》" },
  { name: "承乾", pinyin: "chéng qián", poetry: "乾道变化，各正性命", poetrySource: "《易经·乾卦》" },
  { name: "明泽", pinyin: "míng zé", poetry: "明明德，亲民，止于至善", poetrySource: "《大学》" },
  { name: "嘉瑞", pinyin: "jiā ruì", poetry: "瑞雪兆丰年，嘉木葱茏时", poetrySource: "唐·白居易" },
  { name: "云鹤", pinyin: "yún hè", poetry: "晴空一鹤排云上，便引诗情到碧霄", poetrySource: "刘禹锡《秋词》" },
  { name: "昱文", pinyin: "yù wén", poetry: "文章合为时而著，歌诗合为事而作", poetrySource: "白居易" },
  { name: "允熙", pinyin: "yǔn xī", poetry: "熙熙皞皞，万物昭苏", poetrySource: "汉·枚乘" },
  { name: "翊宸", pinyin: "yì chén", poetry: "宸极垂拱，万国咸宁", poetrySource: "唐·王勃" },
  { name: "子骞", pinyin: "zǐ qiān", poetry: "克己复礼为仁，骞然而上", poetrySource: "《论语》" },
];

const BABY_NAMES_FEMALE = [
  { name: "若溪", pinyin: "ruò xī", poetry: "溪水清清照人影，若隐若现山中情", poetrySource: "宋·苏轼" },
  { name: "芷若", pinyin: "zhǐ ruò", poetry: "芷兰生幽谷，不以无人而不芳", poetrySource: "孔子" },
  { name: "书雅", pinyin: "shū yǎ", poetry: "腹有诗书气自华，读书万卷始通神", poetrySource: "苏轼《和董传留别》" },
  { name: "静姝", pinyin: "jìng shū", poetry: "静女其姝，俟我于城隅", poetrySource: "《诗经·邶风》" },
  { name: "清媛", pinyin: "qīng yuán", poetry: "清水出芙蓉，天然去雕饰", poetrySource: "李白" },
  { name: "韵竹", pinyin: "yùn zhú", poetry: "虚心劲节君子风，竹韵幽幽满山谷", poetrySource: "宋·苏轼" },
  { name: "晓岚", pinyin: "xiǎo lán", poetry: "晓来谁染霜林醉，总是离人泪", poetrySource: "王实甫《西厢记》" },
  { name: "语嫣", pinyin: "yǔ yān", poetry: "嫣然一笑，惑阳城、迷下蔡", poetrySource: "宋玉《登徒子好色赋》" },
  { name: "诗涵", pinyin: "shī hán", poetry: "诗以言志，涵养德行", poetrySource: "《毛诗序》" },
  { name: "婉灵", pinyin: "wǎn líng", poetry: "灵之来兮如云，婉转悠扬绕碧空", poetrySource: "屈原《九歌》" },
];

const COMPANY_NAMES = [
  { name: "泰安科技", pinyin: "tài ān kē jì", poetry: "泰道大通，安邦兴业", poetrySource: "《易经·泰卦》" },
  { name: "盛德集团", pinyin: "shèng dé jí tuán", poetry: "厚德载物，盛业长青", poetrySource: "《易经·坤卦》" },
  { name: "乾元控股", pinyin: "qián yuán kòng gǔ", poetry: "大哉乾元，万物资始", poetrySource: "《易经·乾卦》" },
  { name: "恒达实业", pinyin: "héng dá shí yè", poetry: "恒心成大业，达观行远方", poetrySource: "《周易·恒卦》" },
  { name: "益智科技", pinyin: "yì zhì kē jì", poetry: "损益盈虚，与时偕行", poetrySource: "《易经·益卦》" },
  { name: "华昌商贸", pinyin: "huá chāng shāng mào", poetry: "华茂昌盛，商行四海", poetrySource: "古语" },
  { name: "鼎泰信诚", pinyin: "dǐng tài xìn chéng", poetry: "鼎新革故，泰然处世", poetrySource: "《易经·鼎卦》" },
  { name: "坤顺发展", pinyin: "kūn shùn fā zhǎn", poetry: "地势坤，君子以厚德载物", poetrySource: "《易经·坤卦》" },
];

const SHOP_NAMES = [
  { name: "雅韵轩", pinyin: "yǎ yùn xuān", poetry: "雅室生幽趣，韵香满轩斋", poetrySource: "宋·苏轼" },
  { name: "丰泽堂", pinyin: "fēng zé táng", poetry: "丰衣足食福满堂，泽被四方众心欢", poetrySource: "古语" },
  { name: "锦绣坊", pinyin: "jǐn xiù fāng", poetry: "锦绣年华织美梦，坊间佳话传千里", poetrySource: "唐诗" },
  { name: "满庭芳", pinyin: "mǎn tíng fāng", poetry: "满庭芳草绿，一院香风来", poetrySource: "苏轼词牌" },
  { name: "悦来客栈", pinyin: "yuè lái kè zhàn", poetry: "有朋自远方来，不亦悦乎", poetrySource: "《论语》" },
  { name: "福运祥", pinyin: "fú yùn xiáng", poetry: "福星高照运亨通，祥云瑞气绕家门", poetrySource: "古语" },
];

function generateCharDetail(char: string, index: number): CharacterDetail {
  const wuxingList: Array<"金" | "木" | "水" | "火" | "土"> = ["金", "木", "水", "火", "土"];
  const meanings = ["吉祥如意", "光明磊落", "温文尔雅", "博学多才", "福寿双全"];
  return {
    char,
    pinyin: "—",
    strokes: 8 + (index * 3) % 10,
    meaning: meanings[index % meanings.length],
    wuxing: wuxingList[(char.charCodeAt(0) + index) % 5],
  };
}

export async function generateNames(
  type: NamingType,
  params: {
    surname: string;
    gender?: "male" | "female" | "neutral";
    keywords?: string[];
    style?: string;
  }
): Promise<NameResult[]> {
  await new Promise((r) => setTimeout(r, 1800 + Math.random() * 800));

  let pool: typeof BABY_NAMES_MALE;
  if (type === "baby") {
    pool = params.gender === "female" ? BABY_NAMES_FEMALE : BABY_NAMES_MALE;
  } else if (type === "company") {
    pool = COMPANY_NAMES;
  } else if (type === "shop") {
    pool = SHOP_NAMES;
  } else {
    pool = [...BABY_NAMES_MALE, ...BABY_NAMES_FEMALE];
  }

  const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 10);

  return shuffled.map((item, i) => {
    const hex = getRandomHexagram();
    const fullName = type === "baby" ? `${params.surname}${item.name}` : item.name;
    const score = 75 + Math.floor(Math.random() * 24);
    const chars = fullName.split("").map((c, ci) => generateCharDetail(c, ci));

    return {
      id: `name-${i}-${Date.now()}`,
      name: fullName,
      pinyin: type === "baby" ? `${params.surname} ${item.pinyin}` : item.pinyin,
      score,
      brief: `${hex.keywords[0]}之象，寓${item.name}${hex.meaning.split("、")[0]}之意`,
      hexagram: hex,
      wuxing: hex.element,
      strokes: chars.map((c) => c.strokes),
      poetry: item.poetry,
      poetrySource: item.poetrySource,
      meaning: `名含${item.name}，${hex.meaning}，象征${hex.keywords.slice(0, 2).join("与")}。`,
      auspicious: hex.fortune,
      characters: chars,
    };
  });
}
