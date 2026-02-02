import type { StaticImageData } from "next/image";
import {
	model_portrait_01,
	model_portrait_02,
	model_portrait_03,
	model_portrait_04,
	model_portrait_05,
	model_portrait_06,
	model_portrait_07,
	model_portrait_08,
	model_portrait_09,
	model_portrait_010,
	model_portrait_011,
	model_portrait_012,
	model_portrait_013,
	model_portrait_014,
	model_portrait_015,
} from "@/assets/images";

/**
 * NightDreamData
 * @property id - Unique identifier for the artwork.
 * @property title - Display name used for the preview overlay.
 * @property image - The static image object processed by Next.js.
 */
export interface NightDreamData {
	id: number;
	title: string;
	image: StaticImageData;
}

/**
 * Global dataset for the application gallery.
 * Centralizing this data allows for easy updates to the artwork collection.
 */
export const NIGHT_DREAM_DATA: NightDreamData[] = [
	{ id: 1, title: "Crimson Ascent", image: model_portrait_01 },
	{ id: 2, title: "Shadow Embrace", image: model_portrait_02 },
	{ id: 3, title: "The Night Bloom", image: model_portrait_03 },
	{ id: 4, title: "Veiled Reflection", image: model_portrait_04 },
	{ id: 5, title: "Distant Windows", image: model_portrait_05 },
	{ id: 6, title: "Halting Light", image: model_portrait_06 },
	{ id: 7, title: "Gaze of Fire", image: model_portrait_07 },
	{ id: 8, title: "Field of Embers", image: model_portrait_08 },
	{ id: 9, title: "Floral Silhouette", image: model_portrait_09 },
	{ id: 10, title: "Nocturnal Muse", image: model_portrait_010 },
	{ id: 11, title: "Starlight Gaze", image: model_portrait_011 },
	{ id: 12, title: "Bioluminescent Reach", image: model_portrait_012 },
	{ id: 13, title: "The Quiet Meadow", image: model_portrait_013 },
	{ id: 14, title: "Midnight Presence", image: model_portrait_014 },
	{ id: 15, title: "Flicker of Motion", image: model_portrait_015 },
];

const rows = [
	NIGHT_DREAM_DATA.slice(0, 5),
	NIGHT_DREAM_DATA.slice(5, 10),
	NIGHT_DREAM_DATA.slice(10, 15),
];

/**
 * ROW_PATTERNS
 * 
 * Defines the spatial arrangement of images in the infinite scroll grid.
 * We use `null` values to create intentional 'negative space' gaps, 
 * avoiding a rigid grid and making the composition feel more organic.
 */
export const ROW_PATTERNS = [
	{
		id: "row-top",
		reverse: false,
		content: [
			rows[0][0],
			null,
			rows[0][1],
			null,
			rows[0][2],
			null,
			null,
			rows[0][3],
			rows[0][4],
		],
	},
	{
		id: "row-middle",
		reverse: true,
		content: [
			null,
			rows[1][0],
			rows[1][1],
			null,
			null,
			null,
			rows[1][2],
			null,
			rows[1][3],
			rows[1][4],
		],
	},
	{
		id: "row-bottom",
		reverse: false,
		content: [
			rows[2][0],
			rows[2][1],
			null,
			rows[2][2],
			null,
			rows[2][3],
			null,
			null,
			rows[2][4],
			null,
		],
	},
];
