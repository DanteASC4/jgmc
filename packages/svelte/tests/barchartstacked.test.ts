import { assertEquals } from "@std/assert";
import { afterAll } from "@std/testing/bdd";
import {
	buildGalleryPage,
	type SaveablePairs,
} from "../../../tests/helpers.ts";
import { renderSvelteChart } from "./_ssr.ts";

const pairs: SaveablePairs = [];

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

afterAll(() => {
	buildGalleryPage("Svelte Bar Chart Stacked", pairs);
});
