import { barchartStacked } from "@jgmc/vanilla";
import { randomStackedDataArray } from "./helpers.ts";

const BAR_COUNTS = [3, 5, 10, 20, 50, 100] as const;
const SEGMENTS_PER_BAR = 4;
const SAMPLES = 10;
const vMin = 10;
const vMax = 250;

const datasetsBySize = new Map<number, number[][][]>(
	BAR_COUNTS.map((bars) => [
		bars,
		Array.from(
			{ length: SAMPLES },
			() =>
				randomStackedDataArray(
					bars,
					SEGMENTS_PER_BAR,
					SEGMENTS_PER_BAR,
					vMin,
					vMax,
				).dataArray,
		),
	]),
);

for (const bars of BAR_COUNTS) {
	const datasets = datasetsBySize.get(bars) ?? [];
	Deno.bench({
		name: `barchartStacked x${SAMPLES} (bars=${bars}, segs=${SEGMENTS_PER_BAR})`,
		group: "barchartstacked-scaling",
		baseline: bars === BAR_COUNTS[0],
		fn() {
			for (const data of datasets) {
				barchartStacked({ data });
			}
		},
	});
}
