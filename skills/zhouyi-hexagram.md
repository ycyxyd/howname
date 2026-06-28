# Skill: zhouyi-hexagram

## Purpose
Cast, look up, and interpret Zhou Yi hexagrams within the Yi Ming Tang naming engine.

## Files
- `lib/zhouyi/trigrams.ts`      — 8 trigrams + Wu Xing constants
- `lib/zhouyi/hexagrams-data.ts`— All 64 hexagrams with full cultural data
- `lib/zhouyi/casting.ts`       — Coin method casting (seeded PRNG)

## API

### Cast a random hexagram
```ts
import { castHexagram } from "@/lib/zhouyi";
const result = castHexagram(); // uses Math.random seed
```

### Cast a personalised hexagram (deterministic from user data)
```ts
import { castPersonalHexagram } from "@/lib/zhouyi";
const result = castPersonalHexagram("王", "1990-05-15", ["智慧","健康"], 0);
// result.originalHex — HexagramData
// result.changedHex  — HexagramData | undefined (if changing lines)
// result.changingLines — number[]
```

### Look up by binary
```ts
import { getHexagramByBinary } from "@/lib/zhouyi";
const hex = getHexagramByBinary("111111"); // 乾卦
```

### Look up by trigrams
```ts
import { getHexagramByTrigrams } from "@/lib/zhouyi";
const hex = getHexagramByTrigrams("坤", "乾"); // 泰卦
```

## Key Data Shape
```ts
interface HexagramData {
  id:       number;        // 1-64 (King Wen sequence)
  name:     string;        // 乾
  pinyin:   string;        // qián
  upper:    TrigramName;   // 上卦
  lower:    TrigramName;   // 下卦
  binary:   string;        // "111111" (bit 0 = bottom line)
  judgment: string;        // 卦辞
  image:    string;        // 象曰
  element:  ElementType;   // 五行
  fortune:  FortuneName;   // 大吉|吉|中|凶|大凶
  keywords: string[];
  meaning:  string;
}
```

## Extension Points
- To add all 384 爻辞 (line texts): extend `HexagramData` with `lines: string[]`
- To add 梅花易数 (plum blossom divination): use date/time as seed in `castHexagram()`
- To add 六爻预测: extend `CastResult` with pillar-by-pillar Earthly Branch associations
