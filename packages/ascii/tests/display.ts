import {
	createHorizontalBar,
	createVerticalBar,
	getChosenChar,
} from "../src/creating/barparts.ts";
import { sideBySide } from "./helpers.ts";

export const labelPerimeter = (s: string) => {
	const lines: string[] = s.split("\n");
	const header = new Array(lines[0].length).fill(0);
	for (let i = 0; i < lines.length; i++) {
		const digit = String(i + 1).slice(-1);
		lines[i] = `${digit}${lines[i]}${lines[i].length > 0 ? digit : ""}`;
	}
	for (let i = 0; i < lines[0].length; i++) {
		header[i] = String(i + 1).slice(-1);
	}

	lines.unshift(header.join(""));
	lines.push(header.join(""));
	return lines.join("\n");
};

export const labelBBox = (s: string) => {
	const lines: string[] = s.slice().split("\n");

	if (lines[0].length > 9) {
		const xLabelsTwoDigit: string[] = ["  "];
		const xLabelsOneDigit: string[] = ["  "];
		let lc = 0;
		for (let i = 0; i < lines[0].length; i++) {
			const label = `${i + 1}`;
			xLabelsOneDigit.push(label.slice(-1));
			if ((i + 1) % 10 === 0 && i !== 0) {
				if (lc > 0) {
					xLabelsTwoDigit.splice(i - lc, lc > 1 ? lc - 1 : lc);
				}
				xLabelsTwoDigit.push(`${label.at(0) ?? "?"}${label.at(1) ?? "?"}`);
				lc++;
				// xLabelsTwoDigit.splice(i - 1, 1, label.at(0) ?? "?");
				// xLabelsTwoDigit.splice(i, 1, label.at(1) ?? "?");
			} else {
				xLabelsTwoDigit.push(" ");
			}
		}

		const yLabelsTwoDigit: string[] = [];
		const yLabelsOneDigit: string[] = [];
		for (let i = 0; i < lines.length; i++) {
			const label = `${i + 1}`;
			yLabelsOneDigit.push(label.at(-1) ?? "?");
			if ((i + 1) % 10 === 0 && i !== 0) {
				// yLabelsTwoDigit.splice(i - 1, 1, label.slice(-1));
				yLabelsTwoDigit.splice(
					i,
					1,
					`${label.at(0) ?? "?"}${label.at(1) ?? "?"}`,
				);
			} else {
				yLabelsTwoDigit.push("  ");
			}
		}

		lines.forEach((l, i) => {
			if (i < lines.length) {
				if (yLabelsTwoDigit[i].trim()) {
					lines[i] = `${yLabelsTwoDigit[i]}${l}`;
				} else {
					lines[i] = ` ${yLabelsOneDigit[i]}${l}`;
				}
			}
		});

		lines.unshift(xLabelsOneDigit.join(""));
		lines.unshift(xLabelsTwoDigit.join(""));
	} else {
		const xLabelsOneDigit: string[] = ["  "];
		for (let i = 0; i < lines[0].length; i++) {
			const label = `${i + 1}`;
			xLabelsOneDigit.push(label.slice(-1));
		}

		const yLabelsOneDigit: string[] = [];
		for (let i = 0; i < lines.length; i++) {
			const label = `${i + 1}`;
			yLabelsOneDigit.push(label.at(-1) ?? "?");
		}

		lines.forEach((l, i) => {
			if (i < lines.length) {
				lines[i] = ` ${yLabelsOneDigit[i]}${l}`;
			}
		});

		lines.unshift(xLabelsOneDigit.join(""));
	}
	return lines.join("\n");
};

export const createSquare = (size: number, char = " ") => {
	return Array.from({ length: size }, () => new Array<string>(size).fill(char));
};

export const charCheck = () => {
	const csolid = getChosenChar("solid");
	const clight = getChosenChar("light");
	const cmed = getChosenChar("medium");
	const cdark = getChosenChar("dark");
	const ctogether = [csolid, clight, cmed, cdark];

	const hbars = [];
	const vbars = [];

	for (const c of ctogether) {
		hbars.push(createHorizontalBar(6, 2, c).join(""));
		vbars.push(createVerticalBar(6, 2, c).join("\n"));
	}

	const hbarShow = `Horizontal bars (wxh -> 6x2):

${hbars.join("\n\n")}`;

	const vbarShow = `Vertical bars (hxw -> 6x2):

${sideBySide(vbars)}`;

	console.log(`
Built in bar characters:

Solid : ${csolid}
Light : ${clight}
Medium: ${cmed}
Dark  : ${cdark}

${sideBySide([hbarShow, vbarShow], "    ")}

`);
};
