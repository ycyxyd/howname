# AGENTS.md — 易名堂 Agent Context

## Project Goal
Build and iterate on "易名堂", a Zhou Yi (I Ching) themed naming website.
The site helps users generate culturally meaningful names for babies, companies, shops, and websites.

## Architecture Summary
- **Next.js 15 App Router**: `app/` directory. Server components by default; `"use client"` for interactivity.
- **Naming logic**: `lib/naming.ts` facade → `generateNames()` wraps the `lib/zhouyi/` engine (八字 → 卦象排序 → 多维评分). Name pools are static; add a real AI layer on top when ready (see F014).
- **Data**: `lib/zhouyi/hexagrams-data.ts` contains all 64 hexagrams (`ALL_HEXAGRAMS`); `lib/hexagrams.ts` is a compatibility shim.
- **Styling**: Tailwind CSS. Custom design tokens in `tailwind.config.ts`.

## Skills Available
- Use `feature_list.json` to understand what is done vs. planned.
- Read `CLAUDE.md` for coding conventions and file map.
- Read `plans/` directory for implementation plans (create it if needed).

## Iteration Guidelines
1. **Don't break the visual system**: Stick to the `vermilion/gold/ink/rice` color palette.
2. **Cultural sensitivity**: All copy must frame I Ching content as "cultural wisdom" (智慧参考), not fortune-telling.
3. **Naming type consistency**: The `NamingType` union in `lib/naming.ts` drives the `[type]` route. Keep them in sync.
4. **Test first**: After any form/result change, verify the naming flow manually (`/naming/baby` → fill form → generate).

## Agent Tasks (common)
- **Add hexagram**: Edit `lib/zhouyi/hexagrams-data.ts` `ALL_HEXAGRAMS` array. Interface: `HexagramData`.
- **Add name candidate**: Edit `lib/zhouyi/name-mapping.ts` pools (`BABY_POOL_MALE` etc.). Keep each pool ≥10 entries.
- **Add blog post**: Add to `app/blog/page.tsx` `POSTS` array; create `app/blog/[slug]/page.tsx`.
- **Integrate Claude API**: Replace `generateNames()` mock in `lib/naming.ts` with real API call. See `feature_list.json` F014.
- **Add auth**: Install Auth.js, create `app/api/auth/[...nextauth]/route.ts`. See F012.
