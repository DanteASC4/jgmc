import { assertEquals } from "@std/assert";
import { afterAll } from "@std/testing/bdd";
import {
	buildGalleryPage,
	type SaveablePairs,
} from "../../../e2e/gallery/helpers.ts";
import { renderSvelteChart } from "./_ssr.ts";

const pairs: SaveablePairs = [];
const pairsExtras: SaveablePairs = [];

Deno.test(async function piechartTests() {
	const tpc0 = await renderSvelteChart("PieChart", {
		data: [50, 100, 30],
	});
	assertEquals(typeof tpc0, "string");

	const tpc1 = await renderSvelteChart("PieChart", {
		data: [30, 30, 30],
		fillColors: ["red", "green", "blue"],
	});
	assertEquals(typeof tpc1, "string");

	const tpc2 = await renderSvelteChart("PieChart", {
		data: [400, 100, 300, 70, 130],
		gradientColors: ["#ff00ff", "#00ffff"],
		gradientDirection: "left-to-right",
		gradientMode: "continuous",
	});
	assertEquals(typeof tpc2, "string");

	const tpc3 = await renderSvelteChart("PieChart", {
		data: [10, 10, 10, 30],
		gradientColors: ["#ff00ff", "#00ffff"],
		gradientDirection: "left-to-right",
		gradientMode: "continuous",
		strokeColors: ["black"],
		strokeWidths: [5],
	});
	assertEquals(typeof tpc3, "string");

	const tpc4 = await renderSvelteChart("PieChart", {
		data: [30, 30, 30],
		fillColors: ["red", "green", "blue"],
		labels: ["Red", "Green", "Blue"],
	});
	assertEquals(typeof tpc4, "string");

	const tpc5 = await renderSvelteChart("PieChart", {
		data: [30, 30, 30],
		fillColors: ["red", "green", "blue"],
		dataLabels: "literal",
	});
	assertEquals(typeof tpc5, "string");

	const tpc6 = await renderSvelteChart("PieChart", {
		data: [30, 30, 30],
		fillColors: ["red", "green", "blue"],
		dataLabels: "percentage",
		centerLabel: "sum",
	});
	assertEquals(typeof tpc6, "string");

	pairs.push(
		[tpc0, "Only data"],
		[tpc1, "Thirds with fillColors"],
		[tpc2, "Continuous gradient"],
		[tpc3, "Continuous gradient + strokes"],
		[tpc4, "With labels"],
		[tpc5, "Literal data labels"],
		[tpc6, "Percentage data labels + centerLabel sum"],
	);
});

Deno.test(async function piechartExtras() {
	const ex0 = await renderSvelteChart("PieChart", {
		data: [40, 30, 30],
		fillColors: ["#ff6b6b", "#4ecdc4", "#ffe66d"],
		imageLabels: [
			{ href: "/out/test.jpg", alt: "Slice 1", width: 25, height: 25 },
			{ href: "/out/test.jpg", alt: "Slice 2", width: 25, height: 25 },
			{ href: "/out/test.jpg", alt: "Slice 3", width: 25, height: 25 },
		],
	});
	assertEquals(typeof ex0, "string");

	const ex1 = await renderSvelteChart("PieChart", {
		data: [50, 30, 20],
		fillColors: ["#2d3436", "#636e72", "#b2bec3"],
		labelColors: ["#00ffff", "#ff00ff", "#ffff00"],
		imageLabels: [
			{
				href: "/out/test.jpg",
				alt: "Slice 1",
				width: 24,
				height: 24,
				topText: "50%",
			},
			{
				href: "/out/test.jpg",
				alt: "Slice 2",
				width: 24,
				height: 24,
				bottomText: "30%",
			},
			{
				href: "/out/test.jpg",
				alt: "Slice 3",
				width: 24,
				height: 24,
				topText: "20%",
				bottomText: "Low",
			},
		],
	});
	assertEquals(typeof ex1, "string");

	const ex2 = await renderSvelteChart("PieChart", {
		data: [40, 25, 20, 15],
		gradientColors: ["#ff00ff:0%", "#ffff00:40%", "#00ffff:100%"],
		gradientDirection: "top-to-bottom",
		gradientMode: "individual",
		strokeColors: "#000000",
		strokeWidths: 3,
	});
	assertEquals(typeof ex2, "string");

	const ex3 = await renderSvelteChart("PieChart", {
		data: [45, 25, 15, 15],
		gradientColors: [
			"oklch(0.7017 0.3225 328.36)",
			"oklch(0.85 0.2 90)",
			"oklch(0.9054 0.15455 194.769)",
		],
		gradientDirection: "45",
		gradientMode: "continuous",
		dataLabels: "percentage",
		labelColors: "#000000",
	});
	assertEquals(typeof ex3, "string");

	const ex4 = await renderSvelteChart("PieChart", {
		data: [120, 80, 60, 40],
		gradientColors: ["#00ffff", "#ff00ff"],
		gradientDirection: "bottom-to-top",
		gradientMode: "continuous",
		strokeColors: ["#ffffff", "#000000"],
		strokeWidths: [3, 6],
		centerLabel: "sum",
		centerLabelColor: "#ffffff",
		centerLabelFontSize: 40,
		centerLabelFontWeight: 900,
		centerLabelFontFamily: "sans-serif",
	});
	assertEquals(typeof ex4, "string");

	const ex5 = await renderSvelteChart("PieChart", {
		data: [35, 25, 40],
		fillColors: ["#6c5ce7", "#00b894", "#fdcb6e"],
		size: 360,
		padding: 30,
		dataLabels: "literal",
		labelColors: ["#ffffff", "#000000", "#000000"],
		centerLabel: "Mix",
		centerLabelColor: "#ffffff",
		centerLabelFontSize: 24,
	});
	assertEquals(typeof ex5, "string");

	pairsExtras.push(
		[ex0, "Image labels"],
		[ex1, "Subgrouped image labels (top/bottom text)"],
		[ex2, "Multi-stop individual gradient + strokes"],
		[ex3, "Angled OKLCH continuous gradient + percentage dataLabels"],
		[ex4, "Continuous gradient + alternating strokes + styled centerLabel"],
		[ex5, "Custom size/padding + literal dataLabels + centerLabel"],
	);
});

afterAll(() => {
	buildGalleryPage("Svelte Pie Chart", pairs);
	buildGalleryPage("Svelte Pie Chart Extras", pairsExtras);
});
