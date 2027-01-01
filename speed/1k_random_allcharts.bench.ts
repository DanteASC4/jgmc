import {
	barchart,
	barchartStacked,
	donutchart,
	linechart,
	piechart,
} from "@jgmc/vanilla";
import {
	randomDataArray,
	randomMultiSeriesData,
	randomStackedDataArray,
} from "./helpers.ts";

const COUNT = 1000;

const barDatasets: number[][] = [];
const stackedDatasets: number[][][] = [];
const singleLineDatasets: number[][] = [];
const multiLineDatasets: number[][][] = [];
const pieDatasets: number[][] = [];
const donutDatasets: number[][] = [];

for (let i = 0; i < COUNT; i++) {
	barDatasets.push(randomDataArray());
	stackedDatasets.push(randomStackedDataArray().dataArray);
	singleLineDatasets.push(randomDataArray());
	multiLineDatasets.push(randomMultiSeriesData());
	pieDatasets.push(randomDataArray());
	donutDatasets.push(randomDataArray());
}

Deno.bench({
	name: "1k random bar charts",
	group: "1k-all-charts",
	baseline: true,
	fn() {
		for (const data of barDatasets) {
			barchart({ data });
		}
	},
});

Deno.bench({
	name: "1k random stacked bar charts",
	group: "1k-all-charts",
	fn() {
		for (const data of stackedDatasets) {
			barchartStacked({ data });
		}
	},
});

Deno.bench({
	name: "1k random single line charts (straight)",
	group: "1k-all-charts",
	fn() {
		for (const data of singleLineDatasets) {
			linechart({ data, lineType: "straight" });
		}
	},
});

Deno.bench({
	name: "1k random single line charts (smooth)",
	group: "1k-all-charts",
	fn() {
		for (const data of singleLineDatasets) {
			linechart({ data, lineType: "smooth" });
		}
	},
});

Deno.bench({
	name: "1k random multi-line charts (3 series)",
	group: "1k-all-charts",
	fn() {
		for (const data of multiLineDatasets) {
			linechart({ data });
		}
	},
});

Deno.bench({
	name: "1k random pie charts",
	group: "1k-all-charts",
	fn() {
		for (const data of pieDatasets) {
			piechart({ data });
		}
	},
});

Deno.bench({
	name: "1k random donut charts",
	group: "1k-all-charts",
	fn() {
		for (const data of donutDatasets) {
			donutchart({ data });
		}
	},
});
