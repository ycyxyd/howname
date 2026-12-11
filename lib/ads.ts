/**
 * 广告模块 —— 地域分流 + 插屏广告桥接
 *
 * 调研结论(2026-08):
 * - 中国大陆: 穿山甲(Pangle)为最主流平台,其「融合SDK」聚合了优量汇(腾讯)、
 *   百度联盟、快手联盟等多家广告源,一个 SDK 即可覆盖国内主流填充;
 *   备选: 优量汇、百度联盟、快手联盟;聚合中介: GroMore、TopOn、TradPlus、友盟 U-AppWin。
 * - 海外: Google AdMob(全球合规性最好),以及 Pangle 海外版、Meta Audience Network。
 * - 双区并行: 常规做法是「按地域分流」——大陆用户只初始化国内 SDK,
 *   海外用户只初始化 AdMob,避免多 SDK 冲突与合规问题。
 * - 鸿蒙: 大陆用华为 AdsKit(官方)或穿山甲 HarmonyOS SDK(6.5.0+ 支持 ohpm);
 *   海外建议托管页面内 Web 广告或 Pangle Web。
 *
 * 本文件只做「地域判定 + 配置」,展示插屏由 components/ad-interstitial.tsx 完成。
 */

export type AdRegion = "cn" | "overseas";

export interface AdUnitConfig {
  /** 插屏广告单元 ID(占位,需在对应平台后台申请后替换) */
  interstitial: string;
  /** 横幅广告单元 ID(占位) */
  banner: string;
  /** 对应 SDK 说明 */
  provider: string;
}

export const AD_CONFIG: Record<AdRegion, AdUnitConfig> = {
  cn: {
    interstitial: "csj-interstitial-UNIT_ID",
    banner: "csj-banner-UNIT_ID",
    provider: "穿山甲融合SDK(聚合优量汇/百度联盟/快手)",
  },
  overseas: {
    interstitial: "ca-app-pub-3940256099942544/1033173712", // AdMob 测试插屏 ID
    banner: "ca-app-pub-3940256099942544/6300978111",       // AdMob 测试横幅 ID
    provider: "Google AdMob",
  },
};

/** 大陆时区集合(主判定,无需网络) */
const CN_TIMEZONES = new Set([
  "Asia/Shanghai", "Asia/Urumqi", "Asia/Chongqing", "Asia/Harbin", "Asia/Kashgar",
]);

/** 大陆语言集合 */
const CN_LANGS = new Set(["zh-CN", "zh-Hans-CN", "zh-SG"]);

/**
 * 本地快速判定地域(语言 + 时区),离线可用。
 */
export function detectRegionLocal(): AdRegion {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && CN_TIMEZONES.has(tz)) return "cn";
  } catch { /* ignore */ }
  try {
    const lang = navigator.language;
    if (lang && CN_LANGS.has(lang)) return "cn";
  } catch { /* ignore */ }
  return "overseas";
}

/**
 * 异步地域判定:先本地快速判定,再尝试一次 IP 地理定位(免费接口)校正。
 * 结果缓存,避免每次等待都重复请求。
 */
let regionCache: AdRegion | null = null;

export async function detectRegion(): Promise<AdRegion> {
  if (regionCache) return regionCache;
  const local = detectRegionLocal();
  // 本地已明确判定为大陆时直接返回;否则尝试 IP 校正(可选)
  if (local === "cn") {
    regionCache = "cn";
    return "cn";
  }
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3000);
    const res = await fetch("https://ipapi.co/json/", { signal: ctrl.signal });
    clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      regionCache = data.country_code === "CN" ? "cn" : "overseas";
      return regionCache;
    }
  } catch { /* 离线或超时,沿用本地判定 */ }
  regionCache = local;
  return local;
}

/** 获取当前地域应使用的广告配置(同步版本,页面加载用) */
export function getAdConfig(): AdUnitConfig {
  return AD_CONFIG[detectRegionLocal()];
}