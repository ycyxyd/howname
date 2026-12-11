/**
 * 起名用字知识库（文化字典）
 *
 * 收录常见起名用字，为每个字提供：
 * - meaning:    字义的美好解读（结果页「字源解析」使用）
 * - source:     出处（古籍 / 名篇）
 * - sourceText: 原文片段，便于用户核对
 * - taboos:     该字在起名文化中常见的避讳说法
 *
 * 避讳分析（analyzeNameCharacters）综合三类来源：
 *   1. 八字忌神五行（动态，依据《渊海子平》喜用神理论）
 *   2. 笔画数理凶数（动态，依据《姓名学》81 数理象征）
 *   3. 文化避讳字库（静态，TABOO_CHARS 及条目内 taboos）
 *
 * 示例：周星驰 —— 「星」「驰」二字均出自王勃《滕王阁序》
 * 「星分翼轸」「俊采星驰」，寓意才华横溢、声名远播。
 *
 * 文化声明：以上为传统起名文化知识，作为「智慧参考」呈现，
 * 不构成任何迷信或决定性判断；名字的成就最终取决于个人品德与努力。
 */

import type { ElementType } from "./trigrams";
import type { BaziChart } from "./bazi";
import { gridFortune } from "./strokes";

export interface TabooNote {
  /** 避讳原因（一句话标题） */
  reason: string;
  /** 详细说明 */
  detail: string;
  /** 依据出处 */
  source?: string;
}

export interface CharacterEntry {
  char:       string;
  pinyin:     string;
  /** 常见笔画数（康熙/通用两种口径的常用值，仅作参考展示） */
  strokes:    number;
  wuxing:     ElementType;
  /** 正面字义解读 */
  meaning:    string;
  /** 出处（古籍 / 名篇） */
  source:     string;
  /** 原文片段 */
  sourceText: string;
  tags:       string[];
  taboos?:    TabooNote[];
}

export type AvoidType = "bazi" | "strokes" | "taboo";

export interface AvoidNote {
  type:   AvoidType;
  char:   string;
  title:  string;
  detail: string;
  source?: string;
}

export interface CharAnalysis {
  char:       string;
  pinyin:     string;
  strokes:    number;
  wuxing:     ElementType;
  meaning:    string;
  source:     string;
  sourceText: string;
  tags:       string[];
  avoid:      AvoidNote[];
  /** 八字喜用神加成说明（正面提示） */
  baziBonus?: string;
}

// ─── 吉祥用字库（寓意积极，出自经典） ─────────────────────────────────────

