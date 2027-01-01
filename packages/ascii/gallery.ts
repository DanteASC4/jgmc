import { bold, dim } from "@std/fmt/colors";
import { asciiBarchart } from "./src/barchart.ts";
import { asciiBarchartStacked } from "./src/barchartstacked.ts";
import { asciiLinechart } from "./src/linechart.ts";
import { sideBySide, visualWidth } from "./tests/helpers.ts";

type GallerySection = {
	name: string;
	charts: string[];
};

const getTerminalColumns = (): number => {
	try {
		return Deno.consoleSize().columns;
	} catch {
		return 120;
	}
};

const packRows = (charts: string[], maxCols: number, gap = "    "): string => {
	const gapWidth = gap.length;
	const rows: string[][] = [];
	let currentRow: string[] = [];
	let currentWidth = 0;

	for (const chart of charts) {
		const chartWidth = Math.max(0, ...chart.split("\n").map(visualWidth));
		const nextWidth =
			currentRow.length === 0
				? chartWidth
				: currentWidth + gapWidth + chartWidth;

		if (currentRow.length > 0 && nextWidth > maxCols) {
			rows.push(currentRow);
			currentRow = [chart];
			currentWidth = chartWidth;
		} else {
			currentRow.push(chart);
			currentWidth = nextWidth;
		}
	}

	if (currentRow.length > 0) rows.push(currentRow);
	return rows.map((row) => sideBySide(row, gap)).join("\n\n");
};

