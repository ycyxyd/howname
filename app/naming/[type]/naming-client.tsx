"use client";

import { useState, useEffect } from "react";
import { useSearchParams, notFound } from "next/navigation";
import {
  SlidersHorizontal, RefreshCw, Filter, ArrowUpDown, Loader2
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { NamingForm, type FormParams } from "@/components/naming-form";
import { NameCard } from "@/components/name-card";
import { HexagramSVG } from "@/components/hexagram-svg";
import { useInterstitialAd } from "@/components/ad-interstitial";
import { HEXAGRAMS } from "@/lib/hexagrams";
import { generateNames, type NameResult, type NamingType } from "@/lib/naming";
import { cn } from "@/lib/utils";

const TYPE_META: Record<NamingType, { title: string; desc: string; bg: string }> = {
  baby:    { title: "宝宝起名",  desc: "八字五行，寓意美好", bg: "from-rose-600 to-vermilion-600" },
  company: { title: "公司起名",  desc: "易经智慧，商运昌隆", bg: "from-amber-600 to-yellow-500"  },
  shop:    { title: "店铺取名",  desc: "招财纳福，人气旺盛", bg: "from-emerald-600 to-teal-500"  },
  website: { title: "网站命名",  desc: "简洁有力，传播广远", bg: "from-blue-600 to-indigo-500"   },
  test:    { title: "姓名测试",  desc: "综合评分，详细解析", bg: "from-purple-600 to-violet-500"  },
};

const VALID_TYPES: NamingType[] = ["baby", "company", "shop", "website", "test"];

// 页面头部卦象：按起名类型取固定卦，避免服务端/客户端随机不一致导致水合失败
const HEADER_HEXAGRAM_INDEX: Record<NamingType, number> = {
  baby: 10,    // 泰卦 · 天地交泰
  company: 0,  // 乾卦 · 自强不息
  shop: 13,    // 大有卦 · 丰盛收获
  website: 56, // 巽卦 · 风行天下
  test: 31,    // 恒卦 · 持之以恒
};

type SortKey = "score" | "wuxing" | "strokes";

export function NamingPageClient({ type: rawType }: { type: string }) {
  const searchParams      = useSearchParams();
  const type              = rawType as NamingType;
  const meta              = TYPE_META[type] || TYPE_META.baby;

  const [results,   setResults]   = useState<NameResult[]>([]);
  const [loading,   setLoading]   = useState(false);
  const [sortKey,   setSortKey]   = useState<SortKey>("score");
  const [filterEl,  setFilterEl]  = useState<string>("all");
  const [savedIds,  setSavedIds]  = useState<Set<string>>(new Set());
  const [generated, setGenerated] = useState(false);
  const [formParams, setFormParams] = useState<FormParams | null>(null);
  const [batch,     setBatch]     = useState(0);

  // 等待结果时展示插屏广告（仅原生App生效，Web自动跳过）
  useInterstitialAd(loading);

  if (!VALID_TYPES.includes(type)) notFound();

  // Pre-fill from URL query param
  const urlQuery = searchParams.get("q") || "";

  function buildGenerateParams(p: FormParams, round: number) {
    return {
      surname:   p.surname || urlQuery,
      gender:    p.gender,
      birthDate: p.birthDate || undefined,
      birthHour: p.birthTime ? Number(p.birthTime) : undefined,
      keywords:  p.keywords,
      style:     p.style,
      wordCount: p.wordCount,
      round,
    };
  }

  async function handleGenerate(params: FormParams) {
    setLoading(true);
    setGenerated(false);
    setFormParams(params);
    setBatch(0);
    try {
      const data = await generateNames(type, buildGenerateParams(params, 0));
      setResults(data);
      setGenerated(true);
    } finally {
      setLoading(false);
    }
  }

  async function handleRefresh() {
    if (!formParams) return;
    setLoading(true);
    try {
      const next = batch + 1;
      setBatch(next);
      const data = await generateNames(type, buildGenerateParams(formParams, next));
      setResults(data);
    } finally {
      setLoading(false);
    }
  }

  function toggleSave(id: string) {
    setSavedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  const filtered = results
    .filter((r) => filterEl === "all" || r.wuxing === filterEl)
    .sort((a, b) =>
      sortKey === "score"  ? b.score - a.score :
      sortKey === "wuxing" ? a.wuxing.localeCompare(b.wuxing) :
      a.strokes.reduce((x, y) => x + y, 0) - b.strokes.reduce((x, y) => x + y, 0)
    );

  return (
    <>
      <Navigation />

      <main className="pt-20 pb-24 md:pb-0 min-h-screen">
        {/* Page header */}
        <div className={cn("bg-gradient-to-r text-white py-10 px-4", meta.bg)}>
          <div className="max-w-7xl mx-auto flex items-center gap-6">
            <HexagramSVG
              hexagram={HEXAGRAMS[HEADER_HEXAGRAM_INDEX[type] ?? 10]}
              size={72}
              className="text-white opacity-80"
            />
            <div>
              <h1 className="font-serif font-black text-3xl md:text-4xl mb-1">{meta.title}</h1>
              <p className="text-white/70 text-sm">{meta.desc}</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid lg:grid-cols-[380px_1fr] gap-8">

            {/* ─── LEFT: Form ─── */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="bg-white rounded-2xl border border-rice-200 shadow-card p-6">
                <NamingForm
                  type={type}
                  onSubmit={handleGenerate}
                  loading={loading}
                  initialSurname={type === "baby" ? urlQuery : ""}
                  initialIndustry={type !== "baby" ? urlQuery : ""}
                />
              </div>
            </div>

            {/* ─── RIGHT: Results ─── */}
            <div>
              {!generated && !loading && (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <div className="mb-6 opacity-40">
                    <HexagramSVG hexagram={HEXAGRAMS[0]} size={100} className="mx-auto" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-ink-700 mb-2">填写信息，开始起名</h3>
                  <p className="text-sm text-ink-400 max-w-xs">
                    在左侧填写相关信息，系统将结合周易智慧为您推荐最适合的名字。
                  </p>
                </div>
              )}

              {loading && (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <div className="relative mb-8">
                    <div className="w-24 h-24 rounded-full border-2 border-gold-400/30 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full border-2 border-t-gold-400 border-gold-200 animate-spin" />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-serif font-bold text-2xl text-gold-500">易</span>
                    </div>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-ink-700 mb-2">正在推演卦象…</h3>
                  <div className="space-y-1 text-sm text-ink-400">
                    <p>结合八字五行，匹配吉祥卦象</p>
                    <p>甄选古典诗词，赋予美好寓意</p>
                  </div>
                </div>
              )}

              {generated && !loading && results.length > 0 && (
                <>
                  {/* Toolbar */}
                  <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
                    <div className="text-sm text-ink-500">
                      共推荐 <span className="font-semibold text-ink-800">{filtered.length}</span> 个名字
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      {/* Element filter */}
                      <div className="flex items-center gap-1 bg-white rounded-xl border border-rice-200 p-1">
                        <Filter className="w-3.5 h-3.5 text-ink-400 ml-1" />
                        {["all","金","木","水","火","土"].map((el) => (
                          <button
                            key={el}
                            onClick={() => setFilterEl(el)}
                            className={cn(
                              "px-2.5 py-1 rounded-lg text-xs font-medium transition-all",
                              filterEl === el ? "bg-ink-800 text-white" : "text-ink-500 hover:bg-rice-100"
                            )}
                          >
                            {el === "all" ? "全部" : el + "行"}
                          </button>
                        ))}
                      </div>

                      {/* Sort */}
                      <div className="flex items-center gap-1 bg-white rounded-xl border border-rice-200 p-1">
                        <ArrowUpDown className="w-3.5 h-3.5 text-ink-400 ml-1" />
                        {(["score","wuxing","strokes"] as SortKey[]).map((key) => (
                          <button
                            key={key}
                            onClick={() => setSortKey(key)}
                            className={cn(
                              "px-2.5 py-1 rounded-lg text-xs font-medium transition-all",
                              sortKey === key ? "bg-ink-800 text-white" : "text-ink-500 hover:bg-rice-100"
                            )}
                          >
                            {{ score:"评分", wuxing:"五行", strokes:"笔画" }[key]}
                          </button>
                        ))}
                      </div>

                      {/* Refresh */}
                      <button
                        onClick={handleRefresh}
                        disabled={loading}
                        className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gold-50 border border-gold-200 text-gold-700 text-xs font-medium hover:bg-gold-100 transition-colors disabled:opacity-50"
                      >
                        <RefreshCw className={cn("w-3.5 h-3.5", loading && "animate-spin")} />
                        换一批
                      </button>
                    </div>
                  </div>

                  {/* Name cards */}
                  <div className="space-y-4">
                    {filtered.map((result, i) => (
                      <NameCard
                        key={result.id}
                        result={result}
                        index={i}
                        onSave={toggleSave}
                        saved={savedIds.has(result.id)}
                      />
                    ))}
                  </div>

                  {/* Disclaimer */}
                  <div className="mt-8 p-4 rounded-xl bg-rice-100 border border-rice-200 text-xs text-ink-400 leading-relaxed text-center">
                    以上名字推荐基于中国传统周易文化与文学典故，仅供参考与启发。名字的好坏最终取决于个人的品德与努力，文化智慧是参考而非决定因素。
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
