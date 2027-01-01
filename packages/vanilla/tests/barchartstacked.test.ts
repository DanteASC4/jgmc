import { assertEquals } from "@std/assert";
import { afterAll } from "@std/testing/bdd";
import {
	buildGalleryPage,
	type SaveablePairs,
} from "../../../e2e/gallery/helpers.ts";
import { barchartStacked } from "../src/barchartstacked.ts";

const pairs: SaveablePairs = [];
const pairsExtras: SaveablePairs = [];

Deno.test(function barchartStackedTests() {
	// Basic stacked
	const tbc0 = barchartStacked({
		data: [
			[50, 100, 30],
			[30, 100, 50],
			[30, 50, 100],
		],
	});
	assertEquals(typeof tbc0, "string");

	// With labels
	const rsd1 = {
		dataArray: [
			[10, 20, 30],
			[5, 15, 25],
		],
		totalDatapoints: 6,
	};
	const tbc1 = barchartStacked({
		data: rsd1.dataArray,
		labels: new Array(rsd1.dataArray.length).fill("lbl"),
	});
	assertEquals(typeof tbc1, "string");

	// With placement variations
	const tbc2 = barchartStacked({
		data: rsd1.dataArray,
		labels: new Array(rsd1.dataArray.length).fill("lbl"),
		placement: "top",
	});
	assertEquals(typeof tbc2, "string");

	const tbc3 = barchartStacked({
		data: rsd1.dataArray,
		labels: new Array(rsd1.dataArray.length).fill("lbl"),
		placement: "left",
	});
	assertEquals(typeof tbc3, "string");

	const tbc4 = barchartStacked({
		data: rsd1.dataArray,
		labels: new Array(rsd1.dataArray.length).fill("lbl"),
		placement: "right",
	});
	assertEquals(typeof tbc4, "string");

	// Data padding
	const tbc5 = barchartStacked({
		data: [
			[50, 100, 30],
			[30, 100, 50],
		],
		labels: ["a", "b", "c"],
		placement: "top",
	});
	assertEquals(typeof tbc5, "string");

	// Gap
	const tbc6 = barchartStacked({
		data: rsd1.dataArray,
		labels: new Array(rsd1.dataArray.length).fill("lbl"),
		placement: "top",
		gap: 3,
	});
	assertEquals(typeof tbc6, "string");

	// Gradient + label colors + non-square
	const rsd7 = rsd1;
	const tbc7 = barchartStacked({
		data: rsd7.dataArray,
		labels: new Array(rsd7.dataArray.length).fill("lbl"),
		placement: "top",
		height: 350,
		width: 500,
		gradientColors: ["#ff00ff", "#00ffff"],
		labelColors: ["#ff00ff", "#00ffff"],
	});
	assertEquals(typeof tbc7, "string");

	// Gradient continuous
	const rsd8 = rsd1;
	const tbc8 = barchartStacked({
		data: rsd8.dataArray,
		labels: new Array(rsd8.dataArray.length).fill("lbl"),
		placement: "top",
		height: 350,
		width: 500,
		gradientColors: ["#ff00ff", "#00ffff"],
		gradientDirection: "right-to-left",
		gradientMode: "continuous",
	});
	assertEquals(typeof tbc8, "string");

	// Fill colors
	const rsd9 = rsd1;
	const tbc9 = barchartStacked({
		data: rsd9.dataArray,
		labels: new Array(rsd9.dataArray.length).fill("lbl"),
		placement: "top",
		fillColors: ["#ff00ff", "#00ffff"],
	});
	assertEquals(typeof tbc9, "string");

	// Bar width variations
	const rsd10 = rsd1;
	const tbc10 = barchartStacked({
		data: rsd10.dataArray,
		labels: new Array(rsd10.dataArray.length).fill("lbl"),
		barWidth: 2,
		placement: "top",
	});
	assertEquals(typeof tbc10, "string");

	const tbc11 = barchartStacked({
		data: rsd10.dataArray,
		labels: new Array(rsd10.dataArray.length).fill("lbl"),
		barWidth: 2,
		placement: "left",
	});
	assertEquals(typeof tbc11, "string");

	pairs.push(
		[tbc0, "basic"],
		[tbc1, "labels"],
		[tbc2, "labels on top"],
		[tbc3, "labels on left"],
		[tbc4, "labels on right"],
		[tbc5, "data padding"],
		[tbc6, "gap"],
		[tbc7, "gradient rectangle area"],
	);
});

Deno.test(function barchartStackedExtras() {
	const ex0 = barchartStacked({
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

	const ex1 = barchartStacked({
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

	const ex2 = barchartStacked({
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

	const ex3 = barchartStacked({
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

	const ex4 = barchartStacked({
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

	const ex5 = barchartStacked({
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
	buildGalleryPage("Vanilla Bar Chart Stacked", pairs);
	buildGalleryPage("Vanilla Bar Chart Stacked Extras", pairsExtras);
});
