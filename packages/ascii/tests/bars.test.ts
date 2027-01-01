import { assertEquals, assertStringIncludes } from "@std/assert";
import { stripAnsiCode } from "@std/fmt/colors";
import { asciiBarchart } from "../src/barchart.ts";
import { createRect } from "../src/creating/barparts.ts";
import {
	colorString,
	fillAreaIn2DArrayWithChar,
	fillAreaIn2DArrayWithGradient,
	joinStyledRow,
	parseAsciiGradientStops,
	resolveAsciiColorToRgb,
	sampleGradientRgb,
	truncateString,
	writeTextIn2DArray,
} from "../src/creating/common.ts";
import {
	asciiAutoBarGap,
	asciiCalcBarCoords,
	asciiCalcBarDataLabelCoords,
	asciiCalcStackedBarCoords,
	asciiCalcStackedSegmentLens,
	checkBounds,
} from "../src/math/bars.ts";

Deno.test("asciiCalcBarCoords returns exact half-open bounds for all placements", () => {
	// 1x1 bar at origin (gap 0, barWidth 1, len 1)
	assertEquals(asciiCalcBarCoords("top", 0, 1, 1, 0, 10, 20), [0, 0, 1, 1]);
	assertEquals(asciiCalcBarCoords("bottom", 0, 1, 1, 0, 10, 20), [0, 9, 1, 10]);
	assertEquals(asciiCalcBarCoords("left", 0, 1, 1, 0, 10, 20), [0, 0, 1, 1]);
	assertEquals(asciiCalcBarCoords("right", 0, 1, 1, 0, 10, 20), [19, 0, 20, 1]);

	// Full-span bar with gap and barWidth > 1
	assertEquals(asciiCalcBarCoords("top", 3, 2, 5, 1, 10, 20), [8, 0, 10, 5]);
	assertEquals(
		asciiCalcBarCoords("bottom", 3, 2, 5, 1, 10, 20),
		[8, 5, 10, 10],
	);
	assertEquals(asciiCalcBarCoords("left", 2, 2, 6, 1, 10, 20), [0, 6, 6, 8]);
	assertEquals(asciiCalcBarCoords("right", 2, 2, 6, 1, 10, 20), [14, 6, 20, 8]);
});

Deno.test("asciiAutoBarGap floors to prevent overflow and respects gap: 0", () => {
	assertEquals(asciiAutoBarGap(14, 4), 3);
	assertEquals(asciiAutoBarGap(15, 4), 3);
	assertEquals(asciiAutoBarGap(14, 4, 0), 0);
	assertEquals(asciiAutoBarGap(14, 4, 2), 2);
	assertEquals(asciiAutoBarGap(14, 4, 10), 3);
	assertEquals(asciiAutoBarGap(0, 4, 2), 0);
	assertEquals(asciiAutoBarGap(-5, 4, 2), 0);
});

Deno.test("asciiCalcBarDataLabelCoords centers labels past each bar tip", () => {
	// Bar at x=40..43 (width 3), y=0..5 (top) -> center x=41, row below tip y=5
	assertEquals(
		asciiCalcBarDataLabelCoords("top", true, [40, 0], [43, 5]),
		[41, 5],
	);
	// Bar at x=40..43 (width 3), y=5..10 (bottom) -> center x=41, row above tip y=4
	assertEquals(
		asciiCalcBarDataLabelCoords("bottom", true, [40, 5], [43, 10]),
		[41, 4],
	);
	// Bar at x=0..6, y=4..7 (left, height 3) -> col right of tip x=6, center y=5
	assertEquals(
		asciiCalcBarDataLabelCoords("left", false, [0, 4], [6, 7]),
		[6, 5],
	);
	// Bar at x=14..20, y=4..7 (right, height 3) -> col left of tip x=13, center y=5
	assertEquals(
		asciiCalcBarDataLabelCoords("right", false, [14, 4], [20, 7]),
		[13, 5],
	);
});

Deno.test("fillAreaIn2DArrayWithChar fills half-open region in place and clamps bounds", () => {
	const canvas = createRect(4, 5, ".");
	fillAreaIn2DArrayWithChar(canvas, [1, 1], [3, 4], "#");
	assertEquals(
		canvas.map((r) => r.join("")),
		[".....", ".##..", ".##..", ".##.."],
	);

	// Out-of-bounds coordinates should clamp without throwing
	fillAreaIn2DArrayWithChar(canvas, [-2, -2], [1, 1], "X");
	fillAreaIn2DArrayWithChar(canvas, [4, 3], [9, 9], "Y");
	assertEquals(
		canvas.map((r) => r.join("")),
		["X....", ".##..", ".##..", ".##.Y"],
	);
});

