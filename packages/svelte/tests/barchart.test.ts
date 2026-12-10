import { assertEquals } from "@std/assert";
import { afterAll } from "@std/testing/bdd";
import {
	buildGalleryPage,
	type SaveablePairs,
} from "../../../tests/helpers.ts";
import { renderSvelteChart } from "./_ssr.ts";

const pairs: SaveablePairs = [];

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

afterAll(() => {
	buildGalleryPage("Svelte Bar Chart", pairs);
});
