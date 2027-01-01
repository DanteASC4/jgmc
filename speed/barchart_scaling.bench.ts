import { barchart } from "@jgmc/vanilla";
import { randomDataArray } from "./helpers.ts";

const SIZES = [3, 5, 10, 20, 50, 100, 500] as const;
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
		name: `barchart x${SAMPLES} (size=${size})`,
		group: "barchart-scaling",
		baseline: size === SIZES[0],
		fn() {
			for (const data of datasets) {
				barchart({ data });
			}
		},
	});
}
