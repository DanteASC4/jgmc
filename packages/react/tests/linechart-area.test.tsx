import {
	assert,
	assertMatch,
	assertNotMatch,
	assertStringIncludes,
} from "@std/assert";
import { renderToStaticMarkup } from "react-dom/server";
import { LineChart } from "../src/LineChart.tsx";

Deno.test("react LineChart omits area path by default", () => {
	const svg = renderToStaticMarkup(<LineChart data={[10, 80, 45, 120]} />);
	assertNotMatch(svg, /jgmc-area/);
});

Deno.test("react LineChart renders solid area fill before line path", () => {
	const svg = renderToStaticMarkup(
		<LineChart
			data={[10, 80, 45, 120]}
			colors="#00ffff"
			fillColors="rgba(0, 255, 255, 0.25)"
		/>,
	);
	assertMatch(svg, /class="jgmc-area"/);
	assertStringIncludes(svg, 'fill="rgba(0, 255, 255, 0.25)"');
	assert(
		svg.indexOf('class="jgmc-area"') < svg.indexOf('class="jgmc-path"'),
		"area path should render beneath line path",
	);
});

Deno.test("react LineChart supports area shorthand and multi-line fillColors", () => {
	const shorthand = renderToStaticMarkup(
		<LineChart data={[10, 50, 30]} colors="#ff00ff" area lineType="smooth" />,
	);
	assertMatch(shorthand, /class="jgmc-area"/);
	assertStringIncludes(shorthand, 'fill="#ff00ff"');

	const multi = renderToStaticMarkup(
		<LineChart
			data={[
				[10, 40, 20],
				[20, 60, 40],
			]}
			fillColors={["rgba(255,0,0,0.2)", "rgba(0,0,255,0.2)"]}
		/>,
	);
	assertStringIncludes(multi, 'fill="rgba(255,0,0,0.2)"');
	assertStringIncludes(multi, 'fill="rgba(0,0,255,0.2)"');
});

Deno.test("react LineChart supports individual and continuous area gradients", () => {
	const individual = renderToStaticMarkup(
		<LineChart
			data={[10, 80, 45, 120]}
			colors="#00ffff"
			areaGradientColors={["rgba(0, 255, 255, 0.5):0%", "transparent:100%"]}
		/>,
	);
	assertStringIncludes(individual, 'gradientTransform="rotate(90,0.5,0.5)"');
	assertStringIncludes(individual, 'stop-color="rgba(0, 255, 255, 0.5)"');
	assertStringIncludes(individual, 'stop-color="transparent"');
	assertMatch(
		individual,
		/class="jgmc-area"[^>]*fill="url\(&#x27;#[^&]+&#x27;\)"/,
	);

	const continuous = renderToStaticMarkup(
		<LineChart
			data={[
				[10, 80, 45],
				[30, 50, 90],
			]}
			gradientColors={["#ff00ff", "#ffff00"]}
			gradientDirection="left-to-right"
			areaGradientColors={["rgba(0, 255, 255, 0.4)", "transparent"]}
			areaGradientMode="continuous"
		/>,
	);
	assertStringIncludes(continuous, "<mask ");
	assertMatch(continuous, /mask="url\(&#x27;#[^&]+&#x27;\)"/);
	assertMatch(continuous, /class="jgmc-area"[^>]*fill="transparent"/);
});
