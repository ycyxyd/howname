"use client";

import { useState } from "react";
import { Sparkles, Loader2, User, Building2, Store, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NamingType } from "@/lib/naming";

const COMMON_SURNAMES = [
  "王","李","张","刘","陈","杨","黄","赵","吴","周",
  "徐","孙","马","朱","胡","郭","何","高","林","郑",
  "谢","罗","梁","宋","唐","许","韩","冯","邓","曹",
];

const KEYWORDS_OPTIONS = [
  "文雅","豪迈","智慧","仁义","富贵","吉祥","创新","坚韧",
  "包容","清雅","活泼","温柔","霸气","儒雅","诗意",
];

const STYLE_OPTIONS = [
  { value: "classic",  label: "古典雅致" },
  { value: "literary", label: "文学诗意" },
  { value: "modern",   label: "现代简洁" },
  { value: "grand",    label: "大气磅礴" },
];

/** 十二时辰 → 代表小时（子时 23-1 取 0，依此类推） */
const SHICHEN_HOURS: [string, number][] = [
  ["子时(23-1)", 0], ["丑时(1-3)", 2], ["寅时(3-5)", 4], ["卯时(5-7)", 6],
  ["辰时(7-9)", 8], ["巳时(9-11)", 10], ["午时(11-13)", 12], ["未时(13-15)", 14],
  ["申时(15-17)", 16], ["酉时(17-19)", 18], ["戌时(19-21)", 20], ["亥时(21-23)", 22],
];

interface NamingFormProps {
  type: NamingType;
  onSubmit: (params: FormParams) => void;
  loading?: boolean;
  initialSurname?: string;
  initialIndustry?: string;
}

export interface FormParams {
  surname: string;
  gender: "male" | "female" | "neutral";
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  industry: string;
  keywords: string[];
  wordCount: number;
  style: string;
}

