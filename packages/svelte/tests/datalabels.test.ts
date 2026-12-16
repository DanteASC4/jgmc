import { assertStringIncludes } from "@std/assert";
import { renderSvelteChart } from "./_ssr.ts";

const fmt = (value: number, index: number, sum: number) =>
	`#${index}:$${value}/${sum}`;

Deno.test("svelte charts support custom dataLabels formatter", async () => {
	const bar = await renderSvelteChart("BarChart", {
		data: [50, 100],
		dataLabels: fmt,
	});
	assertStringIncludes(bar, ">#0:$50/150</text>");
	assertStringIncludes(bar, ">#1:$100/150</text>");

	const stacked = await renderSvelteChart("BarChartStacked", {
		data: [
			[20, 30],
			[40, 60],
		],
		dataLabels: fmt,
	});
	assertStringIncludes(stacked, ">#0:$50/150</text>");
	assertStringIncludes(stacked, ">#1:$100/150</text>");

	const donut = await renderSvelteChart("DonutChart", {
		data: [30, 70],
		dataLabels: fmt,
	});
	assertStringIncludes(donut, ">#0:$30/100</text>");
	assertStringIncludes(donut, ">#1:$70/100</text>");

	const line = await renderSvelteChart("LineChart", {
		data: [
			[10, 40],
			[20, 30],
		],
		dataLabels: fmt,
	});
	assertStringIncludes(line, ">#0:$40/100</text>");
	assertStringIncludes(line, ">#1:$30/100</text>");

	const pie = await renderSvelteChart("PieChart", {
		data: [30, 70],
		dataLabels: fmt,
	});
	assertStringIncludes(pie, ">#0:$30/100</text>");
	assertStringIncludes(pie, ">#1:$70/100</text>");
});
