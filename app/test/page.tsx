"use client";

import { useState } from "react";
import { FileText, Download, RefreshCw, CheckCircle2, AlertCircle } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { HexagramSVG, ScoreRing } from "@/components/hexagram-svg";
import { HEXAGRAMS, FIVE_ELEMENTS } from "@/lib/hexagrams";
import { cn } from "@/lib/utils";

interface TestReport {
  name: string;
  surname: string;
  totalScore: number;
  dimensions: { label: string; score: number; desc: string }[];
  hexagram: typeof HEXAGRAMS[0];
  wuxingBalance: { el: "金" | "木" | "水" | "火" | "土"; value: number }[];
  summary: string;
  suggestion: string;
}

async function runTest(fullName: string): Promise<TestReport> {
  await new Promise((r) => setTimeout(r, 2000));
  const hex    = HEXAGRAMS[fullName.charCodeAt(0) % HEXAGRAMS.length];
  const base   = 70 + (fullName.length * 5) % 25;
  return {
    name: fullName.slice(1),
    surname: fullName[0],
    totalScore: base,
    dimensions: [
      { label: "音律和谐", score: base - 2 + Math.floor(Math.random() * 10), desc: "名字音节搭配和谐，朗朗上口，易于记忆与传播。" },
      { label: "五行平衡", score: base - 5 + Math.floor(Math.random() * 10), desc: "五行相生，金木水火土配比较为均衡，整体运势稳定。" },
      { label: "文化寓意", score: base + Math.floor(Math.random() * 8),       desc: "名字蕴含积极的文化寓意，出典有据，寓意深远美好。" },
      { label: "卦象吉凶", score: hex.fortune === "大吉" ? 95 : hex.fortune === "吉" ? 85 : 70, desc: `对应${hex.name}卦，${hex.judgment.slice(0, 20)}` },
      { label: "笔画数理", score: base - 3 + Math.floor(Math.random() * 8),  desc: "笔画总数符合传统数理吉数，书写美观大方。" },
    ],
    hexagram: hex,
    wuxingBalance: [
      { el: "金", value: 65 + Math.floor(Math.random() * 30) },
      { el: "木", value: 55 + Math.floor(Math.random() * 35) },
      { el: "水", value: 70 + Math.floor(Math.random() * 25) },
      { el: "火", value: 50 + Math.floor(Math.random() * 40) },
      { el: "土", value: 60 + Math.floor(Math.random() * 35) },
    ],
    summary: `${fullName}整体来看，音律流畅，文化底蕴深厚，对应${hex.name}卦（${hex.pinyin}），寓意${hex.meaning.split("、")[0]}。`,
    suggestion: "此名可作为备选，若追求更完美的匹配，可适当调整其中一字以进一步提升五行平衡度。名字只是一个美好的开端，个人品德与努力才是成就的关键。",
  };
}

