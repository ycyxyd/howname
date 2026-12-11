"use client";

/**
 * 插屏广告桥接 —— 在「填写表单 → 等待结果」时展示广告
 *
 * 地域分流策略（详见 lib/ads.ts 调研注释）：
 * - 海外（overseas）→ Google AdMob（@capacitor-community/admob，合规性最好）
 * - 大陆（cn）→ 穿山甲融合SDK（聚合优量汇 / 百度联盟 / 快手）
 *   国内 SDK 需要在 Android / iOS / HarmonyOS 原生层各接一次，
 *   并在原生层实现 Capacitor 插件 `CsjInterstitial.show()`；
 *   本组件通过 Capacitor.Plugins 动态调用，未接原生插件时静默跳过。
 *
 * 频控：每 SHOW_EVERY_N 次生成展示一次，且两次间隔不小于 MIN_INTERVAL_MS。
 * Web（浏览器）环境自动跳过，不影响开发调试与网页版。
 */

import { useEffect, useRef } from "react";
import { Capacitor } from "@capacitor/core";
import { AdMob } from "@capacitor-community/admob";
import { AD_CONFIG, detectRegion, type AdRegion } from "@/lib/ads";

/** 每 N 次生成展示一次插屏 */
const SHOW_EVERY_N = 3;
/** 两次插屏展示的最小间隔（毫秒），避免过度打扰 */
const MIN_INTERVAL_MS = 60_000;

let regionCache: AdRegion | null = null;
let admobInit: Promise<void> | null = null;

async function ensureRegion(): Promise<AdRegion> {
  if (!regionCache) regionCache = await detectRegion();
  return regionCache;
}

async function ensureAdmobInit(): Promise<void> {
  if (!admobInit) {
    admobInit = AdMob.initialize({ initializeForTesting: true }).catch((e) => {
      admobInit = null; // 失败后允许下次重试
      throw e;
    });
  }
  return admobInit;
}

/** 海外路径：AdMob 插屏（prepare → show，展示后再预热下一条） */
async function showAdMobInterstitial(): Promise<void> {
  await ensureAdmobInit();
  await AdMob.prepareInterstitial({ adId: AD_CONFIG.overseas.interstitial });
  await AdMob.showInterstitial();
  // 展示完成后立即为下一次预热，提高填充率
  void AdMob.prepareInterstitial({ adId: AD_CONFIG.overseas.interstitial }).catch(() => {});
}

/** 大陆路径：调用原生层穿山甲插件；未接入时静默跳过 */
async function showCsjInterstitial(): Promise<void> {
  const cap = await import("@capacitor/core");
  const plugin = (cap.Capacitor as unknown as { Plugins?: Record<string, { show?: (opts: { adUnitId: string }) => Promise<void> }> }).Plugins?.CsjInterstitial;
  await plugin?.show?.({ adUnitId: AD_CONFIG.cn.interstitial });
}

async function showAd(region: AdRegion): Promise<void> {
  if (region === "overseas") {
    try {
      await showAdMobInterstitial();
    } catch (e) {
      console.warn("[ads] AdMob interstitial skipped:", e);
    }
  } else {
    try {
      await showCsjInterstitial();
    } catch (e) {
      console.warn("[ads] CSJ interstitial skipped:", e);
    }
  }
}

/**
 * 挂载到起名页：loading 为 true（等待结果）时触发插屏。
 * 仅在 Capacitor 原生环境生效；Web 端始终跳过。
 */
export function useInterstitialAd(loading: boolean): void {
  const counterRef   = useRef(0);
  const lastShownRef = useRef(0);

  // 原生环境首次加载时确定地域（用于后续展示）
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    let cancelled = false;
    void ensureRegion().then((r) => {
      if (!cancelled) regionCache = r;
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // loading 变化时按频控展示
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    if (!loading) return;

    counterRef.current += 1;
    if (counterRef.current % SHOW_EVERY_N !== 0) return;

    const now = Date.now();
    if (now - lastShownRef.current < MIN_INTERVAL_MS) return;
    lastShownRef.current = now;

    void ensureRegion().then(showAd);
  }, [loading]);
}