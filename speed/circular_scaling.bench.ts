import { donutchart, piechart } from "@jgmc/vanilla";
import { randomDataArray } from "./helpers.ts";

const SIZES = [3, 5, 10, 20, 50, 100] as const;
const SAMPLES = 10;
const vMin = 10;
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
		name: `piechart x${SAMPLES} (slices=${size})`,
		group: "piechart-scaling",
		baseline: size === SIZES[0],
		fn() {
			for (const data of datasets) {
				piechart({ data });
			}
		},
	});
}

for (const size of SIZES) {
	const datasets = datasetsBySize.get(size) ?? [];
	Deno.bench({
		name: `donutchart x${SAMPLES} (slices=${size})`,
		group: "donutchart-scaling",
		baseline: size === SIZES[0],
		fn() {
			for (const data of datasets) {
				donutchart({ data });
			}
		},
	});
}
