import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import { stripAnsiCode } from "@std/fmt/colors";
import { asciiBarchartStacked } from "../src/barchartstacked.ts";

Deno.test("asciiBarchartStacked renders all four placements with aligned axes, labels, and stack-total dataLabels", () => {
	const data = [
		[20, 30],
		[40, 35, 25],
		[15, 15],
	];

	const bottom = asciiBarchartStacked({
		data,
		height: 10,
		width: 22,
		barWidth: 3,
		placement: "bottom",
		colors: ["cyan", "magenta", "yellow"],
		dataLabels: "literal",
		labels: ["Q1", "Q2", "Q3"],
		title: "Stacked Bottom",
	});
	const top = asciiBarchartStacked({
		data,
		height: 10,
		width: 22,
		barWidth: 3,
		placement: "top",
		colors: ["cyan", "magenta", "yellow"],
		dataLabels: "literal",
		labels: ["Q1", "Q2", "Q3"],
		title: "Stacked Top",
	});
	const left = asciiBarchartStacked({
		data,
		height: 12,
		width: 26,
		barWidth: 2,
		gap: 1,
		placement: "left",
		colors: ["cyan", "magenta", "yellow"],
		dataLabels: "literal",
		labels: ["Q1", "Q2", "Q3"],
		title: "Stacked Left",
	});
	const right = asciiBarchartStacked({
		data,
		height: 12,
		width: 26,
		barWidth: 2,
		gap: 1,
		placement: "right",
		colors: ["cyan", "magenta", "yellow"],
		dataLabels: "literal",
		labels: ["Q1", "Q2", "Q3"],
		title: "Stacked Right",
	});

	// Bottom layout
	const bottomPlain = stripAnsiCode(bottom).split("\n");
	assertStringIncludes(bottomPlain[0], "Stacked Bottom");
	assertEquals(bottomPlain[1], "100");
	assert(bottomPlain[2].startsWith("▕"));
	assert(bottomPlain[bottomPlain.length - 2].startsWith("0▔"));
	assertStringIncludes(bottomPlain[bottomPlain.length - 1], "Q1");
	assertStringIncludes(bottomPlain[bottomPlain.length - 1], "Q2");
	assertStringIncludes(bottomPlain[bottomPlain.length - 1], "Q3");
	assertStringIncludes(stripAnsiCode(bottom), "50");
	assertStringIncludes(stripAnsiCode(bottom), "100");
	assertStringIncludes(stripAnsiCode(bottom), "30");

	// Top layout
	const topPlain = stripAnsiCode(top).split("\n");
	assertStringIncludes(topPlain[0], "Stacked Top");
	assertStringIncludes(topPlain[1], "Q1");
	assert(topPlain[2].startsWith("0▁"));
	assertEquals(topPlain[topPlain.length - 1], "100");

	// Left layout: "0" aligns directly above "▕"
	const leftPlain = stripAnsiCode(left).split("\n");
	const leftAxisCol = leftPlain[1].indexOf("0");
	assertEquals(leftPlain[2].indexOf("▕"), leftAxisCol);
	assertStringIncludes(leftPlain[1], "100");
	assertStringIncludes(stripAnsiCode(left), "50");
	assertStringIncludes(stripAnsiCode(left), "Q2");

	// Right layout: "0" aligns directly above "▏"
	const rightPlain = stripAnsiCode(right).split("\n");
	const rightAxisCol = rightPlain[1].lastIndexOf("0");
	assertEquals(rightPlain[2].indexOf("▏"), rightAxisCol);
	assert(rightPlain[1].startsWith("100"));
	assertStringIncludes(stripAnsiCode(right), "30");
	assertStringIncludes(stripAnsiCode(right), "Q3");
});

Deno.test("asciiBarchartStacked stacks per-segment barCharacter from base to tip", () => {
	// Single stack [50, 50] with barCharacter ["solid", "light"]
	// Bottom: "█" on bottom rows, "░" on top rows
	const bottomPlain = stripAnsiCode(
		asciiBarchartStacked({
			data: [[50, 50]],
			height: 7,
			width: 10,
			barWidth: 2,
			barCharacter: ["solid", "light"],
			placement: "bottom",
		}),
	).split("\n");
	const topSegRow = bottomPlain.findIndex((r) => r.includes("░░"));
	const botSegRow = bottomPlain.findIndex((r) => r.includes("██"));
	assert(topSegRow !== -1 && botSegRow !== -1);
	assert(topSegRow < botSegRow, "bottom placement stacks seg1 above seg0");

	// Left: "█" closer to left axis, "░" further right
	const leftPlain = stripAnsiCode(
		asciiBarchartStacked({
			data: [[50, 50]],
			height: 5,
			width: 12,
			barWidth: 1,
			barCharacter: ["solid", "light"],
			placement: "left",
		}),
	).split("\n");
	const leftBarRow = leftPlain.find((r) => r.includes("█") && r.includes("░"));
	assert(leftBarRow !== undefined);
	assert(leftBarRow.indexOf("█") < leftBarRow.indexOf("░"));

	// Right: "█" closer to right axis, "░" further left
	const rightPlain = stripAnsiCode(
		asciiBarchartStacked({
			data: [[50, 50]],
			height: 5,
			width: 12,
			barWidth: 1,
			barCharacter: ["solid", "light"],
			placement: "right",
		}),
	).split("\n");
	const rightBarRow = rightPlain.find(
		(r) => r.includes("█") && r.includes("░"),
	);
	assert(rightBarRow !== undefined);
	assert(rightBarRow.indexOf("░") < rightBarRow.indexOf("█"));
});

Deno.test("asciiBarchartStacked supports gradients, percentage/custom dataLabels, and edge cases", () => {
	const grad = asciiBarchartStacked({
		data: [
			[20, 20],
			[60, 40],
			[30, 30],
		],
		height: 10,
		width: 24,
		barWidth: 4,
		barCharacter: ["solid", "medium"],
		gradientColors: ["#ff00ff", "#00ffff"],
		gradientDirection: "bottom-to-top",
		gradientMode: "continuous",
		dataLabels: "percentage",
		labels: ["A", "B", "C"],
		labelGradientColors: ["#ffff00", "#00ffff"],
		title: "Grad Stacked",
	});
	assertStringIncludes(grad, "\x1b[38;2;");
	assertStringIncludes(stripAnsiCode(grad), "50.0%");
	assertStringIncludes(stripAnsiCode(grad), "█");
	assertStringIncludes(stripAnsiCode(grad), "▒");

	const custom = asciiBarchartStacked({
		data: [[15, 25], [], [-5, 10]],
		height: 8,
		width: 26,
		barWidth: 4,
		dataLabels: (total, i) => `#${i}:${total}`,
	});
	assertStringIncludes(stripAnsiCode(custom), "#0:40");
	assertStringIncludes(stripAnsiCode(custom), "#1:0");
	assertStringIncludes(stripAnsiCode(custom), "#2:10");

	assertEquals(asciiBarchartStacked({ data: [] }), "");
	assertEquals(
		typeof asciiBarchartStacked({
			data: [[0, 0], [0]],
			height: 8,
			width: 16,
			dataLabels: "literal",
		}),
		"string",
	);
	assertEquals(
		typeof asciiBarchartStacked({
			data: new Array(20).fill([5, 5]),
			height: 8,
			width: 18,
		}),
		"string",
	);
});
