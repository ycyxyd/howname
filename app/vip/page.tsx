import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { CheckCircle2, Star, Zap, Crown } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "VIP服务" };

const PLANS = [
  {
    icon: Star,
    name: "普通会员",
    price: "¥0",
    period: "永久免费",
    color: "from-gray-400 to-gray-500",
    features: [
      "每日5次起名机会",
      "基础名字解析",
      "部分卦象查询",
      "博客知识浏览",
    ],
    cta: "免费使用",
    outlined: true,
  },
  {
    icon: Zap,
    name: "月度VIP",
    price: "¥19.9",
    period: "每月",
    color: "from-vermilion-500 to-rose-500",
    badge: "热门",
    features: [
      "无限次起名",
      "完整卦象分析",
      "五行详细报告",
      "诗词典故解析",
      "PDF报告导出",
      "收藏夹同步",
    ],
    cta: "立即订阅",
    highlighted: true,
  },
  {
    icon: Crown,
    name: "年度VIP",
    price: "¥99",
    period: "每年（省 ¥139）",
    color: "from-gold-400 to-amber-500",
    badge: "超值",
    features: [
      "包含月度VIP全部权益",
      "专属人工顾问咨询",
      "定制深度起名报告",
      "优先体验新功能",
      "专属VIP客服",
      "赠送积分兑换礼品",
    ],
    cta: "年度订阅",
  },
];

export default function VipPage() {
  return (
    <>
      <Navigation />
      <main className="pt-20 pb-24 md:pb-0 min-h-screen">
        {/* Hero */}
        <div className="relative bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900 text-white py-20 px-4 text-center overflow-hidden">
          <div className="absolute inset-0 opacity-5 pointer-events-none font-serif text-[20rem] font-black leading-none text-center text-gold-400 select-none flex items-center justify-center">
            贵
          </div>
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-400/20 border border-gold-400/30 text-gold-300 text-sm font-medium mb-6">
              <Crown className="w-4 h-4" />
              VIP尊享服务
            </div>
            <h1 className="font-serif font-black text-4xl md:text-5xl mb-4">
              解锁<span className="text-gold-gradient">全部功能</span>
            </h1>
            <p className="text-rice-400 max-w-md mx-auto">
              升级VIP，享受无限起名次数、完整卦象分析、专属人工顾问等尊享服务
            </p>
          </div>
        </div>

        {/* Plans */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
          <div className="grid md:grid-cols-3 gap-6">
            {PLANS.map((plan) => {
              const Icon = plan.icon;
              return (
                <div
                  key={plan.name}
                  className={`relative bg-white rounded-2xl border shadow-card overflow-hidden ${plan.highlighted ? "border-vermilion-300 shadow-vermilion ring-2 ring-vermilion-200" : "border-rice-200"}`}
                >
                  {plan.badge && (
                    <div className={`absolute top-4 right-4 px-2 py-0.5 rounded-full text-xs font-bold text-white bg-gradient-to-r ${plan.color}`}>
                      {plan.badge}
                    </div>
                  )}

                  {/* Header */}
                  <div className={`bg-gradient-to-r ${plan.color} p-6 text-white`}>
                    <Icon className="w-8 h-8 mb-3 opacity-80" />
                    <div className="font-semibold text-lg">{plan.name}</div>
                    <div className="mt-2">
                      <span className="font-black text-4xl">{plan.price}</span>
                      <span className="text-white/70 text-sm ml-1">/{plan.period}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="p-6 space-y-3">
                    {plan.features.map((f) => (
                      <div key={f} className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-ink-700">{f}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="px-6 pb-6">
                    <button
                      className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                        plan.outlined
                          ? "border-2 border-ink-300 text-ink-700 hover:border-ink-500"
                          : `bg-gradient-to-r ${plan.color} text-white hover:opacity-90 shadow-md`
                      }`}
                    >
                      {plan.cta}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* FAQ */}
          <div className="mt-16">
            <h2 className="font-serif font-bold text-2xl text-ink-900 text-center mb-8">常见问题</h2>
            <div className="space-y-4 max-w-2xl mx-auto">
              {[
                { q: "VIP如何开通？", a: "选择心仪的套餐后，支持微信支付、支付宝等多种支付方式，支付成功后立即生效。" },
                { q: "VIP可以退款吗？", a: "开通后7日内可申请退款，超过7日不支持退款。如有特殊情况请联系客服处理。" },
                { q: "起名结果仅供参考吗？", a: "是的，我们的起名服务基于中国传统周易文化，所有内容仅供参考，帮助您获取灵感，不构成任何迷信或命运预测依据。" },
              ].map((item) => (
                <div key={item.q} className="bg-white rounded-xl border border-rice-200 p-5">
                  <div className="font-semibold text-ink-800 mb-2">{item.q}</div>
                  <div className="text-sm text-ink-500 leading-relaxed">{item.a}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
