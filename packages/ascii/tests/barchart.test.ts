import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import { stripAnsiCode } from "@std/fmt/colors";
import { asciiBarchart } from "../src/barchart.ts";

Deno.test("asciiBarchart renders all four placements with aligned axes, labels, and dataLabels", () => {
	const bottom = asciiBarchart({
		data: [50, 100, 30],
		height: 10,
		width: 20,
		barWidth: 3,
		placement: "bottom",
		colors: ["cyan", "magenta", "yellow"],
		dataLabels: "literal",
		labels: ["Q1", "Q2", "Q3"],
		title: "Bottom",
	});
	const top = asciiBarchart({
		data: [50, 100, 30],
		height: 10,
		width: 20,
		barWidth: 3,
		placement: "top",
		colors: ["cyan", "magenta", "yellow"],
		dataLabels: "literal",
		labels: ["Q1", "Q2", "Q3"],
		title: "Top",
	});
	const left = asciiBarchart({
		data: [50, 100, 30],
		height: 12,
		width: 24,
		barWidth: 2,
		gap: 1,
		placement: "left",
		colors: ["cyan", "magenta", "yellow"],
		dataLabels: "literal",
		labels: ["Q1", "Q2", "Q3"],
		title: "Left",
	});
	const right = asciiBarchart({
		data: [50, 100, 30],
		height: 12,
		width: 24,
		barWidth: 2,
		gap: 1,
		placement: "right",
		colors: ["cyan", "magenta", "yellow"],
		dataLabels: "literal",
		labels: ["Q1", "Q2", "Q3"],
		title: "Right",
	});

	// Bottom layout checks
	const bottomPlain = stripAnsiCode(bottom).split("\n");
	assertStringIncludes(bottomPlain[0], "Bottom");
	assertEquals(bottomPlain[1], "100");
	assert(bottomPlain[2].startsWith("▕"));
	assert(bottomPlain[bottomPlain.length - 2].startsWith("0▔"));
	assertStringIncludes(bottomPlain[bottomPlain.length - 1], "Q1");
	assertStringIncludes(bottomPlain[bottomPlain.length - 1], "Q2");
	assertStringIncludes(bottomPlain[bottomPlain.length - 1], "Q3");
	assertStringIncludes(stripAnsiCode(bottom), "50");
	assertStringIncludes(stripAnsiCode(bottom), "100");
	assertStringIncludes(stripAnsiCode(bottom), "30");

	// Top layout checks
	const topPlain = stripAnsiCode(top).split("\n");
	assertStringIncludes(topPlain[0], "Top");
	assertStringIncludes(topPlain[1], "Q1");
	assert(topPlain[2].startsWith("0▁"));
	assert(!topPlain[2].endsWith("100"), "top axis should not duplicate autoMax");
	assertEquals(topPlain[topPlain.length - 1], "100");

	// Left layout checks: "0" aligns directly above "▕"
	const leftPlain = stripAnsiCode(left).split("\n");
	const leftAxisCol = leftPlain[1].indexOf("0");
	assertEquals(leftPlain[2].indexOf("▕"), leftAxisCol);
	assertStringIncludes(leftPlain[1], "100");
	assertStringIncludes(stripAnsiCode(left), "Q1");
	assertStringIncludes(stripAnsiCode(left), "50");

	// Right layout checks: "0" aligns directly above "▏"
	const rightPlain = stripAnsiCode(right).split("\n");
	const rightAxisCol = rightPlain[1].lastIndexOf("0");
	assertEquals(rightPlain[2].indexOf("▏"), rightAxisCol);
	assert(rightPlain[1].startsWith("100"));
	assertStringIncludes(stripAnsiCode(right), "Q2");
	assertStringIncludes(stripAnsiCode(right), "100");
});

