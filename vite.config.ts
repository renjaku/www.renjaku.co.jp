import { reactRouter } from "@react-router/dev/vite";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const port = Number(env.PORT || process.env.PORT || 5173);
  const siteUrl = env.SITE_URL || process.env.SITE_URL;
  if (!siteUrl) throw new Error("SITE_URL is required.");
  return {
    server: { port },
    plugins: [reactRouter()],
  };
});
