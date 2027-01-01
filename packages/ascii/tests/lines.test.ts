import { assertEquals } from "@std/assert";
import {
	assignNonOverlappingRows,
	bresenhamLine,
	mapValueToY,
	normalizeLineSeries,
	resolveLineBounds,
	sampleSeriesRows,
} from "../src/math/lines.ts";

Deno.test("normalizeLineSeries wraps 1D input and preserves 2D input", () => {
	assertEquals(normalizeLineSeries([]), []);
	assertEquals(normalizeLineSeries([1, 2, 3]), [[1, 2, 3]]);
	assertEquals(
		normalizeLineSeries([
			[1, 2],
			[3, 4],
		]),
		[
			[1, 2],
			[3, 4],
		],
	);
});

Deno.test("resolveLineBounds handles positive, negative, all-zero, and explicit overrides", () => {
	assertEquals(resolveLineBounds([[10, 50, 95]]), { min: 0, max: 100 });
	assertEquals(resolveLineBounds([[-35, 10, 92]]), { min: -40, max: 100 });
	assertEquals(resolveLineBounds([[-20, 10, 40]]), { min: -20, max: 40 });
	assertEquals(resolveLineBounds([[1, 3, 5]]), { min: 0, max: 5 });
	assertEquals(resolveLineBounds([[0, 0, 0]]), { min: 0, max: 0 });
	assertEquals(resolveLineBounds([[10, 20]], 5, 25), { min: 5, max: 25 });
	assertEquals(resolveLineBounds([[10, 20]], 30, 10), { min: 10, max: 30 });
});

Deno.test("mapValueToY maps min to bottom, max to top, and handles zero range", () => {
	assertEquals(mapValueToY(100, 0, 100, 10), 0);
	assertEquals(mapValueToY(50, 0, 100, 10), 5);
	assertEquals(mapValueToY(0, 0, 100, 10), 10);
	assertEquals(mapValueToY(5, 5, 5, 10), 5);
});

Deno.test("bresenhamLine traces horizontal, vertical, and diagonal segments inclusively", () => {
	assertEquals(bresenhamLine(0, 0, 3, 0), [
		[0, 0],
		[1, 0],
		[2, 0],
		[3, 0],
	]);
	assertEquals(bresenhamLine(2, 0, 2, 2), [
		[2, 0],
		[2, 1],
		[2, 2],
	]);
	assertEquals(bresenhamLine(0, 0, 3, 3), [
		[0, 0],
		[1, 1],
		[2, 2],
		[3, 3],
	]);
});

Deno.test("sampleSeriesRows interpolates values across columns", () => {
	assertEquals(sampleSeriesRows([0, 100], 5, 5, 0, 100), [4, 3, 2, 1, 0]);
	assertEquals(sampleSeriesRows([50], 4, 5, 0, 100), [2, 2, 2, 2]);
});

Deno.test("assignNonOverlappingRows resolves colliding endpoint rows cleanly", () => {
	assertEquals(assignNonOverlappingRows([2, 2, 2], 6), [2, 3, 1]);
	assertEquals(assignNonOverlappingRows([0, 0], 4), [0, 1]);
	assertEquals(assignNonOverlappingRows([3, 3], 4), [3, 2]);
});
