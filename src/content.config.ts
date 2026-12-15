import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

// 成員：一位一筆，id 給歌曲的 lineup 與每行的 by 引用
const members = defineCollection({
	loader: file("src/content/members.yaml"),
	schema: z.object({
		ko: z.string(),
		en: z.string(),
		zh: z.string().optional(),
		// 成員色：官方沒有公布個人色時由站方自訂，關於頁要說明
		color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
		// 已離團的成員：舊歌保留他的段落，成員頁另外標示
		former: z.boolean().default(false),
		// 成員頁與名字應援的顯示順序
		order: z.number().int(),
	}),
});

// 專輯：作品年表用，歌曲的 album 填這裡的 id
const albums = defineCollection({
	loader: file("src/content/albums.yaml"),
	schema: z.object({
		title: z.string(),
		titleKo: z.string().optional(),
		type: z.enum([
			"mini",
			"full",
			"single",
			"special",
			"japanese",
			"ost",
			"other",
		]),
		release: z.coerce.date(),
	}),
});

// 一行歌詞
// type：sing 偶像唱（粉絲不喊）、call 粉絲喊、together 偶像與粉絲一起唱
// overlay：偶像唱這行的同時，粉絲疊加喊的口號（第四種呈現，掛在 sing / together 行上）
const line = z.object({
	// 這行開始的秒數，跟唱捲動用；還沒對時間就先不填
	t: z.number().nonnegative().optional(),
	type: z.enum(["sing", "call", "together"]).default("sing"),
	// 成員 id；全員填 all；call 行不用填
	by: z.array(z.string()).default([]),
	ko: z.string(),
	roman: z.string().optional(),
	zh: z.string().optional(),
	overlay: z.string().optional(),
	note: z.string().optional(),
});

// 歌曲：每首一支 YAML，檔名就是網址的 slug（/songs/{檔名}/）
const songs = defineCollection({
	loader: glob({ base: "./src/content/songs", pattern: "**/*.yaml" }),
	schema: z.object({
		title: z.object({
			ko: z.string(),
			en: z.string(),
			zh: z.string().optional(),
		}),
		album: z.string().optional(),
		year: z.number().int(),
		// 這首歌實際參與的成員，不讀全域名單（成員異動、休團期間的歌各自不同）
		lineup: z.array(z.string()).default([]),
		youtube: z.string().optional(),
		// 影片與時間軸的秒數校正
		offset: z.number().default(0),
		// done 完整、calls-only 只有應援口號、todo 待整理
		status: z.enum(["done", "calls-only", "todo"]).default("todo"),
		// draft 只在開發時顯示，正式建置不輸出
		draft: z.boolean().default(false),
		// 應援法出處（官方應援法影片網址等）
		sources: z.array(z.string()).default([]),
		lines: z.array(line).default([]),
	}),
});

export const collections = { members, albums, songs };
