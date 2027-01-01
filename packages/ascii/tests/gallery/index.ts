import { bold, dim } from "@std/fmt/colors";
import { sideBySide, visualWidth } from "../helpers.ts";
import { barchartGallery } from "./barchart.ts";
import { barchartStackedGallery } from "./barchartstacked.ts";
import { linechartGallery } from "./linechart.ts";
import { stylingGallery } from "./styling.ts";
import type { GallerySection } from "./types.ts";

const galleries: Record<string, () => GallerySection[]> = {
	barchart: barchartGallery,
	barchartstacked: barchartStackedGallery,
	linechart: linechartGallery,
	styling: stylingGallery,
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

const resolveSections = (chartType?: string): GallerySection[] => {
	if (!chartType) {
		return Object.values(galleries).flatMap((build) => build());
	}

	const key = chartType.toLowerCase();
	if (key in galleries) {
		return galleries[key]();
	}

	// Fall back to substring match across gallery keys and section names
	const matched: GallerySection[] = [];
	for (const [name, build] of Object.entries(galleries)) {
		if (name.includes(key)) {
			matched.push(...build());
		} else {
			for (const section of build()) {
				if (section.name.toLowerCase().includes(key)) {
					matched.push(section);
				}
			}
		}
	}
	return matched;
};

const writeAllSync = (bytes: Uint8Array): void => {
	let offset = 0;
	while (offset < bytes.length) {
		offset += Deno.stdout.writeSync(bytes.subarray(offset));
	}
};

const noClear = Deno.args.includes("--no-clear");
const chartType = Deno.args.find((arg) => !arg.startsWith("--"));
const matched = resolveSections(chartType);
const maxCols = getTerminalColumns();
const chunks: string[] = [];

if (Deno.stdout.isTerminal() && !noClear) {
	chunks.push("\x1b[2J\x1b[H");
}

if (matched.length === 0) {
	chunks.push(
		`No gallery matched "${chartType}". Available: ${Object.keys(galleries).join(", ")}\n`,
	);
} else {
	for (const section of matched) {
		chunks.push(
			`${bold(section.name)}\n${dim("─".repeat(Math.min(40, maxCols)))}\n`,
		);
		chunks.push(`${packRows(section.charts, maxCols)}\n\n`);
	}
}

writeAllSync(new TextEncoder().encode(chunks.join("")));
