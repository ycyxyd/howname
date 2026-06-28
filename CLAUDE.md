# 易名堂 (Yi Ming Tang) — Claude Code Context

## Project Overview
A Zhou Yi (I Ching) themed naming website built with Next.js 15 App Router + TypeScript + Tailwind CSS.
Users can generate names for babies, companies, shops, and websites with cultural analysis based on Chinese I Ching tradition.

## Stack
- **Framework**: Next.js 15 (App Router, `use client` where needed)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS v3 with custom Chinese-themed color system
- **Icons**: Lucide React
- **Fonts**: Noto Serif SC (headings), PingFang SC / system Chinese (body)

## Color System (in Tailwind)
- `vermilion-500` (#c8102e) — Primary action / brand red
- `gold-400`      (#d4af37) — Accent / luxury gold
- `ink-*`         — Greyscale from off-black ink
- `rice-*`        — Warm off-white (background)

## Key Files
| Path | Purpose |
|------|---------|
| `app/page.tsx`                  | Homepage — hero, categories, testimonials |
| `app/naming/[type]/page.tsx`    | Naming generator for baby/company/shop/website |
| `app/test/page.tsx`             | Name scoring & analysis |
| `app/tools/page.tsx`            | Hexagram reference & five elements chart |
| `app/blog/page.tsx`             | Knowledge articles list |
| `app/vip/page.tsx`              | VIP pricing page |
| `components/naming-form.tsx`    | Main input form |
| `components/name-card.tsx`      | Result card with expandable analysis |
| `components/hexagram-svg.tsx`   | Hexagram, YinYang, ScoreRing SVG components |
| `components/navigation.tsx`     | Responsive nav + mobile bottom tab |
| `components/footer.tsx`         | Site footer |
| `lib/hexagrams.ts`              | 64 hexagram data + FIVE_ELEMENTS constants |
| `lib/naming.ts`                 | Name generation mock logic |
| `lib/utils.ts`                  | `cn()` utility and helpers |

## Feature Tracking
See `feature_list.json` for done/planned features.

## Design Principles
1. **Traditional meets modern**: Use `font-serif` (Noto Serif SC) for display text, system fonts for UI
2. **Respectful**: All copy emphasizes "智慧参考" (cultural wisdom reference), not superstition
3. **Accessible**: ARIA labels on SVGs, semantic HTML, keyboard-navigable
4. **Mobile-first**: Bottom tab bar on mobile, responsive grid throughout

## Common Patterns

### Adding a new page
1. Create `app/<route>/page.tsx`
2. Import `Navigation` + `Footer`
3. Use `pt-20 pb-24 md:pb-0` on `<main>` for nav/tab spacing
4. Add route to `components/navigation.tsx` NAV_ITEMS

### Adding a hexagram
Edit `lib/hexagrams.ts` → `HEXAGRAMS` array. Follow the `Hexagram` interface exactly.

### Custom color class
All custom colors are in `tailwind.config.ts`. Use `vermilion-*`, `gold-*`, `ink-*`, `rice-*`.

## Running
```bash
npm install
npm run dev   # → http://localhost:3000
npm run build
```
