import { assertStringIncludes } from "@std/assert";
import { asciiBarchart } from "../src/barchart.ts";
import { charCheck, labelPerimeter } from "../src/creating/display.ts";

// import { assertEquals } from "@std/assert";

Deno.test(function barchartTests() {
	charCheck();
	const tbc0 = asciiBarchart({
		data: [50, 100, 30],
		height: 10,
		width: 20,
		barWidth: 2,
		placement: "bottom",
		// barCharacter: "light",
	});

	// const aligned0 = sideBySide(tbc0, tbc1);
	// console.log(aligned0);

	// const aligned1 = sideBySide(tbc2, tbc3);
	// console.log(aligned1);

	console.log(tbc0);
	// console.log(labelPerimeter(tbc0))
	assertStringIncludes(tbc0, "0");
});

/*

100
▕
▕         ███
▕         ███
▕         ███
▕         ███
▕         ███
▕         ███
▕         ███
▕         ███
▕         ███
▕         ███
▕         ███
▕         ███
▕   ███   ███
▕   ███   ███
▕   ███   ███
▕   ███   ███
▕   ███   ███
▕   ███   ███   ███
▕   ███   ███   ███
▕   ███   ███   ███
▕   ███   ███   ███
▕   ███   ███   ███
▕   ███   ███   ███
▕   ███   ███   ███
0▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔
*/
