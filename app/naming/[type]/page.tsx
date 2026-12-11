import type { Metadata } from "next";
import { Suspense } from "react";
import { NamingPageClient } from "./naming-client";

export const dynamicParams = false;

const TITLES: Record<string, string> = {
  baby:    "宝宝起名",
  company: "公司起名",
  shop:    "店铺取名",
  website: "网站命名",
  test:    "姓名测试",
};

export function generateStaticParams() {
  return ["baby", "company", "shop", "website", "test"].map((type) => ({ type }));
}

export async function generateMetadata({ params }: { params: Promise<{ type: string }> }): Promise<Metadata> {
  const { type } = await params;
  return { title: `${TITLES[type] ?? "起名"} - 易名堂` };
}

export default async function NamingTypePage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  return (
    <Suspense fallback={null}>
      <NamingPageClient type={type} />
    </Suspense>
  );
}