"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, User, Heart, Star, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { YinYangSVG } from "./hexagram-svg";

const NAV_ITEMS = [
  { href: "/", label: "首页" },
  {
    label: "起名",
    children: [
      { href: "/naming/baby",    label: "👶 宝宝起名", desc: "八字五行·寓意深远" },
      { href: "/naming/company", label: "🏢 公司起名", desc: "易经智慧·商运昌隆" },
      { href: "/naming/shop",    label: "🏪 店铺取名", desc: "招财纳福·人气旺盛" },
      { href: "/naming/website", label: "🌐 网站命名", desc: "简洁有力·传播广远" },
    ],
  },
  { href: "/test",  label: "测名打分" },
  { href: "/tools", label: "工具箱" },
  { href: "/blog",  label: "知识" },
  { href: "/vip",   label: "VIP" },
];

const MOBILE_TABS = [
  { href: "/",             label: "首页",   icon: "⊕" },
  { href: "/naming/baby",  label: "起名",   icon: "✦" },
  { href: "/test",         label: "测名",   icon: "◈" },
  { href: "/tools",        label: "工具",   icon: "⊞" },
  { href: "/vip",          label: "VIP",    icon: "★" },
];

export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); setDropdown(null); }, [pathname]);

  return (
    <>
      {/* Desktop / Tablet nav */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-rice-100/95 backdrop-blur-md shadow-[0_1px_0_#d4af3740] py-2"
            : "bg-transparent py-4"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <YinYangSVG size={32} className="transition-transform group-hover:rotate-180 duration-700" />
            <div>
              <div className="font-serif font-black text-xl leading-none text-ink-900 tracking-wider">
                易名堂
              </div>
              <div className="text-[10px] tracking-[0.25em] text-gold-500 font-medium">YI MING TANG</div>
            </div>
          </Link>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setDropdown(item.label)}
                  onMouseLeave={() => setDropdown(null)}
                >
                  <button className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-ink-700 hover:text-vermilion-500 hover:bg-rice-300/50 transition-colors ink-underline">
                    {item.label}
                    <ChevronDown className={cn("w-3 h-3 transition-transform duration-200", dropdown === item.label && "rotate-180")} />
                  </button>
                  {dropdown === item.label && (
                    <div className="absolute top-full left-0 pt-2 min-w-[220px] z-50">
                      <div className="bg-white rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-rice-300 overflow-hidden">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="flex items-start gap-3 px-4 py-3 hover:bg-rice-100 transition-colors group/item"
                          >
                            <div>
                              <div className="text-sm font-medium text-ink-800 group-hover/item:text-vermilion-500 transition-colors">{child.label}</div>
                              <div className="text-xs text-ink-400">{child.desc}</div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href!}
                  className={cn(
                    "px-3 py-2 rounded-lg text-sm font-medium transition-colors ink-underline",
                    pathname === item.href
                      ? "text-vermilion-500 bg-vermilion-50"
                      : "text-ink-700 hover:text-vermilion-500 hover:bg-rice-300/50",
                    item.label === "VIP" && "text-gold-500 hover:text-gold-600"
                  )}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-2">
            <button
              aria-label="收藏夹"
              className="p-2 rounded-lg text-ink-500 hover:text-vermilion-500 hover:bg-rice-300/50 transition-colors"
            >
              <Heart className="w-5 h-5" />
            </button>
            <button
              aria-label="登录"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-vermilion-500 text-white text-sm font-medium hover:bg-vermilion-600 transition-colors shadow-vermilion"
            >
              <User className="w-4 h-4" />
              登录
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg text-ink-700 hover:bg-rice-300/50 transition-colors"
            aria-label={open ? "关闭菜单" : "打开菜单"}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile drawer */}
        {open && (
          <div className="md:hidden bg-white/98 backdrop-blur-md border-t border-rice-300 px-4 py-4 shadow-lg">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <div key={item.label}>
                  <div className="px-3 py-2 text-xs font-semibold text-gold-600 uppercase tracking-widest">{item.label}</div>
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-ink-700 hover:bg-rice-100 hover:text-vermilion-500 transition-colors"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href!}
                  className={cn(
                    "flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                    pathname === item.href ? "text-vermilion-500 bg-vermilion-50" : "text-ink-700 hover:bg-rice-100"
                  )}
                >
                  {item.label}
                </Link>
              )
            )}
            <div className="mt-4 pt-4 border-t border-rice-300 flex gap-2">
              <button className="flex-1 py-3 rounded-xl border border-vermilion-500 text-vermilion-500 text-sm font-medium hover:bg-vermilion-50 transition-colors">
                登录
              </button>
              <button className="flex-1 py-3 rounded-xl bg-vermilion-500 text-white text-sm font-medium hover:bg-vermilion-600 transition-colors">
                注册
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mobile bottom tab bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-rice-300 bottom-tab-safe">
        <div className="flex">
          {MOBILE_TABS.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex-1 flex flex-col items-center py-2 transition-colors",
                pathname === tab.href || (tab.href !== "/" && pathname.startsWith(tab.href))
                  ? "text-vermilion-500"
                  : "text-ink-400"
              )}
            >
              <span className="text-lg leading-none mb-1">{tab.icon}</span>
              <span className="text-[10px]">{tab.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