Deno.test("asciiBarchart supports titleAlign left, center, right", () => {
	const leftTitle = stripAnsiCode(
		asciiBarchart({
			data: [50, 100],
			height: 6,
			width: 20,
			barWidth: 3,
			title: "Sales",
			titleAlign: "left",
		}),
	).split("\n")[0];
	const centerTitle = stripAnsiCode(
		asciiBarchart({
			data: [50, 100],
			height: 6,
			width: 20,
			barWidth: 3,
			title: "Sales",
			titleAlign: "center",
		}),
	).split("\n")[0];
	const rightTitle = stripAnsiCode(
		asciiBarchart({
			data: [50, 100],
			height: 6,
			width: 20,
			barWidth: 3,
			title: "Sales",
			titleAlign: "right",
		}),
	).split("\n")[0];

	assertEquals(leftTitle.indexOf("Sales"), 0);
	assert(centerTitle.indexOf("Sales") > 0);
	assert(rightTitle.indexOf("Sales") > centerTitle.indexOf("Sales"));
});

Deno.test("asciiBarchart supports RGB gradients on bars, dataLabels, and labels", () => {
	const individual = asciiBarchart({
		data: [40, 100, 70],
		height: 10,
		width: 24,
		barWidth: 4,
		gradientColors: ["#ff00ff:0%", "#00ffff:100%"],
		gradientDirection: "bottom-to-top",
		gradientMode: "individual",
		dataLabels: (v) => `$${v}`,
		dataLabelGradientColors: ["#ffff00", "#ff00ff"],
		labels: ["Jan", "Feb", "Mar"],
		labelGradientColors: ["#00ffff", "#00ff88"],
		axisColor: "gray",
		title: "Gradients",
		titleColor: "#00ffff",
	});

	const continuous = asciiBarchart({
		data: [40, 100, 70],
		height: 10,
		width: 24,
		barWidth: 4,
		gradientColors: ["#ff00ff", "#ffff00", "#00ffff"],
		gradientDirection: "left-to-right",
		gradientMode: "continuous",
		dataLabels: "percentage",
		dataLabelColors: ["#ff00ff", "#ffff00", "#00ffff"],
		labels: ["Jan", "Feb", "Mar"],
		labelColors: ["#ff00ff", "#ffff00", "#00ffff"],
		title: "Continuous",
	});

	// Verify 24-bit truecolor ANSI escape sequences (\x1b[38;2;r;g;bm) are present
	assertStringIncludes(individual, "\x1b[38;2;");
	assertStringIncludes(continuous, "\x1b[38;2;");
	assertStringIncludes(stripAnsiCode(individual), "$100");
	assertStringIncludes(stripAnsiCode(individual), "Feb");
	assertStringIncludes(stripAnsiCode(continuous), "47.6%");
});

Deno.test("asciiBarchart supports intensity, titleIntensity, and titleUnderline", () => {
	// intensity: "dim" dims both title (when titleIntensity omitted) and every body line cleanly
	const dimmed = asciiBarchart({
		data: [40, 80],
		height: 6,
		width: 18,
		barWidth: 3,
		intensity: "dim",
		title: "Dimmed",
	});
	const dimmedLines = dimmed.split("\n");
	assertStringIncludes(dimmedLines[0], "\x1b[2mDimmed\x1b[22m");
	for (const line of dimmedLines.slice(1)) {
		assert(line.startsWith("\x1b[2m") && line.endsWith("\x1b[22m"));
	}

	// Explicit titleIntensity overrides chart intensity, and titleUnderline adds SGR 4 / 21
	const singleUnderline = asciiBarchart({
		data: [40, 80],
		height: 6,
		width: 18,
		barWidth: 3,
		intensity: "dim",
		title: "Focus",
		titleIntensity: "bold",
		titleUnderline: "single",
	}).split("\n");
	assertStringIncludes(
		singleUnderline[0],
		"\x1b[1m\x1b[4mFocus\x1b[24m\x1b[22m",
	);
	assert(singleUnderline[1].startsWith("\x1b[2m"));

	const doubleUnderline = asciiBarchart({
		data: [40, 80],
		height: 6,
		width: 18,
		barWidth: 3,
		title: "Double",
		titleIntensity: "normal",
		titleUnderline: "double",
	}).split("\n");
	assertStringIncludes(doubleUnderline[0], "\x1b[21mDouble\x1b[24m");
	assert(!doubleUnderline[0].includes("\x1b[1m"));
});
