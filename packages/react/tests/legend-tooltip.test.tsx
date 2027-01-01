/** @jsxRuntime automatic */
/** @jsxImportSource react */
import { assertEquals, assertStringIncludes } from "@std/assert";
import { afterAll } from "@std/testing/bdd";
import { renderToStaticMarkup } from "react-dom/server";
import {
	buildGalleryPage,
	buildTooltipDemoScript,
	GALLERY_LEGEND_DEMO_STYLES,
	type GalleryTooltipDemo,
	type SaveablePairs,
} from "../../../e2e/gallery/helpers.ts";
import { BarChart } from "../src/BarChart.tsx";
import { BarChartStacked } from "../src/BarChartStacked.tsx";
import { DonutChart } from "../src/DonutChart.tsx";
import { Legend } from "../src/Legend.tsx";
import { LineChart } from "../src/LineChart.tsx";
import { PieChart } from "../src/PieChart.tsx";
import { useTooltips } from "../src/useTooltips.ts";

const galleryPairs: SaveablePairs = [];
const tooltipDemos: GalleryTooltipDemo[] = [];

Deno.test("React Legend renders styled and unstyled markup with shared chart config", () => {
	const cfg = {
		data: [30, 50, 20],
		labels: ["Desktop", "Mobile", "Tablet"],
		fillColors: ["#4f46e5", "#06b6d4", "#f59e0b"],
	};

	const styledHtml = renderToStaticMarkup(
		<Legend
			{...cfg}
			id="react-legend"
			className="extra"
			showValues="percentage"
			swatchShape="circle"
			orientation="column"
		/>,
	);

	assertStringIncludes(
		styledHtml,
		'<ul id="react-legend" class="jgmc-legend extra"',
	);
	assertStringIncludes(styledHtml, "flex-direction:column");
	assertStringIncludes(styledHtml, "border-radius:9999px");
	assertStringIncludes(styledHtml, "background-color:#4f46e5");
	assertStringIncludes(
		styledHtml,
		'<span class="jgmc-legend-label">Desktop</span>',
	);
	assertStringIncludes(styledHtml, "30.0%</span>");

	const unstyledHtml = renderToStaticMarkup(
		<Legend
			labels={["Only"]}
			colors={["#ff0000"]}
			data={[7]}
			showValues={true}
			styled={false}
		/>,
	);

	assertEquals(
		unstyledHtml,
		'<ul class="jgmc-legend"><li class="jgmc-legend-item"><span class="jgmc-legend-swatch" aria-hidden="true" style="background-color:#ff0000"></span><span class="jgmc-legend-label">Only</span><span class="jgmc-legend-value">7</span></li></ul>',
	);
});

Deno.test("React useTooltips is SSR-safe when rendered with renderToStaticMarkup", () => {
	const cfg = { data: [10, 20, 30], labels: ["A", "B", "C"] };
	const ChartWithTooltips = () => {
		const ref = useTooltips(cfg);
		return (
			<div ref={ref}>
				<BarChart {...cfg} />
			</div>
		);
	};

	const html = renderToStaticMarkup(<ChartWithTooltips />);
	assertStringIncludes(html, 'class="jgmc-svg"');
	assertStringIncludes(html, 'class="jgmc-rect"');
});

