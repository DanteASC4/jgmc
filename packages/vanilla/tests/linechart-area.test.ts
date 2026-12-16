import {
	assert,
	assertMatch,
	assertNotMatch,
	assertStringIncludes,
} from "@std/assert";
import { linechart } from "../src/linechart.ts";

Deno.test("vanilla linechart omits area path by default", () => {
	const svg = linechart({ data: [10, 80, 45, 120] });
	assertNotMatch(svg, /jgmc-area/);
});

Deno.test("vanilla linechart renders solid area fill before line path", () => {
	const svg = linechart({
		data: [10, 80, 45, 120],
		colors: "#00ffff",
		fillColors: "rgba(0, 255, 255, 0.25)",
	});
	assertMatch(svg, /class="jgmc-area"/);
	assertStringIncludes(svg, 'fill="rgba(0, 255, 255, 0.25)"');
	assert(
		svg.indexOf('class="jgmc-area"') < svg.indexOf('class="jgmc-path"'),
		"area path should render beneath line path",
	);
});

Deno.test("vanilla linechart supports area: true shorthand and multi-line fillColors", () => {
	const shorthand = linechart({
		data: [10, 50, 30],
		colors: "#ff00ff",
		area: true,
		lineType: "smooth",
	});
	assertMatch(shorthand, /class="jgmc-area"/);
	assertStringIncludes(shorthand, 'fill="#ff00ff"');
	assertMatch(shorthand, /L \d+(\.\d+)?,\d+(\.\d+)? L 0,\d+(\.\d+)? Z/);

	const multi = linechart({
		data: [
			[10, 40, 20],
			[20, 60, 40],
		],
		fillColors: ["rgba(255,0,0,0.2)", "rgba(0,0,255,0.2)"],
	});
	assertStringIncludes(multi, 'fill="rgba(255,0,0,0.2)"');
	assertStringIncludes(multi, 'fill="rgba(0,0,255,0.2)"');
});

Deno.test("vanilla linechart supports individual and continuous area gradients", () => {
	const individual = linechart({
		data: [10, 80, 45, 120],
		colors: "#00ffff",
		areaGradientColors: ["rgba(0, 255, 255, 0.5):0%", "transparent:100%"],
	});
	assertStringIncludes(individual, 'gradientTransform="rotate(90,0.5,0.5)"');
	assertStringIncludes(individual, 'stop-color="rgba(0, 255, 255, 0.5)"');
	assertStringIncludes(individual, 'stop-color="transparent"');
	assertMatch(
		individual,
		/class="jgmc-area"[^>]*fill="url\(&#39;#[^&]+&#39;\)"/,
	);

	const continuous = linechart({
		data: [
			[10, 80, 45],
			[30, 50, 90],
		],
		gradientColors: ["#ff00ff", "#ffff00"],
		gradientDirection: "left-to-right",
		areaGradientColors: ["rgba(0, 255, 255, 0.4)", "transparent"],
		areaGradientMode: "continuous",
	});
	assertStringIncludes(continuous, "<mask ");
	assertMatch(continuous, /mask="url\('#[^']+'\)"/);
	assertMatch(continuous, /class="jgmc-area"[^>]*fill="transparent"/);
	assert(
		continuous.indexOf('class="jgmc-area"') <
			continuous.indexOf('class="jgmc-path"'),
	);
});
