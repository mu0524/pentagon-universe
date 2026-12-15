// 站內連結一律經過這裡，自動補上 astro.config 的 base（GitHub Pages 專案站的子路徑）
// url() → /pentagon-universe/；url("songs/shine/") → /pentagon-universe/songs/shine/
export function url(path = ""): string {
	const base = import.meta.env.BASE_URL.replace(/\/$/, "");
	return `${base}/${path.replace(/^\//, "")}`;
}
