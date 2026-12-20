import { unicodeWidth } from "@std/cli/unicode-width";
import { stripAnsiCode } from "@std/fmt/colors";

export const visualWidth = (str: string): number =>
	unicodeWidth(stripAnsiCode(str));

export const padVisualEnd = (str: string, targetWidth: number): string => {
	const padSize = Math.max(0, targetWidth - visualWidth(str));
	return str + " ".repeat(padSize);
};

// export const sideBySide = (left: string, right: string, gap = "   "): string => {
// 	const leftLines = left.split("\n");
// 	const rightLines = right.split("\n");
// 	const maxWidth = Math.max(...leftLines.map(visualWidth));
// 	const rowCount = Math.max(leftLines.length, rightLines.length);
//
// 	return Array.from({ length: rowCount }, (_, i) => {
// 		const l = padVisualEnd(leftLines[i] ?? "", maxWidth);
// 		const r = rightLines[i] ?? "";
// 		return `${l}${gap}${r}`;
// 	}).join("\n");
// };

export const sideBySide = (items: string[], gap = "   "): string => {
	const columns = items.map((item) => item.split("\n"));
	const widths = columns.map((col) => Math.max(0, ...col.map(visualWidth)));
	const rowCount = Math.max(0, ...columns.map((col) => col.length));

	return Array.from({ length: rowCount }, (_, row) =>
		columns
			.map((col, c) => {
				const line = col[row] ?? "";
				return c === columns.length - 1 ? line : padVisualEnd(line, widths[c]);
			})
			.join(gap),
	).join("\n");
};
