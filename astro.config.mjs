// @ts-check
import { defineConfig } from "astro/config";

// 部署在 GitHub Pages 專案站：https://mu0524.github.io/pentagon-universe/
// 改用自訂網域時，site 換成網域、base 改回 "/"；站內連結一律走 src/lib/url.ts 的 url()，不用跟著改
export default defineConfig({
	site: "https://mu0524.github.io",
	base: "/pentagon-universe",
	trailingSlash: "ignore",
});