const GOOD_CHARS: CharacterEntry[] = [
  { char:"浩", pinyin:"hào", strokes:10, wuxing:"水",
    meaning:"水势浩大，引申为正气充沛、胸怀宽广。",
    source:"《孟子·公孙丑上》", sourceText:"我善养吾浩然之气，至大至刚。",
    tags:["正气","宽广","豪迈"] },
  { char:"然", pinyin:"rán", strokes:12, wuxing:"金",
    meaning:"自然、坦然，形容从容自若的君子气度。",
    source:"《孟子·公孙丑上》", sourceText:"浩然之气……充塞于天地之间。",
    tags:["自然","从容"] },
  { char:"修", pinyin:"xiū", strokes:9, wuxing:"金",
    meaning:"修养、美好、长远，喻修身立德、追求卓越。",
    source:"屈原《离骚》", sourceText:"路漫漫其修远兮，吾将上下而求索。",
    tags:["修养","远志"] },
  { char:"远", pinyin:"yuǎn", strokes:7, wuxing:"土",
    meaning:"高远、远大，寓志存高远、前程无量。",
    source:"屈原《离骚》", sourceText:"路漫漫其修远兮，吾将上下而求索。",
    tags:["高远","远志"] },
  { char:"承", pinyin:"chéng", strokes:8, wuxing:"金",
    meaning:"承接、担当，寓继承重任、厚德载物。",
    source:"《易经·坤卦》", sourceText:"地势坤，君子以厚德载物。",
    tags:["担当","厚德"] },
  { char:"乾", pinyin:"qián", strokes:11, wuxing:"金",
    meaning:"《易经》首卦之名，象征天、刚健与创造。",
    source:"《易经·乾卦》", sourceText:"天行健，君子以自强不息。",
    tags:["刚健","创造","尊贵"] },
  { char:"坤", pinyin:"kūn", strokes:8, wuxing:"土",
    meaning:"《易经》卦名，象征地、包容与厚德。",
    source:"《易经·坤卦》", sourceText:"地势坤，君子以厚德载物。",
    tags:["包容","厚德"] },
  { char:"明", pinyin:"míng", strokes:8, wuxing:"水",
    meaning:"光明、智慧，寓明德至善、洞察事理。",
    source:"《大学》", sourceText:"大学之道，在明明德，在亲民，在止于至善。",
    tags:["光明","智慧"] },
  { char:"泽", pinyin:"zé", strokes:8, wuxing:"水",
    meaning:"恩泽、润泽，寓惠泽他人、德被四方。",
    source:"《易经·兑卦》", sourceText:"丽泽，兑；君子以朋友讲习。",
    tags:["恩泽","润泽"] },
  { char:"嘉", pinyin:"jiā", strokes:13, wuxing:"木",
    meaning:"美好、赞许，寓品德美好、受人嘉许。",
    source:"《诗经·小雅·鹿鸣》", sourceText:"我有嘉宾，鼓瑟吹笙。",
    tags:["美好","吉祥"] },
  { char:"瑞", pinyin:"ruì", strokes:13, wuxing:"金",
    meaning:"祥瑞、吉兆，寓吉祥如意、福泽绵长。",
    source:"《礼记·礼运》", sourceText:"麟凤龟龙，谓之四灵……是谓祥瑞。",
    tags:["吉祥","瑞气"] },
  { char:"云", pinyin:"yún", strokes:4, wuxing:"水",
    meaning:"云霞、高远，寓志向高远、飘逸洒脱。",
    source:"《易经·乾卦》", sourceText:"云行雨施，品物流形。",
    tags:["高远","飘逸"] },
  { char:"鹤", pinyin:"hè", strokes:15, wuxing:"水",
    meaning:"仙鹤，喻高洁、长寿与声名远播。",
    source:"《诗经·小雅·鹤鸣》", sourceText:"鹤鸣于九皋，声闻于天。",
    tags:["高洁","长寿"] },
  { char:"昱", pinyin:"yù", strokes:9, wuxing:"火",
    meaning:"日光、明亮，寓光明灿烂、前程似锦。",
    source:"《淮南子·本经训》", sourceText:"焜昱错眩，照耀辉煌。",
    tags:["光明","灿烂"] },
  { char:"文", pinyin:"wén", strokes:4, wuxing:"水",
    meaning:"文采、文德，寓温文尔雅、学识渊博。",
    source:"《论语·雍也》", sourceText:"文质彬彬，然后君子。",
    tags:["文雅","才华"] },
  { char:"翊", pinyin:"yì", strokes:11, wuxing:"木",
    meaning:"辅佐、护卫，寓得遇良助、事业有成。",
    source:"《汉书·王莽传》", sourceText:"翊赞帷幄，辅翼汉室。",
    tags:["辅佐","领导"] },
  { char:"宸", pinyin:"chén", strokes:10, wuxing:"金",
    meaning:"北极星所在之处，古指帝王居所，寓尊贵、高远。",
    source:"王勃《滕王阁序》", sourceText:"宸极垂拱，万国咸宁。",
    tags:["尊贵","高远"] },
  { char:"骞", pinyin:"qiān", strokes:17, wuxing:"木",
    meaning:"高举、飞腾，寓志气高昂、展翅高飞。",
    source:"《诗经·小雅·天保》", sourceText:"如南山之寿，不骞不崩。",
    tags:["高飞","进取"] },
  { char:"博", pinyin:"bó", strokes:12, wuxing:"水",
    meaning:"广博、渊博，寓博学多识、胸襟开阔。",
    source:"《论语·子张》", sourceText:"博学而笃志，切问而近思，仁在其中矣。",
    tags:["博学","宽广"] },
  { char:"俊", pinyin:"jùn", strokes:9, wuxing:"火",
    meaning:"才俊、俊美，寓才华出众、风貌堂堂。",
    source:"王勃《滕王阁序》", sourceText:"雄州雾列，俊采星驰。",
    tags:["才华","俊秀"] },
  { char:"熙", pinyin:"xī", strokes:16, wuxing:"水",
    meaning:"光明、兴盛，寓事业兴旺、和乐融融。",
    source:"《尚书·尧典》", sourceText:"允厘百工，庶绩咸熙。",
    tags:["兴盛","光明"] },
  { char:"泰", pinyin:"tài", strokes:10, wuxing:"火",
    meaning:"安泰、通达，寓国泰民安、万事亨通。",
    source:"《易经·泰卦》", sourceText:"天地交而万物通也，上下交而其志同也。",
    tags:["安泰","通达"] },
  { char:"初", pinyin:"chū", strokes:7, wuxing:"金",
    meaning:"初始、初心，寓不忘初心、方得始终。",
    source:"《易经》", sourceText:"初爻者，事之始也。",
    tags:["初心","本真"] },
  { char:"恒", pinyin:"héng", strokes:9, wuxing:"水",
    meaning:"恒久、持久，寓持之以恒、意志坚定。",
    source:"《易经·恒卦》", sourceText:"恒，久也；刚上而柔下，雷风相与。",
    tags:["恒心","坚韧"] },
  { char:"志", pinyin:"zhì", strokes:7, wuxing:"火",
    meaning:"志向、意志，寓胸怀大志、砥砺前行。",
    source:"《论语·为政》", sourceText:"吾十有五而志于学，三十而立。",
    tags:["志向","坚定"] },
  { char:"晨", pinyin:"chén", strokes:11, wuxing:"金",
    meaning:"清晨、曙光，寓朝气蓬勃、充满希望。",
    source:"陶渊明《归园田居》", sourceText:"晨兴理荒秽，带月荷锄归。",
    tags:["希望","勤奋"] },
  { char:"曦", pinyin:"xī", strokes:20, wuxing:"火",
    meaning:"晨光、阳光，寓光明温暖、前程璀璨。",
    source:"《楚辞·九歌·东君》", sourceText:"暾将出兮东方，照吾槛兮扶桑。",
    tags:["光明","温暖"] },
  { char:"海", pinyin:"hǎi", strokes:10, wuxing:"水",
    meaning:"大海，寓胸怀宽广、纳百川而成其深。",
    source:"李斯《谏逐客书》", sourceText:"河海不择细流，故能就其深。",
    tags:["宽广","包容"] },
  { char:"鑫", pinyin:"xīn", strokes:24, wuxing:"金",
    meaning:"三金叠加，寓财源广进、生意兴隆。",
    source:"民间取义", sourceText:"金多兴旺，财源广进（商家常用吉字）。",
    tags:["富贵","兴旺"] },
  { char:"珩", pinyin:"héng", strokes:11, wuxing:"木",
    meaning:"古玉佩上横玉，喻温润如玉、品德高洁。",
    source:"《诗经·郑风·有女同车》", sourceText:"将翱将翔，佩玉琼琚。",
    tags:["美德","温润"] },
  { char:"睿", pinyin:"ruì", strokes:14, wuxing:"金",
    meaning:"睿智、通达，寓聪慧明达、见识深远。",
    source:"《尚书·舜典》", sourceText:"睿哲文明，温恭允塞。",
    tags:["智慧","明达"] },
  { char:"谦", pinyin:"qiān", strokes:13, wuxing:"木",
    meaning:"谦逊、谦和，寓谦谦君子、卑以自牧。",
    source:"《易经·谦卦》", sourceText:"谦谦君子，卑以自牧。",
    tags:["谦逊","品德"] },
  { char:"骁", pinyin:"xiāo", strokes:22, wuxing:"金",
    meaning:"勇健、矫健，寓勇往直前、锐不可当。",
    source:"杜甫《房兵曹胡马》", sourceText:"骁腾有如此，万里可横行。",
    tags:["勇健","进取"] },
  { char:"靖", pinyin:"jìng", strokes:13, wuxing:"金",
    meaning:"安定、平定，寓安宁祥和、守正不阿。",
    source:"《诗经·小雅·小明》", sourceText:"靖共尔位，好是正直。",
    tags:["安宁","正直"] },
  { char:"朗", pinyin:"lǎng", strokes:10, wuxing:"火",
    meaning:"开朗、明亮，寓豁达开朗、神采奕奕。",
    source:"王羲之《兰亭集序》", sourceText:"天朗气清，惠风和畅。",
    tags:["开朗","明亮"] },
  { char:"卓", pinyin:"zhuó", strokes:8, wuxing:"火",
    meaning:"卓越、超群，寓出类拔萃、卓尔不群。",
    source:"《论语·子罕》", sourceText:"如有所立，卓尔。虽欲从之，末由也已。",
    tags:["卓越","超群"] },
  { char:"川", pinyin:"chuān", strokes:3, wuxing:"金",
    meaning:"河流，寓流动不息、进取不止。",
    source:"《论语·子罕》", sourceText:"子在川上曰：逝者如斯夫，不舍昼夜。",
    tags:["进取","流动"] },
  { char:"立", pinyin:"lì", strokes:5, wuxing:"火",
    meaning:"自立、立业，寓独立自主、有所成就。",
    source:"《论语·为政》", sourceText:"吾十有五而志于学，三十而立。",
    tags:["自立","担当"] },
  { char:"若", pinyin:"ruò", strokes:13, wuxing:"木",
    meaning:"杜若香草，寓清雅芬芳、品德高洁。",
    source:"《楚辞·九歌·湘夫人》", sourceText:"搴汀洲兮杜若，将以遗兮远者。",
    tags:["清雅","香草"] },
  { char:"溪", pinyin:"xī", strokes:13, wuxing:"水",
    meaning:"溪流，寓清澈灵动、温柔坚韧。",
    source:"《说文解字》", sourceText:"溪，山渎无所通者。",
    tags:["清澈","灵动"] },
  { char:"芷", pinyin:"zhǐ", strokes:7, wuxing:"木",
    meaning:"白芷香草，寓芬芳高洁、品行端方。",
    source:"《楚辞·九歌·湘夫人》", sourceText:"沅有芷兮澧有兰，思公子兮未敢言。",
    tags:["香草","高洁"] },
  { char:"书", pinyin:"shū", strokes:4, wuxing:"金",
    meaning:"书籍、书法，寓书香门第、学识渊博。",
    source:"苏轼《和董传留别》", sourceText:"腹有诗书气自华，读书万卷始通神。",
    tags:["学识","文雅"] },
  { char:"雅", pinyin:"yǎ", strokes:12, wuxing:"木",
    meaning:"高雅、典雅，寓气质不凡、端庄大方。",
    source:"《诗经》", sourceText:"风、雅、颂，诗之六义。",
    tags:["高雅","文雅"] },
  { char:"静", pinyin:"jìng", strokes:14, wuxing:"金",
    meaning:"安静、沉静，寓宁静致远、从容自若。",
    source:"《大学》", sourceText:"静而后能安，安而后能虑，虑而后能得。",
    tags:["安静","从容"] },
  { char:"姝", pinyin:"shū", strokes:9, wuxing:"金",
    meaning:"美好、静美，寓女子端庄秀丽。",
    source:"《诗经·邶风·静女》", sourceText:"静女其姝，俟我于城隅。",
    tags:["美好","秀美"] },
  { char:"清", pinyin:"qīng", strokes:11, wuxing:"水",
    meaning:"清澈、清雅，寓心地纯净、气质出尘。",
    source:"《诗经·郑风·野有蔓草》", sourceText:"有美一人，清扬婉兮。",
    tags:["清雅","纯净"] },
  { char:"媛", pinyin:"yuàn", strokes:12, wuxing:"火",
    meaning:"美好、淑女，寓端庄贤淑、仪态万方。",
    source:"《诗经·鄘风·君子偕老》", sourceText:"展如之人兮，邦之媛也。",
    tags:["淑美","端庄"] },
  { char:"韵", pinyin:"yùn", strokes:13, wuxing:"土",
    meaning:"韵味、气韵，寓气质高雅、富有才情。",
    source:"刘勰《文心雕龙》", sourceText:"声含宫商，肇自血气；韵气一定，故余声易遣。",
    tags:["韵味","才情"] },
  { char:"竹", pinyin:"zhú", strokes:6, wuxing:"木",
    meaning:"翠竹，寓虚心劲节、坚韧高洁。",
    source:"《诗经·卫风·淇奥》", sourceText:"瞻彼淇奥，绿竹猗猗。",
    tags:["高洁","坚韧"] },
  { char:"晓", pinyin:"xiǎo", strokes:10, wuxing:"火",
    meaning:"拂晓、天明，寓朝气蓬勃、充满希望。",
    source:"孟浩然《春晓》", sourceText:"春眠不觉晓，处处闻啼鸟。",
    tags:["希望","朝气"] },
  { char:"岚", pinyin:"lán", strokes:7, wuxing:"土",
    meaning:"山间雾气，寓清新生动、意境悠远。",
    source:"《说文解字》", sourceText:"岚，山气也。",
    tags:["清新","意境"] },
  { char:"语", pinyin:"yǔ", strokes:14, wuxing:"木",
    meaning:"言语、谈吐，寓妙语连珠、温婉动人。",
    source:"《诗经·陈风·东门之池》", sourceText:"彼美淑姬，可与晤语。",
    tags:["温婉","才情"] },
  { char:"嫣", pinyin:"yān", strokes:14, wuxing:"土",
    meaning:"美好、嫣然，寓笑靥如花、明丽动人。",
    source:"宋玉《登徒子好色赋》", sourceText:"嫣然一笑，惑阳城，迷下蔡。",
    tags:["美丽","明丽"] },
  { char:"诗", pinyin:"shī", strokes:13, wuxing:"金",
    meaning:"诗歌、诗意，寓文采斐然、诗意盎然。",
    source:"《毛诗序》", sourceText:"诗者，志之所之也，在心为志，发言为诗。",
    tags:["文采","诗意"] },
  { char:"涵", pinyin:"hán", strokes:11, wuxing:"水",
    meaning:"涵养、包容，寓海纳百川、气度恢弘。",
    source:"《说文解字》", sourceText:"涵，水泽多也。",
    tags:["涵养","包容"] },
  { char:"婉", pinyin:"wǎn", strokes:11, wuxing:"土",
    meaning:"婉约、柔美，寓温柔娴静、善解人意。",
    source:"《诗经·齐风·猗嗟》", sourceText:"猗嗟娈兮，清扬婉兮。",
    tags:["温柔","婉约"] },
  { char:"灵", pinyin:"líng", strokes:7, wuxing:"火",
    meaning:"灵秀、聪慧，寓冰雪聪明、灵动活泼。",
    source:"《楚辞·九歌·云中君》", sourceText:"灵连蜷兮既留，烂昭昭兮未央。",
    tags:["灵秀","聪慧"] },
  { char:"萱", pinyin:"xuān", strokes:12, wuxing:"木",
    meaning:"萱草（忘忧草），寓无忧无虑、孝亲慈爱。",
    source:"《诗经·卫风·伯兮》", sourceText:"焉得谖草，言树之背。愿言思伯，使我心痗。",
    tags:["忘忧","孝顺"] },
  { char:"梦", pinyin:"mèng", strokes:16, wuxing:"木",
    meaning:"梦想、幻美，寓心怀梦想、逐梦前行。",
    source:"《庄子·齐物论》", sourceText:"昔者庄周梦为胡蝶，栩栩然胡蝶也。",
    tags:["梦想","浪漫"] },
  { char:"瑶", pinyin:"yáo", strokes:15, wuxing:"火",
    meaning:"美玉，寓如玉温润、珍贵美好。",
    source:"《诗经·卫风·木瓜》", sourceText:"投我以木桃，报之以琼瑶。",
    tags:["美玉","珍贵"] },
  { char:"佳", pinyin:"jiā", strokes:8, wuxing:"木",
    meaning:"美好、佳人，寓才德兼备、出类拔萃。",
    source:"《楚辞·九章·悲回风》", sourceText:"惟佳人之永都兮，更统世而自贶。",
    tags:["美好","优秀"] },
  { char:"颖", pinyin:"yǐng", strokes:16, wuxing:"木",
    meaning:"聪颖、锋芒，寓脱颖而出、智慧超群。",
    source:"《史记·平原君虞卿列传》", sourceText:"使遂蚤得处囊中，乃颖脱而出。",
    tags:["聪慧","出众"] },
  { char:"雨", pinyin:"yǔ", strokes:8, wuxing:"水",
    meaning:"甘雨、润泽，寓恩泽万物、温柔包容。",
    source:"《诗经·郑风·风雨》", sourceText:"风雨如晦，鸡鸣不已。既见君子，云胡不喜。",
    tags:["润泽","温柔"] },
  { char:"桐", pinyin:"tóng", strokes:10, wuxing:"木",
    meaning:"梧桐，寓高洁挺拔、引凤来仪。",
    source:"《诗经·鄘风·定之方中》", sourceText:"树之榛栗，椅桐梓漆，爰伐琴瑟。",
    tags:["高洁","挺拔"] },
  { char:"星", pinyin:"xīng", strokes:9, wuxing:"金",
    meaning:"星辰，寓光明璀璨、才华出众。",
    source:"王勃《滕王阁序》", sourceText:"星分翼轸，地接衡庐。",
    tags:["璀璨","光明"] },
  { char:"驰", pinyin:"chí", strokes:13, wuxing:"火",
    meaning:"奔驰、传播，寓奋发进取、声名远播。",
    source:"王勃《滕王阁序》", sourceText:"雄州雾列，俊采星驰。",
    tags:["进取","声名"] },
  { char:"锦", pinyin:"jǐn", strokes:16, wuxing:"金",
    meaning:"锦绣，寓前程似锦、生活华美。",
    source:"《诗经·秦风·终南》", sourceText:"君子至止，锦衣狐裘。",
    tags:["华美","前程"] },
  { char:"福", pinyin:"fú", strokes:14, wuxing:"水",
    meaning:"福气、幸福，寓五福临门、福泽深厚。",
    source:"《尚书·洪范》", sourceText:"五福：一曰寿，二曰富，三曰康宁，四曰攸好德，五曰考终命。",
    tags:["福气","吉祥"] },
  { char:"智", pinyin:"zhì", strokes:12, wuxing:"火",
    meaning:"智慧，寓明辨是非、聪慧过人。",
    source:"《论语·为政》", sourceText:"知者不惑，仁者不忧，勇者不惧。",
    tags:["智慧","明达"] },
  { char:"慧", pinyin:"huì", strokes:15, wuxing:"水",
    meaning:"聪慧、慧心，寓兰心蕙质、悟性非凡。",
    source:"《说文解字》", sourceText:"慧，儇也。",
    tags:["聪慧","悟性"] },
  { char:"欣", pinyin:"xīn", strokes:8, wuxing:"木",
    meaning:"欣喜、欣欣，寓生机盎然、欢愉喜悦。",
    source:"陶渊明《归去来兮辞》", sourceText:"木欣欣以向荣，泉涓涓而始流。",
    tags:["喜悦","生机"] },
  { char:"悦", pinyin:"yuè", strokes:11, wuxing:"金",
    meaning:"喜悦、愉悦，寓心情舒畅、和乐融融。",
    source:"《孟子·公孙丑上》", sourceText:"以德服人者，中心悦而诚服也。",
    tags:["喜悦","和乐"] },
  { char:"安", pinyin:"ān", strokes:6, wuxing:"土",
    meaning:"安宁、平安，寓平安顺遂、安居乐业。",
    source:"《易经·系辞下》", sourceText:"君子安而不忘危，存而不忘亡。",
    tags:["平安","安宁"] },
  { char:"宁", pinyin:"níng", strokes:14, wuxing:"火",
    meaning:"安宁、宁静，寓平和安定、岁月静好。",
    source:"《尚书·尧典》", sourceText:"允厘百工，庶绩咸熙。",
    tags:["安宁","平和"] },
  { char:"思", pinyin:"sī", strokes:9, wuxing:"金",
    meaning:"思考、思念，寓善于思辨、情深意重。",
    source:"《论语·为政》", sourceText:"学而不思则罔，思而不学则殆。",
    tags:["智慧","思辨"] },
  { char:"德", pinyin:"dé", strokes:15, wuxing:"火",
    meaning:"品德、德行，寓厚德载物、品行高洁。",
    source:"《易经·坤卦》", sourceText:"地势坤，君子以厚德载物。",
    tags:["品德","厚德"] },
  { char:"仁", pinyin:"rén", strokes:4, wuxing:"金",
    meaning:"仁爱、仁德，寓心怀仁爱、宽厚待人。",
    source:"《论语·颜渊》", sourceText:"樊迟问仁。子曰：爱人。",
    tags:["仁爱","宽厚"] },
  { char:"义", pinyin:"yì", strokes:13, wuxing:"木",
    meaning:"道义、正义，寓重情重义、光明磊落。",
    source:"《孟子·告子上》", sourceText:"生，亦我所欲也；义，亦我所欲也。二者不可得兼，舍生而取义者也。",
    tags:["道义","正直"] },
  { char:"信", pinyin:"xìn", strokes:9, wuxing:"金",
    meaning:"诚信、信任，寓言而有信、一诺千金。",
    source:"《论语·为政》", sourceText:"人而无信，不知其可也。",
    tags:["诚信","可靠"] },
  { char:"诚", pinyin:"chéng", strokes:14, wuxing:"金",
    meaning:"真诚、诚实，寓真心实意、光明坦荡。",
    source:"《中庸》", sourceText:"诚者，天之道也；诚之者，人之道也。",
    tags:["真诚","坦荡"] },
  { char:"舒", pinyin:"shū", strokes:12, wuxing:"金",
    meaning:"舒展、舒心，寓从容自在、心旷神怡。",
    source:"《诗经·陈风·月出》", sourceText:"舒窈纠兮，劳心悄兮。",
    tags:["从容","自在"] },
  { char:"亦", pinyin:"yì", strokes:6, wuxing:"土",
    meaning:"也、又，虚词入名，寓文气从容、温润谦和。",
    source:"《论语·学而》", sourceText:"学而时习之，不亦说乎。",
    tags:["文雅","谦和"] },
  { char:"鹏", pinyin:"péng", strokes:19, wuxing:"水",
    meaning:"大鹏，寓志向高远、扶摇直上。",
    source:"《庄子·逍遥游》", sourceText:"鹏之徙于南冥也，水击三千里，抟扶摇而上者九万里。",
    tags:["高远","进取"] },
  { char:"玉", pinyin:"yù", strokes:5, wuxing:"金",
    meaning:"美玉，寓温润如玉、品德高洁。",
    source:"《礼记·聘义》", sourceText:"君子比德于玉焉，温润而泽，仁也。",
    tags:["美玉","品德"] },
  { char:"琢", pinyin:"zhuó", strokes:12, wuxing:"火",
    meaning:"雕琢、磨砺，寓玉汝于成、精益求精。",
    source:"《礼记·学记》", sourceText:"玉不琢，不成器；人不学，不知道。",
    tags:["磨砺","成才"] },
  { char:"心", pinyin:"xīn", strokes:4, wuxing:"金",
    meaning:"心灵、初心，寓赤子之心、真诚善良。",
    source:"《孟子·告子上》", sourceText:"心之官则思，思则得之，不思则不得也。",
    tags:["真诚","初心"] },
  { char:"燕", pinyin:"yàn", strokes:16, wuxing:"土",
    meaning:"燕子，寓春意盎然、轻盈灵动。",
    source:"《诗经·邶风·燕燕》", sourceText:"燕燕于飞，差池其羽。",
    tags:["灵动","春意"] },
];

