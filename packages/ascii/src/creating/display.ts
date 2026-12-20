import { sideBySide } from "../../tests/helpers.ts";
import {
	createHorizontalBar,
	createVerticalBar,
	getChosenChar,
} from "./barparts.ts";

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