export function NamingForm({ type, onSubmit, loading = false, initialSurname = "", initialIndustry = "" }: NamingFormProps) {
  const [surname,    setSurname]    = useState(initialSurname);
  const [showSurList, setShowSurList] = useState(false);
  const [gender,     setGender]     = useState<"male" | "female" | "neutral">("neutral");
  const [birthDate,  setBirthDate]  = useState("");
  const [birthTime,  setBirthTime]  = useState("");
  const [birthPlace, setBirthPlace] = useState("");
  const [industry,   setIndustry]   = useState(initialIndustry);
  const [keywords,   setKeywords]   = useState<string[]>([]);
  const [wordCount,  setWordCount]  = useState(2);
  const [style,      setStyle]      = useState("classic");
  const [errors,     setErrors]     = useState<Record<string, string>>({});

  const isBaby    = type === "baby";
  const isBiz     = type === "company" || type === "shop" || type === "website";

  function validate(): boolean {
    const errs: Record<string, string> = {};
    if (isBaby && !surname.trim()) errs.surname = "请输入姓氏";
    if (isBiz   && !industry.trim()) errs.industry = "请填写行业/业务方向";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ surname, gender, birthDate, birthTime, birthPlace, industry, keywords, wordCount, style });
  }

  function toggleKeyword(kw: string) {
    setKeywords((prev) =>
      prev.includes(kw) ? prev.filter((k) => k !== kw) : prev.length < 5 ? [...prev, kw] : prev
    );
  }

  const typeInfo = {
    baby:    { icon: User,      title: "宝宝起名", desc: "融合八字五行，甄选美好名字" },
    company: { icon: Building2, title: "公司起名", desc: "易经智慧，助力商运昌隆" },
    shop:    { icon: Store,     title: "店铺取名", desc: "招财纳福，人气旺盛" },
    website: { icon: Globe,     title: "网站命名", desc: "简洁有力，传播广远" },
    test:    { icon: User,      title: "姓名测试", desc: "综合评分解析" },
  }[type];

  const TypeIcon = typeInfo.icon;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Type header */}
      <div className="flex items-center gap-3 pb-4 border-b border-rice-200">
        <div className="w-10 h-10 rounded-xl bg-vermilion-50 flex items-center justify-center">
          <TypeIcon className="w-5 h-5 text-vermilion-500" />
        </div>
        <div>
          <div className="font-semibold text-ink-800">{typeInfo.title}</div>
          <div className="text-xs text-ink-400">{typeInfo.desc}</div>
        </div>
      </div>

      {/* Surname / Name field */}
      {isBaby && (
        <div className="relative">
          <label className="block text-sm font-medium text-ink-700 mb-1.5">
            姓氏 <span className="text-vermilion-500">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              value={surname}
              onChange={(e) => setSurname(e.target.value)}
              onFocus={() => setShowSurList(true)}
              onBlur={() => setTimeout(() => setShowSurList(false), 150)}
              placeholder="输入姓氏，如：王、李、张"
              maxLength={4}
              className={cn(
                "w-full px-4 py-3 rounded-xl border bg-white text-ink-800 text-sm placeholder:text-ink-300",
                "focus:outline-none focus:ring-2 focus:ring-gold-300 focus:border-gold-400 transition-all",
                errors.surname ? "border-red-400" : "border-rice-300"
              )}
              aria-invalid={!!errors.surname}
              aria-describedby={errors.surname ? "surname-error" : undefined}
            />
            {showSurList && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl border border-rice-300 shadow-card-hover z-10 p-2">
                <div className="text-xs text-ink-400 px-2 mb-1">常见姓氏</div>
                <div className="flex flex-wrap gap-1">
                  {COMMON_SURNAMES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onMouseDown={() => { setSurname(s); setShowSurList(false); }}
                      className="px-2 py-1 rounded-lg text-sm hover:bg-vermilion-50 hover:text-vermilion-500 transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          {errors.surname && <p id="surname-error" className="text-xs text-red-500 mt-1">{errors.surname}</p>}
        </div>
      )}

      {isBiz && (
        <div>
          <label className="block text-sm font-medium text-ink-700 mb-1.5">
            行业 / 业务方向 <span className="text-vermilion-500">*</span>
          </label>
          <input
            type="text"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            placeholder="如：科技、餐饮、教育、电商..."
            className={cn(
              "w-full px-4 py-3 rounded-xl border bg-white text-ink-800 text-sm placeholder:text-ink-300",
              "focus:outline-none focus:ring-2 focus:ring-gold-300 focus:border-gold-400 transition-all",
              errors.industry ? "border-red-400" : "border-rice-300"
            )}
          />
          {errors.industry && <p className="text-xs text-red-500 mt-1">{errors.industry}</p>}
        </div>
      )}

      {/* Gender (baby only) */}
      {isBaby && (
        <div>
          <label className="block text-sm font-medium text-ink-700 mb-2">性别偏向</label>
          <div className="flex gap-2">
            {([["male","男孩"],["female","女孩"],["neutral","不限"]] as const).map(([v,l]) => (
              <button
                key={v}
                type="button"
                onClick={() => setGender(v)}
                className={cn(
                  "flex-1 py-2.5 rounded-xl text-sm font-medium border transition-all",
                  gender === v
                    ? "bg-vermilion-500 text-white border-vermilion-500 shadow-vermilion"
                    : "bg-white text-ink-600 border-rice-300 hover:border-gold-300"
                )}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Birth date/time (baby) */}
      {isBaby && (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-ink-500 mb-1.5">出生日期（八字参考）</label>
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-rice-300 bg-white text-sm text-ink-800 focus:outline-none focus:ring-2 focus:ring-gold-300 transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-ink-500 mb-1.5">出生时辰</label>
            <select
              value={birthTime}
              onChange={(e) => setBirthTime(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-rice-300 bg-white text-sm text-ink-800 focus:outline-none focus:ring-2 focus:ring-gold-300 transition-all"
            >
              <option value="">选择时辰</option>
              {SHICHEN_HOURS.map(([label, hour]) => (
                <option key={label} value={String(hour)}>{label}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Keywords */}
      <div>
        <label className="block text-sm font-medium text-ink-700 mb-2">
          期望特质 <span className="text-xs text-ink-400">（最多选5个）</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {KEYWORDS_OPTIONS.map((kw) => (
            <button
              key={kw}
              type="button"
              onClick={() => toggleKeyword(kw)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium border transition-all",
                keywords.includes(kw)
                  ? "bg-gold-400 text-white border-gold-400 shadow-gold-sm"
                  : "bg-white text-ink-600 border-rice-300 hover:border-gold-300 hover:text-gold-600"
              )}
            >
              {kw}
            </button>
          ))}
        </div>
      </div>

      {/* Word count (baby only — business pools have fixed-length names) */}
      {isBaby && (
        <div>
          <label className="block text-sm font-medium text-ink-700 mb-2">
            名字字数
            <span className="ml-2 text-gold-500 font-bold">{wordCount}字</span>
          </label>
          <div className="flex gap-2">
            {[1,2].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setWordCount(n)}
                className={cn(
                  "flex-1 py-2 rounded-xl text-sm font-medium border transition-all",
                  wordCount === n
                    ? "bg-gold-400 text-white border-gold-400"
                    : "bg-white text-ink-600 border-rice-300 hover:border-gold-300"
                )}
              >
                {n === 1 ? "单字名" : "双字名"}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Style */}
      <div>
        <label className="block text-sm font-medium text-ink-700 mb-2">风格偏好</label>
        <div className="grid grid-cols-2 gap-2">
          {STYLE_OPTIONS.map((s) => (
            <button
              key={s.value}
              type="button"
              onClick={() => setStyle(s.value)}
              className={cn(
                "py-2.5 rounded-xl text-sm font-medium border transition-all text-left px-3",
                style === s.value
                  ? "bg-vermilion-50 text-vermilion-600 border-vermilion-300"
                  : "bg-white text-ink-600 border-rice-300 hover:border-rice-400"
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className={cn(
          "w-full py-4 rounded-2xl font-semibold text-base transition-all relative overflow-hidden",
          "bg-gradient-to-r from-vermilion-500 to-vermilion-600 text-white",
          "hover:shadow-vermilion hover:-translate-y-0.5 active:translate-y-0",
          "disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0",
          "focus:outline-none focus:ring-2 focus:ring-vermilion-400 focus:ring-offset-2"
        )}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>正在推演卦象，请稍候…</span>
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <Sparkles className="w-5 h-5" />
            <span>开始起名</span>
          </span>
        )}
      </button>

      <p className="text-xs text-center text-ink-400">
        基于周易文化智慧参考，不构成迷信依据
      </p>
    </form>
  );
}