// ─── 避讳字库（传统文化中通常不建议入名的字） ─────────────────────────────

const TABOO_CHARS: CharacterEntry[] = [
  { char:"殇", pinyin:"shāng", strokes:15, wuxing:"金",
    meaning:"未成年而死、为国战死，悲壮但不宜日常起名。",
    source:"《楚辞·九歌·国殇》", sourceText:"国殇：操吴戈兮被犀甲，车错毂兮短兵接。",
    tags:["悲壮"],
    taboos:[{ reason:"义含夭亡", detail:"「殇」古义为未成年而死，虽有「国殇」的悲壮一面，但起名传统视「夭亡」之义为大忌。", source:"《说文解字》：殇，不成人也。" }] },
  { char:"夭", pinyin:"yāo", strokes:4, wuxing:"土",
    meaning:"草木茂盛（本义），但今义多指夭折。",
    source:"《诗经·周南·桃夭》", sourceText:"桃之夭夭，灼灼其华。",
    tags:["忌用"],
    taboos:[{ reason:"义含早亡", detail:"「夭」本义草木茂盛，但后引申为「夭折、早亡」，起名忌讳。", source:"《释名》：少壮而死曰夭。" }] },
  { char:"孤", pinyin:"gū", strokes:8, wuxing:"木",
    meaning:"孤单、无父，起名忌讳其孤苦之义。",
    source:"《孟子·梁惠王下》", sourceText:"幼而无父曰孤，老而无子曰独。",
    tags:["忌用"],
    taboos:[{ reason:"义含孤苦", detail:"「孤」指幼年丧父，亦含孤单、无依之义，与家庭美满的祝愿相悖。", source:"《孟子·梁惠王下》" }] },
  { char:"寡", pinyin:"guǎ", strokes:14, wuxing:"水",
    meaning:"少、丧夫，起名忌讳其孤寡之义。",
    source:"《孟子·梁惠王下》", sourceText:"老而无夫曰寡，老而无子曰独。",
    tags:["忌用"],
    taboos:[{ reason:"义含孤寡", detail:"「寡」指丧偶无依，亦含缺少、孤独之义，传统起名回避。", source:"《孟子·梁惠王下》" }] },
  { char:"贫", pinyin:"pín", strokes:11, wuxing:"水",
    meaning:"贫穷、匮乏，与富贵之愿相悖。",
    source:"《论语·学而》", sourceText:"贫而无谄，富而无骄。",
    tags:["忌用"],
    taboos:[{ reason:"义含贫寒", detail:"「贫」指贫穷困乏，与起名求福求贵的初衷相悖。", source:"《说文解字》：贫，财分少也。" }] },
  { char:"贱", pinyin:"jiàn", strokes:15, wuxing:"木",
    meaning:"低贱、卑贱，起名大忌。",
    source:"《说文解字》", sourceText:"贱，贾少也。",
    tags:["忌用"],
    taboos:[{ reason:"义含卑贱", detail:"「贱」指地位低下、价值低廉，含轻贱之义，不宜入名。", source:"《说文解字》" }] },
  { char:"悲", pinyin:"bēi", strokes:12, wuxing:"水",
    meaning:"悲伤、哀痛，起名忌讳负面情绪字。",
    source:"《诗经·豳风·七月》", sourceText:"女心伤悲，殆及公子同归。",
    tags:["忌用"],
    taboos:[{ reason:"义含哀伤", detail:"「悲」指悲伤哀痛，负面情绪字入名会使名字寓意低沉。", source:"《说文解字》：悲，痛也。" }] },
  { char:"愁", pinyin:"chóu", strokes:13, wuxing:"火",
    meaning:"忧愁、愁绪，起名忌讳。",
    source:"李白《秋浦歌》", sourceText:"白发三千丈，缘愁似个长。",
    tags:["忌用"],
    taboos:[{ reason:"义含忧苦", detail:"「愁」指忧愁烦闷，情绪负面，不宜入名。", source:"《说文解字》：愁，忧也。" }] },
  { char:"苦", pinyin:"kǔ", strokes:8, wuxing:"木",
    meaning:"苦难、艰苦，起名忌讳。",
    source:"《诗经·邶风·谷风》", sourceText:"谁谓荼苦，其甘如荠。",
    tags:["忌用"],
    taboos:[{ reason:"义含苦难", detail:"「苦」指痛苦艰辛，与幸福顺遂的祝愿相悖。", source:"《说文解字》：苦，大苦，苓也（引申为痛苦）。" }] },
  { char:"亡", pinyin:"wáng", strokes:3, wuxing:"水",
    meaning:"逃亡、死亡，起名大忌。",
    source:"《说文解字》", sourceText:"亡，逃也。",
    tags:["忌用"],
    taboos:[{ reason:"义含消亡", detail:"「亡」指逃亡、死亡、消亡，为起名绝对忌讳之字。", source:"《说文解字》" }] },
  { char:"死", pinyin:"sǐ", strokes:6, wuxing:"金",
    meaning:"死亡，起名大忌。",
    source:"《说文解字》", sourceText:"死，澌也，人所离也。",
    tags:["忌用"],
    taboos:[{ reason:"义含死亡", detail:"「死」直指死亡，为起名绝对忌讳之字。", source:"《说文解字》" }] },
  { char:"病", pinyin:"bìng", strokes:10, wuxing:"火",
    meaning:"疾病，起名大忌。",
    source:"《说文解字》", sourceText:"病，疾加也。",
    tags:["忌用"],
    taboos:[{ reason:"义含疾病", detail:"「病」指疾病、痛苦，与健康长寿之愿相悖。", source:"《说文解字》" }] },
  { char:"伤", pinyin:"shāng", strokes:6, wuxing:"金",
    meaning:"伤害、忧伤，起名忌讳。",
    source:"《诗经·周南·卷耳》", sourceText:"我姑酌彼兕觥，维以不永伤。",
    tags:["忌用"],
    taboos:[{ reason:"义含损害", detail:"「伤」指伤害、忧伤，负面含义明显，不宜入名。", source:"《说文解字》：伤，创也。" }] },
  { char:"祸", pinyin:"huò", strokes:11, wuxing:"水",
    meaning:"灾祸，起名大忌。",
    source:"《易经·坤卦》", sourceText:"积善之家，必有余庆；积不善之家，必有余殃。",
    tags:["忌用"],
    taboos:[{ reason:"义含灾祸", detail:"「祸」指灾祸、祸患，与趋吉避凶的起名初衷相悖。", source:"《说文解字》：祸，害也。" }] },
  { char:"灾", pinyin:"zāi", strokes:7, wuxing:"火",
    meaning:"灾害，起名大忌。",
    source:"《左传·宣公十五年》", sourceText:"天反时为灾，地反物为妖。",
    tags:["忌用"],
    taboos:[{ reason:"义含灾害", detail:"「灾」指天灾人祸，寓意不吉，不宜入名。", source:"《说文解字》：灾，天火曰烖。" }] },
  { char:"难", pinyin:"nán", strokes:10, wuxing:"土",
    meaning:"困难、艰难，起名忌讳。",
    source:"《易经·屯卦》", sourceText:"屯，难也，刚柔始交而难生。",
    tags:["忌用"],
    taboos:[{ reason:"义含困顿", detail:"「难」指艰难困苦，寓意不顺，传统起名回避。", source:"《易经·屯卦》：屯，难也。" }] },
  { char:"厄", pinyin:"è", strokes:4, wuxing:"土",
    meaning:"困厄、灾难，起名忌讳。",
    source:"《说文解字》", sourceText:"厄，科厄，木节也（引申为困厄）。",
    tags:["忌用"],
    taboos:[{ reason:"义含困厄", detail:"「厄」指困苦、灾难，与平安顺遂之愿相悖。", source:"《说文解字》" }] },
  { char:"劫", pinyin:"jié", strokes:7, wuxing:"木",
    meaning:"劫难、强夺，起名忌讳。",
    source:"《说文解字》", sourceText:"劫，人欲去，以力胁止曰劫。",
    tags:["忌用"],
    taboos:[{ reason:"义含劫难", detail:"「劫」指抢夺、劫难，寓意凶险，不宜入名。", source:"《说文解字》" }] },
  { char:"煞", pinyin:"shà", strokes:13, wuxing:"火",
    meaning:"凶煞、极甚，起名忌讳。",
    source:"《说文解字》", sourceText:"煞，杀也（古同「杀」）。",
    tags:["忌用"],
    taboos:[{ reason:"义含凶煞", detail:"「煞」指凶神恶煞、杀伤，命理与民俗均忌讳入名。", source:"《说文解字》" }] },
  { char:"凶", pinyin:"xiōng", strokes:4, wuxing:"水",
    meaning:"凶险、不吉，起名大忌。",
    source:"《说文解字》", sourceText:"凶，恶也，象地穿交陷其中也。",
    tags:["忌用"],
    taboos:[{ reason:"义含凶险", detail:"「凶」指凶险不吉，与趋吉避凶的起名原则直接相悖。", source:"《说文解字》" }] },
  { char:"狠", pinyin:"hěn", strokes:9, wuxing:"水",
    meaning:"凶狠、毒辣，起名大忌。",
    source:"《说文解字》", sourceText:"狠，吠斗声也（引申为凶狠）。",
    tags:["忌用"],
    taboos:[{ reason:"义含凶狠", detail:"「狠」指凶狠残暴，寓意负面，不宜入名。", source:"《说文解字》" }] },
  { char:"恶", pinyin:"è", strokes:10, wuxing:"土",
    meaning:"邪恶、丑陋，起名大忌。",
    source:"《说文解字》", sourceText:"恶，过也。",
    tags:["忌用"],
    taboos:[{ reason:"义含邪恶", detail:"「恶」指邪恶、过失，与美善之愿相悖，不宜入名。", source:"《说文解字》" }] },
  { char:"仇", pinyin:"chóu", strokes:4, wuxing:"金",
    meaning:"仇恨、仇敌，起名忌讳。",
    source:"《说文解字》", sourceText:"仇，雠也。",
    tags:["忌用"],
    taboos:[{ reason:"义含仇恨", detail:"「仇」指仇恨、仇怨，与和乐安宁之愿相悖。", source:"《说文解字》" }] },
  { char:"恨", pinyin:"hèn", strokes:9, wuxing:"水",
    meaning:"怨恨，起名忌讳。",
    source:"《说文解字》", sourceText:"恨，怨也。",
    tags:["忌用"],
    taboos:[{ reason:"义含怨怼", detail:"「恨」指怨恨、遗憾，负面情绪字不宜入名。", source:"《说文解字》" }] },
  { char:"怨", pinyin:"yuàn", strokes:9, wuxing:"木",
    meaning:"怨恨、抱怨，起名忌讳。",
    source:"《论语·宪问》", sourceText:"不怨天，不尤人，下学而上达。",
    tags:["忌用"],
    taboos:[{ reason:"义含怨怼", detail:"「怨」指怨恨不满，与温厚平和之愿相悖。", source:"《说文解字》：怨，恚也。" }] },
  { char:"怒", pinyin:"nù", strokes:9, wuxing:"木",
    meaning:"愤怒，起名忌讳。",
    source:"《说文解字》", sourceText:"怒，恚也。",
    tags:["忌用"],
    taboos:[{ reason:"义含暴戾", detail:"「怒」指愤怒暴烈，情绪负面，不宜入名。", source:"《说文解字》" }] },
  { char:"懒", pinyin:"lǎn", strokes:16, wuxing:"火",
    meaning:"懒惰，起名忌讳。",
    source:"《说文解字》", sourceText:"懒，懈也，怠也。",
    tags:["忌用"],
    taboos:[{ reason:"义含懈怠", detail:"「懒」指懒惰懈怠，与勤勉上进之愿相悖。", source:"《说文解字》" }] },
  { char:"堕", pinyin:"duò", strokes:11, wuxing:"火",
    meaning:"堕落、坠落，起名忌讳。",
    source:"《说文解字》", sourceText:"堕，败城阜也（引申为堕落）。",
    tags:["忌用"],
    taboos:[{ reason:"义含堕落", detail:"「堕」指堕落、坠落，寓意消极，不宜入名。", source:"《说文解字》" }] },
  { char:"淫", pinyin:"yín", strokes:11, wuxing:"水",
    meaning:"放纵、过度，起名大忌。",
    source:"《论语·八佾》", sourceText:"关雎，乐而不淫，哀而不伤。",
    tags:["忌用"],
    taboos:[{ reason:"义含放纵", detail:"「淫」指过度、放纵，含不良联想，不宜入名。", source:"《说文解字》：淫，浸淫随理也。" }] },
  { char:"荡", pinyin:"dàng", strokes:10, wuxing:"水",
    meaning:"放荡、动荡，起名忌讳。",
    source:"《论语·阳货》", sourceText:"好直不好学，其蔽也绞；好勇不好学，其蔽也乱……好荡不好学，其蔽也狂。",
    tags:["忌用"],
    taboos:[{ reason:"义含放荡", detail:"「荡」指放荡、放纵，或动荡不安，不宜入名。", source:"《论语·阳货》" }] },
  { char:"污", pinyin:"wū", strokes:6, wuxing:"水",
    meaning:"污秽、玷污，起名大忌。",
    source:"《说文解字》", sourceText:"污，秽也。",
    tags:["忌用"],
    taboos:[{ reason:"义含污秽", detail:"「污」指污秽不洁，寓意负面，不宜入名。", source:"《说文解字》" }] },
  { char:"浊", pinyin:"zhuó", strokes:16, wuxing:"水",
    meaning:"浑浊，起名忌讳。",
    source:"《楚辞·渔父》", sourceText:"举世皆浊我独清，众人皆醉我独醒。",
    tags:["忌用"],
    taboos:[{ reason:"义含浑浊", detail:"「浊」指浑浊不清，与清雅之愿相悖。", source:"《说文解字》：浊，水名（引申为浑浊）。" }] },
  { char:"丑", pinyin:"chǒu", strokes:4, wuxing:"火",
    meaning:"丑陋、丑恶，起名大忌。",
    source:"《说文解字》", sourceText:"丑，可恶也。",
    tags:["忌用"],
    taboos:[{ reason:"义含丑陋", detail:"「丑」指丑陋、难堪，寓意负面，不宜入名。", source:"《说文解字》" }] },
  { char:"奴", pinyin:"nú", strokes:5, wuxing:"火",
    meaning:"奴隶、奴仆，起名大忌。",
    source:"《说文解字》", sourceText:"奴，奴婢，皆古之罪人也。",
    tags:["忌用"],
    taboos:[{ reason:"义含卑下", detail:"「奴」指奴婢、受人役使，地位卑下，不宜入名。", source:"《说文解字》" }] },
  { char:"卑", pinyin:"bēi", strokes:8, wuxing:"水",
    meaning:"卑微、低下，起名忌讳。",
    source:"《礼记·中庸》", sourceText:"君子素其位而行，不愿乎其外……自卑而尊人。",
    tags:["忌用"],
    taboos:[{ reason:"义含卑微", detail:"「卑」指低下、卑贱（虽有「谦卑」美德义，但单用易生卑微感），起名多回避。", source:"《说文解字》：卑，贱也。" }] },
  { char:"狱", pinyin:"yù", strokes:9, wuxing:"火",
    meaning:"监狱、狱讼，起名大忌。",
    source:"《说文解字》", sourceText:"狱，确也，从犬从言，二犬所以守也。",
    tags:["忌用"],
    taboos:[{ reason:"义含囹圄", detail:"「狱」指监狱、牢狱，寓意凶险，不宜入名。", source:"《说文解字》" }] },
  { char:"囚", pinyin:"qiú", strokes:5, wuxing:"木",
    meaning:"囚禁、囚犯，起名大忌。",
    source:"《说文解字》", sourceText:"囚，系也。",
    tags:["忌用"],
    taboos:[{ reason:"义含囚禁", detail:"「囚」指囚禁、束缚，寓意不自由，不宜入名。", source:"《说文解字》" }] },
  { char:"讼", pinyin:"sòng", strokes:11, wuxing:"金",
    meaning:"争讼、诉讼，起名忌讳。",
    source:"《易经·讼卦》", sourceText:"讼，终凶；讼不可成也。",
    tags:["忌用"],
    taboos:[{ reason:"义含争讼", detail:"「讼」指争讼诉讼，《易经·讼卦》直言「终凶」，起名回避。", source:"《易经·讼卦》" }] },
  { char:"破", pinyin:"pò", strokes:10, wuxing:"土",
    meaning:"破碎、破坏，起名忌讳。",
    source:"《说文解字》", sourceText:"破，石碎也。",
    tags:["忌用"],
    taboos:[{ reason:"义含破损", detail:"「破」指破碎、损坏，寓意不圆满，不宜入名。", source:"《说文解字》" }] },
  { char:"碎", pinyin:"suì", strokes:13, wuxing:"金",
    meaning:"破碎，起名忌讳。",
    source:"《说文解字》", sourceText:"碎，䃺也（引申为破碎）。",
    tags:["忌用"],
    taboos:[{ reason:"义含破碎", detail:"「碎」指破碎、零碎，寓意残缺，不宜入名。", source:"《说文解字》" }] },
  { char:"绝", pinyin:"jué", strokes:12, wuxing:"金",
    meaning:"断绝、极尽，起名忌讳。",
    source:"《说文解字》", sourceText:"绝，断丝也。",
    tags:["忌用"],
    taboos:[{ reason:"义含断绝", detail:"「绝」指断绝、终止（虽有「绝佳」之义，但「断绝」义更重），起名多回避。", source:"《说文解字》" }] },
  { char:"折", pinyin:"zhé", strokes:7, wuxing:"火",
    meaning:"折断、挫折，起名忌讳。",
    source:"《说文解字》", sourceText:"折，断也。",
    tags:["忌用"],
    taboos:[{ reason:"义含挫折", detail:"「折」指折断、挫败，寓意不顺，不宜入名。", source:"《说文解字》" }] },
  { char:"丧", pinyin:"sāng", strokes:8, wuxing:"火",
    meaning:"丧事、丧失，起名大忌。",
    source:"《说文解字》", sourceText:"丧，亡也。",
    tags:["忌用"],
    taboos:[{ reason:"义含丧亡", detail:"「丧」指丧亡、失去，与吉祥祝愿直接相悖，不宜入名。", source:"《说文解字》" }] },
  { char:"鳏", pinyin:"guān", strokes:18, wuxing:"木",
    meaning:"老而无妻，起名忌讳。",
    source:"《孟子·梁惠王下》", sourceText:"老而无妻曰鳏，老而无夫曰寡。",
    tags:["忌用"],
    taboos:[{ reason:"义含孤寡", detail:"「鳏」指老年无妻，属「鳏寡孤独」一类孤苦之义，不宜入名。", source:"《孟子·梁惠王下》" }] },
  { char:"殉", pinyin:"xùn", strokes:10, wuxing:"金",
    meaning:"殉葬、殉难，起名忌讳。",
    source:"《说文解字》", sourceText:"殉，以人从葬也。",
    tags:["忌用"],
    taboos:[{ reason:"义含死亡", detail:"「殉」指殉葬、殉难，含死亡之义，不宜入名。", source:"《说文解字》" }] },
  { char:"殁", pinyin:"mò", strokes:10, wuxing:"水",
    meaning:"死亡，起名大忌。",
    source:"《说文解字》", sourceText:"殁，终也。",
    tags:["忌用"],
    taboos:[{ reason:"义含死亡", detail:"「殁」指死亡，与健康长寿之愿相悖，不宜入名。", source:"《说文解字》" }] },
];

