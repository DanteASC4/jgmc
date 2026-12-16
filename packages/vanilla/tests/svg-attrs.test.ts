import { assertEquals, assertMatch, assertNotMatch } from "@std/assert";
import { barchart } from "../src/barchart.ts";
import { barchartStacked } from "../src/barchartstacked.ts";
import { donutchart } from "../src/donutchart.ts";
import { linechart } from "../src/linechart.ts";
import { piechart } from "../src/piechart.ts";

const renderAll = (attrs?: { id?: string; class?: string }) => [
	["barchart", barchart({ data: [50, 100, 30], ...attrs })],
	[
		"barchartStacked",
		barchartStacked({
			data: [
				[20, 30],
				[40, 60],
			],
			...attrs,
		}),
	],
	["donutchart", donutchart({ data: [30, 70], ...attrs })],
	["linechart", linechart({ data: [10, 50, 30], ...attrs })],
	["piechart", piechart({ data: [30, 70], ...attrs })],
];

Deno.test("vanilla charts omit id and keep default class by default", () => {
	for (const [name, svg] of renderAll()) {
		const openTag = svg.slice(0, svg.indexOf(">") + 1);
		assertNotMatch(openTag, /\bid=/, `${name} should omit id by default`);
		assertMatch(
			openTag,
			/\bclass="jgmc-svg"/,
			`${name} should include default jgmc-svg class`,
		);
	}
});

Deno.test("vanilla charts apply optional id and class on parent svg", () => {
	for (const [name, svg] of renderAll({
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

Deno.test("vanilla charts escape special characters in id and class", () => {
	const svg = barchart({
		data: [10, 20],
		id: 'chart"1',
		class: "a&b <c>",
	});
	const openTag = svg.slice(0, svg.indexOf(">") + 1);
	assertMatch(openTag, /\bid="chart&quot;1"/);
	assertMatch(openTag, /\bclass="jgmc-svg a&amp;b &lt;c&gt;"/);
	assertEquals(openTag.startsWith("<svg "), true);
});
