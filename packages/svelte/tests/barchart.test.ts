import { assertEquals } from "@std/assert";
import { afterAll } from "@std/testing/bdd";
import {
	buildGalleryPage,
	type SaveablePairs,
} from "../../../e2e/gallery/helpers.ts";
import { renderSvelteChart } from "./_ssr.ts";

const pairs: SaveablePairs = [];
const pairsExtras: SaveablePairs = [];

Deno.test(async function barchartTests() {
	const tbc0 = await renderSvelteChart("BarChart", {
		data: [50, 100, 30],
	});
	assertEquals(typeof tbc0, "string");

	const tbc1 = await renderSvelteChart("BarChart", {
		data: [50, 100, 30],
		labels: ["A", "B", "C"],
		dataLabels: "literal",
	});
	assertEquals(typeof tbc1, "string");

	const tbc2 = await renderSvelteChart("BarChart", {
		data: [50, 100, 30],
		labels: ["A", "B", "C"],
		dataLabels: "percentage",
		placement: "top",
		fillColors: ["#ff00ff", "#00ffff", "#ffff00"],
		labelColors: "#000000",
	});
	assertEquals(typeof tbc2, "string");

	const tbc3 = await renderSvelteChart("BarChart", {
		data: [50, 100, 30],
		labels: ["A", "B", "C"],
		placement: "left",
		fillColors: ["#ff00ff", "#00ffff", "#ffff00"],
	});
	assertEquals(typeof tbc3, "string");

	const tbc4 = await renderSvelteChart("BarChart", {
		data: [50, 100, 30],
		labels: ["A", "B", "C"],
		placement: "right",
		fillColors: ["#ff00ff", "#00ffff", "#ffff00"],
	});
	assertEquals(typeof tbc4, "string");

	const tbc5 = await renderSvelteChart("BarChart", {
		data: [50, 100, 30],
		gradientColors: ["#ff00ff", "#00ffff"],
		gradientDirection: "top-to-bottom",
		gradientMode: "individual",
	});
	assertEquals(typeof tbc5, "string");

	const tbc6 = await renderSvelteChart("BarChart", {
		data: [50, 100, 30, 80, 140],
		gradientColors: ["#ff00ff", "#00ffff"],
		gradientDirection: "left-to-right",
		gradientMode: "continuous",
	});
	assertEquals(typeof tbc6, "string");

	const tbc7 = await renderSvelteChart("BarChart", {
		data: [50, 100],
		labels: ["A", "B", "C (label-only)"],
		fillColors: ["#00ffff", "#ff00ff"],
	});
	assertEquals(typeof tbc7, "string");

	pairs.push(
		[tbc0, "Only data"],
		[tbc1, "Labels + literal data labels"],
		[tbc2, "Top placement + percentage + fillColors"],
		[tbc3, "Left placement"],
		[tbc4, "Right placement"],
		[tbc5, "Individual gradient"],
		[tbc6, "Continuous gradient"],
		[tbc7, "Label-only point padding"],
	);
});

Deno.test(async function barchartExtras() {
	const ex0 = await renderSvelteChart("BarChart", {
		data: [50, 100, 30],
		imageLabels: [
			{ href: "/out/test.jpg", alt: "Bar 1", width: 25, height: 25 },
			{ href: "/out/test.jpg", alt: "Bar 2", width: 25, height: 25 },
			{ href: "/out/test.jpg", alt: "Bar 3", width: 25, height: 25 },
		],
	});
	assertEquals(typeof ex0, "string");

	const ex1 = await renderSvelteChart("BarChart", {
		data: [60, 120, 45],
		fillColors: ["#2d3436", "#636e72", "#b2bec3"],
		labelColors: ["#00ffff", "#ff00ff", "#ffff00"],
		imageLabels: [
			{
				href: "/out/test.jpg",
				alt: "Bar 1",
				width: 24,
				height: 24,
				topText: "A",
			},
			{
				href: "/out/test.jpg",
				alt: "Bar 2",
				width: 24,
				height: 24,
				bottomText: "B",
			},
			{
				href: "/out/test.jpg",
				alt: "Bar 3",
				width: 24,
				height: 24,
				topText: "C",
				bottomText: "Low",
			},
		],
		dataLabels: "percentage",
	});
	assertEquals(typeof ex1, "string");

	const ex2 = await renderSvelteChart("BarChart", {
		data: [80, 140, 60, 110],
		gradientColors: ["#ff00ff:0%", "#ffff00:35%", "#00ffff:100%"],
		gradientDirection: "45",
		gradientMode: "individual",
		dataLabels: "literal",
		labelColors: "#000000",
	});
	assertEquals(typeof ex2, "string");

	const ex3 = await renderSvelteChart("BarChart", {
		data: [250, 50, 100, 150, 100],
		placement: "top",
		gradientColors: [
			"oklch(0.7017 0.3225 328.36)",
			"oklch(0.85 0.2 90)",
			"oklch(0.9054 0.15455 194.769)",
		],
		gradientDirection: "bottom-to-top",
		gradientMode: "continuous",
	});
	assertEquals(typeof ex3, "string");

	const ex4 = await renderSvelteChart("BarChart", {
		data: [45, 90, 65, 110],
		fillColors: ["#ff6b6b", "#4ecdc4", "#ffe66d", "#a29bfe"],
		strokeColors: ["#ffffff", "#000000"],
		strokeWidths: [2, 4],
		barWidth: 30,
		gap: 12,
		max: 150,
		labels: ["Q1", "Q2", "Q3", "Q4"],
		dataLabels: "literal",
	});
	assertEquals(typeof ex4, "string");

	const ex5 = await renderSvelteChart("BarChart", {
		data: [60, 130, 80],
		placement: "left",
		width: 450,
		height: 220,
		imageLabels: [
			{ href: "/out/test.jpg", alt: "L1", width: 25, height: 25 },
			{ href: "/out/test.jpg", alt: "L2", width: 25, height: 25 },
			{ href: "/out/test.jpg", alt: "L3", width: 25, height: 25 },
		],
		dataLabels: "literal",
		gradientColors: ["#00ffff", "#ff00ff"],
		gradientDirection: "left-to-right",
		gradientMode: "continuous",
	});
	assertEquals(typeof ex5, "string");

	pairsExtras.push(
		[ex0, "Image labels"],
		[ex1, "Subgrouped image labels + percentage dataLabels + labelColors"],
		[ex2, "Multi-stop angled individual gradient + literal dataLabels"],
		[ex3, "OKLCH continuous gradient (top placement)"],
		[ex4, "Alternating strokes + custom barWidth/gap/max + labels"],
		[ex5, "Left placement + image labels + continuous gradient"],
	);
});

afterAll(() => {
	buildGalleryPage("Svelte Bar Chart", pairs);
	buildGalleryPage("Svelte Bar Chart Extras", pairsExtras);
});
