import { assertEquals } from "@std/assert";
import { afterAll } from "@std/testing/bdd";
import {
	buildGalleryPage,
	type SaveablePairs,
} from "../../../tests/helpers.ts";
import { renderSvelteChart } from "./_ssr.ts";

const pairs: SaveablePairs = [];

Deno.test(async function linechartTests() {
	const tlc0 = await renderSvelteChart("LineChart", {
		data: [50, 100, 30],
	});
	assertEquals(typeof tlc0, "string");

	const tlc1 = await renderSvelteChart("LineChart", {
		data: [10, 20, 10, 20, 10, 20, 50, 100],
		fullWidthLine: true,
	});
	assertEquals(typeof tlc1, "string");

	const tlc2 = await renderSvelteChart("LineChart", {
		data: [50, 100, 30],
		colors: "red",
		thickness: 5,
		labels: ["50", "100", "30"],
	});
	assertEquals(typeof tlc2, "string");

	const tlc3 = await renderSvelteChart("LineChart", {
		data: [50, 100, 30],
		colors: "red",
		thickness: 5,
		lineType: "smooth",
		dataLabels: "literal",
	});
	assertEquals(typeof tlc3, "string");

	const tlc4 = await renderSvelteChart("LineChart", {
		data: [50, 100, 30],
		thickness: 10,
		lineType: "smooth",
		gradientColors: ["#ff00ff", "#00ffff"],
		gradientDirection: "top-to-bottom",
	});
	assertEquals(typeof tlc4, "string");

	const tlc5 = await renderSvelteChart("LineChart", {
		data: [
			[50, 100, 30],
			[3, 15, 110],
		],
		thickness: [3, 8],
		lineType: ["straight", "smooth"],
		colors: ["#00ffff", "#ff00ff"],
	});
	assertEquals(typeof tlc5, "string");

	const tlc6 = await renderSvelteChart("LineChart", {
		data: [
			[50, 100, 30],
			[3, 15, 110],
		],
		thickness: [4, 8],
		lineType: "smooth",
		gradientColors: ["#ff00ff", "#00ffff"],
		gradientDirection: "left-to-right",
		gradientMode: "continuous",
	});
	assertEquals(typeof tlc6, "string");

	pairs.push(
		[tlc0, "Only data"],
		[tlc1, "Full-width line"],
		[tlc2, "Colored + thicker + labels"],
		[tlc3, "Smooth + literal data label"],
		[tlc4, "Smooth + individual gradient"],
		[tlc5, "Multi-line (straight + smooth)"],
		[tlc6, "Multi-line + continuous gradient"],
	);
});

afterAll(() => {
	buildGalleryPage("Svelte Line Chart", pairs);
});
