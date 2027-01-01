import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import { stripAnsiCode } from "@std/fmt/colors";
import { asciiLinechart } from "../src/linechart.ts";

Deno.test("asciiLinechart renders braille single and multi-series with axes, xLabels, and endpoint labels", () => {
	const chart = asciiLinechart({
		data: [
			[10, 40, 35, 80, 65, 90],
			[60, 45, 70, 50, 30, 40],
		],
		width: 32,
		height: 9,
		colors: ["cyan", "magenta"],
		labels: ["CPU", "MEM"],
		dataLabels: "literal",
		xLabels: ["Jan", "Mar", "Jun"],
		title: "System Load",
	});

	const plain = stripAnsiCode(chart);
	const lines = plain.split("\n");
	assertStringIncludes(lines[0], "System Load");
	assertStringIncludes(lines[1], "90 ┤");
	assertStringIncludes(lines[5], "45 ┤");
	assertStringIncludes(lines[9], "0 ┤");
	assertStringIncludes(lines[10], "└────────────────────────────────");
	assertStringIncludes(lines[11], "Jan");
	assertStringIncludes(lines[11], "Mar");
	assertStringIncludes(lines[11], "Jun");
	assertStringIncludes(plain, "CPU 90");
	assertStringIncludes(plain, "MEM 40");

	// Contains Unicode Braille characters in U+2801..U+28FF
	assert(/[\u2801-\u28ff]/.test(plain));
});

Deno.test("asciiLinechart renders box-drawing style with corners and area fill", () => {
	const chart = asciiLinechart({
		data: [10, 90, 20, 80],
		style: "box",
		width: 24,
		height: 8,
		area: true,
		fillColors: "gray",
		colors: "green",
		title: "Box Style",
	});

	const plain = stripAnsiCode(chart);
	assertStringIncludes(plain, "Box Style");
	assert(/[─│╭╮╰╯]/.test(plain));
	assertStringIncludes(plain, "░");
});

Deno.test("asciiLinechart supports RGB gradients on lines and area fills plus negative values", () => {
	const chart = asciiLinechart({
		data: [-40, -10, 25, 60, 30, -20],
		width: 30,
		height: 9,
		gradientColors: ["#ff00ff", "#00ffff"],
		gradientDirection: "left-to-right",
		areaGradientColors: ["#00ffff", "#002244"],
		areaGradientDirection: "top-to-bottom",
		dataLabels: (v) => `${v}°`,
		axisColor: "gray",
		title: "Temp Delta",
		titleAlign: "left",
	});

	const plain = stripAnsiCode(chart);
	const lines = plain.split("\n");
	assertEquals(lines[0].indexOf("Temp Delta"), 0);
	assertStringIncludes(chart, "\x1b[38;2;");
	assertStringIncludes(plain, "-40 ┤");
	assertStringIncludes(plain, "-20°");
});

Deno.test("asciiLinechart avoids endpoint label collisions and handles edge cases", () => {
	// Two series ending at the exact same value should land on distinct rows
	const colliding = stripAnsiCode(
		asciiLinechart({
			data: [
				[10, 50],
				[90, 50],
			],
			width: 20,
			height: 7,
			labels: ["A", "B"],
		}),
	);
	const rows = colliding.split("\n");
	const rowA = rows.findIndex((r) => r.endsWith(" A"));
	const rowB = rows.findIndex((r) => r.endsWith(" B"));
	assert(rowA !== -1 && rowB !== -1);
	assert(rowA !== rowB, "colliding endpoint labels should be separated");

	// Empty, single-point, and flat series
	assertEquals(asciiLinechart({ data: [] }), "");
	assertEquals(asciiLinechart({ data: [[]] }), "");
	assertEquals(
		typeof asciiLinechart({ data: [42], width: 12, height: 5 }),
		"string",
	);
	assertEquals(
		typeof asciiLinechart({ data: [0, 0, 0], width: 12, height: 5 }),
		"string",
	);
});

Deno.test("asciiLinechart supports intensity, titleIntensity, and titleUnderline", () => {
	const chart = asciiLinechart({
		data: [10, 50, 30, 80],
		width: 20,
		height: 6,
		intensity: "bold",
		title: "Bold Line",
		titleIntensity: "dim",
		titleUnderline: "double",
	});
	const lines = chart.split("\n");
	assertStringIncludes(lines[0], "\x1b[2m\x1b[21mBold Line\x1b[24m\x1b[22m");
	for (const line of lines.slice(1)) {
		assert(line.startsWith("\x1b[1m") && line.endsWith("\x1b[22m"));
	}
});
