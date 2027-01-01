import { asciiLinechart } from "../../src/linechart.ts";
import type { GallerySection } from "./types.ts";

export const linechartGallery = (): GallerySection[] => [
	{
		name: "linechart: braille & multi-series",
		charts: [
			asciiLinechart({
				data: [
					[12, 28, 45, 38, 62, 74, 68, 92, 85],
					[55, 48, 60, 52, 40, 35, 48, 42, 58],
				],
				width: 36,
				height: 10,
				colors: ["cyan", "magenta"],
				labels: ["Web", "API"],
				dataLabels: "literal",
				xLabels: ["Jan", "May", "Sep"],
				axisColor: "gray",
				title: "Braille Multi-Series",
			}),
			asciiLinechart({
				data: [15, 40, 32, 75, 60, 95, 70, 82],
				width: 36,
				height: 10,
				gradientColors: ["#12c2e9", "#c471ed", "#f64f59"],
				gradientDirection: "left-to-right",
				area: true,
				areaGradientColors: ["#c471ed", "#1e1e3f"],
				areaGradientDirection: "top-to-bottom",
				dataLabels: (v) => `$${v}k`,
				xLabels: ["Q1", "Q2", "Q3", "Q4"],
				axisColor: "gray",
				title: "Braille Area Gradient",
			}),
		],
	},
	{
		name: "linechart: box & negatives",
		charts: [
			asciiLinechart({
				data: [
					[10, 45, 30, 85, 60, 95, 75],
					[50, 35, 65, 40, 55, 30, 45],
				],
				style: "box",
				width: 36,
				height: 10,
				colors: ["green", "yellow"],
				labels: ["In", "Out"],
				dataLabels: "literal",
				xLabels: ["Mon", "Thu", "Sun"],
				axisColor: "gray",
				title: "Box-Drawing Style",
			}),
			asciiLinechart({
				data: [-35, -10, 20, 55, 40, -15, 10, 45],
				style: "box",
				width: 36,
				height: 10,
				area: true,
				gradientColors: ["#ff00ff", "#00ffff"],
				gradientDirection: "bottom-to-top",
				areaGradientColors: ["#00ffff", "#ff00ff"],
				areaGradientDirection: "top-to-bottom",
				dataLabels: (v) => `${v > 0 ? "+" : ""}${v}`,
				axisColor: "gray",
				title: "Box Area + Negatives",
			}),
		],
	},
];
