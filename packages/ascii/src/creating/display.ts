import { sideBySide } from "../../tests/helpers.ts";
import { createHorizontalBar, createVerticalBar, getChosenChar } from "./barparts.ts";

export const charCheck = () => {
	const csolid = getChosenChar('solid')
	const clight = getChosenChar('light')
	const cmed = getChosenChar('medium')
	const cdark = getChosenChar('dark')
	const ctogether = [csolid,clight,cmed,cdark];

	const hbars = [];
	const vbars = [];

	for (const c  of ctogether) {
		hbars.push(createHorizontalBar(6,2,c).join(""))
		vbars.push(createVerticalBar(6,2,c).join("\n"))
	}


	const hbarShow = `Horizontal bars (wxh -> 6x2):

${hbars.join("\n\n")}`;

	const vbarShow = `Vertical bars (hxw -> 6x2):

${sideBySide(vbars)}`


	console.log(`
Built in bar characters:

Solid : ${csolid}
Light : ${clight}
Medium: ${cmed}
Dark  : ${cdark}

${sideBySide([hbarShow,vbarShow], "    ")}

`);
}