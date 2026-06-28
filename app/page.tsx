"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import {
  ChevronRight, Sparkles, Star, Users, Award, BookOpen,
  Baby, Building2, Store, Globe, CheckCircle2, ArrowRight, Quote
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { HexagramSVG, YinYangSVG, ScoreRing } from "@/components/hexagram-svg";
import { HEXAGRAMS } from "@/lib/hexagrams";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  {
    href: "/naming/baby",
    icon: Baby,
    label: "宝宝起名",
    desc: "八字五行 · 寓意深远",
    color: "from-rose-400 to-vermilion-500",
    bg: "bg-rose-50",
    accent: "#c8102e",
    symbol: "☯",
  },
  {
    href: "/naming/company",
    icon: Building2,
    label: "公司起名",
    desc: "易经智慧 · 商运昌隆",
    color: "from-gold-400 to-amber-500",
    bg: "bg-amber-50",
    accent: "#d4af37",
    symbol: "乾",
  },
  {
    href: "/naming/shop",
    icon: Store,
    label: "店铺取名",
    desc: "招财纳福 · 人气旺盛",
    color: "from-emerald-400 to-teal-500",
    bg: "bg-emerald-50",
    accent: "#10b981",
    symbol: "坤",
  },
  {
    href: "/naming/website",
    icon: Globe,
    label: "网站命名",
    desc: "简洁有力 · 传播广远",
    color: "from-blue-400 to-indigo-500",
    bg: "bg-blue-50",
    accent: "#3b82f6",
    symbol: "兑",
  },
  {
    href: "/test",
    icon: Star,
    label: "姓名测试",
    desc: "综合打分 · 详细解析",
    color: "from-purple-400 to-violet-500",
    bg: "bg-purple-50",
    accent: "#8b5cf6",
    symbol: "离",
  },
  {
    href: "/tools",
    icon: BookOpen,
    label: "工具箱",
    desc: "字典 · 笔画 · 五行",
    color: "from-orange-400 to-red-400",
    bg: "bg-orange-50",
    accent: "#f97316",
    symbol: "震",
  },
];

const HOT_NAMES = [
  { name: "浩然", type: "男孩", score: 96 },
  { name: "若溪", type: "女孩", score: 94 },
  { name: "泰安", type: "公司", score: 93 },
  { name: "书雅", type: "女孩", score: 92 },
  { name: "承乾", type: "男孩", score: 95 },
  { name: "芷若", type: "女孩", score: 91 },
  { name: "盛德", type: "公司", score: 90 },
  { name: "云鹤", type: "男孩", score: 89 },
];

const TESTIMONIALS = [
  {
    name: "陈女士",
    avatar: "陈",
    role: "新晋宝妈",
    content: "用了易名堂给女儿起名，综合了周易、五行、诗词，最终选了「若溪」，家人都非常满意，寓意清雅秀丽。",
    score: 94,
  },
  {
    name: "张总",
    avatar: "张",
    role: "创业者",
    content: "公司起名困扰了我很久，通过易名堂的周易分析，最终确定「泰安科技」，投资人都说这个名字大气吉祥。",
    score: 93,
  },
  {
    name: "林老板",
    avatar: "林",
    role: "餐饮创业",
    content: "店铺起名选了「丰泽堂」，开业后生意出乎意料地好，朋友都来打听这个名字的由来，宣传效果极佳。",
    score: 92,
  },
];

const BLOG_POSTS = [
  {
    href: "/blog/wuxing-basics",
    tag: "五行",
    title: "五行与起名：金木水火土如何影响名字选择",
    excerpt: "五行学说认为万物由金木水火土构成，选择与命理五行相补的名字，可以达到平衡与和谐...",
  },
  {
    href: "/blog/bagua-names",
    tag: "八卦",
    title: "八卦64卦象与起名的深层关联",
    excerpt: "《易经》六十四卦每一卦都有其独特寓意，乾卦代表刚健创造，坤卦代表包容厚德...",
  },
  {
    href: "/blog/poetry-names",
    tag: "诗词",
    title: "从古典诗词中汲取灵感的起名艺术",
    excerpt: "中国古典诗词是文化瑰宝，许多美丽的名字出自《诗经》《楚辞》《唐诗》，承载着深厚的文化底蕴...",
  },
];

