import Link from "next/link";
import { YinYangSVG } from "./hexagram-svg";

const LINKS = {
  起名服务: [
    { href: "/naming/baby",    label: "宝宝起名" },
    { href: "/naming/company", label: "公司起名" },
    { href: "/naming/shop",    label: "店铺取名" },
    { href: "/naming/website", label: "网站命名" },
  ],
  实用工具: [
    { href: "/test",     label: "姓名测试" },
    { href: "/tools",    label: "工具箱" },
    { href: "/blog",     label: "起名知识" },
  ],
  关于我们: [
    { href: "/about",   label: "关于易名堂" },
    { href: "/vip",     label: "VIP服务" },
    { href: "/contact", label: "联系我们" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-ink-900 text-rice-300 mt-20 relative overflow-hidden">
      {/* Decorative top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-[0.03] pointer-events-none">
        <div className="font-serif text-[18rem] leading-none text-white select-none">易</div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <YinYangSVG size={36} className="opacity-80" />
              <div>
                <div className="font-serif font-black text-2xl text-white tracking-wider">易名堂</div>
                <div className="text-xs tracking-[0.25em] text-gold-400">YI MING TANG</div>
              </div>
            </div>
            <p className="text-sm text-rice-400 leading-relaxed max-w-xs">
              融合周易智慧与现代文化，为每一个名字注入深厚文化底蕴与美好寓意。起名是智慧的参考，成就来自自身努力。
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-ink-700 hover:bg-gold-500 flex items-center justify-center text-sm transition-colors"
                aria-label="微信公众号"
              >
                微
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-ink-700 hover:bg-gold-500 flex items-center justify-center text-sm transition-colors"
                aria-label="微博"
              >
                博
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-ink-700 hover:bg-gold-500 flex items-center justify-center text-sm transition-colors"
                aria-label="抖音"
              >
                音
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([title, items]) => (
            <div key={title}>
              <h3 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                <span className="w-3 h-px bg-gold-400 inline-block" />
                {title}
              </h3>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-rice-400 hover:text-gold-300 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-ink-700 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xs text-rice-500 text-center md:text-left">
            © 2024 易名堂 · 周易智慧起名&nbsp;&nbsp;|&nbsp;&nbsp;
            <span>沪ICP备XXXXXXXX号</span>
          </div>
          <div className="text-xs text-rice-500">
            本站内容仅供智慧参考，不构成任何迷信或预测依据
          </div>
          <div className="flex gap-4 text-xs text-rice-500">
            <a href="#" className="hover:text-rice-300 transition-colors">隐私政策</a>
            <a href="#" className="hover:text-rice-300 transition-colors">服务条款</a>
            <a href="#" className="hover:text-rice-300 transition-colors">联系我们</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
