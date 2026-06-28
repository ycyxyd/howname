# Algorithm Roadmap — 易名堂 Zhou Yi Engine

## Current State (v0.2 — implemented)

### ✅ Phase 1: Core Algorithm Engine
- [x] **八卦/六十四卦数据** (`lib/zhouyi/trigrams.ts`, `hexagrams-data.ts`)
  - All 8 trigrams with element, direction, season, animal, body-part
  - All 64 hexagrams with judgment (卦辞), image (象曰), keywords, element, fortune
  - Binary representation for SVG rendering
- [x] **铜钱起卦法** (`lib/zhouyi/casting.ts`)
  - Mulberry32 seeded PRNG for deterministic "personalised" results
  - Old-yin/old-yang changing lines support
  - `castPersonalHexagram(surname, birth, keywords, variation)`
- [x] **八字分析** (`lib/zhouyi/bazi.ts`)
  - 天干地支 year/month/day/hour pillars
  - Five-element count with hidden stems (藏干)
  - 喜用神 / 忌神 calculation
- [x] **三才五格** (`lib/zhouyi/strokes.ts`)
  - Stroke count database (~300 common name chars)
  - 天格/人格/地格/总格/外格 computation
  - 81 numerology fortune table
- [x] **多维评分** (`lib/zhouyi/scoring.ts`)
  - 5 dimensions: numerology, wu xing, hexagram, phonetic, cultural (100 pts)
- [x] **智能起名映射** (`lib/zhouyi/name-mapping.ts`)
  - Hexagram pre-ranking against user's useful elements
  - Name-specific hexagram selection (cast + validate against ranked list)
  - 40+ baby name candidates, 10+ company/shop/website names

---

## Phase 2: Enhanced Algorithms (Next Priorities)

### P1 — Expand character database
- [ ] Add 5000+ common name characters with stroke count, 五行, and phonetic info
- [ ] Source: 《新华字典》常用字表 or open Unicode data
- [ ] File: `lib/zhouyi/character-db.ts`

### P2 — 纳音五行 (Nayin Five Elements)
- [ ] 60 Jiazi cycle → Nayin element mapping
- [ ] Richer bazi element analysis
- [ ] Affects: scoring.ts wuxing dimension

### P3 — 三才五格 full 81 table
- [ ] Complete 81-number auspiciousness table with detailed meanings
- [ ] Show meaning text in UI ("此数主XXX，宜经商...")

### P4 — 梅花易数 (Plum Blossom Divination)
- [ ] Use precise birth time (year+month+day+hour) as hexagram seed
- [ ] More "authentic" cast — better cultural storytelling

### P5 — 爻辞 (Line Texts)
- [ ] Add all 384 line readings to hexagram data
- [ ] Show relevant 爻辞 based on changing lines in cast result

---

## Phase 3: AI Integration (F014)

### Claude API name generation
- Replace name candidate pools with dynamic Claude API generation
- Prompt: birth bazi + useful elements + keywords → 10 names + hexagram mapping
- Model: `claude-sonnet-4-6` (fast) or `claude-opus-4-8` (deep analysis)
- Endpoint: `app/api/generate/route.ts`
- Streaming: use `stream: true` for progressive results display

### Sample prompt structure
```
系统：你是周易文化专家和起名师。
用户：为姓[surname]的[gender]宝宝起名。
  八字：[baziString]，喜用神：[useful]，忌神：[avoid]。
  期望特质：[keywords]。
  请推荐10个名字，每个包含：
  1. 名字及拼音
  2. 对应周易卦象（从64卦中选）
  3. 五行属性
  4. 古典诗词出处
  5. 50字以内的文化解读
  请强调文化智慧，标注"仅供参考"。
```

---

## Phase 4: PWA & Performance

- [ ] `next-pwa` integration → `public/sw.js`
- [ ] Offline cache: home page + hexagram data (static JSON)
- [ ] `app/api/hexagram/route.ts` — server-side hexagram lookup
- [ ] Redis/Vercel KV cache for repeat queries

---

## Testing Checklist (per feature)

- [ ] Fixed seed → deterministic output (same surname + birth → same hexagram)
- [ ] All 64 hexagrams reachable (no dead code)
- [ ] Score is 0-100, no NaN
- [ ] Empty surname → graceful fallback
- [ ] No birth date → neutral scoring (no bazi)
- [ ] All name types (baby/company/shop/website) return ≥10 results
