# 三平台打包方案（iOS / Android / HarmonyOS）

## 总览
易名堂是 Next.js 15 静态站点（`next.config.ts` 已设 `output: "export"`），
`next build` 产出 `out/` 静态资源，三端均以「WebView 壳 + 静态资源」方式打包：

- **Android**: Capacitor 8 → Gradle 构建 APK/AAB（本机已验证可构建）
- **iOS**: Capacitor 8 → Xcode 工程（需 macOS/Xcode，本机只能生成工程）
- **鸿蒙**: DevEco Studio NEXT 工程 + ArkWeb Web 组件（需 DevEco Studio + 鸿蒙 SDK）

## 通用：重新打包 Web 资源
```bash
node node_modules/typescript/bin/tsc --noEmit          # 类型检查
node node_modules/next/dist/bin/next build            # 静态导出到 out/
node node_modules/@capacitor/cli/bin/capacitor sync   # 同步 out/ 到原生工程
```

## Android
- 工程：`android/`（Capacitor 8，appId `com.yimingtang.app`，compileSdk 36，minSdk 24）
- 构建（需 JDK 21+，本机用 `C:\Program Files\Java\jdk-23`）：
```bash
$env:JAVA_HOME="C:\Program Files\Java\jdk-23"
$env:ANDROID_HOME="C:\Users\ycyxy\AppData\Local\Android\Sdk"
.\android\gradlew.bat -p android assembleDebug
```
- 产物：`android/app/build/outputs/apk/debug/app-debug.apk`（约 9MB）
- 发布：`assembleRelease` + 签名（jks），或上传 Play Console 由 Google 签名
- 广告：`@capacitor-community/admob` 已接入；需在
  `android/app/src/main/AndroidManifest.xml` 的 `<application>` 加
  `<meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="ca-app-pub-xxxx"/>`

## iOS
- 工程：`ios/App`（Capacitor 8，SPM 管理依赖）
- 构建（macOS）：
```bash
cd ios/App && pod install   # 若使用 CocoaPods；SPM 则跳过
open ios/App/App.xcworkspace
# Xcode 内选择 Team 签名，Product → Archive → 导出 ipa
```
- 广告：AdMob 需在 `ios/App/App/Info.plist` 配置 `GADApplicationIdentifier`

## 鸿蒙（HarmonyOS NEXT）
- 工程：`harmony/`（Stage 模型，ArkWeb Web 组件）
- 打开方式：DevEco Studio NEXT → Open → 选 `harmony/` 目录 → 自动 sync 依赖
- 配置加载地址：`harmony/entry/src/main/ets/pages/Index.ets` 的 `HOME_URL`
  - 托管模式（推荐）：指向静态站点线上地址
  - 本地模式：把 `out/` 拷入 `entry/src/main/resources/rawfile/www`，
    并把 src 改为 `$rawfile('www/index.html')`（需处理 Next 绝对资源路径）
- 图标：`AppScope/resources/base/media/app_icon.png`、
  `entry/src/main/resources/base/media/app_icon.png`、`startIcon.png`
- 构建：DevEco Studio → Build → Build Hap(s)/APP(s)（本机无鸿蒙 SDK，无法命令行构建）
- 广告：大陆用 华为 AdsKit 或 穿山甲 HarmonyOS SDK（详见 ads 调研文档）

## 注意事项
- `pnpm` 全局的 `cap` 命令会先做依赖检查导致报错，统一用
  `node node_modules/@capacitor/cli/bin/capacitor <cmd>` 调用
- 三个平台的广告单元 ID、应用签名、应用商店资质均需在对应平台后台申请