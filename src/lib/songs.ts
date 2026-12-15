import { type CollectionEntry, getCollection } from "astro:content";

export type Song = CollectionEntry<"songs">;
export type SongLine = Song["data"]["lines"][number];
export type Member = CollectionEntry<"members">["data"];

// 代表全員的 id，不在 members.yaml 裡
export const ALL = "all";

export async function getMemberMap(): Promise<Map<string, Member>> {
	const members = await getCollection("members");
	return new Map(
		members
			.sort((a, b) => a.data.order - b.data.order)
			.map((member) => [member.id, member.data]),
	);
}

// 歌曲裡寫錯的成員 id 直接讓建置失敗，不要默默顯示成空白
function assertMembers(song: Song, members: Map<string, Member>): void {
	const check = (id: string, where: string) => {
		if (id !== ALL && !members.has(id)) {
			throw new Error(
				`songs/${song.id}.yaml ${where}：找不到成員「${id}」，請對照 members.yaml 的 id`,
			);
		}
	};
	for (const id of song.data.lineup) check(id, "lineup");
	song.data.lines.forEach((line, index) => {
		for (const id of line.by) check(id, `lines[${index}].by`);
	});
}

// 歌曲列表：新到舊，同一年依英文歌名
// draft 只在開發時出現，正式建置不輸出
export async function getSongs(): Promise<Song[]> {
	const members = await getMemberMap();
	const songs = await getCollection(
		"songs",
		({ data }) => import.meta.env.DEV || !data.draft,
	);
	for (const song of songs) assertMembers(song, members);
	return songs.sort(
		(a, b) =>
			b.data.year - a.data.year ||
			a.data.title.en.localeCompare(b.data.title.en),
	);
}
