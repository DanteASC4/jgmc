import { assertEquals } from "@std/assert";
import { afterAll } from "@std/testing/bdd";
import {
	buildGalleryPage,
	type SaveablePairs,
} from "../../../tests/helpers.ts";
import { linechart } from "../src/linechart.ts";

const pairs: SaveablePairs = [];
const pairsExtras: SaveablePairs = [];

Deno.test(function lineChartBasics() {
	const tlc0 = linechart({
		data: [50, 100, 30],
	});
	assertEquals(typeof tlc0, "string");

	const tlc1 = linechart({
		data: [10, 20, 10, 20, 10, 20, 50, 100],
	});
	assertEquals(typeof tlc1, "string");

	const tlc2 = linechart({
		data: [10, 20, 10, 20, 10, 20, 50, 100],
		fullWidthLine: true,
	});
	assertEquals(typeof tlc2, "string");

	const tlc3 = linechart({
		data: [50, 100, 30],
		colors: "red",
	});
	assertEquals(typeof tlc3, "string");

	const tlc4 = linechart({
		data: [50, 100, 30],
		colors: "red",
		thickness: 5,
	});
	assertEquals(typeof tlc4, "string");

	const tlc5 = linechart({
		data: [50, 100, 30],
		labels: ["50", "100", "30"],
		colors: "red",
		thickness: 5,
	});
	assertEquals(typeof tlc5, "string");

	const tlc6 = linechart({
		data: [50, 100, 30],
		labels: ["50", "100", "30"],
		colors: "red",
		thickness: 5,
		lineType: "smooth",
	});
	assertEquals(typeof tlc6, "string");

	pairs.push(
		[tlc0, "basic"],
		[tlc1, "bunch of points"],
		[tlc2, "fullwidth line"],
		[tlc3, "colored line"],
		[tlc4, "thicker colored line"],
		[tlc5, "with labels"],
		[tlc6, "smooth"],
	);
});

Deno.test(function lineChartExamples() {
	const ex1 = linechart({
		data: [50, 100, 30],
		colors: "red",
		thickness: 10,
	});
	assertEquals(typeof ex1, "string");

	const ex2 = linechart({
		data: [50, 100, 30],
		colors: "red",
		thickness: 10,
		lineType: "smooth",
	});
	assertEquals(typeof ex2, "string");

	const ex3 = linechart({
		data: [50, 100, 30],
		thickness: 10,
		lineType: "smooth",
		gradientColors: ["#ff00ff", "#00ffff"],
	});
	assertEquals(typeof ex3, "string");

	const ex4 = linechart({
		data: [50, 100, 30],
		thickness: 10,
		lineType: "smooth",
		gradientColors: ["#ff00ff", "#00ffff"],
		gradientDirection: "top-to-bottom",
	});
	assertEquals(typeof ex4, "string");

	const ex5 = linechart({
		data: [
			[50, 100, 30],
			[3, 15, 110],
		],
		thickness: 3,
		gradientColors: ["#ff00ff", "#00ffff"],
		gradientDirection: "top-to-bottom",
	});
	assertEquals(typeof ex5, "string");

	const ex6 = linechart({
		data: [
			[50, 100, 30],
			[3, 15, 110],
		],
		thickness: [3, 10],
		gradientColors: ["#ff00ff", "#00ffff"],
		gradientDirection: "top-to-bottom",
	});
	assertEquals(typeof ex6, "string");

	pairs.push([ex1], [ex2], [ex3], [ex4], [ex5], [ex6]);
});

Deno.test(function lineChartExtras() {
	const ex0 = linechart({
		data: [30, 80, 45, 110],
		colors: "#00ffff",
		thickness: 5,
		lineType: "smooth",
		imageLabels: [{ href: "/out/test.jpg", alt: "End", width: 25, height: 25 }],
	});
	assertEquals(typeof ex0, "string");

	const ex1 = linechart({
		data: [
			[20, 60, 40, 90],
			[80, 40, 70, 30],
		],
		width: 300,
		height: 120,
		colors: ["#ff00ff", "#00ffff"],
		thickness: [4, 6],
		lineType: ["straight", "smooth"],
		imageLabels: [
			{
				href: "/out/test.jpg",
				alt: "Series 1",
				width: 24,
				height: 24,
				topText: "S1",
			},
			{
				href: "/out/test.jpg",
				alt: "Series 2",
				width: 24,
				height: 24,
				topText: "S2",
				bottomText: "End",
			},
		],
		dataLabels: "percentage",
		labelColors: ["#ff00ff", "#00ffff"],
	});
	assertEquals(typeof ex1, "string");

	const ex2 = linechart({
		data: [20, 90, 40, 120, 70],
		thickness: 8,
		lineType: "smooth",
		gradientColors: ["#ff00ff:0%", "#ffff00:40%", "#00ffff:100%"],
		gradientDirection: "left-to-right",
		gradientMode: "individual",
	});
	assertEquals(typeof ex2, "string");

	const ex3 = linechart({
		data: [
			[20, 90, 40, 120],
			[100, 30, 80, 20],
			[50, 60, 110, 75],
		],
		thickness: [4, 6, 8],
		lineType: ["straight", "smooth", "smooth"],
		gradientColors: [
			"oklch(0.7017 0.3225 328.36)",
			"oklch(0.85 0.2 90)",
			"oklch(0.9054 0.15455 194.769)",
		],
		gradientDirection: "45",
		gradientMode: "continuous",
	});
	assertEquals(typeof ex3, "string");

	const ex4 = linechart({
		data: [
			[20, 70, 40, 90],
			[40, 90, 60, 110],
			[60, 110, 80, 130],
		],
		colors: ["#ff6b6b", "#4ecdc4", "#ffe66d"],
		thickness: [4, 8, 12],
		cap: ["round", "butt", "square"],
		fullWidthLine: true,
	});
	assertEquals(typeof ex4, "string");

	const ex5 = linechart({
		data: [-40, 20, -15, 65, 30],
		colors: "#00ffff",
		thickness: 5,
		lineType: "smooth",
		max: 100,
		width: 400,
		height: 160,
		dataLabels: "literal",
	});
	assertEquals(typeof ex5, "string");

	pairsExtras.push(
		[ex0, "Image label at endpoint"],
		[ex1, "Subgrouped image labels + percentage dataLabel"],
		[ex2, "Multi-stop individual gradient (smooth)"],
		[ex3, "Angled OKLCH continuous gradient across 3 series"],
		[ex4, "Line caps (round/butt/square) + thickness + fullWidthLine"],
		[ex5, "Negative values + max + custom dims + literal dataLabel"],
	);
});

afterAll(() => {
	buildGalleryPage("Vanilla Line Chart", pairs);
	buildGalleryPage("Vanilla Line Chart Extras", pairsExtras);
});
