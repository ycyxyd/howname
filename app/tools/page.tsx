import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { HexagramSVG } from "@/components/hexagram-svg";
import { HEXAGRAMS, FIVE_ELEMENTS } from "@/lib/hexagrams";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "工具箱" };

const TOOLS = [
  { icon: "字", label: "汉字字典", desc: "查询汉字字义、五行、笔画数", href: "#dictionary" },
  { icon: "画", label: "笔画计算", desc: "计算姓名总笔画，对应数理吉凶", href: "#strokes" },
  { icon: "行", label: "五行查询", desc: "输入名字查询五行属性", href: "#wuxing" },
  { icon: "卦", label: "卦象速查", desc: "64卦象含义速查手册", href: "#hexagram" },
];

export default function ToolsPage() {
  return (
    <>
      <Navigation />
      <main className="pt-20 pb-24 md:pb-0 min-h-screen">
        <div className="bg-gradient-to-r from-orange-600 to-red-500 text-white py-10 px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="font-serif font-black text-3xl md:text-4xl mb-2">工具箱</h1>
            <p className="text-white/70">起名实用工具集合</p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
          {/* Tool cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {TOOLS.map((t) => (
              <a
                key={t.label}
                href={t.href}
                className="bg-white rounded-2xl border border-rice-200 shadow-card p-5 card-lift text-center"
              >
                <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-orange-50 flex items-center justify-center font-serif font-black text-2xl text-orange-600">
                  {t.icon}
                </div>
                <div className="font-semibold text-ink-800 mb-1">{t.label}</div>
                <div className="text-xs text-ink-400">{t.desc}</div>
              </a>
            ))}
          </div>

          {/* Hexagram reference */}
          <section id="hexagram">
            <h2 className="font-serif font-bold text-2xl text-ink-900 mb-5 flex items-center gap-2">
              <span className="w-4 h-px bg-gold-400 inline-block" />
              六十四卦速查
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {HEXAGRAMS.map((h) => (
                <div
                  key={h.id}
                  className="bg-white rounded-xl border border-rice-200 p-3 card-lift text-center"
                >
                  <HexagramSVG hexagram={h} size={52} animated={false} />
                  <div className="mt-1 text-xs text-ink-500">{h.meaning.split("、")[0]}</div>
                  <div className={cn(
                    "mt-1 text-[10px] px-1.5 py-0.5 rounded-full inline-block",
                    h.fortune === "大吉" ? "bg-gold-100 text-gold-700" :
                    h.fortune === "吉"   ? "bg-green-100 text-green-700" :
                    "bg-gray-100 text-gray-600"
                  )}>
                    {h.fortune}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Five elements reference */}
          <section id="wuxing">
            <h2 className="font-serif font-bold text-2xl text-ink-900 mb-5 flex items-center gap-2">
              <span className="w-4 h-px bg-gold-400 inline-block" />
              五行相生相克
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
              {(Object.entries(FIVE_ELEMENTS) as [string, { color: string; bg: string; text: string; border: string }][]).map(([el, style]) => (
                <div key={el} className={cn("rounded-2xl border p-5 text-center", style.bg, style.border)}>
                  <div className={cn("font-serif font-black text-4xl mb-2", style.text)}>{el}</div>
                  <div className={cn("text-xs", style.text)}>
                    {{
                      金: "金生水，金克木",
                      木: "木生火，木克土",
                      水: "水生木，水克火",
                      火: "火生土，火克金",
                      土: "土生金，土克水",
                    }[el]}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

function cn(...classes: (string | false | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}
