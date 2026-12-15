# PENTAGON 應援星圖

PENTAGON 非官方應援法網站：歌詞、應援口號、羅馬拼音與中文翻譯。

網站：https://mu0524.github.io/pentagon-universe/

## 開發

```bash
pnpm install
pnpm dev
```

| 指令 | 用途 |
|------|------|
| `pnpm dev` | 開發伺服器（http://localhost:4321/pentagon-universe/） |
| `pnpm build` | 正式建置到 `dist/` |
| `pnpm preview` | 預覽建置結果 |
| `pnpm check` | Astro / TypeScript 檢查 |
| `pnpm lint` | Biome 檢查並修正 |

歌曲資料在 `src/content/songs/`，一首一支 YAML，寫法見 `src/content/songs/example.yaml`。

## 聲明

本站是非官方粉絲站，不做商業用途。歌曲、歌詞與表演的版權屬於 CUBE Entertainment 與各創作者。
