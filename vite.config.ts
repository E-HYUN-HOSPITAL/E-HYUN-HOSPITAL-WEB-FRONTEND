import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
// sitemap.xml 은 scripts/spa-fallback.mjs 에서 실제 페이지 목록으로 생성한다.
export default defineConfig({
  plugins: [react()],
});
