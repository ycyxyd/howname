import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "周易起名知识" };

const POSTS = [
  {
    slug: "wuxing-basics",
    tag: "五行入门",
    title: "五行与起名：金木水火土如何影响名字选择",
    excerpt: "五行学说认为世间万物由金、木、水、火、土五种基本元素构成，这一理论在中国传统起名文化中占据核心地位。选择与命理五行相补的字，被认为可以达到阴阳平衡、五行和谐的效果。",
    date: "2024-01-15",
    readTime: "8分钟",
    views: 12840,
  },
  {
    slug: "bagua-names",
    tag: "易经八卦",
    title: "八卦六十四卦象与起名的深层文化关联",
    excerpt: "《周易》六十四卦每一卦都承载着先人对自然与人文的深刻理解。乾卦代表天、刚健与创造力；坤卦象征地、包容与孕育。将名字与吉祥卦象相关联，是中国传统起名文化的重要组成部分。",
    date: "2024-01-08",
    readTime: "12分钟",
    views: 9320,
  },
  {
    slug: "poetry-names",
    tag: "诗词文化",
    title: "从古典诗词中汲取灵感——优雅起名的艺术",
    excerpt: "中国古典诗词是取名的宝库。《诗经》《楚辞》《唐诗》《宋词》中藏有无数意境深远、音韵优美的词语，能够赋予名字深厚的文化底蕴和独特的审美气质。",
    date: "2024-01-01",
    readTime: "10分钟",
    views: 8150,
  },
  {
    slug: "stroke-theory",
    tag: "笔画数理",
    title: "姓名笔画与数理：传统姓名学的核心理论",
    excerpt: "姓名笔画数理是传统姓名学的基础之一，通过计算姓名各部分笔画，结合五格（天格、人格、地格、总格、外格）进行综合判断，被视为了解名字能量的重要参考。",
    date: "2023-12-25",
    readTime: "9分钟",
    views: 7620,
  },
  {
    slug: "baby-naming-guide",
    tag: "起名指南",
    title: "2024年宝宝起名完全指南：从文化到实践",
    excerpt: "为新生命选择一个好名字，是父母给予孩子的第一份礼物。本文从周易文化、五行理论、诗词典故、音韵美感多个维度，提供系统的宝宝起名方法论与实践建议。",
    date: "2023-12-18",
    readTime: "15分钟",
    views: 23480,
  },
  {
    slug: "company-naming",
    tag: "商业命名",
    title: "公司起名的学问：如何用周易文化打造品牌影响力",
    excerpt: "一个好的公司名称不仅要便于记忆、传播广泛，还应蕴含积极向上的文化寓意。融合周易思维的商业命名，往往能让品牌名称更具文化深度和辨识度。",
    date: "2023-12-10",
    readTime: "11分钟",
    views: 6890,
  },
];

const TAGS = ["全部", "五行入门", "易经八卦", "诗词文化", "笔画数理", "起名指南", "商业命名"];

export default function BlogPage() {
  return (
    <>
      <Navigation />
      <main className="pt-20 pb-24 md:pb-0 min-h-screen">
        <div className="bg-gradient-to-r from-teal-700 to-cyan-600 text-white py-10 px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="font-serif font-black text-3xl md:text-4xl mb-2">周易起名知识</h1>
            <p className="text-white/70">探索中国传统文化中的起名智慧</p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          {/* Tags filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {TAGS.map((tag) => (
              <button
                key={tag}
                className="px-4 py-1.5 rounded-full text-sm border border-rice-300 text-ink-600 hover:border-gold-400 hover:text-gold-600 transition-colors bg-white first:bg-ink-900 first:text-white first:border-ink-900"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Featured post */}
          <Link
            href={`/blog/${POSTS[4].slug}`}
            className="group block bg-gradient-to-r from-ink-900 to-ink-800 rounded-2xl overflow-hidden mb-6 hover:shadow-card-hover transition-shadow"
          >
            <div className="p-8 md:p-10">
              <span className="inline-block px-3 py-1 rounded-full bg-gold-400/20 text-gold-300 text-xs font-medium mb-4">
                {POSTS[4].tag} · 精选
              </span>
              <h2 className="font-serif font-black text-2xl md:text-3xl text-white mb-3 group-hover:text-gold-300 transition-colors">
                {POSTS[4].title}
              </h2>
              <p className="text-rice-400 text-sm leading-relaxed mb-4 max-w-2xl">{POSTS[4].excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-rice-500">
                <span>{POSTS[4].date}</span>
                <span>阅读约 {POSTS[4].readTime}</span>
                <span>{POSTS[4].views.toLocaleString()} 次阅读</span>
              </div>
            </div>
          </Link>

          {/* Post grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {POSTS.filter((_, i) => i !== 4).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-white rounded-2xl border border-rice-200 shadow-card p-6 card-lift flex flex-col"
              >
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-700 text-xs font-medium mb-3 self-start">
                  {post.tag}
                </span>
                <h3 className="font-semibold text-ink-800 group-hover:text-vermilion-500 transition-colors leading-snug mb-3 flex-1">
                  {post.title}
                </h3>
                <p className="text-xs text-ink-400 line-clamp-2 leading-relaxed mb-4">{post.excerpt}</p>
                <div className="flex items-center gap-3 text-[11px] text-ink-400 pt-3 border-t border-rice-200">
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                  <span className="ml-auto">{(post.views / 1000).toFixed(1)}k 阅读</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
