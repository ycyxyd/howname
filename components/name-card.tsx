"use client";

import { useState } from "react";
import { Copy, Heart, Share2, ChevronDown, ChevronUp, Check, AlertTriangle, BookOpen, ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { HexagramSVG, ScoreRing } from "./hexagram-svg";
import { FIVE_ELEMENTS } from "@/lib/zhouyi";
import type { NameResult } from "@/lib/naming";

interface NameCardProps {
  result: NameResult;
  index: number;
  onSave?: (id: string) => void;
  saved?: boolean;
}

export function NameCard({ result, index, onSave, saved = false }: NameCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [copied,   setCopied]   = useState(false);

  const elStyle = FIVE_ELEMENTS[result.hexagram.element as keyof typeof FIVE_ELEMENTS];

  async function handleCopy() {
    await navigator.clipboard.writeText(result.name).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const scoreColor =
    result.score >= 90
      ? "text-gold-400"
      : result.score >= 75
        ? "text-green-600"
        : result.score >= 60
          ? "text-yellow-600"
          : "text-gray-400";

  return (
    <article
      className={cn(
        "bg-white rounded-2xl border border-rice-300 shadow-card card-lift overflow-hidden transition-all duration-300",
        "animate-fade-up",
      )}
      style={{ animationDelay: `${index * 60}ms`, animationFillMode: "both" }}
      aria-label={`名字：${result.name}`}
    >
      {/* Top bar with score color accent */}
      <div className={cn("h-1 bg-gradient-to-r", result.score >= 90 ? "from-gold-400 to-gold-300" : result.score >= 75 ? "from-green-400 to-emerald-300" : "from-gray-300 to-gray-200")} />

      <div className="p-5">
        <div className="flex items-start gap-4">
          {/* Score ring */}
          <div className="relative flex-shrink-0">
            <ScoreRing score={result.score} size={56} />
            <div className={cn("absolute inset-0 flex items-center justify-center font-bold text-sm", scoreColor)}>
              {result.score}
            </div>
          </div>

          {/* Main info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-3">
              <h3 className="font-serif font-bold text-2xl text-ink-900 tracking-widest">{result.name}</h3>
              <span
                className={cn(
                  "text-xs px-2 py-0.5 rounded-full font-medium",
                  result.auspicious === "大吉" ? "bg-gold-100 text-gold-700" :
                  result.auspicious === "吉"   ? "bg-green-100 text-green-700" :
                  "bg-gray-100 text-gray-600"
                )}
              >
                {result.auspicious}
              </span>
            </div>
            <div className="text-xs text-ink-400 tracking-widest mt-0.5 mb-2">{result.pinyin}</div>
            <p className="text-sm text-ink-600 line-clamp-2">{result.brief}</p>
          </div>

          {/* Hexagram preview */}
          <HexagramSVG
            hexagram={result.hexagram}
            size={52}
            showName={false}
            className="flex-shrink-0 opacity-80"
          />
        </div>

        {/* Tags row */}
        <div className="flex flex-wrap gap-2 mt-3">
          <span className={cn("text-xs px-2 py-0.5 rounded-full border", elStyle.bg, elStyle.text, elStyle.border)}>
            {result.wuxing}行
          </span>
          {result.hexagram.keywords.slice(0, 2).map((kw) => (
            <span key={kw} className="text-xs px-2 py-0.5 rounded-full bg-rice-200 text-ink-600">
              {kw}
            </span>
          ))}
          <span className="text-xs px-2 py-0.5 rounded-full bg-ink-100 text-ink-500">
            {result.hexagram.name}卦
          </span>
        </div>

        {/* Action row */}
        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-rice-200">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-ink-600 hover:bg-rice-100 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "已复制" : "复制"}
          </button>
          <button
            onClick={() => onSave?.(result.id)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors",
              saved ? "text-vermilion-500 bg-vermilion-50" : "text-ink-600 hover:bg-rice-100"
            )}
          >
            <Heart className={cn("w-3.5 h-3.5", saved && "fill-current")} />
            {saved ? "已收藏" : "收藏"}
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-ink-600 hover:bg-rice-100 transition-colors">
            <Share2 className="w-3.5 h-3.5" />
            分享
          </button>
          <button
            onClick={() => setExpanded(!expanded)}
            className="ml-auto flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-gold-600 hover:bg-gold-50 transition-colors"
          >
            {expanded ? <><ChevronUp className="w-3.5 h-3.5" />收起</> : <><ChevronDown className="w-3.5 h-3.5" />详细解析</>}
          </button>
        </div>
      </div>

      {/* Expanded analysis */}
      {expanded && (
        <div className="border-t border-rice-200 bg-rice-50/50 px-5 pb-5 pt-4 space-y-5">
          {/* Hexagram full */}
          <div className="flex gap-5 items-start">
            <HexagramSVG hexagram={result.hexagram} size={80} animated />
            <div className="flex-1">
              <div className="text-xs font-semibold text-gold-600 mb-1">卦象解读 · {result.hexagram.name}卦</div>
              <blockquote className="text-sm text-ink-700 italic border-l-2 border-gold-300 pl-3 mb-2">
                {result.hexagram.judgment}
              </blockquote>
              <p className="text-xs text-ink-500">{result.hexagram.image}</p>
            </div>
          </div>

          {/* Score breakdown */}
          {result.breakdown && result.breakdown.length > 0 && (
            <div>
              <div className="text-xs font-semibold text-ink-600 mb-2">评分明细</div>
              <div className="space-y-2">
                {result.breakdown.map((d) => (
                  <div key={d.label}>
                    <div className="flex justify-between text-xs mb-0.5">
                      <span className="text-ink-600 font-medium">{d.label}</span>
                      <span className={cn(
                        "font-bold",
                        d.score / d.max >= 0.85 ? "text-gold-500" :
                        d.score / d.max >= 0.65 ? "text-green-600" : "text-yellow-600"
                      )}>{d.score}/{d.max}</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={cn(
                          "h-full rounded-full",
                          d.score / d.max >= 0.85 ? "bg-gradient-to-r from-gold-300 to-gold-500" :
                          d.score / d.max >= 0.65 ? "bg-gradient-to-r from-green-400 to-emerald-500" :
                          "bg-gradient-to-r from-yellow-400 to-orange-400"
                        )}
                        style={{ width: `${(d.score / d.max) * 100}%` }}
                      />
                    </div>
                    <p className="text-[10px] text-ink-400 mt-0.5">{d.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Five elements analysis */}
          <div>
            <div className="text-xs font-semibold text-ink-600 mb-2">五行分析</div>
            <div className="flex flex-wrap gap-2">
              {result.characters.map((c, i) => {
                const s = FIVE_ELEMENTS[c.wuxing];
                return (
                  <div key={i} className={cn("flex items-center gap-1.5 px-3 py-2 rounded-xl border", s.bg, s.border)}>
                    <span className="font-serif font-bold text-lg text-ink-800">{c.char}</span>
                    <div>
                      <div className={cn("text-xs font-medium", s.text)}>{c.wuxing}行</div>
                      <div className="text-[10px] text-ink-400">{c.strokes}画</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

           {/* 字源解析 */}
          {result.charAnalysis && result.charAnalysis.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-ink-600 mb-2">
                <BookOpen className="w-3.5 h-3.5 text-gold-500" />
                字源解析 · 古籍出处
              </div>
              <div className="space-y-2">
                {result.charAnalysis.map((ca) => {
                  const s = FIVE_ELEMENTS[ca.wuxing];
                  return (
                    <div key={ca.char} className="bg-white rounded-xl p-3.5 border border-rice-200">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="font-serif font-bold text-xl text-ink-800">{ca.char}</span>
                        <span className="text-xs text-ink-400">{ca.pinyin}</span>
                        <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full font-medium", s.bg, s.text, s.border)}>
                          {ca.wuxing}行
                        </span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-rice-200 text-ink-500">
                          {ca.strokes}画
                        </span>
                        {ca.tags?.map((t) => (
                          <span key={t} className="text-[10px] px-1.5 py-0.5 rounded-full bg-rice-100 text-ink-500">
                            {t}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-ink-700 leading-relaxed mb-1">{ca.meaning}</p>
                      {ca.source && (
                        <blockquote className="border-l-2 border-gold-300 pl-2 mb-1">
                          {ca.sourceText && (
                            <p className="text-[11px] font-serif text-ink-600 italic leading-relaxed">
                              「{ca.sourceText}」
                            </p>
                          )}
                          <div className="text-[10px] text-gold-600 mt-0.5">—— {ca.source}</div>
                        </blockquote>
                      )}
                      {ca.baziBonus && (
                        <div className="flex items-start gap-1 mt-1.5 text-[11px] text-green-700 bg-green-50 rounded-lg px-2 py-1.5">
                          <ThumbsUp className="w-3 h-3 flex-shrink-0 mt-0.5" />
                          <span>{ca.baziBonus}</span>
                        </div>
                      )}
                      {ca.avoid && ca.avoid.length > 0 && (
                        <div className="mt-1.5 text-[11px] text-amber-700 bg-amber-50 rounded-lg px-2 py-1.5 space-y-1">
                          {ca.avoid.map((n, i) => (
                            <div key={i} className="flex items-start gap-1">
                              <AlertTriangle className="w-3 h-3 flex-shrink-0 mt-0.5" />
                              <span>
                                <span className="font-semibold">{n.title}：</span>
                                {n.detail}
                                {n.source && <span className="text-amber-600">（{n.source}）</span>}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          {/* 避讳提示汇总 */}
          {result.avoidNotes && result.avoidNotes.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 mb-2">
                <AlertTriangle className="w-3.5 h-3.5" />
                避讳与不宜提示
              </div>
              <div className="space-y-2">
                {result.avoidNotes.map((n, i) => (
                  <div key={i} className="text-xs text-amber-800 leading-relaxed">
                    <span className="font-semibold">「{n.char}」· {n.title}：</span>
                    {n.detail}
                    {n.source && <span className="text-[10px] text-amber-600">（依据：{n.source}）</span>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Poetry */}

          <div className="bg-white rounded-xl p-4 border border-rice-200">
            <div className="text-xs font-semibold text-gold-600 mb-2">诗词出处</div>
            <blockquote className="text-sm font-serif text-ink-800 italic leading-relaxed">
              「{result.poetry}」
            </blockquote>
            <div className="text-xs text-ink-400 mt-1">—— {result.poetrySource}</div>
          </div>

          {/* Meaning */}
          <div>
            <div className="text-xs font-semibold text-ink-600 mb-1">名字寓意</div>
            <p className="text-sm text-ink-700 leading-relaxed">{result.meaning}</p>
          </div>

          <div className="text-xs text-ink-400 bg-rice-100 rounded-lg p-3 leading-relaxed">
            ※ 以上解析基于周易文化智慧，仅供参考。名字的美好寓意来自文化传承，成就源自个人努力与品德修养。
          </div>
        </div>
      )}
    </article>
  );
}