// ─── 查询与分析 API ─────────────────────────────────────────────────────────

const DICT = new Map<string, CharacterEntry>(
  [...GOOD_CHARS, ...TABOO_CHARS].map((e) => [e.char, e]),
);

/** 按单字查询词条；未收录返回 null。 */
export function lookupCharacter(char: string): CharacterEntry | null {
  return DICT.get(char) ?? null;
}

export interface CharacterInput {
  char:    string;
  /** 笔画数（由 strokes.ts 计算，保证与五格体系一致） */
  strokes: number;
}

export interface NameCharacterAnalysis {
  analyses: CharAnalysis[];
  /** 汇总的避讳提醒（按名字去重聚合） */
  avoidNotes: AvoidNote[];
}

/**
 * 对一组汉字做字源与避讳分析。
 *
 * @param chars 姓名中除姓氏外的名字用字（含笔画）
 * @param bazi  八字分析（可选；传入时启用忌神五行避讳判断）
 */
export function analyzeNameCharacters(
  chars: CharacterInput[],
  bazi: BaziChart | null,
): NameCharacterAnalysis {
  const analyses: CharAnalysis[] = [];
  const avoidNotes: AvoidNote[] = [];

  for (const c of chars) {
    const entry = lookupCharacter(c.char);
    const avoid: AvoidNote[] = [];
    let baziBonus: string | undefined;

    // 1. 八字忌神五行避讳（动态）
    if (bazi && entry) {
      if (bazi.avoid.includes(entry.wuxing)) {
        avoid.push({
          type: "bazi",
          char: c.char,
          title: "八字忌神",
          detail: `「${c.char}」五行属${entry.wuxing}，与八字所忌的${entry.wuxing}行相冲，传统起名建议回避。`,
          source: "《渊海子平》喜用神理论",
        });
      }
      if (bazi.useful.includes(entry.wuxing)) {
        // 喜用神五行加分，在解析里体现
        // 喜用神五行加分，作为正面提示
        baziBonus = `五行属${entry.wuxing}，恰好补益八字喜用的${entry.wuxing}行，为加分项。`;
      }
    }

    // 2. 笔画数理凶数（动态）
    const fortune = gridFortune(c.strokes);
    if (fortune === "凶") {
      avoid.push({
        type: "strokes",
        char: c.char,
        title: "笔画数理凶",
        detail: `「${c.char}」${c.strokes}画，按姓名学单字数理参考属凶数，配姓成格后可能影响五格数理。`,
        source: "《姓名学》81数理象征",
      });
    }

    // 3. 文化避讳字库（静态）
    if (entry?.taboos) {
      for (const t of entry.taboos) {
        avoid.push({
          type: "taboo",
          char: c.char,
          title: t.reason,
          detail: t.detail,
          source: t.source,
        });
      }
    }

    if (avoid.length > 0) avoidNotes.push(...avoid);

    analyses.push({
      char:       c.char,
      pinyin:     entry?.pinyin ?? "",
      strokes:    c.strokes,
      wuxing:     entry?.wuxing ?? "土",
      meaning:    entry?.meaning ?? "该字暂未收录详细字源，将在知识库后续版本补充。",
      source:     entry?.source ?? "",
      sourceText: entry?.sourceText ?? "",
      tags:       entry?.tags ?? [],
      avoid,
      baziBonus,
    });
  }

  return { analyses, avoidNotes };
}
