import { assertEquals, assertStringIncludes } from "@std/assert";
import { afterAll } from "@std/testing/bdd";
import {
	buildGalleryPage,
	buildTooltipDemoScript,
	GALLERY_LEGEND_DEMO_STYLES,
	type GalleryTooltipDemo,
	type SaveablePairs,
} from "../../../e2e/gallery/helpers.ts";
import { renderSvelteChart } from "./_ssr.ts";

const galleryPairs: SaveablePairs = [];
const tooltipDemos: GalleryTooltipDemo[] = [];

Deno.test("Svelte Legend renders styled and unstyled markup with shared chart config", async () => {
	const cfg = {
		data: [30, 50, 20],
		labels: ["Desktop", "Mobile", "Tablet"],
		fillColors: ["#4f46e5", "#06b6d4", "#f59e0b"],
	};

	const styledHtml = await renderSvelteChart("Legend", {
		...cfg,
		id: "svelte-legend",
		class: "extra",
		showValues: "percentage",
		swatchShape: "circle",
		orientation: "column",
	});

	assertStringIncludes(
		styledHtml,
		'<ul id="svelte-legend" class="jgmc-legend extra"',
	);
	assertStringIncludes(styledHtml, "flex-direction:column");
	assertStringIncludes(styledHtml, "border-radius:9999px");
	assertStringIncludes(styledHtml, "background-color:#4f46e5;");
	assertStringIncludes(
		styledHtml,
		'<span class="jgmc-legend-label">Desktop</span>',
	);
	assertStringIncludes(styledHtml, "30.0%</span>");

	const unstyledHtml = await renderSvelteChart("Legend", {
		labels: ["Only"],
		colors: ["#ff0000"],
		data: [7],
		showValues: true,
		styled: false,
	});

	assertEquals(
		unstyledHtml,
		'<ul class="jgmc-legend"><li class="jgmc-legend-item"><span class="jgmc-legend-swatch" aria-hidden="true" style="background-color:#ff0000;"></span> <span class="jgmc-legend-label">Only</span> <span class="jgmc-legend-value">7</span></li></ul>',
	);
});

Deno.test("Svelte legend and tooltip gallery demos build cleanly", async () => {
	const barCfg = {
		data: [45, 90, 65, 110],
		labels: ["Q1", "Q2", "Q3", "Q4"],
		fillColors: ["#ff6b6b", "#4ecdc4", "#ffe66d", "#a29bfe"],
	};
	galleryPairs.push([
		`<div class="demo-stack">${await renderSvelteChart("BarChart", { ...barCfg, id: "s-tip-bar" })}${await renderSvelteChart("Legend", barCfg)}</div>`,
		"BarChart + Legend (row) + Tooltips (top)",
	]);
	tooltipDemos.push({
		chartId: "s-tip-bar",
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
		`<div class="demo-stack">${await renderSvelteChart("BarChartStacked", { ...stackedCfg, id: "s-tip-stacked" })}${await renderSvelteChart("Legend", { labels: ["Hardware", "Software", "Services"], fillColors: stackedCfg.fillColors, orientation: "column" })}</div>`,
		"BarChartStacked + Column Legend + Stacked Tooltips (right)",
	]);
	tooltipDemos.push({
		chartId: "s-tip-stacked",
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
		`<div class="demo-stack">${await renderSvelteChart("PieChart", { ...pieCfg, id: "s-tip-pie" })}${await renderSvelteChart("Legend", { ...pieCfg, swatchShape: "circle", showValues: "percentage" })}</div>`,
		"PieChart + Circle Swatch Legend (%) + Tooltips (bottom)",
	]);
	tooltipDemos.push({
		chartId: "s-tip-pie",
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
		`<div class="demo-stack">${await renderSvelteChart("DonutChart", { ...donutCfg, id: "s-tip-donut", centerLabel: "sum", centerLabelColor: "#ffffff" })}${await renderSvelteChart("Legend", { ...donutCfg, class: "demo-custom-vars", showValues: true })}</div>`,
		"DonutChart + CSS-var Legend Overrides + Custom Styled Tooltip",
	]);
	tooltipDemos.push({
		chartId: "s-tip-donut",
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
		`<div class="demo-stack">${await renderSvelteChart("BarChart", { ...unstyledCfg, id: "s-tip-unstyled" })}${await renderSvelteChart("Legend", { ...unstyledCfg, showValues: true, styled: false, class: "demo-unstyled-legend" })}</div>`,
		"BarChart + Unstyled Legend (styled: false)",
	]);
	tooltipDemos.push({
		chartId: "s-tip-unstyled",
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
		`<div class="demo-stack">${await renderSvelteChart("LineChart", lineCfg)}${await renderSvelteChart("Legend", { ...lineCfg, swatchShape: "line" })}</div>`,
		"LineChart + Line Swatch Legend (no tooltips yet)",
	]);

	assertEquals(galleryPairs.length, 6);
});

afterAll(() => {
	buildGalleryPage(
		"Svelte Legend and Tooltips",
		galleryPairs,
		GALLERY_LEGEND_DEMO_STYLES,
		buildTooltipDemoScript(tooltipDemos),
	);
});
