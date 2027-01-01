import { assertEquals } from "@std/assert";
import { afterAll } from "@std/testing/bdd";
import {
	buildGalleryPage,
	type SaveablePairs,
} from "../../../e2e/gallery/helpers.ts";
import { renderSvelteChart } from "./_ssr.ts";

const pairs: SaveablePairs = [];
const pairsExtras: SaveablePairs = [];

Deno.test(async function barchartStackedTests() {
	const tbc0 = await renderSvelteChart("BarChartStacked", {
		data: [
			[50, 25],
			[100, 30],
			[30, 20],
		],
	});
	assertEquals(typeof tbc0, "string");

	const tbc1 = await renderSvelteChart("BarChartStacked", {
		data: [
			[50, 100, 30],
			[30, 100, 50],
			[30, 50, 100],
		],
		labels: ["Q1", "Q2", "Q3"],
		dataLabels: "literal",
	});
	assertEquals(typeof tbc1, "string");

	const tbc2 = await renderSvelteChart("BarChartStacked", {
		data: [
			[40, 60, 20],
			[30, 50, 40],
		],
		labels: ["A", "B"],
		placement: "top",
		fillColors: ["#ff00ff", "#00ffff"],
	});
	assertEquals(typeof tbc2, "string");

	const tbc3 = await renderSvelteChart("BarChartStacked", {
		data: [
			[40, 60, 20],
			[30, 50, 40],
		],
		labels: ["A", "B"],
		placement: "left",
	});
	assertEquals(typeof tbc3, "string");

	const tbc4 = await renderSvelteChart("BarChartStacked", {
		data: [
			[40, 60, 20],
			[30, 50, 40],
		],
		labels: ["A", "B"],
		placement: "right",
	});
	assertEquals(typeof tbc4, "string");

	const tbc5 = await renderSvelteChart("BarChartStacked", {
		data: [
			[50, 100, 30],
			[30, 100, 50],
		],
		labels: ["A", "B", "C"],
		placement: "top",
	});
	assertEquals(typeof tbc5, "string");

	const tbc6 = await renderSvelteChart("BarChartStacked", {
		data: [
			[40, 60, 20],
			[30, 50, 40],
			[60, 30, 50],
		],
		labels: ["A", "B", "C"],
		gradientColors: ["#ff00ff", "#00ffff"],
		gradientMode: "individual",
	});
	assertEquals(typeof tbc6, "string");

	const tbc7 = await renderSvelteChart("BarChartStacked", {
		data: [
			[40, 60, 20],
			[30, 50, 40],
			[60, 30, 50],
		],
		labels: ["A", "B", "C"],
		gradientColors: ["#ff00ff", "#00ffff"],
		gradientDirection: "right-to-left",
		gradientMode: "continuous",
	});
	assertEquals(typeof tbc7, "string");

	pairs.push(
		[tbc0, "Only data"],
		[tbc1, "Labels + literal data labels"],
		[tbc2, "Top placement + fillColors"],
		[tbc3, "Left placement"],
		[tbc4, "Right placement"],
		[tbc5, "Data padding (more labels than stacks)"],
		[tbc6, "Individual gradient"],
		[tbc7, "Continuous gradient"],
	);
});

Deno.test(async function barchartStackedExtras() {
	const ex0 = await renderSvelteChart("BarChartStacked", {
		data: [
			[40, 60, 20],
			[30, 50, 40],
			[50, 30, 30],
		],
		imageLabels: [
			{ href: "/out/test.jpg", alt: "Item 1", width: 25, height: 25 },
			{ href: "/out/test.jpg", alt: "Item 2", width: 25, height: 25 },
			{ href: "/out/test.jpg", alt: "Item 3", width: 25, height: 25 },
		],
	});
	assertEquals(typeof ex0, "string");

	const ex1 = await renderSvelteChart("BarChartStacked", {
		data: [
			[40, 60, 20],
			[30, 50, 40],
			[50, 30, 30],
		],
		imageLabels: [
			{
				href: "/out/test.jpg",
				alt: "Item 1",
				width: 25,
				height: 25,
				topText: "Q1",
			},
			{
				href: "/out/test.jpg",
				alt: "Item 2",
				width: 25,
				height: 25,
				bottomText: "Q2",
			},
			{
				href: "/out/test.jpg",
				alt: "Item 3",
				width: 25,
				height: 25,
				topText: "Q3",
				bottomText: "Best",
			},
		],
		dataLabels: "literal",
		labelColors: ["#00ffff", "#ff00ff", "#ffff00"],
	});
	assertEquals(typeof ex1, "string");

	const ex2 = await renderSvelteChart("BarChartStacked", {
		data: [
			[40, 60, 20],
			[30, 50, 40],
			[60, 30, 50],
		],
		gradientColors: ["#ff00ff:0%", "#ffff00:35%", "#00ffff:100%"],
		gradientDirection: "45",
		gradientMode: "individual",
		dataLabels: "percentage",
		labelColors: "#000000",
	});
	assertEquals(typeof ex2, "string");

	const ex3 = await renderSvelteChart("BarChartStacked", {
		data: [
			[40, 60, 20],
			[30, 50, 40],
			[60, 30, 50],
			[20, 40, 80],
		],
		gradientColors: [
			"oklch(0.7017 0.3225 328.36)",
			"oklch(0.85 0.2 90)",
			"oklch(0.9054 0.15455 194.769)",
		],
		gradientDirection: "top-to-bottom",
		gradientMode: "continuous",
		strokeColors: "#000000",
		strokeWidths: 2,
	});
	assertEquals(typeof ex3, "string");

	const ex4 = await renderSvelteChart("BarChartStacked", {
		data: [
			[40, 60, 20],
			[30, 50, 40],
			[60, 30, 50],
		],
		placement: "right",
		width: 450,
		height: 220,
		barWidth: 28,
		gap: 12,
		fillColors: ["#ff6b6b", "#4ecdc4", "#ffe66d"],
		strokeColors: ["#ffffff", "#000000"],
		strokeWidths: [2, 3],
		labels: ["Alpha", "Beta", "Gamma"],
		dataLabels: "percentage",
	});
	assertEquals(typeof ex4, "string");

	const ex5 = await renderSvelteChart("BarChartStacked", {
		data: [
			[40, 60],
			[30, 50],
			[60, 30],
		],
		placement: "left",
		imageLabels: [
			{ href: "/out/test.jpg", alt: "L1", width: 25, height: 25 },
			{ href: "/out/test.jpg", alt: "L2", width: 25, height: 25 },
			{ href: "/out/test.jpg", alt: "L3", width: 25, height: 25 },
		],
		gradientColors: ["#00ffff", "#ff00ff"],
		gradientDirection: "left-to-right",
		gradientMode: "continuous",
	});
	assertEquals(typeof ex5, "string");

	pairsExtras.push(
		[ex0, "Image labels"],
		[ex1, "Subgrouped image labels + literal dataLabels + labelColors"],
		[ex2, "Multi-stop angled individual gradient + percentage dataLabels"],
		[ex3, "OKLCH continuous gradient + strokes"],
		[ex4, "Right placement + custom dims/barWidth/gap + strokes"],
		[ex5, "Left placement + image labels + continuous gradient"],
	);
});

afterAll(() => {
	buildGalleryPage("Svelte Bar Chart Stacked", pairs);
	buildGalleryPage("Svelte Bar Chart Stacked Extras", pairsExtras);
});
