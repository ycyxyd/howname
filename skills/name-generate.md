# Skill: name-generate

## Purpose
Generate culturally rich Chinese names mapped to Zhou Yi hexagrams with multi-dimensional scoring.

## Files
- `lib/zhouyi/bazi.ts`        — Eight Characters (八字) analysis
- `lib/zhouyi/strokes.ts`     — Stroke count + 三才五格 numerology
- `lib/zhouyi/scoring.ts`     — Multi-dimensional name scorer
- `lib/zhouyi/name-mapping.ts`— Name pools + intelligent hexagram mapping
- `lib/naming.ts`             — Public facade: `generateNames()`

## Algorithm Overview

```
User Input
   ↓
analyzeBazi(birthDate) → BaziChart { useful[], avoid[], elements{} }
   ↓
rankHexagrams(bazi, keywords) → HexagramData[] sorted by affinity
   ↓
For each candidate name:
   castPersonalHexagram(surname, birth, keywords, i) → CastResult
   selectHexagramForName → best HexagramData
   scoreName(surname, given, hex, bazi, keywords) → NameScore
   ↓
Return NameResult[] sorted by score
```

## Scoring Dimensions (100 pts total)
| Dimension    | Weight | Algorithm |
|---|---|---|
| 五格数理      | 25 pts | 三才五格 吉/中/凶 table |
| 五行平衡      | 25 pts | elementAffinity vs bazi.useful/avoid |
| 卦象吉凶      | 20 pts | hexagram.fortune lookup |
| 音律和谐      | 15 pts | stroke parity heuristic |
| 文化寓意      | 15 pts | keyword overlap with hex.keywords |

## Usage

```ts
import { generateNames } from "@/lib/naming";

const results = await generateNames("baby", {
  surname:   "王",
  gender:    "male",
  birthDate: "1990-05-15",   // optional — enables bazi analysis
  birthHour: 9,              // optional — hour (0-23)
  keywords:  ["智慧","健康"],
  count:     10,
});
// results[0].score        — 0-100
// results[0].breakdown    — ScoreBreakdown[]
// results[0].hexagram     — HexagramData
// results[0].scoreDetail  — full NameScore
```

## Extending Name Pools
Edit `lib/zhouyi/name-mapping.ts`:
- `BABY_POOL_MALE` / `BABY_POOL_FEMALE` — add `NameCandidate` entries
- `COMPANY_POOL` / `SHOP_POOL` / `WEBSITE_POOL` — same structure

Each candidate:
```ts
{
  given:       "浩然",
  pinyin:      "hào rán",
  poetry:      "浩然之气，至大至刚",
  poetrySource:"《孟子·公孙丑上》",
  gender:      "male",
  keywords:    ["豪迈","刚健","浩气"],
}
```

## Integrating Real AI (Future — F014)
Replace the candidate pool approach with a Claude API call:
```ts
// In lib/naming.ts, inside generateNames():
const prompt = `基于用户八字：${baziToString(bazi)}，喜用${bazi.useful.join("")}，
生成10个适合姓${surname}的${type}名字，要求：${keywords.join("、")}。
为每个名字选择最匹配的周易卦象，并写一段50字以内的文化解读。
返回JSON数组。`;
const response = await anthropic.messages.create({ model:"claude-opus-4-8", ... });
```