const sections: GallerySection[] = [
	{
		name: "barchart: placements",
		charts: [
			asciiBarchart({
				data: [50, 100, 30],
				height: 10,
				width: 20,
				barWidth: 3,
				placement: "bottom",
				colors: ["cyan", "magenta", "yellow"],
				dataLabels: "literal",
				labels: ["Q1", "Q2", "Q3"],
				title: "Bottom",
			}),
			asciiBarchart({
				data: [50, 100, 30],
				height: 10,
				width: 20,
				barWidth: 3,
				placement: "top",
				colors: ["cyan", "magenta"],
				dataLabels: "literal",
				labels: ["Q1", "Q2", "Q3"],
				title: "Top",
			}),
			asciiBarchart({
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
			}),
			asciiBarchart({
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
			}),
		],
	},
	{
		name: "barchart: gradients",
		charts: [
			asciiBarchart({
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
				title: "Individual Vertical",
				titleColor: "#00ffff",
			}),
			asciiBarchart({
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
				title: "Continuous Horizontal",
			}),
			asciiBarchart({
				data: [35, 85, 60, 100],
				height: 14,
				width: 28,
				barWidth: 2,
				gap: 1,
				placement: "left",
				gradientColors: ["#ff00ff", "#00ffff"],
				gradientDirection: "left-to-right",
				gradientMode: "individual",
				dataLabels: (v) => `${v}%`,
				labels: ["A", "B", "C", "D"],
				labelGradientColors: ["#ff00ff", "#00ffff"],
				title: "Left Gradient",
			}),
		],
	},
	{
		name: "barchart: characters & titles",
		charts: [
			asciiBarchart({
				data: [25, 75, 50, 100],
				height: 8,
				width: 24,
				barWidth: 3,
				barCharacter: "light",
				colors: "green",
				title: "Light (left)",
				titleAlign: "left",
			}),
			asciiBarchart({
				data: [25, 75, 50, 100],
				height: 8,
				width: 24,
				barWidth: 3,
				barCharacter: "medium",
				colors: "yellow",
				title: "Medium (center)",
				titleAlign: "center",
			}),
			asciiBarchart({
				data: [25, 75, 50, 100],
				height: 8,
				width: 24,
				barWidth: 3,
				barCharacter: "dark",
				colors: "magenta",
				title: "Dark (right)",
				titleAlign: "right",
			}),
		],
	},
	{
		name: "barchartStacked: placements",
		charts: [
			asciiBarchartStacked({
				data: [
					[20, 30],
					[40, 35, 25],
					[15, 15],
				],
				height: 10,
				width: 22,
				barWidth: 3,
				placement: "bottom",
				colors: ["cyan", "magenta", "yellow"],
				dataLabels: "literal",
				labels: ["Q1", "Q2", "Q3"],
				title: "Stacked Bottom",
			}),
			asciiBarchartStacked({
				data: [
					[20, 30],
					[40, 35, 25],
					[15, 15],
				],
				height: 10,
				width: 22,
				barWidth: 3,
				placement: "top",
				colors: ["cyan", "magenta", "yellow"],
				dataLabels: "literal",
				labels: ["Q1", "Q2", "Q3"],
				title: "Stacked Top",
			}),
			asciiBarchartStacked({
				data: [
					[20, 30],
					[40, 35, 25],
					[15, 15],
				],
				height: 12,
				width: 26,
				barWidth: 2,
				gap: 1,
				placement: "left",
				colors: ["cyan", "magenta", "yellow"],
				dataLabels: "literal",
				labels: ["Q1", "Q2", "Q3"],
				title: "Stacked Left",
			}),
			asciiBarchartStacked({
				data: [
					[20, 30],
					[40, 35, 25],
					[15, 15],
				],
				height: 12,
				width: 26,
				barWidth: 2,
				gap: 1,
				placement: "right",
				colors: ["cyan", "magenta", "yellow"],
				dataLabels: "literal",
				labels: ["Q1", "Q2", "Q3"],
				title: "Stacked Right",
			}),
		],
	},
	{
		name: "barchartStacked: characters & gradients",
		charts: [
			asciiBarchartStacked({
				data: [
					[20, 25, 15],
					[35, 35, 30],
					[25, 20, 25],
				],
				height: 10,
				width: 24,
				barWidth: 4,
				barCharacter: ["solid", "medium", "light"],
				colors: "white",
				dataLabels: (v) => `$${v}`,
				labels: ["Jan", "Feb", "Mar"],
				title: "Textured Monochrome",
			}),
			asciiBarchartStacked({
				data: [
					[20, 25, 15],
					[35, 35, 30],
					[25, 20, 25],
				],
				height: 10,
				width: 24,
				barWidth: 4,
				barCharacter: ["solid", "dark", "light"],
				gradientColors: ["#ff00ff", "#ffff00", "#00ffff"],
				gradientDirection: "left-to-right",
				gradientMode: "continuous",
				dataLabels: "percentage",
				labels: ["Jan", "Feb", "Mar"],
				title: "Textured Continuous",
			}),
			asciiBarchartStacked({
				data: [
					[25, 25],
					[40, 45],
					[30, 30],
					[50, 50],
				],
				height: 14,
				width: 28,
				barWidth: 2,
				gap: 1,
				placement: "left",
				gradientColors: ["#ff00ff", "#00ffff"],
				gradientDirection: "left-to-right",
				gradientMode: "individual",
				dataLabels: (v) => `${v}%`,
				labels: ["A", "B", "C", "D"],
				title: "Individual Segments",
			}),
		],
	},
	{
		name: "linechart: braille & multi-series",
		charts: [
			asciiLinechart({
				data: [
					[12, 28, 45, 38, 62, 74, 68, 92, 85],
					[55, 48, 60, 52, 40, 35, 48, 42, 58],
				],
				width: 36,
				height: 10,
				colors: ["cyan", "magenta"],
				labels: ["Web", "API"],
				dataLabels: "literal",
				xLabels: ["Jan", "May", "Sep"],
				axisColor: "gray",
				title: "Braille Multi-Series",
			}),
			asciiLinechart({
				data: [15, 40, 32, 75, 60, 95, 70, 82],
				width: 36,
				height: 10,
				gradientColors: ["#12c2e9", "#c471ed", "#f64f59"],
				gradientDirection: "left-to-right",
				area: true,
				areaGradientColors: ["#c471ed", "#1e1e3f"],
				areaGradientDirection: "top-to-bottom",
				dataLabels: (v) => `$${v}k`,
				xLabels: ["Q1", "Q2", "Q3", "Q4"],
				axisColor: "gray",
				title: "Braille Area Gradient",
			}),
		],
	},
	{
		name: "linechart: box & negatives",
		charts: [
			asciiLinechart({
				data: [
					[10, 45, 30, 85, 60, 95, 75],
					[50, 35, 65, 40, 55, 30, 45],
				],
				style: "box",
				width: 36,
				height: 10,
				colors: ["green", "yellow"],
				labels: ["In", "Out"],
				dataLabels: "literal",
				xLabels: ["Mon", "Thu", "Sun"],
				axisColor: "gray",
				title: "Box-Drawing Style",
			}),
			asciiLinechart({
				data: [-35, -10, 20, 55, 40, -15, 10, 45],
				style: "box",
				width: 36,
				height: 10,
				area: true,
				gradientColors: ["#ff00ff", "#00ffff"],
				gradientDirection: "bottom-to-top",
				areaGradientColors: ["#00ffff", "#ff00ff"],
				areaGradientDirection: "top-to-bottom",
				dataLabels: (v) => `${v > 0 ? "+" : ""}${v}`,
				axisColor: "gray",
				title: "Box Area + Negatives",
			}),
		],
	},
	{
		name: "styling: intensity & title underlines",
		charts: [
			asciiBarchart({
				data: [35, 85, 60],
				height: 8,
				width: 22,
				barWidth: 3,
				colors: ["cyan", "magenta", "yellow"],
				intensity: "dim",
				title: "Dim Chart",
				titleUnderline: "single",
			}),
			asciiBarchart({
				data: [35, 85, 60],
				height: 8,
				width: 22,
				barWidth: 3,
				colors: ["cyan", "magenta", "yellow"],
				intensity: "dim",
				title: "Dim + Bold Title",
				titleIntensity: "bold",
				titleUnderline: "double",
			}),
			asciiLinechart({
				data: [15, 60, 40, 90, 70],
				width: 26,
				height: 8,
				colors: "cyan",
				intensity: "bold",
				title: "Bold Line",
				titleUnderline: "single",
			}),
		],
	},
];

const noClear = Deno.args.includes("--no-clear");
const filter = Deno.args.find((arg) => !arg.startsWith("--"))?.toLowerCase();

const matched = filter
	? sections.filter((s) => s.name.toLowerCase().includes(filter))
	: sections;

const maxCols = getTerminalColumns();
const chunks: string[] = [];

if (Deno.stdout.isTerminal() && !noClear) {
	chunks.push("\x1b[2J\x1b[H");
}

if (matched.length === 0) {
	chunks.push(
		`No gallery sections matched "${filter}". Available: ${sections.map((s) => s.name).join(", ")}\n`,
	);
} else {
	for (const section of matched) {
		chunks.push(
			`${bold(section.name)}\n${dim("─".repeat(Math.min(40, maxCols)))}\n`,
		);
		chunks.push(`${packRows(section.charts, maxCols)}\n\n`);
	}
}

const writeAllSync = (bytes: Uint8Array): void => {
	let offset = 0;
	while (offset < bytes.length) {
		offset += Deno.stdout.writeSync(bytes.subarray(offset));
	}
};

writeAllSync(new TextEncoder().encode(chunks.join("")));
