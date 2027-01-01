import { asciiBarchart } from "../../src/barchart.ts";
import { asciiLinechart } from "../../src/linechart.ts";
import type { GallerySection } from "./types.ts";

export const stylingGallery = (): GallerySection[] => [
	{
		name: "styling: intensity & title underlines",
		charts: [
			asciiBarchart({
				data: [35, 85, 60],
				height: 8,
				width: 22,
				barWidth: 3,
				colors: ["cyan", "magenta", "yellow"],
				intensity: "dim",
				title: "Dim Chart",
				titleUnderline: "single",
			}),
			asciiBarchart({
				data: [35, 85, 60],
				height: 8,
				width: 22,
				barWidth: 3,
				colors: ["cyan", "magenta", "yellow"],
				intensity: "dim",
				title: "Dim + Bold Title",
				titleIntensity: "bold",
				titleUnderline: "double",
			}),
			asciiLinechart({
				data: [15, 60, 40, 90, 70],
				width: 26,
				height: 8,
				colors: "cyan",
				intensity: "bold",
				title: "Bold Line",
				titleUnderline: "single",
			}),
		],
	},
];
