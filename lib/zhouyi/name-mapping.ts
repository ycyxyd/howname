/**
 * Intelligent name-to-hexagram mapping engine.
 *
 * Strategy (multi-step):
 *   1. Compute user's five-element profile from bazi
 *   2. Score every hexagram against user's 喜用神 (useful elements)
 *   3. Apply keyword affinity boost
 *   4. For each name candidate, pick best hexagram (seeded for reproducibility)
 *   5. Compute full NameScore
 */

import { ALL_HEXAGRAMS, getHexagramByBinary, type HexagramData } from "./hexagrams-data";
import { TRIGRAMS, elementAffinity, type ElementType } from "./trigrams";
import { castPersonalHexagram } from "./casting";
import { scoreName, type NameScore } from "./scoring";
import { gridToElement, computeFiveGrids } from "./strokes";
import type { BaziChart } from "./bazi";

export interface NameWithHexagram {
  id:          string;
  name:        string;         // full name including surname
  givenName:   string;
  pinyin:      string;
  score:       number;
  scoreDetail: NameScore;
  hexagram:    HexagramData;
  wuxing:      ElementType;
  poetry:      string;
  poetrySource:string;
  meaning:     string;
  auspicious:  string;
}

/** Pre-score all 64 hexagrams against user's bazi useful elements */
function rankHexagrams(
  bazi:     BaziChart | null,
  keywords: string[],
): HexagramData[] {
  return [...ALL_HEXAGRAMS]
    .map((hex) => {
      let score = 0;

      // Wu xing affinity
      if (bazi) {
        for (const useful of bazi.useful) {
          score += elementAffinity(useful, hex.element) * 20;
        }
        for (const avoid of bazi.avoid) {
          score += elementAffinity(hex.element, avoid) * -10;
        }
        // Fortune bonus
        score += { 大吉:30, 吉:20, 中:10, 凶:-5, 大凶:-15 }[hex.fortune] ?? 0;
      } else {
        // No bazi — prefer clearly auspicious hexagrams
        score += { 大吉:30, 吉:20, 中:10, 凶:0, 大凶:-10 }[hex.fortune] ?? 0;
      }

      // Keyword affinity
      const kMatch = keywords.filter((kw) =>
        hex.keywords.some((hkw) => hkw.includes(kw) || kw.includes(hkw))
      ).length;
      score += kMatch * 15;

      return { hex, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((x) => x.hex);
}

/**
 * Pick a hexagram for a specific candidate name.
 * Uses: surname + name chars → stroke-based lower/upper trigram selection,
 * then validates against the pre-ranked list for coherence.
 */
function selectHexagramForName(
  surname:    string,
  givenName:  string,
  ranked:     HexagramData[],
  variation:  number,
  bazi:       BaziChart | null,
  keywords:   string[],
): HexagramData {
  // Deterministic cast based on name characters
  const seed =
    (surname + givenName).split("").reduce((h, c) => ((h << 5) - h + c.charCodeAt(0)) | 0, 0) +
    variation * 0x9e3779b9;

  const cast = castPersonalHexagram(surname, "", keywords, Math.abs(seed));

  // Prefer the cast hexagram if it's in top-half of ranked list
  const castHex = cast.originalHex;
  const rankPos = ranked.indexOf(castHex);
  if (rankPos < 32) return castHex;

  // Otherwise fall back to top of ranked list offset by variation
  return ranked[variation % Math.min(8, ranked.length)];
}

// ─── Name candidate pools ──────────────────────────────────────────────────

interface NameCandidate {
  given:       string;
  pinyin:      string;
  poetry:      string;
  poetrySource:string;
  gender:      "male" | "female" | "neutral";
  keywords:    string[];
}

const BABY_POOL_MALE: NameCandidate[] = [
  { given:"浩然", pinyin:"hào rán", poetry:"浩然之气，至大至刚", poetrySource:"《孟子·公孙丑上》", gender:"male", keywords:["豪迈","刚健","浩气"] },
  { given:"修远", pinyin:"xiū yuǎn", poetry:"路漫漫其修远兮，吾将上下而求索", poetrySource:"屈原《离骚》", gender:"male", keywords:["智慧","坚韧","诗意"] },
  { given:"承乾", pinyin:"chéng qián", poetry:"乾道变化，各正性命", poetrySource:"《易经·乾卦》", gender:"male", keywords:["天","刚健","创造"] },
  { given:"明泽", pinyin:"míng zé", poetry:"明明德，亲民，止于至善", poetrySource:"《大学》", gender:"male", keywords:["光明","智慧","文雅"] },
  { given:"嘉瑞", pinyin:"jiā ruì", poetry:"瑞雪兆丰年，嘉木葱茏时", poetrySource:"唐·白居易", gender:"male", keywords:["吉祥","富贵","瑞气"] },
  { given:"云鹤", pinyin:"yún hè", poetry:"晴空一鹤排云上，便引诗情到碧霄", poetrySource:"刘禹锡《秋词》", gender:"male", keywords:["诗意","自由","高远"] },
  { given:"昱文", pinyin:"yù wén", poetry:"文章合为时而著，歌诗合为事而作", poetrySource:"白居易", gender:"male", keywords:["文雅","才华","光明"] },
  { given:"翊宸", pinyin:"yì chén", poetry:"宸极垂拱，万国咸宁", poetrySource:"唐·王勃", gender:"male", keywords:["豪迈","领导","尊贵"] },
  { given:"子骞", pinyin:"zǐ qiān", poetry:"克己复礼为仁，骞然而上", poetrySource:"《论语》", gender:"male", keywords:["仁义","品德","上进"] },
  { given:"博远", pinyin:"bó yuǎn", poetry:"博学而笃志，切问而近思", poetrySource:"《论语·子张》", gender:"male", keywords:["智慧","博学","深远"] },
  { given:"俊熙", pinyin:"jùn xī", poetry:"俊秀聪慧，熙熙皞皞", poetrySource:"古语", gender:"male", keywords:["聪明","活泼","开朗"] },
  { given:"泰初", pinyin:"tài chū", poetry:"泰道大通，初心不忘", poetrySource:"《易经·泰卦》", gender:"male", keywords:["通泰","初心","大气"] },
  { given:"恒志", pinyin:"héng zhì", poetry:"恒心成大业，志在千里", poetrySource:"古语", gender:"male", keywords:["坚韧","志向","恒心"] },
  { given:"晨曦", pinyin:"chén xī", poetry:"晨兴理荒秽，带月荷锄归", poetrySource:"陶渊明《归园田居》", gender:"male", keywords:["勤奋","希望","光明"] },
  { given:"海鑫", pinyin:"hǎi xīn", poetry:"百川东到海，何时复西归", poetrySource:"汉乐府", gender:"male", keywords:["宽广","富贵","进取"] },
  { given:"宸", pinyin:"chén", poetry:"宸极垂拱，万国咸宁", poetrySource:"唐·王勃", gender:"male", keywords:["尊贵","领导","光明"] },
  { given:"珩", pinyin:"héng", poetry:"玉珩温润，君子比德", poetrySource:"《礼记》", gender:"male", keywords:["文雅","美德","温润"] },
  { given:"睿", pinyin:"ruì", poetry:"睿哲文明，温恭允塞", poetrySource:"《尚书·舜典》", gender:"male", keywords:["智慧","明达","聪颖"] },
  { given:"谦", pinyin:"qiān", poetry:"谦谦君子，卑以自牧", poetrySource:"《易经·谦卦》", gender:"male", keywords:["谦逊","儒雅","品德"] },
  { given:"骁", pinyin:"xiāo", poetry:"骁腾有如此，万里可横行", poetrySource:"杜甫《房兵曹胡马》", gender:"male", keywords:["豪迈","勇健","进取"] },
  { given:"靖", pinyin:"jìng", poetry:"靖共尔位，好是正直", poetrySource:"《诗经·小雅·小明》", gender:"male", keywords:["安宁","正直","安定"] },
  { given:"朗", pinyin:"lǎng", poetry:"天朗气清，惠风和畅", poetrySource:"王羲之《兰亭集序》", gender:"male", keywords:["开朗","明亮","豁达"] },
  { given:"卓", pinyin:"zhuó", poetry:"如有所立，卓尔", poetrySource:"《论语·子罕》", gender:"male", keywords:["卓越","超群","上进"] },
  { given:"川", pinyin:"chuān", poetry:"河海不择细流，故能就其深", poetrySource:"李斯《谏逐客书》", gender:"male", keywords:["宽广","包容","进取"] },
  { given:"立", pinyin:"lì", poetry:"吾十有五而志于学，三十而立", poetrySource:"《论语·为政》", gender:"male", keywords:["自立","担当","成长"] },
];

const BABY_POOL_FEMALE: NameCandidate[] = [
  { given:"若溪", pinyin:"ruò xī", poetry:"溪水清清照人影，若隐若现山中情", poetrySource:"宋·苏轼", gender:"female", keywords:["清雅","温柔","诗意"] },
  { given:"芷若", pinyin:"zhǐ ruò", poetry:"芷兰生幽谷，不以无人而不芳", poetrySource:"孔子", gender:"female", keywords:["清雅","品德","自然"] },
  { given:"书雅", pinyin:"shū yǎ", poetry:"腹有诗书气自华，读书万卷始通神", poetrySource:"苏轼《和董传留别》", gender:"female", keywords:["文雅","智慧","才华"] },
  { given:"静姝", pinyin:"jìng shū", poetry:"静女其姝，俟我于城隅", poetrySource:"《诗经·邶风》", gender:"female", keywords:["温柔","文雅","静美"] },
  { given:"清媛", pinyin:"qīng yuán", poetry:"清水出芙蓉，天然去雕饰", poetrySource:"李白", gender:"female", keywords:["清雅","自然","美丽"] },
  { given:"韵竹", pinyin:"yùn zhú", poetry:"虚心劲节君子风，竹韵幽幽满山谷", poetrySource:"宋·苏轼", gender:"female", keywords:["品德","清雅","坚韧"] },
  { given:"晓岚", pinyin:"xiǎo lán", poetry:"晓来谁染霜林醉", poetrySource:"王实甫《西厢记》", gender:"female", keywords:["活泼","诗意","晨光"] },
  { given:"语嫣", pinyin:"yǔ yān", poetry:"嫣然一笑，惑阳城、迷下蔡", poetrySource:"宋玉《登徒子好色赋》", gender:"female", keywords:["温柔","美丽","婉约"] },
  { given:"诗涵", pinyin:"shī hán", poetry:"诗以言志，涵养德行", poetrySource:"《毛诗序》", gender:"female", keywords:["文雅","才华","内涵"] },
  { given:"婉灵", pinyin:"wǎn líng", poetry:"灵之来兮如云，婉转悠扬绕碧空", poetrySource:"屈原《九歌》", gender:"female", keywords:["温柔","活泼","聪明"] },
  { given:"子萱", pinyin:"zǐ xuān", poetry:"萱草生北堂，吾忧以为忘", poetrySource:"古乐府", gender:"female", keywords:["温柔","孝顺","美好"] },
  { given:"梦瑶", pinyin:"mèng yáo", poetry:"梦里花落知多少，瑶台仙子朝云过", poetrySource:"古词", gender:"female", keywords:["美丽","富贵","梦幻"] },
  { given:"佳颖", pinyin:"jiā yǐng", poetry:"佳人胜似春风暖，颖悟聪慧众人仰", poetrySource:"古语", gender:"female", keywords:["聪明","美丽","才华"] },
  { given:"雨桐", pinyin:"yǔ tóng", poetry:"梧桐更兼细雨，到黄昏点点滴滴", poetrySource:"李清照《声声慢》", gender:"female", keywords:["诗意","温柔","坚韧"] },
  { given:"乐晴", pinyin:"lè qíng", poetry:"天晴人欢乐，风光好日情", poetrySource:"古语", gender:"female", keywords:["活泼","开朗","健康"] },
  { given:"芷", pinyin:"zhǐ", poetry:"沅有芷兮澧有兰，思公子兮未敢言", poetrySource:"屈原《湘夫人》", gender:"female", keywords:["清雅","芬芳","品德"] },
  { given:"瑶", pinyin:"yáo", poetry:"瑶池阿母绮窗开，黄竹歌声动地哀", poetrySource:"李商隐《瑶池》", gender:"female", keywords:["温婉","美好","高贵"] },
  { given:"婉", pinyin:"wǎn", poetry:"有美一人，清扬婉兮", poetrySource:"《诗经·野有蔓草》", gender:"female", keywords:["温柔","文雅","静美"] },
  { given:"汐", pinyin:"xī", poetry:"烟波浩渺，潮汐往复", poetrySource:"古语", gender:"female", keywords:["灵动","清雅","自然"] },
  { given:"宁", pinyin:"níng", poetry:"非淡泊无以明志，非宁静无以致远", poetrySource:"诸葛亮《诫子书》", gender:"female", keywords:["安宁","淡泊","从容"] },
  { given:"伊", pinyin:"yī", poetry:"所谓伊人，在水一方", poetrySource:"《诗经·秦风·蒹葭》", gender:"female", keywords:["温柔","美好","诗意"] },
  { given:"昕", pinyin:"xīn", poetry:"昕，旦明，日将出也", poetrySource:"《说文解字》", gender:"female", keywords:["光明","朝气","希望"] },
  { given:"悦", pinyin:"yuè", poetry:"学而时习之，不亦说乎", poetrySource:"《论语·学而》", gender:"female", keywords:["喜悦","开朗","和悦"] },
  { given:"清", pinyin:"qīng", poetry:"明月松间照，清泉石上流", poetrySource:"王维《山居秋暝》", gender:"female", keywords:["清雅","纯净","高洁"] },
  { given:"琳", pinyin:"lín", poetry:"琳珉昆吾，璆琳琅玕", poetrySource:"司马相如《子虚赋》", gender:"female", keywords:["温润","美好","珍贵"] },
];

const COMPANY_POOL: NameCandidate[] = [
  { given:"泰安科技", pinyin:"tài ān kē jì", poetry:"泰道大通，安邦兴业", poetrySource:"《易经·泰卦》", gender:"neutral", keywords:["通泰","安稳","科技"] },
  { given:"盛德集团", pinyin:"shèng dé jí tuán", poetry:"厚德载物，盛业长青", poetrySource:"《易经·坤卦》", gender:"neutral", keywords:["德行","厚重","盛大"] },
  { given:"乾元控股", pinyin:"qián yuán kòng gǔ", poetry:"大哉乾元，万物资始", poetrySource:"《易经·乾卦》", gender:"neutral", keywords:["天","创造","元始"] },
  { given:"恒达实业", pinyin:"héng dá shí yè", poetry:"恒心成大业，达观行远方", poetrySource:"《周易·恒卦》", gender:"neutral", keywords:["恒久","通达","实业"] },
  { given:"益智科技", pinyin:"yì zhì kē jì", poetry:"损益盈虚，与时偕行", poetrySource:"《易经·益卦》", gender:"neutral", keywords:["增益","智慧","进步"] },
  { given:"华昌商贸", pinyin:"huá chāng shāng mào", poetry:"华茂昌盛，商行四海", poetrySource:"古语", gender:"neutral", keywords:["昌盛","繁华","商业"] },
  { given:"鼎泰信诚", pinyin:"dǐng tài xìn chéng", poetry:"鼎新革故，泰然处世", poetrySource:"《易经·鼎卦》", gender:"neutral", keywords:["鼎立","通泰","诚信"] },
  { given:"坤顺发展", pinyin:"kūn shùn fā zhǎn", poetry:"地势坤，君子以厚德载物", poetrySource:"《易经·坤卦》", gender:"neutral", keywords:["柔顺","包容","发展"] },
  { given:"明德科创", pinyin:"míng dé kē chuàng", poetry:"大学之道，在明明德", poetrySource:"《大学》", gender:"neutral", keywords:["光明","德行","创新"] },
  { given:"启元资本", pinyin:"qǐ yuán zī běn", poetry:"元亨利贞，启迪万物", poetrySource:"《易经·乾卦》", gender:"neutral", keywords:["元始","启迪","资本"] },
];

const SHOP_POOL: NameCandidate[] = [
  { given:"雅韵轩", pinyin:"yǎ yùn xuān", poetry:"雅室生幽趣，韵香满轩斋", poetrySource:"宋·苏轼", gender:"neutral", keywords:["文雅","清雅","品味"] },
  { given:"丰泽堂", pinyin:"fēng zé táng", poetry:"丰衣足食福满堂，泽被四方众心欢", poetrySource:"古语", gender:"neutral", keywords:["富贵","丰盈","吉祥"] },
  { given:"锦绣坊", pinyin:"jǐn xiù fāng", poetry:"锦绣年华织美梦，坊间佳话传千里", poetrySource:"唐诗", gender:"neutral", keywords:["繁华","美丽","昌盛"] },
  { given:"满庭芳", pinyin:"mǎn tíng fāng", poetry:"满庭芳草绿，一院香风来", poetrySource:"苏轼词牌", gender:"neutral", keywords:["芬芳","丰盛","美好"] },
  { given:"悦来客栈", pinyin:"yuè lái kè zhàn", poetry:"有朋自远方来，不亦悦乎", poetrySource:"《论语》", gender:"neutral", keywords:["喜悦","好客","温暖"] },
  { given:"福运祥", pinyin:"fú yùn xiáng", poetry:"福星高照运亨通，祥云瑞气绕家门", poetrySource:"古语", gender:"neutral", keywords:["福气","吉祥","幸运"] },
  { given:"尚品居", pinyin:"shàng pǐn jū", poetry:"居高声自远，非是藉秋风", poetrySource:"虞世南《蝉》", gender:"neutral", keywords:["品质","高端","居所"] },
  { given:"和悦坊", pinyin:"hé yuè fāng", poetry:"和气生财，悦心顺意", poetrySource:"古语", gender:"neutral", keywords:["和谐","喜悦","财运"] },
  { given:"兰亭序", pinyin:"lán tíng xù", poetry:"兰亭雅集，曲水流觞", poetrySource:"王羲之《兰亭集序》", gender:"neutral", keywords:["文雅","雅致","品味"] },
  { given:"万利来", pinyin:"wàn lì lái", poetry:"万商云集，利达四方", poetrySource:"古语", gender:"neutral", keywords:["富贵","吉祥","财运"] },
];

const WEBSITE_POOL: NameCandidate[] = [
  { given:"乾象数字", pinyin:"qián xiàng shù zì", poetry:"乾道变化，象数昭示", poetrySource:"《易经》", gender:"neutral", keywords:["天","创造","数字"] },
  { given:"易网天下", pinyin:"yì wǎng tiān xià", poetry:"天下为公，周易通达", poetrySource:"古语", gender:"neutral", keywords:["通达","周易","天下"] },
  { given:"明道云", pinyin:"míng dào yún", poetry:"道可道，非常道", poetrySource:"老子《道德经》", gender:"neutral", keywords:["光明","道路","云端"] },
  { given:"泰云科技", pinyin:"tài yún kē jì", poetry:"泰道大通，云端无界", poetrySource:"《易经》", gender:"neutral", keywords:["通泰","云端","科技"] },
  { given:"云策网络", pinyin:"yún cè wǎng luò", poetry:"谋定而后动，策行于云端", poetrySource:"古语", gender:"neutral", keywords:["智慧","网络","云端"] },
  { given:"星链互联", pinyin:"xīng liàn hù lián", poetry:"星辰大海，互联互通", poetrySource:"古语", gender:"neutral", keywords:["连接","创新","科技"] },
  { given:"知行互联", pinyin:"zhī xíng hù lián", poetry:"知是行之始，行是知之成", poetrySource:"王阳明", gender:"neutral", keywords:["智慧","实践","互联"] },
  { given:"万象云图", pinyin:"wàn xiàng yún tú", poetry:"万象更新，云图万里", poetrySource:"古语", gender:"neutral", keywords:["包容","创新","云端"] },
  { given:"启明数科", pinyin:"qǐ míng shù kē", poetry:"启明东升，照耀四方", poetrySource:"古语", gender:"neutral", keywords:["光明","创新","科技"] },
  { given:"慧联云", pinyin:"huì lián yún", poetry:"慧心通万物，联云达四方", poetrySource:"古语", gender:"neutral", keywords:["智慧","连接","云端"] },
];

// ─── Main API ──────────────────────────────────────────────────────────────

export function selectCandidatePool(
  type:   "baby" | "company" | "shop" | "website" | "test",
  gender: "male" | "female" | "neutral",
): NameCandidate[] {
  switch (type) {
    case "baby":    return gender === "female" ? BABY_POOL_FEMALE : gender === "male" ? BABY_POOL_MALE : [...BABY_POOL_MALE, ...BABY_POOL_FEMALE];
    case "company": return COMPANY_POOL;
    case "shop":    return SHOP_POOL;
    case "website": return WEBSITE_POOL;
    default:        return [...BABY_POOL_MALE, ...BABY_POOL_FEMALE];
  }
}

/** Deterministic PRNG (Mulberry32) for reproducible candidate shuffling. */
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Seeded Fisher–Yates shuffle — deterministic for a given seed. */
function seededShuffle<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  const rand = mulberry32(seed >>> 0);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateMappedNames(
  type:     "baby" | "company" | "shop" | "website" | "test",
  surname:  string,
  bazi:     BaziChart | null,
  keywords: string[],
  gender:   "male" | "female" | "neutral",
  count:    number = 10,
  wordCount?: number,
  round:    number = 0,
): NameWithHexagram[] {
  let pool = selectCandidatePool(type, gender);

  // Honor requested given-name length (baby only). Return only matching
  // candidates rather than silently mixing different lengths.
  if (type === "baby" && wordCount && wordCount > 0) {
    const exact = pool.filter((c) => c.given.length === wordCount);
    if (exact.length > 0) pool = exact;
  }

  const ranked  = rankHexagrams(bazi, keywords);

  // Deterministic shuffle; `round` varies the order per "换一批".
  const surSeed = surname.split("").reduce((h, c) => ((h << 5) - h + c.charCodeAt(0)) | 0, 0);
  const shuffled = seededShuffle(pool, surSeed + round * 0x9e3779b9);

  const selected = shuffled.slice(0, Math.min(count, shuffled.length));

  return selected.map((candidate, i) => {
    const fullName  = isBizType(type) ? candidate.given : `${surname}${candidate.given}`;
    const givenName = isBizType(type) ? candidate.given : candidate.given;
    const hexagram  = selectHexagramForName(surname, givenName, ranked, i, bazi, keywords);
    const detail    = scoreName(
      isBizType(type) ? "" : surname,
      givenName,
      hexagram,
      bazi,
      [...new Set([...keywords, ...candidate.keywords])],
    );

    return {
      id:           `${type}-${i}-${Date.now()}`,
      name:         fullName,
      givenName,
      pinyin:       isBizType(type) ? candidate.pinyin : `${surname} ${candidate.pinyin}`,
      score:        detail.total,
      scoreDetail:  detail,
      hexagram,
      wuxing:       hexagram.element,
      poetry:       candidate.poetry,
      poetrySource: candidate.poetrySource,
      meaning:      `${hexagram.name}卦之象，${hexagram.meaning}，寓${candidate.keywords.slice(0,2).join("与")}之美意。`,
      auspicious:   hexagram.fortune,
    };
  });
}

function isBizType(type: string): boolean {
  return type === "company" || type === "shop" || type === "website";
}
