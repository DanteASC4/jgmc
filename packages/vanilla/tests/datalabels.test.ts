import { assertStringIncludes } from "@std/assert";
import { barchart } from "../src/barchart.ts";
import { barchartStacked } from "../src/barchartstacked.ts";
import { donutchart } from "../src/donutchart.ts";
import { linechart } from "../src/linechart.ts";
import { piechart } from "../src/piechart.ts";

const fmt = (value: number, index: number, sum: number) =>
	`#${index}:$v=${value}/${sum}`;

Deno.test("vanilla charts support custom dataLabels formatter", () => {
	const bar = barchart({ data: [50, 100], dataLabels: fmt });
	assertStringIncludes(bar, ">#0:$v=50/150</text>");
	assertStringIncludes(bar, ">#1:$v=100/150</text>");

	const stacked = barchartStacked({
		data: [
			[20, 30],
			[40, 60],
		],
		dataLabels: fmt,
	});
	assertStringIncludes(stacked, ">#0:$v=50/150</text>");
	assertStringIncludes(stacked, ">#1:$v=100/150</text>");

	const donut = donutchart({ data: [30, 70], dataLabels: fmt });
	assertStringIncludes(donut, ">#0:$v=30/100</text>");
	assertStringIncludes(donut, ">#1:$v=70/100</text>");

	const line = linechart({
		data: [
			[10, 40],
			[20, 30],
		],
		dataLabels: fmt,
	});
	assertStringIncludes(line, ">#0:$v=40/100</text>");
	assertStringIncludes(line, ">#1:$v=30/100</text>");

	const pie = piechart({ data: [30, 70], dataLabels: fmt });
	assertStringIncludes(pie, ">#0:$v=30/100</text>");
	assertStringIncludes(pie, ">#1:$v=70/100</text>");
});

Deno.test("vanilla dataLabels formatter output is HTML-escaped", () => {
	const bar = barchart({
		data: [10],
		dataLabels: (v) => `<${v} & up>`,
	});
	assertStringIncludes(bar, ">&lt;10 &amp; up&gt;</text>");
});