Deno.test("React legend and tooltip gallery demos build cleanly", () => {
	const barCfg = {
		data: [45, 90, 65, 110],
		labels: ["Q1", "Q2", "Q3", "Q4"],
		fillColors: ["#ff6b6b", "#4ecdc4", "#ffe66d", "#a29bfe"],
	};
	galleryPairs.push([
		renderToStaticMarkup(
			<div className="demo-stack">
				<BarChart {...barCfg} id="r-tip-bar" />
				<Legend {...barCfg} />
			</div>,
		),
		"BarChart + Legend (row) + Tooltips (top)",
	]);
	tooltipDemos.push({
		chartId: "r-tip-bar",
		data: barCfg.data,
		labels: barCfg.labels,
		placement: "top",
	});

	const stackedCfg = {
		data: [
			[30, 50, 20],
			[40, 35, 45],
			[25, 60, 30],
		],
		labels: ["North", "South", "West"],
		fillColors: ["#38bdf8", "#818cf8", "#f472b6"],
	};
	galleryPairs.push([
		renderToStaticMarkup(
			<div className="demo-stack">
				<BarChartStacked {...stackedCfg} id="r-tip-stacked" />
				<Legend
					labels={["Hardware", "Software", "Services"]}
					fillColors={stackedCfg.fillColors}
					orientation="column"
				/>
			</div>,
		),
		"BarChartStacked + Column Legend + Stacked Tooltips (right)",
	]);
	tooltipDemos.push({
		chartId: "r-tip-stacked",
		data: stackedCfg.data,
		labels: stackedCfg.labels,
		placement: "right",
		formatMode: "stacked",
	});

	const pieCfg = {
		data: [30, 50, 20],
		labels: ["Desktop", "Mobile", "Tablet"],
		fillColors: ["#4f46e5", "#06b6d4", "#f59e0b"],
	};
	galleryPairs.push([
		renderToStaticMarkup(
			<div className="demo-stack">
				<PieChart {...pieCfg} id="r-tip-pie" />
				<Legend {...pieCfg} swatchShape="circle" showValues="percentage" />
			</div>,
		),
		"PieChart + Circle Swatch Legend (%) + Tooltips (bottom)",
	]);
	tooltipDemos.push({
		chartId: "r-tip-pie",
		data: pieCfg.data,
		labels: pieCfg.labels,
		placement: "bottom",
		formatMode: "percentage",
	});

	const donutCfg = {
		data: [120, 80, 50, 30],
		labels: ["Direct", "Search", "Social", "Email"],
		fillColors: ["#22c55e", "#eab308", "#ec4899", "#3b82f6"],
	};
	galleryPairs.push([
		renderToStaticMarkup(
			<div className="demo-stack">
				<DonutChart
					{...donutCfg}
					id="r-tip-donut"
					centerLabel="sum"
					centerLabelColor="#ffffff"
				/>
				<Legend {...donutCfg} className="demo-custom-vars" showValues={true} />
			</div>,
		),
		"DonutChart + CSS-var Legend Overrides + Custom Styled Tooltip",
	]);
	tooltipDemos.push({
		chartId: "r-tip-donut",
		data: donutCfg.data,
		labels: donutCfg.labels,
		placement: "top",
		className: "demo-custom-tooltip",
		formatMode: "percentage",
	});

	const unstyledCfg = {
		data: [200, 80, 140, 170],
		labels: ["Mon", "Tue", "Wed", "Thu"],
		fillColors: ["#ff00ff", "#ffff00", "#00ffff", "#a855f7"],
	};
	galleryPairs.push([
		renderToStaticMarkup(
			<div className="demo-stack">
				<BarChart {...unstyledCfg} id="r-tip-unstyled" />
				<Legend
					{...unstyledCfg}
					showValues={true}
					styled={false}
					className="demo-unstyled-legend"
				/>
			</div>,
		),
		"BarChart + Unstyled Legend (styled: false)",
	]);
	tooltipDemos.push({
		chartId: "r-tip-unstyled",
		data: unstyledCfg.data,
		labels: unstyledCfg.labels,
		placement: "top",
	});

	const lineCfg = {
		data: [
			[20, 80, 50, 120, 90],
			[40, 60, 110, 70, 130],
		],
		labels: ["2025", "2026"],
		colors: ["#38bdf8", "#f472b6"],
	};
	galleryPairs.push([
		renderToStaticMarkup(
			<div className="demo-stack">
				<LineChart {...lineCfg} />
				<Legend {...lineCfg} swatchShape="line" />
			</div>,
		),
		"LineChart + Line Swatch Legend (no tooltips yet)",
	]);

	assertEquals(galleryPairs.length, 6);
});

afterAll(() => {
	buildGalleryPage(
		"React Legend and Tooltips",
		galleryPairs,
		GALLERY_LEGEND_DEMO_STYLES,
		buildTooltipDemoScript(tooltipDemos),
	);
});
