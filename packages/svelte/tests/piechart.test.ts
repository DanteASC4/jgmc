import { assertEquals } from "@std/assert";
import { afterAll } from "@std/testing/bdd";
import {
	buildGalleryPage,
	type SaveablePairs,
} from "../../../tests/helpers.ts";
import { renderSvelteChart } from "./_ssr.ts";

const pairs: SaveablePairs = [];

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

afterAll(() => {
	buildGalleryPage("Svelte Pie Chart", pairs);
});
