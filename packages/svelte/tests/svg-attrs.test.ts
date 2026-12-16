import { assertMatch, assertNotMatch } from "@std/assert";
import { renderSvelteChart } from "./_ssr.ts";

const renderAll = async (attrs?: { id?: string; class?: string }) => [
	[
		"BarChart",
		await renderSvelteChart("BarChart", { data: [50, 100, 30], ...attrs }),
	],
	[
		"BarChartStacked",
		await renderSvelteChart("BarChartStacked", {
			data: [
				[20, 30],
				[40, 60],
			],
			...attrs,
		}),
	],
	[
		"DonutChart",
		await renderSvelteChart("DonutChart", { data: [30, 70], ...attrs }),
	],
	[
		"LineChart",
		await renderSvelteChart("LineChart", { data: [10, 50, 30], ...attrs }),
	],
	[
		"PieChart",
		await renderSvelteChart("PieChart", { data: [30, 70], ...attrs }),
	],
];

Deno.test("svelte charts omit id and keep default class by default", async () => {
	for (const [name, svg] of await renderAll()) {
		const openTag = svg.slice(0, svg.indexOf(">") + 1);
		assertNotMatch(openTag, /\bid=/, `${name} should omit id by default`);
		assertMatch(
			openTag,
			/\bclass="jgmc-svg"/,
			`${name} should include default jgmc-svg class`,
		);
	}
});

Deno.test("svelte charts apply optional id and class on parent svg", async () => {
	for (const [name, svg] of await renderAll({
		id: "sales-chart",
		class: "custom-chart wide",
	})) {
		const openTag = svg.slice(0, svg.indexOf(">") + 1);
		assertMatch(
			openTag,
			/\bid="sales-chart"/,
			`${name} should set id on parent svg`,
		);
		assertMatch(
			openTag,
			/\bclass="jgmc-svg custom-chart wide"/,
			`${name} should append custom class on parent svg`,
		);
	}
});
