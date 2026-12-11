import { webview } from '@kit.ArkWeb';

/**
 * 易名堂 - 鸿蒙 Web 壳
 *
 * 方案说明:
 * 1) 托管模式(推荐): 将 `next build` 产出的静态站点部署到 HTTPS 服务器,
 *    然后把 HOME_URL 改成正式地址。Web 组件直接加载线上资源。
 * 2) 本地打包模式: 若需离线加载, 将 `out/` 拷入
 *    `entry/src/main/resources/rawfile/www`, 并把 src 改为
 *    `$rawfile('www/index.html')`。注意 Next 静态资源使用绝对路径
 *    (/_next/...), 本地模式需要为 next.config.ts 设置 basePath 或改写资源路径。
 *
 * 广告接入(等待插屏):
 * - 大陆用户: 华为 AdsKit(开屏/插屏)或穿山甲 HarmonyOS SDK
 * - 海外用户: Google AdMob(HarmonyOS 官方暂无, 建议托管页内用 AdSense/Pangle Web)
 * 参考: 穿山甲 Harmony 集成文档 / 华为开发者联盟「广告服务」
 */
const HOME_URL: string = 'https://yimingtang.example.com';

@Entry
@Component
struct Index {
  controller: webview.WebviewController = new webview.WebviewController();
  @State url: string = HOME_URL;
  @State loading: boolean = true;

  build() {
    Stack() {
      Web({ src: this.url, controller: this.controller })
        .domStorageAccess(true)
        .javaScriptAccess(true)
        .onPageBegin(() => {
          this.loading = true;
        })
        .onPageEnd(() => {
          this.loading = false;
        })
        .onErrorReceive((event) => {
          this.loading = false;
          console.error('Web load error: ' + JSON.stringify(event));
        })

      // 简单加载指示(替换为真实插屏广告位时保留该状态机)
      if (this.loading) {
        LoadingProgress()
          .width(48)
          .height(48)
          .color('#C8102E')
      }
    }
    .width('100%')
    .height('100%')
  }
}