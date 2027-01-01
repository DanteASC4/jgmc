import { linechart } from "@jgmc/vanilla";
import { randomDataArray, randomMultiSeriesData } from "./helpers.ts";

const SIZES = [3, 5, 10, 20, 50, 100, 500] as const;
const SERIES_COUNTS = [1, 3, 5, 10] as const;
const MULTI_SERIES_POINTS = 50;
const SAMPLES = 10;
const vMin = 0;
const vMax = 1000;

const datasetsBySize = new Map<number, number[][]>(
	SIZES.map((size) => [
		size,
		Array.from({ length: SAMPLES }, () =>
			randomDataArray(size, size, vMin, vMax),
		),
	]),
);

for (const size of SIZES) {
	const datasets = datasetsBySize.get(size) ?? [];
	Deno.bench({
		name: `linechart straight x${SAMPLES} (points=${size})`,
		group: "linechart-straight-scaling",
		baseline: size === SIZES[0],
		fn() {
			for (const data of datasets) {
				linechart({ data, lineType: "straight" });
			}
		},
	});
}

for (const size of SIZES) {
	const datasets = datasetsBySize.get(size) ?? [];
	Deno.bench({
		name: `linechart smooth x${SAMPLES} (points=${size})`,
		group: "linechart-smooth-scaling",
		baseline: size === SIZES[0],
		fn() {
			for (const data of datasets) {
				linechart({ data, lineType: "smooth" });
			}
		},
	});
}

const multiDatasetsBySeries = new Map<number, number[][][]>(
	SERIES_COUNTS.map((series) => [
		series,
		Array.from({ length: SAMPLES }, () =>
			randomMultiSeriesData(
				series,
				MULTI_SERIES_POINTS,
				MULTI_SERIES_POINTS,
				vMin,
				vMax,
			),
		),
	]),
);

for (const series of SERIES_COUNTS) {
	const datasets = multiDatasetsBySeries.get(series) ?? [];
	Deno.bench({
		name: `linechart multi x${SAMPLES} (series=${series}, points=${MULTI_SERIES_POINTS})`,
		group: "linechart-multi-series",
		baseline: series === SERIES_COUNTS[0],
		fn() {
			for (const data of datasets) {
				linechart({ data });
			}
		},
	});
}
