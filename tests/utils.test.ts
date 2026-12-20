import { assertEquals } from "@std/assert";
import {
	autoMaxStacked,
	stackedToSummed,
} from "../packages/core/src/utils/general-operations.ts";

Deno.test(function stackedArrToNumericalArr() {
	const testA1 = [
		[1, 2, 3],
		[3, 2, 1],
		[1, 2, 3],
	];
	const toNum1 = stackedToSummed(testA1);
	assertEquals(toNum1, [6, 6, 6]);
});

Deno.test(function autoMaxStackedTest() {
	const t = [
		[1, 2, 3],
		[4, 5, 6],
		[7, 8, 9],
	];
	const autoMax = autoMaxStacked(t);
	assertEquals(autoMax, 20);
});