Deno.test("checkBounds matches half-open bar bounds", () => {
	const bars: [number, number, number, number][] = [[2, 3, 4, 6]];
	assertEquals(checkBounds(2, 3, bars), true);
	assertEquals(checkBounds(3, 5, bars), true);
	assertEquals(checkBounds(4, 3, bars), false);
	assertEquals(checkBounds(2, 6, bars), false);
});

Deno.test("createRect preserves surrogate-pair characters without splitting", () => {
	const rect = createRect(2, 3, "🟩");
	assertEquals(rect.length, 2);
	assertEquals(rect[0], ["🟩", "🟩", "🟩"]);
	assertEquals(rect[1], ["🟩", "🟩", "🟩"]);
});

Deno.test("writeTextIn2DArray aligns left, center, right and clamps bounds", () => {
	const canvas = createRect(3, 10, ".");
	writeTextIn2DArray(canvas, "50", [0, 0], "left");
	writeTextIn2DArray(canvas, "100", [4, 1], "center");
	writeTextIn2DArray(canvas, "30", [9, 2], "right");
	assertEquals(
		canvas.map((r) => r.join("")),
		["50........", "...100....", "........30"],
	);

	// Out-of-bounds rows and clipped columns should not throw
	writeTextIn2DArray(canvas, "oops", [0, -1], "left");
	writeTextIn2DArray(canvas, "oops", [0, 5], "left");
	writeTextIn2DArray(canvas, "ABCD", [8, 0], "left");
	assertEquals(canvas[0].join(""), "50......AB");
	assertEquals(truncateString("100", 0), "");
});

Deno.test("bars and data labels compose cleanly for all 4 placements", () => {
	// bottom: 100% bar (height 4 in 5x10 canvas) leaves row 0 for its label
	const bottom = createRect(5, 10, ".");
	const [bx1, by1, bx2, by2] = asciiCalcBarCoords("bottom", 2, 2, 4, 0, 5, 10);
	fillAreaIn2DArrayWithChar(bottom, [bx1, by1], [bx2, by2], "#");
	writeTextIn2DArray(
		bottom,
		"100",
		asciiCalcBarDataLabelCoords("bottom", true, [bx1, by1], [bx2, by2]),
		"center",
	);
	assertEquals(bottom[0].join(""), ".100......");
	assertEquals(bottom[1].join(""), "..##......");

	// top: bar height 3 in 5x10 canvas places label at row 3
	const top = createRect(5, 10, ".");
	const [tx1, ty1, tx2, ty2] = asciiCalcBarCoords("top", 2, 2, 3, 0, 5, 10);
	fillAreaIn2DArrayWithChar(top, [tx1, ty1], [tx2, ty2], "#");
	writeTextIn2DArray(
		top,
		"50",
		asciiCalcBarDataLabelCoords("top", true, [tx1, ty1], [tx2, ty2]),
		"center",
	);
	assertEquals(top[2].join(""), "..##......");
	assertEquals(top[3].join(""), "..50......");

	// left: bar length 4 places label left-aligned at col 4
	const left = createRect(5, 10, ".");
	const [lx1, ly1, lx2, ly2] = asciiCalcBarCoords("left", 1, 1, 4, 0, 5, 10);
	fillAreaIn2DArrayWithChar(left, [lx1, ly1], [lx2, ly2], "#");
	writeTextIn2DArray(
		left,
		"50",
		asciiCalcBarDataLabelCoords("left", false, [lx1, ly1], [lx2, ly2]),
		"left",
	);
	assertEquals(left[1].join(""), "####50....");

	// right: bar length 4 (cols 6..10) places label right-aligned at cols 4..5
	const right = createRect(5, 10, ".");
	const [rx1, ry1, rx2, ry2] = asciiCalcBarCoords("right", 1, 1, 4, 0, 5, 10);
	fillAreaIn2DArrayWithChar(right, [rx1, ry1], [rx2, ry2], "#");
	writeTextIn2DArray(
		right,
		"50",
		asciiCalcBarDataLabelCoords("right", false, [rx1, ry1], [rx2, ry2]),
		"right",
	);
	assertEquals(right[1].join(""), "....50####");
});

Deno.test("asciiBarchart handles empty, zero, and overcrowded datasets safely", () => {
	assertEquals(asciiBarchart({ data: [] }), "");
	assertEquals(
		typeof asciiBarchart({
			data: [0, 0, 0],
			height: 10,
			width: 20,
			dataLabels: "literal",
		}),
		"string",
	);
	assertEquals(
		typeof asciiBarchart({
			data: [0, 50, 100],
			height: 10,
			width: 20,
			dataLabels: "literal",
		}),
		"string",
	);
	assertEquals(
		typeof asciiBarchart({
			data: new Array(25).fill(10),
			height: 10,
			width: 20,
			dataLabels: (v) => `${v}`,
		}),
		"string",
	);
});

