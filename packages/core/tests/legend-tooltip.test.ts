import { assertEquals } from "@std/assert";
import {
	calcTooltipCoords,
	formatTooltipText,
	resolveLegendItems,
	resolveTooltipEntries,
} from "../mod.ts";

Deno.test("resolveLegendItems resolves shared chart configs with wrapping colors", () => {
	const items = resolveLegendItems({
		data: [30, 50, 20],
		labels: ["Desktop", "Mobile", "Tablet"],
		fillColors: ["#4f46e5", "#06b6d4"],
		showValues: "percentage",
	});

	assertEquals(items, [
		{
			label: "Desktop",
			color: "#4f46e5",
			index: 0,
			value: 30,
			valueText: "30.0%",
		},
		{
			label: "Mobile",
			color: "#06b6d4",
			index: 1,
			value: 50,
			valueText: "50.0%",
		},
		{
			label: "Tablet",
			color: "#4f46e5",
			index: 2,
			value: 20,
			valueText: "20.0%",
		},
	]);
});

Deno.test("resolveLegendItems supports linechart colors, stacked data, and custom formatters", () => {
	const lineItems = resolveLegendItems({
		labels: ["Series A", "Series B"],
		colors: ["#ff0000", "#00ff00"],
	});
	assertEquals(lineItems, [
		{ label: "Series A", color: "#ff0000", index: 0 },
		{ label: "Series B", color: "#00ff00", index: 1 },
	]);

	const stackedItems = resolveLegendItems({
		data: [
			[10, 20],
			[15, 25],
		],
		labels: ["Q1", "Q2"],
		fillColors: [["#111", "#222"]],
		showValues: (v) => `$${v}`,
	});
	assertEquals(stackedItems, [
		{ label: "Q1", color: "#111", index: 0, value: 30, valueText: "$30" },
		{ label: "Q2", color: "#222", index: 1, value: 40, valueText: "$40" },
	]);

	assertEquals(resolveLegendItems({}), []);
});

Deno.test("resolveTooltipEntries handles flat and stacked data", () => {
	const flat = resolveTooltipEntries([10, 40, 50], ["A", "B", "C"]);
	assertEquals(flat, [
		{ value: 10, index: 0, sum: 100, label: "A" },
		{ value: 40, index: 1, sum: 100, label: "B" },
		{ value: 50, index: 2, sum: 100, label: "C" },
	]);

	const stacked = resolveTooltipEntries(
		[
			[10, 20],
			[30, 40],
		],
		["Q1", "Q2"],
	);
	assertEquals(stacked, [
		{
			value: 10,
			index: 0,
			sum: 100,
			label: "Q1",
			barIndex: 0,
			segmentIndex: 0,
			barTotal: 30,
		},
		{
			value: 20,
			index: 1,
			sum: 100,
			label: "Q1",
			barIndex: 0,
			segmentIndex: 1,
			barTotal: 30,
		},
		{
			value: 30,
			index: 2,
			sum: 100,
			label: "Q2",
			barIndex: 1,
			segmentIndex: 0,
			barTotal: 70,
		},
		{
			value: 40,
			index: 3,
			sum: 100,
			label: "Q2",
			barIndex: 1,
			segmentIndex: 1,
			barTotal: 70,
		},
	]);

	assertEquals(resolveTooltipEntries([]), []);
});

Deno.test("formatTooltipText and calcTooltipCoords (with flip + clamping)", () => {
	assertEquals(
		formatTooltipText({ value: 42, index: 0, sum: 100, label: "Sales" }),
		"Sales: 42",
	);
	assertEquals(formatTooltipText({ value: 42, index: 0, sum: 100 }), "42");
	assertEquals(
		formatTooltipText(
			{ value: 25, index: 0, sum: 100, label: "Share" },
			(ctx) => `${ctx.label} (${ctx.value}%)`,
		),
		"Share (25%)",
	);

	const target = {
		top: 100,
		left: 200,
		right: 240,
		bottom: 180,
		width: 40,
		height: 80,
	};
	const tip = { width: 60, height: 24 };

	assertEquals(calcTooltipCoords(target, tip, "top", 8), {
		top: 68,
		left: 190,
		placement: "top",
	});
	assertEquals(calcTooltipCoords(target, tip, "bottom", 8), {
		top: 188,
		left: 190,
		placement: "bottom",
	});
	assertEquals(calcTooltipCoords(target, tip, "left", 8), {
		top: 128,
		left: 132,
		placement: "left",
	});
	assertEquals(calcTooltipCoords(target, tip, "right", 8), {
		top: 128,
		left: 248,
		placement: "right",
	});

	// Auto-flips top -> bottom when near viewport top edge, and clamps horizontally
	assertEquals(
		calcTooltipCoords(
			{ top: 4, left: 2, right: 22, bottom: 24, width: 20, height: 20 },
			{ width: 120, height: 30 },
			"top",
			8,
			{ width: 320, height: 568 },
		),
		{ top: 32, left: 8, placement: "bottom" },
	);

	// Auto-flips right -> left when near viewport right edge
	assertEquals(
		calcTooltipCoords(
			{ top: 100, left: 280, right: 310, bottom: 140, width: 30, height: 40 },
			{ width: 100, height: 24 },
			"right",
			8,
			{ width: 320, height: 568 },
		),
		{ top: 108, left: 172, placement: "left" },
	);
});
