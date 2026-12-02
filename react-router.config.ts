import type { Config } from "@react-router/dev/config";
import { prerenderRoutes } from "./routes-manifest";
import { generateMetadata } from "./scripts/generate-metadata.ts";
import { copy404 } from "./scripts/copy-404.ts";

export default {
  ssr: false,
  prerender: [...prerenderRoutes],
  splitRouteModules: true,

  async buildEnd({ reactRouterConfig, viteConfig }) {
    await generateMetadata(
      viteConfig.root,
      reactRouterConfig.buildDirectory
    );

    await copy404(
      viteConfig.root,
      reactRouterConfig.buildDirectory
    );
  },
} satisfies Config;
