import { assertEquals } from "@std/assert";
import { afterAll } from "@std/testing/bdd";
import {
	buildGalleryPage,
	type SaveablePairs,
} from "../../../e2e/gallery/helpers.ts";
import { renderSvelteChart } from "./_ssr.ts";

const pairs: SaveablePairs = [];
const pairsExtras: SaveablePairs = [];

Deno.test(async function donutchartTests() {
	const tdc0 = await renderSvelteChart("DonutChart", {
		data: [50, 100, 30],
	});
	assertEquals(typeof tdc0, "string");

	const tdc1 = await renderSvelteChart("DonutChart", {
		data: [30, 30, 30],
		fillColors: ["red", "green", "blue"],
	});
	assertEquals(typeof tdc1, "string");

	const tdc2 = await renderSvelteChart("DonutChart", {
		data: [400, 100, 300, 70, 130],
		gradientColors: ["#ff00ff", "#00ffff"],
		gradientDirection: "left-to-right",
		gradientMode: "continuous",
	});
	assertEquals(typeof tdc2, "string");

	const tdc3 = await renderSvelteChart("DonutChart", {
		data: [10, 10, 10, 30],
		gradientColors: ["#ff00ff", "#00ffff"],
		gradientDirection: "left-to-right",
		gradientMode: "continuous",
		strokeColors: ["black"],
		strokeWidths: [5],
	});
	assertEquals(typeof tdc3, "string");

	const tdc4 = await renderSvelteChart("DonutChart", {
		data: [30, 30, 30],
		fillColors: ["red", "green", "blue"],
		labels: ["Red", "Green", "Blue"],
	});
	assertEquals(typeof tdc4, "string");

	const tdc5 = await renderSvelteChart("DonutChart", {
		data: [30, 30, 30],
		fillColors: ["red", "green", "blue"],
		dataLabels: "literal",
		centerLabel: "sum",
		centerLabelColor: "#ffffff",
	});
	assertEquals(typeof tdc5, "string");

	const tdc6 = await renderSvelteChart("DonutChart", {
		data: [30, 30, 30],
		fillColors: ["red", "green", "blue"],
		dataLabels: "percentage",
		centerLabel: "Total",
		centerLabelColor: "#ffffff",
	});
	assertEquals(typeof tdc6, "string");

	pairs.push(
		[tdc0, "Only data"],
		[tdc1, "Thirds with fillColors"],
		[tdc2, "Continuous gradient"],
		[tdc3, "Continuous gradient + strokes"],
		[tdc4, "With labels"],
		[tdc5, "Literal data labels + centerLabel sum"],
		[tdc6, "Percentage data labels + custom centerLabel"],
	);
});

Deno.test(async function donutchartExtras() {
	const ex0 = await renderSvelteChart("DonutChart", {
		data: [40, 30, 30],
		fillColors: ["#ff6b6b", "#4ecdc4", "#ffe66d"],
		imageLabels: [
			{ href: "/out/test.jpg", alt: "Slice 1", width: 25, height: 25 },
			{ href: "/out/test.jpg", alt: "Slice 2", width: 25, height: 25 },
			{ href: "/out/test.jpg", alt: "Slice 3", width: 25, height: 25 },
		],
	});
	assertEquals(typeof ex0, "string");

	const ex1 = await renderSvelteChart("DonutChart", {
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
		centerLabel: "sum",
		centerLabelColor: "#ffffff",
	});
	assertEquals(typeof ex1, "string");

	const ex2 = await renderSvelteChart("DonutChart", {
		data: [40, 25, 20, 15],
		gradientColors: ["#ff00ff:0%", "#ffff00:40%", "#00ffff:100%"],
		gradientDirection: "bottom-to-top",
		gradientMode: "individual",
		strokeColors: "#000000",
		strokeWidths: 3,
	});
	assertEquals(typeof ex2, "string");

	const ex3 = await renderSvelteChart("DonutChart", {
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
		centerLabel: "100%",
		centerLabelColor: "#ffffff",
	});
	assertEquals(typeof ex3, "string");

	const ex4 = await renderSvelteChart("DonutChart", {
		data: [120, 80, 60, 40],
		gradientColors: ["#00ffff", "#ff00ff"],
		gradientDirection: "right-to-left",
		gradientMode: "continuous",
		strokeColors: ["#ffffff", "#000000"],
		strokeWidths: [3, 6],
		centerLabel: "sum",
		centerLabelColor: "#00ffff",
		centerLabelFontSize: 40,
		centerLabelFontWeight: 900,
		centerLabelFontFamily: "sans-serif",
	});
	assertEquals(typeof ex4, "string");

	const ex5 = await renderSvelteChart("DonutChart", {
		data: [35, 25, 40],
		fillColors: ["#6c5ce7", "#00b894", "#fdcb6e"],
		size: 360,
		padding: 30,
		dataLabels: "literal",
		labelColors: ["#ffffff", "#000000", "#000000"],
		centerLabel: "Total",
		centerLabelColor: "#ffe66d",
		centerLabelFontSize: 28,
	});
	assertEquals(typeof ex5, "string");

	pairsExtras.push(
		[ex0, "Image labels"],
		[ex1, "Subgrouped image labels + centerLabel sum"],
		[ex2, "Multi-stop individual gradient + strokes"],
		[ex3, "Angled OKLCH continuous gradient + percentage dataLabels"],
		[ex4, "Continuous gradient + alternating strokes + styled centerLabel"],
		[ex5, "Custom size/padding + literal dataLabels + centerLabel"],
	);
});

afterAll(() => {
	buildGalleryPage("Svelte Donut Chart", pairs);
	buildGalleryPage("Svelte Donut Chart Extras", pairsExtras);
});
