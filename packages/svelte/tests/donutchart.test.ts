import { assertEquals } from "@std/assert";
import { afterAll } from "@std/testing/bdd";
import {
	buildGalleryPage,
	type SaveablePairs,
} from "../../../tests/helpers.ts";
import { renderSvelteChart } from "./_ssr.ts";

const pairs: SaveablePairs = [];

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

afterAll(() => {
	buildGalleryPage("Svelte Donut Chart", pairs);
});
