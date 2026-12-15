# PENTAGON 應援星圖

PENTAGON（CUBE Entertainment 男團）的非官方應援法網站，給粉絲（UNIVERSE）看每首歌的歌詞、應援口號、羅馬拼音與中文翻譯。

開發伺服器、文件連結等 Astro 通用說明見 `AGENTS.md`。

## 版控

- 版控與部署用 GitHub（`mu0524/pentagon-universe`）
- Commit 格式：`[動作] 簡述內容`

## 技術

- Astro 7 靜態網站、pnpm、TypeScript、SCSS（不寫 CSS）、Biome（tab 縮排、雙引號）
- 部署：push 到 `main` 後由 `.github/workflows/deploy.yml` 發布到 GitHub Pages
- 網址：https://mu0524.github.io/pentagon-universe/（`astro.config.mjs` 的 `base` 是 `/pentagon-universe`）
- **站內連結一律用 `src/lib/url.ts` 的 `url()`**，不要寫死 `/songs/...`，否則部署到子路徑後會壞
- 字型用 npm 套件自帶（`@fontsource-variable/space-grotesk`、`@fontsource-variable/noto-sans-tc`、`pretendard`），不接 Google Fonts CDN，之後做 PWA 離線才不會缺字型

```bash
pnpm dev       # 開發（草稿歌曲也會顯示）
pnpm build     # 正式建置（不輸出 draft: true 的歌曲）
pnpm check     # Astro / TypeScript 檢查
pnpm lint      # Biome 檢查並修正 src
```

## 資料結構

所有內容都是 `src/content/` 底下的 YAML，schema 在 `src/content.config.ts`。

| 檔案 | 內容 |
|------|------|
| `songs/{slug}.yaml` | 一首歌一支檔，檔名就是網址 `/songs/{slug}/` 的 slug（英文小寫加連字號） |
| `members.yaml` | 成員：`id`、韓文／英文名、成員色、`former`（已離團）、顯示順序 |
| `albums.yaml` | 專輯（作品年表用），歌曲的 `album` 填這裡的 `id` |

新增歌曲：複製 `songs/example.yaml`（`draft: true` 的範例），改檔名與內容，拿掉 `draft`。

### 歌詞行的四種呈現

| 寫法 | 意思 | 畫面 |
|------|------|------|
| `type: sing` | 偶像唱，粉絲不喊 | 一般字色，左側成員色條 |
| `type: call` | 偶像空檔時粉絲喊 | 金色粗體，整行亮起 |
| `type: together` | 偶像與粉絲一起唱 | 金色底線光暈 |
| `overlay: "..."` | 偶像唱的同時粉絲喊（掛在 sing／together 行上） | 歌詞旁的虛線小標籤 |

- `by`：成員 id 陣列，全員填 `all`；寫錯 id 會讓建置直接失敗（`src/lib/songs.ts` 的 `assertMembers`）
- `lineup`：**每首歌各自記錄當時實際參與的成員**。成員有異動（E'Dawn 2018 年離團、休團、入伍、2023～2025 陸續離開 CUBE、2026 十週年合體），不能套全域名單
- `t`：這行開始的秒數，跟唱捲動用；`offset` 校正影片與時間軸的差距
- `status`：`done` 完整、`calls-only` 只有口號、`todo` 整理中
- `sources`：應援法出處，以官方公布的應援法影片為準

## 視覺方向：UNIVERSE 星圖

- 主色是官方應援色 UNINAVY（Pantone 282 C，`#041e42`），配星光金、銀白；深淺兩階由 282 C 推算
- 圖形以五邊形（PENTAGON）與星點連成的星座為主；不用 emoji 當圖示
- 標題字 Space Grotesk、韓文 Pretendard、中文 Noto Sans TC
- 演唱會現場用的模式叫「應援棒模式」：深色、口號放大發光、螢幕常亮
- RWD 斷點：1536／1366／1180／768／480／375（`_setting.scss` 的 `rwd()` mixin）

## 開發階段

| 階段 | 內容 | 狀態 |
|------|------|------|
| 0 | 專案骨架、資料結構、基本頁面（首頁、歌曲列表、單曲頁、關於）、部署 | 完成 |
| 1 | 正式視覺（星圖主視覺、五邊形元素）、單曲頁顯示層切換（韓文／拼音／中譯）、字級調整、應援棒模式（Wake Lock）、手機版；第一批約 10 首主打歌 | |
| 2 | YouTube 跟唱捲動（IFrame API 對照 `t`）、只看我要喊的、列印版（`@media print`）、PWA 離線、搜尋（Fuse.js + 韓文初聲） | |
| 3 | 作品年表星軌、成員頁、應援入門頁、演唱會歌單模式、英文／韓文介面、勘誤回報 | |

## 待確認

- 成員色與成員顯示順序（`members.yaml` 都是暫定）
- 專輯資料（`albums.yaml` 目前是空的，建置時的 `No items found` 警告是正常的）
- 每首歌的應援法要對照官方應援法影片整理，填進 `sources`

## 版權與聲明

- 頁尾與關於頁要標明「非官方、非商業粉絲站」，歌曲、歌詞與表演的版權屬於 CUBE Entertainment 與各創作者
- 不使用 CUBE 或官方 logo、官方照片
