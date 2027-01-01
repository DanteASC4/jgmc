import { assertEquals } from "@std/assert";
import { afterAll } from "@std/testing/bdd";
import { renderToStaticMarkup } from "react-dom/server";
import {
	buildGalleryPage,
	type SaveablePairs,
} from "../../../e2e/gallery/helpers.ts";
import { BarChart } from "../src/BarChart.tsx";

const pairs: SaveablePairs = [];
const pairsExtras: SaveablePairs = [];

Deno.test(function barchartTests() {
	// Only the data
	const tbc0 = renderToStaticMarkup(<BarChart data={[50, 100, 30]} />);
	assertEquals(typeof tbc0, "string");

	pairs.push([tbc0, "Only data"]);
});

Deno.test(function barchartExtras() {
	const ex0 = renderToStaticMarkup(
		<BarChart
			data={[50, 100, 30]}
			imageLabels={[
				{ href: "/out/test.jpg", alt: "Bar 1", width: 25, height: 25 },
				{ href: "/out/test.jpg", alt: "Bar 2", width: 25, height: 25 },
				{ href: "/out/test.jpg", alt: "Bar 3", width: 25, height: 25 },
			]}
		/>,
	);
	assertEquals(typeof ex0, "string");

	const ex1 = renderToStaticMarkup(
		<BarChart
			data={[60, 120, 45]}
			fillColors={["#2d3436", "#636e72", "#b2bec3"]}
			labelColors={["#00ffff", "#ff00ff", "#ffff00"]}
			imageLabels={[
				{
					href: "/out/test.jpg",
					alt: "Bar 1",
					width: 24,
					height: 24,
					topText: "A",
				},
				{
					href: "/out/test.jpg",
					alt: "Bar 2",
					width: 24,
					height: 24,
					bottomText: "B",
				},
				{
					href: "/out/test.jpg",
					alt: "Bar 3",
					width: 24,
					height: 24,
					topText: "C",
					bottomText: "Low",
				},
			]}
			dataLabels="percentage"
		/>,
	);
	assertEquals(typeof ex1, "string");

	const ex2 = renderToStaticMarkup(
		<BarChart
			data={[80, 140, 60, 110]}
			gradientColors={["#ff00ff:0%", "#ffff00:35%", "#00ffff:100%"]}
			gradientDirection="45"
			gradientMode="individual"
			dataLabels="literal"
			labelColors="#000000"
		/>,
		{ identifierPrefix: "bar-ex2-" },
	);
	assertEquals(typeof ex2, "string");

	const ex3 = renderToStaticMarkup(
		<BarChart
			data={[250, 50, 100, 150, 100]}
			placement="top"
			gradientColors={[
				"oklch(0.7017 0.3225 328.36)",
				"oklch(0.85 0.2 90)",
				"oklch(0.9054 0.15455 194.769)",
			]}
			gradientDirection="bottom-to-top"
			gradientMode="continuous"
		/>,
		{ identifierPrefix: "bar-ex3-" },
	);
	assertEquals(typeof ex3, "string");

	const ex4 = renderToStaticMarkup(
		<BarChart
			data={[45, 90, 65, 110]}
			fillColors={["#ff6b6b", "#4ecdc4", "#ffe66d", "#a29bfe"]}
			strokeColors={["#ffffff", "#000000"]}
			strokeWidths={[2, 4]}
			barWidth={30}
			gap={12}
			max={150}
			labels={["Q1", "Q2", "Q3", "Q4"]}
			dataLabels="literal"
		/>,
	);
	assertEquals(typeof ex4, "string");

	const ex5 = renderToStaticMarkup(
		<BarChart
			data={[60, 130, 80]}
			placement="left"
			width={450}
			height={220}
			imageLabels={[
				{ href: "/out/test.jpg", alt: "L1", width: 25, height: 25 },
				{ href: "/out/test.jpg", alt: "L2", width: 25, height: 25 },
				{ href: "/out/test.jpg", alt: "L3", width: 25, height: 25 },
			]}
			dataLabels="literal"
			gradientColors={["#00ffff", "#ff00ff"]}
			gradientDirection="left-to-right"
			gradientMode="continuous"
		/>,
		{ identifierPrefix: "bar-ex5-" },
	);
	assertEquals(typeof ex5, "string");

	pairsExtras.push(
		[ex0, "Image labels"],
		[ex1, "Subgrouped image labels + percentage dataLabels + labelColors"],
		[ex2, "Multi-stop angled individual gradient + literal dataLabels"],
		[ex3, "OKLCH continuous gradient (top placement)"],
		[ex4, "Alternating strokes + custom barWidth/gap/max + labels"],
		[ex5, "Left placement + image labels + continuous gradient"],
	);
});

afterAll(() => {
	buildGalleryPage("React Bar Chart", pairs);
	buildGalleryPage("React Bar Chart Extras", pairsExtras);
});
