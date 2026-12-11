import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.yimingtang.app",
  appName: "易名堂",
  webDir: "out",
  server: {
    androidScheme: "https",
  },
};

export default config;