export default function TestPage() {
  const [fullName, setFullName]   = useState("");
  const [loading,  setLoading]    = useState(false);
  const [report,   setReport]     = useState<TestReport | null>(null);
  const [error,    setError]      = useState("");

  async function handleTest() {
    if (!fullName.trim() || fullName.length < 2) {
      setError("请输入完整姓名（至少2个汉字）");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const r = await runTest(fullName.trim());
      setReport(r);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navigation />

      <main className="pt-20 pb-24 md:pb-0 min-h-screen">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-700 to-violet-600 text-white py-10 px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-serif font-black text-3xl md:text-4xl mb-2">姓名测试打分</h1>
            <p className="text-white/70 text-sm">输入任意姓名，获取周易综合评分与详细文化解析</p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          {/* Input card */}
          <div className="bg-white rounded-2xl border border-rice-200 shadow-card p-6 mb-8">
            <h2 className="font-semibold text-ink-800 mb-4">输入待测姓名</h2>
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => { setFullName(e.target.value); setError(""); }}
                  onKeyDown={(e) => e.key === "Enter" && handleTest()}
                  placeholder="请输入完整姓名，如：王浩然"
                  maxLength={8}
                  className={cn(
                    "w-full px-4 py-3.5 rounded-xl border bg-rice-50 text-ink-800 text-lg font-serif placeholder:text-ink-300",
                    "focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-400 transition-all",
                    error ? "border-red-400" : "border-rice-300"
                  )}
                />
                {fullName && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-ink-400">
                    {fullName.length}/8
                  </div>
                )}
              </div>
              <button
                onClick={handleTest}
                disabled={loading}
                className="px-6 py-3.5 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-500 transition-colors disabled:opacity-50 whitespace-nowrap flex items-center gap-2"
              >
                {loading ? <><RefreshCw className="w-4 h-4 animate-spin" />测试中…</> : <><FileText className="w-4 h-4" />开始测试</>}
              </button>
            </div>
            {error && <p className="text-sm text-red-500 mt-2 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{error}</p>}
          </div>

          {/* Loading */}
          {loading && (
            <div className="text-center py-16">
              <div className="w-20 h-20 mx-auto rounded-full border-2 border-t-purple-500 border-purple-200 animate-spin mb-6" />
              <p className="text-ink-500">正在推演卦象，综合分析中…</p>
            </div>
          )}

          {/* Report */}
          {report && !loading && (
            <div className="space-y-6 animate-fade-up">
              {/* Overall score */}
              <div className="bg-white rounded-2xl border border-rice-200 shadow-card p-6">
                <div className="flex items-center gap-6">
                  <div className="relative flex-shrink-0">
                    <ScoreRing score={report.totalScore} size={100} strokeWidth={7} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className={cn(
                          "font-black text-2xl",
                          report.totalScore >= 90 ? "text-gold-500" : report.totalScore >= 75 ? "text-green-600" : "text-yellow-600"
                        )}>
                          {report.totalScore}
                        </div>
                        <div className="text-[10px] text-ink-400">综合</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="font-serif font-black text-4xl text-ink-900 tracking-widest mb-1">
                      {report.surname}{report.name}
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className={cn(
                        "text-sm px-3 py-1 rounded-full font-medium",
                        report.hexagram.fortune === "大吉" ? "bg-gold-100 text-gold-700" :
                        report.hexagram.fortune === "吉"   ? "bg-green-100 text-green-700" :
                        "bg-gray-100 text-gray-700"
                      )}>
                        {report.hexagram.fortune}
                      </span>
                      <span className="text-sm text-ink-500">{report.hexagram.name}卦 · {report.hexagram.pinyin}</span>
                    </div>
                    <p className="text-sm text-ink-600 leading-relaxed">{report.summary}</p>
                  </div>
                  <HexagramSVG hexagram={report.hexagram} size={80} animated />
                </div>
              </div>

              {/* Dimension scores */}
              <div className="bg-white rounded-2xl border border-rice-200 shadow-card p-6">
                <h3 className="font-semibold text-ink-800 mb-5 flex items-center gap-2">
                  <span className="w-3 h-px bg-purple-400 inline-block" />
                  多维度评分
                </h3>
                <div className="space-y-4">
                  {report.dimensions.map((dim, i) => (
                    <div key={i}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm font-medium text-ink-700">{dim.label}</span>
                        <span className={cn(
                          "text-sm font-bold",
                          dim.score >= 90 ? "text-gold-500" : dim.score >= 75 ? "text-green-600" : "text-yellow-600"
                        )}>
                          {dim.score}
                        </span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={cn(
                            "h-full rounded-full transition-all duration-1000",
                            dim.score >= 90 ? "bg-gradient-to-r from-gold-300 to-gold-500" :
                            dim.score >= 75 ? "bg-gradient-to-r from-green-400 to-emerald-500" :
                            "bg-gradient-to-r from-yellow-400 to-orange-400"
                          )}
                          style={{ width: `${dim.score}%` }}
                        />
                      </div>
                      <p className="text-xs text-ink-400 mt-1">{dim.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Wuxing radar */}
              <div className="bg-white rounded-2xl border border-rice-200 shadow-card p-6">
                <h3 className="font-semibold text-ink-800 mb-5 flex items-center gap-2">
                  <span className="w-3 h-px bg-purple-400 inline-block" />
                  五行分布
                </h3>
                <div className="grid grid-cols-5 gap-3">
                  {report.wuxingBalance.map((item) => {
                    const style = FIVE_ELEMENTS[item.el];
                    return (
                      <div key={item.el} className={cn("rounded-xl p-3 text-center border", style.bg, style.border)}>
                        <div className={cn("font-serif font-bold text-xl mb-1", style.text)}>{item.el}</div>
                        <div className="h-16 bg-white/50 rounded-lg overflow-hidden flex items-end">
                          <div
                            className={cn("w-full rounded-lg transition-all duration-1000", style.text.replace("text-", "bg-").replace("700", "400"))}
                            style={{ height: `${item.value}%` }}
                          />
                        </div>
                        <div className={cn("text-xs font-medium mt-1", style.text)}>{item.value}%</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Hexagram analysis */}
              <div className="bg-white rounded-2xl border border-rice-200 shadow-card p-6">
                <h3 className="font-semibold text-ink-800 mb-5 flex items-center gap-2">
                  <span className="w-3 h-px bg-purple-400 inline-block" />
                  卦象分析
                </h3>
                <div className="flex gap-6 items-start">
                  <HexagramSVG hexagram={report.hexagram} size={100} animated />
                  <div className="flex-1">
                    <div className="text-lg font-serif font-bold text-ink-900 mb-2">
                      {report.hexagram.name}卦（{report.hexagram.upper}上{report.hexagram.lower}下）
                    </div>
                    <blockquote className="text-sm italic border-l-2 border-purple-300 pl-3 text-ink-700 mb-3">
                      {report.hexagram.judgment}
                    </blockquote>
                    <p className="text-sm text-ink-500 mb-3">{report.hexagram.image}</p>
                    <div className="flex flex-wrap gap-2">
                      {report.hexagram.keywords.map((kw) => (
                        <span key={kw} className="text-xs px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">{kw}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Suggestion */}
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 rounded-2xl border border-purple-200 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-purple-800 mb-2">综合建议</h3>
                    <p className="text-sm text-purple-700 leading-relaxed">{report.suggestion}</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => setReport(null)}
                  className="flex-1 py-3 rounded-xl border border-rice-300 text-ink-700 font-medium hover:bg-rice-100 transition-colors"
                >
                  重新测试
                </button>
                <button className="flex-1 py-3 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-500 transition-colors flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  导出报告（PDF）
                </button>
              </div>

              <div className="text-xs text-ink-400 text-center leading-relaxed px-4">
                以上测试基于中国传统周易文化，仅供参考。名字并不决定命运，品德与努力才是成功的根本。
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
