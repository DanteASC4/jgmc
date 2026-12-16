import { assertMatch, assertNotMatch } from "@std/assert";
import { renderToStaticMarkup } from "react-dom/server";
import { BarChart } from "../src/BarChart.tsx";
import { BarChartStacked } from "../src/BarChartStacked.tsx";
import { DonutChart } from "../src/DonutChart.tsx";
import { LineChart } from "../src/LineChart.tsx";
import { PieChart } from "../src/PieChart.tsx";

const renderAll = (attrs?: { id?: string; className?: string }) => [
	[
		"BarChart",
		renderToStaticMarkup(<BarChart data={[50, 100, 30]} {...attrs} />),
	],
	[
		"BarChartStacked",
		renderToStaticMarkup(
			<BarChartStacked
				data={[
					[20, 30],
					[40, 60],
				]}
				{...attrs}
			/>,
		),
	],
	[
		"DonutChart",
		renderToStaticMarkup(<DonutChart data={[30, 70]} {...attrs} />),
	],
	[
		"LineChart",
		renderToStaticMarkup(<LineChart data={[10, 50, 30]} {...attrs} />),
	],
	["PieChart", renderToStaticMarkup(<PieChart data={[30, 70]} {...attrs} />)],
];

Deno.test("react charts omit id and keep default class by default", () => {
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

Deno.test("react charts apply optional id and className on parent svg", () => {
	for (const [name, svg] of renderAll({
		id: "sales-chart",
		className: "custom-chart wide",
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
			`${name} should append custom className on parent svg`,
		);
	}
});