function useInView(threshold = 0.1) {
  const ref  = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

function AnimSection({ children, className }: { children: React.ReactNode; className?: string }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700",
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
        className
      )}
    >
      {children}
    </div>
  );
}

function HexMarquee() {
  return (
    <div className="overflow-hidden py-2 my-8">
      <div className="flex gap-8 animate-[marquee_30s_linear_infinite] whitespace-nowrap">
        {[...HEXAGRAMS, ...HEXAGRAMS].map((h, i) => (
          <div key={i} className="inline-flex flex-col items-center gap-1 opacity-25 hover:opacity-60 transition-opacity cursor-default">
            <HexagramSVG hexagram={h} size={32} showName={false} />
            <span className="text-[9px] font-serif text-ink-600">{h.name}</span>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

export default function HomePage() {
  const [quickSurname, setQuickSurname]   = useState("");
  const [quickType,    setQuickType]      = useState("baby");
  const [hotIndex,     setHotIndex]       = useState(0);

  useEffect(() => {
    const t = setInterval(() => setHotIndex((i) => (i + 1) % HOT_NAMES.length), 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <Navigation />

      <main className="pt-20 pb-24 md:pb-0">

        {/* ─── HERO ─── */}
        <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900">
          {/* Large decorative 易 */}
          <div
            className="absolute right-0 top-1/2 -translate-y-1/2 select-none pointer-events-none"
            aria-hidden
          >
            <div
              className="font-serif font-black text-white opacity-[0.035]"
              style={{ fontSize: "clamp(280px, 45vw, 600px)", lineHeight: 1 }}
            >
              易
            </div>
          </div>

          {/* Decorative hexagram ring */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-5">
            <svg width="700" height="700" viewBox="0 0 700 700">
              <circle cx="350" cy="350" r="340" fill="none" stroke="#d4af37" strokeWidth="1" strokeDasharray="4 8" />
              <circle cx="350" cy="350" r="280" fill="none" stroke="#c8102e" strokeWidth="0.5" />
              <circle cx="350" cy="350" r="200" fill="none" stroke="#d4af37" strokeWidth="1" strokeDasharray="2 6" />
            </svg>
          </div>

          {/* Gold particle dots */}
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-gold-400 opacity-30 animate-float"
              style={{
                left:  `${10 + (i * 7.3) % 80}%`,
                top:   `${15 + (i * 11.7) % 70}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${4 + (i % 4)}s`,
              }}
            />
          ))}

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
            {/* Left: copy */}
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-400/10 border border-gold-400/30 text-gold-300 text-xs font-medium mb-6 animate-fade-up">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
                周易智慧 · 文化起名
              </div>

              <h1
                className="font-serif font-black text-white leading-[1.1] mb-4 animate-fade-up"
                style={{ animationDelay: "0.1s", animationFillMode: "both", fontSize: "clamp(2.5rem,6vw,5rem)" }}
              >
                周易智慧
                <br />
                <span className="text-gold-gradient">智能起名</span>
              </h1>

              <p
                className="text-rice-300 text-lg leading-relaxed mb-8 max-w-md animate-fade-up"
                style={{ animationDelay: "0.2s", animationFillMode: "both" }}
              >
                融合易经八卦、五行理论与古典诗词，为宝宝、公司、店铺提供文化底蕴深厚、寓意美好的名字推荐。
              </p>

              {/* Quick form */}
              <div
                className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-5 max-w-md animate-fade-up"
                style={{ animationDelay: "0.3s", animationFillMode: "both" }}
              >
                <div className="flex gap-2 mb-3">
                  {(["baby","company","shop"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setQuickType(t)}
                      className={cn(
                        "flex-1 py-1.5 rounded-lg text-xs font-medium transition-all",
                        quickType === t ? "bg-vermilion-500 text-white" : "text-rice-300 hover:text-white hover:bg-white/10"
                      )}
                    >
                      {{ baby:"宝宝", company:"公司", shop:"店铺" }[t]}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder={quickType === "baby" ? "请输入姓氏，如：王" : "行业方向，如：科技"}
                    value={quickSurname}
                    onChange={(e) => setQuickSurname(e.target.value)}
                    className="flex-1 px-4 py-3 rounded-xl bg-white/90 text-ink-800 text-sm placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-gold-400"
                  />
                  <Link
                    href={`/naming/${quickType}${quickSurname ? `?q=${encodeURIComponent(quickSurname)}` : ""}`}
                    className="px-5 py-3 rounded-xl bg-vermilion-500 text-white text-sm font-semibold hover:bg-vermilion-400 transition-colors whitespace-nowrap flex items-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4" />
                    起名
                  </Link>
                </div>
              </div>

              {/* Stats */}
              <div
                className="flex gap-6 mt-8 animate-fade-up"
                style={{ animationDelay: "0.4s", animationFillMode: "both" }}
              >
                {[["1,200,000+","生成名字"],["98%","用户满意"],["64","周易卦象"]].map(([val, lbl]) => (
                  <div key={lbl}>
                    <div className="font-serif font-black text-xl text-gold-300">{val}</div>
                    <div className="text-xs text-rice-400">{lbl}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: rotating hexagram display */}
            <div className="hidden md:flex flex-col items-center justify-center gap-6">
              <div className="relative">
                {/* Outer slow spin ring */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-72 h-72 rounded-full border border-gold-400/20 animate-spin-slow" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-56 h-56 rounded-full border border-vermilion-500/10 animate-[spin_15s_linear_infinite_reverse]" />
                </div>

                <div className="relative w-72 h-72 flex items-center justify-center">
                  <div className="bg-white/5 backdrop-blur-sm rounded-full w-52 h-52 flex items-center justify-center border border-white/10">
                    <HexagramSVG
                      hexagram={HEXAGRAMS[hotIndex % HEXAGRAMS.length]}
                      size={120}
                      animated
                      className="text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Hot name ticker */}
              <div className="text-center">
                <div className="text-xs text-rice-400 mb-2 tracking-widest uppercase">今日热门</div>
                <div className="font-serif font-black text-4xl text-white tracking-widest transition-all duration-500">
                  {HOT_NAMES[hotIndex].name}
                </div>
                <div className="flex items-center justify-center gap-2 mt-1">
                  <span className="text-xs text-rice-400">{HOT_NAMES[hotIndex].type}</span>
                  <span className="text-xs text-gold-400 font-bold">{HOT_NAMES[hotIndex].score}分</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom wave */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 60 Q360 0 720 30 Q1080 60 1440 0 L1440 60 Z" fill="#faf8f3" />
            </svg>
          </div>
        </section>

        {/* ─── HEXAGRAM MARQUEE ─── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6">
          <HexMarquee />
        </section>

        {/* ─── CATEGORIES ─── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <AnimSection>
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 text-gold-500 text-xs font-medium tracking-widest uppercase mb-3">
                <span className="w-8 h-px bg-gold-400" />
                起名服务
                <span className="w-8 h-px bg-gold-400" />
              </div>
              <h2 className="font-serif font-black text-3xl md:text-4xl text-ink-900">选择起名类型</h2>
              <p className="text-ink-500 mt-2">不同场景，定制专属的周易起名方案</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {CATEGORIES.map((cat, i) => {
                const Icon = cat.icon;
                return (
                  <Link
                    key={cat.href}
                    href={cat.href}
                    className={cn("group relative rounded-2xl overflow-hidden card-lift border border-rice-200 bg-white p-6 flex flex-col gap-3")}
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    {/* Gradient accent corner */}
                    <div className={cn("absolute top-0 right-0 w-20 h-20 rounded-bl-full opacity-10 bg-gradient-to-br", cat.color)} />

                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-2xl font-serif", cat.bg)} style={{ color: cat.accent }}>
                      {cat.symbol}
                    </div>

                    <div>
                      <div className="font-semibold text-ink-800 group-hover:text-vermilion-500 transition-colors">{cat.label}</div>
                      <div className="text-xs text-ink-400 mt-0.5">{cat.desc}</div>
                    </div>

                    <div className="mt-auto flex items-center gap-1 text-xs font-medium" style={{ color: cat.accent }}>
                      立即起名 <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </AnimSection>
        </section>

        {/* ─── HOW IT WORKS ─── */}
        <section className="bg-gradient-to-b from-rice-100 to-white py-16 mt-12">
          <AnimSection className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 text-gold-500 text-xs font-medium tracking-widest uppercase mb-3">
                <span className="w-8 h-px bg-gold-400" />
                起名流程
                <span className="w-8 h-px bg-gold-400" />
              </div>
              <h2 className="font-serif font-black text-3xl md:text-4xl text-ink-900">三步获得好名字</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { step: "01", icon: "☵", title: "填写信息", desc: "输入姓氏、出生信息、行业特点，选择偏好风格与期望特质。" },
                { step: "02", icon: "☯", title: "推演卦象", desc: "基于周易八卦与五行理论，结合您的信息进行文化解析与匹配。" },
                { step: "03", icon: "☴", title: "甄选好名", desc: "获得附带完整卦象解读、五行分析、诗词出处的名字推荐。" },
              ].map((item) => (
                <div key={item.step} className="text-center relative">
                  <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-ink-900 flex items-center justify-center text-4xl font-serif text-gold-400 relative">
                    {item.icon}
                    <span className="absolute -top-2 -right-2 text-xs font-mono font-bold text-vermilion-500 bg-white rounded-full w-6 h-6 flex items-center justify-center border border-rice-200 shadow-card">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg text-ink-800 mb-2">{item.title}</h3>
                  <p className="text-sm text-ink-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </AnimSection>
        </section>

        {/* ─── FEATURED NAMES ─── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <AnimSection>
            <div className="flex items-center justify-between mb-8">
              <div>
                <div className="inline-flex items-center gap-2 text-gold-500 text-xs font-medium tracking-widest uppercase mb-2">
                  <span className="w-6 h-px bg-gold-400" />
                  周易精选
                </div>
                <h2 className="font-serif font-black text-2xl md:text-3xl text-ink-900">热门好名推荐</h2>
              </div>
              <Link
                href="/naming/baby"
                className="flex items-center gap-1 text-sm font-medium text-vermilion-500 hover:text-vermilion-600 transition-colors"
              >
                查看更多 <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {HOT_NAMES.map((item, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl border border-rice-200 p-5 card-lift text-center relative overflow-hidden"
                >
                  {/* Decorative hexagram bg */}
                  <div className="absolute top-2 right-2">
                    <HexagramSVG hexagram={HEXAGRAMS[i % HEXAGRAMS.length]} size={36} showName={false} className="opacity-10" />
                  </div>
                  <div className="font-serif font-black text-3xl text-ink-900 tracking-widest mb-2">{item.name}</div>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-xs text-ink-400">{item.type}</span>
                    <span className={cn(
                      "text-xs font-bold",
                      item.score >= 94 ? "text-gold-500" : "text-green-600"
                    )}>
                      {item.score}分
                    </span>
                  </div>
                  <div className="mt-3">
                    <ScoreRing score={item.score} size={40} strokeWidth={3} />
                  </div>
                </div>
              ))}
            </div>
          </AnimSection>
        </section>

        {/* ─── TESTIMONIALS ─── */}
        <section className="bg-ink-900 py-16 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="font-serif text-[30rem] font-black text-white leading-none absolute -right-20 -top-20 select-none">名</div>
          </div>

          <AnimSection className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 text-gold-400 text-xs font-medium tracking-widest uppercase mb-3">
                <span className="w-8 h-px bg-gold-400" />
                用户心声
                <span className="w-8 h-px bg-gold-400" />
              </div>
              <h2 className="font-serif font-black text-3xl md:text-4xl text-white">他们的故事</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t, i) => (
                <div
                  key={i}
                  className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 hover:border-gold-400/30 transition-colors"
                >
                  <Quote className="w-5 h-5 text-gold-400/40 mb-3" />
                  <p className="text-rice-300 text-sm leading-relaxed mb-5">{t.content}</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-vermilion-500 flex items-center justify-center font-serif font-bold text-white">
                      {t.avatar}
                    </div>
                    <div>
                      <div className="text-white font-medium text-sm">{t.name}</div>
                      <div className="text-rice-400 text-xs">{t.role}</div>
                    </div>
                    <div className="ml-auto flex items-center gap-1">
                      <Star className="w-3 h-3 text-gold-400 fill-current" />
                      <span className="text-gold-400 text-xs font-bold">{t.score}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </AnimSection>
        </section>

        {/* ─── BLOG PREVIEW ─── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <AnimSection>
            <div className="flex items-center justify-between mb-8">
              <div>
                <div className="inline-flex items-center gap-2 text-gold-500 text-xs font-medium tracking-widest uppercase mb-2">
                  <span className="w-6 h-px bg-gold-400" />
                  知识专栏
                </div>
                <h2 className="font-serif font-black text-2xl md:text-3xl text-ink-900">周易起名知识</h2>
              </div>
              <Link href="/blog" className="flex items-center gap-1 text-sm font-medium text-vermilion-500 hover:text-vermilion-600 transition-colors">
                全部文章 <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {BLOG_POSTS.map((post, i) => (
                <Link
                  key={i}
                  href={post.href}
                  className="group bg-white rounded-2xl border border-rice-200 p-6 card-lift"
                >
                  <div className="inline-block px-2 py-0.5 rounded-full bg-gold-100 text-gold-700 text-xs font-medium mb-4">
                    {post.tag}
                  </div>
                  <h3 className="font-semibold text-ink-800 group-hover:text-vermilion-500 transition-colors mb-2 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-ink-400 line-clamp-2 leading-relaxed">{post.excerpt}</p>
                  <div className="mt-4 flex items-center gap-1 text-xs font-medium text-vermilion-500">
                    阅读全文 <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </AnimSection>
        </section>

        {/* ─── CTA BANNER ─── */}
        <AnimSection className="max-w-7xl mx-auto px-4 sm:px-6 pb-8">
          <div className="relative rounded-3xl bg-gradient-to-r from-ink-900 via-ink-800 to-ink-900 overflow-hidden px-8 py-12 text-center">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="absolute top-4 left-10 font-serif text-6xl text-gold-400">乾</div>
              <div className="absolute bottom-4 right-10 font-serif text-6xl text-vermilion-400">坤</div>
            </div>
            <YinYangSVG size={48} className="mx-auto mb-4 opacity-60 animate-spin-slow" />
            <h2 className="font-serif font-black text-3xl text-white mb-3">开始您的起名之旅</h2>
            <p className="text-rice-400 mb-7 max-w-md mx-auto">融合千年易经智慧，为您的宝贝、事业、店铺甄选最美好的名字</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/naming/baby"
                className="px-8 py-3.5 rounded-2xl bg-vermilion-500 text-white font-semibold hover:bg-vermilion-400 transition-colors shadow-vermilion"
              >
                宝宝起名
              </Link>
              <Link
                href="/naming/company"
                className="px-8 py-3.5 rounded-2xl border border-gold-400/50 text-gold-300 font-semibold hover:bg-gold-400/10 transition-colors"
              >
                公司起名
              </Link>
            </div>
          </div>
        </AnimSection>

      </main>

      <Footer />
    </>
  );
}