Deno.test("RGB color resolution and gradient sampling interpolate accurately", () => {
	assertEquals(resolveAsciiColorToRgb("#f0f"), { r: 255, g: 0, b: 255 });
	assertEquals(resolveAsciiColorToRgb("#0080ff"), { r: 0, g: 128, b: 255 });
	assertEquals(resolveAsciiColorToRgb({ r: 300, g: -5, b: 12.6 }), {
		r: 255,
		g: 0,
		b: 13,
	});

	const stops = parseAsciiGradientStops(["#000000:0%", "#ffffff:100%"]);
	assertEquals(sampleGradientRgb(stops, 0), { r: 0, g: 0, b: 0 });
	assertEquals(sampleGradientRgb(stops, 0.5), { r: 128, g: 128, b: 128 });
	assertEquals(sampleGradientRgb(stops, 1), { r: 255, g: 255, b: 255 });

	const canvas = createRect(3, 3, ".");
	fillAreaIn2DArrayWithGradient(
		canvas,
		[0, 0],
		[3, 3],
		"█",
		stops,
		"top-to-bottom",
		"individual",
	);
	assertStringIncludes(canvas[0][0], "\x1b[38;2;0;0;0m");
	assertStringIncludes(canvas[1][0], "\x1b[38;2;128;128;128m");
	assertStringIncludes(canvas[2][0], "\x1b[38;2;255;255;255m");
	assertEquals(
		canvas.map((r) => stripAnsiCode(r.join(""))),
		["███", "███", "███"],
	);
});

Deno.test("joinStyledRow coalesces adjacent identical ANSI codes and text gradients interpolate across chars", () => {
	// Same foreground color stays open across spaces (single open + close)
	const sameAcrossSpaces = joinStyledRow([
		colorString("█", "cyan"),
		" ",
		colorString("█", "cyan"),
	]);
	assertEquals(sameAcrossSpaces, colorString("█ █", "cyan"));

	// Consecutive foreground colors switch directly without redundant \x1b[39m,
	// while non-space unstyled chars still reset before rendering
	const mixed = joinStyledRow([
		colorString("█", "cyan"),
		colorString("█", "cyan"),
		" ",
		colorString("█", "magenta"),
		colorString("█", "magenta"),
		"!",
	]);
	assertEquals(stripAnsiCode(mixed), "██ ██!");
	assertEquals(mixed, "\x1b[36m██ \x1b[35m██\x1b[39m!");

	// Single-line text with vertical gradientDirection still interpolates across characters
	const labelCanvas = createRect(1, 5, " ");
	const stops = parseAsciiGradientStops(["#ff0000:0%", "#0000ff:100%"]);
	writeTextIn2DArray(labelCanvas, "ABC", [2, 0], "center", {
		gradientStops: stops,
		gradientDirection: "bottom-to-top",
		gradientMode: "individual",
	});
	assertStringIncludes(labelCanvas[0][1], "\x1b[38;2;0;0;255mA");
	assertStringIncludes(labelCanvas[0][3], "\x1b[38;2;255;0;0mC");
});

Deno.test("asciiCalcStackedSegmentLens allocates cells proportionally without drift", () => {
	assertEquals(asciiCalcStackedSegmentLens([], 0, 10), []);
	assertEquals(asciiCalcStackedSegmentLens([10, 20], 30, 0), [0, 0]);
	assertEquals(asciiCalcStackedSegmentLens([30, 30, 40], 100, 10), [3, 3, 4]);
	assertEquals(asciiCalcStackedSegmentLens([1, 1, 1], 3, 10), [3, 4, 3]);
	assertEquals(
		asciiCalcStackedSegmentLens([0, 50, -10, 50], 100, 8),
		[0, 4, 0, 4],
	);
});

Deno.test("asciiCalcStackedBarCoords stacks segments outward from axis for all placements", () => {
	// bottom: seg0 at y=7..10, seg1 at y=4..7
	assertEquals(asciiCalcStackedBarCoords("bottom", 2, 3, [3, 3], 0, 10, 20), [
		[2, 7, 5, 10],
		[2, 4, 5, 7],
	]);
	// top: seg0 at y=0..3, seg1 at y=3..6
	assertEquals(asciiCalcStackedBarCoords("top", 2, 3, [3, 3], 0, 10, 20), [
		[2, 0, 5, 3],
		[2, 3, 5, 6],
	]);
	// left: seg0 at x=0..4, seg1 at x=4..9
	assertEquals(asciiCalcStackedBarCoords("left", 1, 2, [4, 5], 0, 10, 20), [
		[0, 1, 4, 3],
		[4, 1, 9, 3],
	]);
	// right: seg0 at x=16..20, seg1 at x=11..16
	assertEquals(asciiCalcStackedBarCoords("right", 1, 2, [4, 5], 0, 10, 20), [
		[16, 1, 20, 3],
		[11, 1, 16, 3],
	]);
});
