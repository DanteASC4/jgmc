import { assertEquals, assertStringIncludes, assertThrows } from "@std/assert";
import { afterAll } from "@std/testing/bdd";
import {
	buildGalleryPage,
	buildTooltipDemoScript,
	GALLERY_LEGEND_DEMO_STYLES,
	type GalleryTooltipDemo,
	type SaveablePairs,
} from "../../../e2e/gallery/helpers.ts";
import { barchart } from "../src/barchart.ts";
import { barchartStacked } from "../src/barchartstacked.ts";
import { donutchart } from "../src/donutchart.ts";
import { legend } from "../src/legend.ts";
import { linechart } from "../src/linechart.ts";
import { piechart } from "../src/piechart.ts";
import { attachTooltips } from "../src/tooltip.ts";

const galleryPairs: SaveablePairs = [];
const tooltipDemos: GalleryTooltipDemo[] = [];

Deno.test("legend renders styled HTML sharing chart config options", () => {
	const cfg = {
		data: [30, 50, 20],
		labels: ["Desktop", "Mobile", "Tablet"],
		fillColors: ["#4f46e5", "#06b6d4", "#f59e0b"],
	};

	const html = legend({
		...cfg,
		id: "sales-legend",
		class: "custom-legend",
		showValues: "percentage",
		swatchShape: "circle",
		orientation: "column",
	});

	assertStringIncludes(
		html,
		'<ul id="sales-legend" class="jgmc-legend custom-legend" style="display:flex;flex-wrap:wrap;flex-direction:column;gap:var(--jgmc-legend-gap,0.5rem);list-style:none;margin:0;padding:0;">',
	);
	assertStringIncludes(html, "border-radius:9999px;background-color:#4f46e5;");
	assertStringIncludes(html, '<span class="jgmc-legend-label">Desktop</span>');
	assertStringIncludes(
		html,
		'<span class="jgmc-legend-value" style="opacity:var(--jgmc-legend-value-opacity,0.75);">30.0%</span>',
	);
});

Deno.test("legend with styled: false omits layout inline styles and escapes HTML", () => {
	const html = legend({
		labels: ['<script>"A"</script>'],
		colors: ["#ff0000"],
		data: [12],
		showValues: true,
		styled: false,
	});

	assertEquals(
		html,
		'<ul class="jgmc-legend"><li class="jgmc-legend-item"><span class="jgmc-legend-swatch" aria-hidden="true" style="background-color:#ff0000;"></span><span class="jgmc-legend-label">&lt;script&gt;&quot;A&quot;&lt;/script&gt;</span><span class="jgmc-legend-value">12</span></li></ul>',
	);
});

Deno.test("attachTooltips throws in non-DOM environments", () => {
	assertThrows(
		() => attachTooltips({} as Element, { data: [10, 20] }),
		Error,
		"requires a browser DOM environment",
	);
});

Deno.test("attachTooltips positions popover, handles touch, skips masks, and cleans up", () => {
	type Listener = (e: unknown) => void;

	const makeShape = (inMask = false) => {
		const attrs = new Map<string, string>();
		return {
			attrs,
			classList: { contains: () => false },
			closest: (sel: string) => (inMask && sel === "mask" ? {} : null),
			hasAttribute: (k: string) => attrs.has(k),
			setAttribute: (k: string, v: string) => attrs.set(k, v),
			removeAttribute: (k: string) => attrs.delete(k),
			getBoundingClientRect: () => ({
				top: 100,
				left: 200,
				right: 240,
				bottom: 180,
				width: 40,
				height: 80,
			}),
		};
	};

	const bar1 = makeShape(false);
	const bar2 = makeShape(false);
	const maskBar = makeShape(true);
	const labelEl = { style: { pointerEvents: "" } };

	const listeners = new Map<string, Listener[]>();
	const svg = {
		tagName: "svg",
		querySelectorAll: (sel: string) =>
			sel.includes("jgmc-text") ? [labelEl] : [maskBar, bar1, bar2],
		addEventListener(type: string, fn: Listener) {
			const list = listeners.get(type) ?? [];
			list.push(fn);
			listeners.set(type, list);
		},
		removeEventListener(type: string, fn: Listener) {
			const list = listeners.get(type) ?? [];
			listeners.set(
				type,
				list.filter((l) => l !== fn),
			);
		},
	};

	const headChildren: unknown[] = [];
	const bodyChildren: unknown[] = [];
	let popoverOpen = false;

	const createEl = (tag: string) => {
		const attrs = new Map<string, string>();
		const el = {
			tagName: tag,
			className: "",
			id: "",
			textContent: "",
			hidden: false,
			attrs,
			style: { top: "", left: "" },
			setAttribute: (k: string, v: string) => attrs.set(k, v),
			showPopover() {
				popoverOpen = true;
			},
			hidePopover() {
				popoverOpen = false;
			},
			remove() {
				const idx = bodyChildren.indexOf(el);
				if (idx >= 0) bodyChildren.splice(idx, 1);
			},
			getBoundingClientRect: () => ({ width: 60, height: 24 }),
		};
		return el;
	};

	const mockDoc = {
		head: {
			appendChild: (node: unknown) => headChildren.push(node),
		},
		body: {
			appendChild: (node: unknown) => bodyChildren.push(node),
		},
		querySelector: () => (headChildren.length > 0 ? headChildren[0] : null),
		createElement: createEl,
	};

	const origDoc = Object.getOwnPropertyDescriptor(globalThis, "document");

	Object.defineProperty(globalThis, "document", {
		value: mockDoc,
		configurable: true,
		writable: true,
	});

	try {
		const destroy = attachTooltips(svg as unknown as Element, {
			data: [10, 40],
			labels: ["Q1", "Q2"],
			placement: "bottom",
		});

		assertEquals(headChildren.length, 1);
		assertEquals(bodyChildren.length, 1);
		assertEquals(bar1.attrs.get("tabindex"), "0");
		assertEquals(maskBar.attrs.has("tabindex"), false);
		assertEquals(labelEl.style.pointerEvents, "none");

		const tip = bodyChildren[0] as ReturnType<typeof createEl>;
		assertEquals(tip.attrs.get("data-placement"), "bottom");

		for (const fn of listeners.get("pointerover") ?? []) {
			fn({ target: bar2 });
		}
		assertEquals(popoverOpen, true);
		assertEquals(tip.textContent, "Q2: 40");
		assertEquals(tip.style.top, "188px");
		assertEquals(tip.style.left, "190px");

		for (const fn of listeners.get("pointerout") ?? []) {
			fn({ target: bar2, relatedTarget: null });
		}
		assertEquals(popoverOpen, false);

		// Touch tap toggles open/closed without pointerout dismissing it
		for (const fn of listeners.get("pointerdown") ?? []) {
			fn({ target: bar1, pointerType: "touch" });
		}
		assertEquals(popoverOpen, true);
		assertEquals(tip.textContent, "Q1: 10");

		for (const fn of listeners.get("pointerdown") ?? []) {
			fn({ target: bar1, pointerType: "touch" });
		}
		assertEquals(popoverOpen, false);

		destroy();
		assertEquals(bodyChildren.length, 0);
		assertEquals(bar1.attrs.has("tabindex"), false);
		assertEquals(labelEl.style.pointerEvents, "");
		assertEquals((listeners.get("pointerover") ?? []).length, 0);
	} finally {
		if (origDoc) Object.defineProperty(globalThis, "document", origDoc);
		else delete (globalThis as { document?: Document }).document;
	}
});

Deno.test("legend and tooltip gallery demos build cleanly", () => {
	const barCfg = {
		data: [45, 90, 65, 110],
		labels: ["Q1", "Q2", "Q3", "Q4"],
		fillColors: ["#ff6b6b", "#4ecdc4", "#ffe66d", "#a29bfe"],
	};
	galleryPairs.push([
		`<div class="demo-stack">${barchart({ ...barCfg, id: "v-tip-bar" })}${legend(barCfg)}</div>`,
		"BarChart + Legend (row) + Tooltips (top)",
	]);
	tooltipDemos.push({
		chartId: "v-tip-bar",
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
		`<div class="demo-stack">${barchartStacked({ ...stackedCfg, id: "v-tip-stacked" })}${legend({ labels: ["Hardware", "Software", "Services"], fillColors: stackedCfg.fillColors, orientation: "column" })}</div>`,
		"BarChartStacked + Column Legend + Stacked Tooltips (right)",
	]);
	tooltipDemos.push({
		chartId: "v-tip-stacked",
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
		`<div class="demo-stack">${piechart({ ...pieCfg, id: "v-tip-pie" })}${legend({ ...pieCfg, swatchShape: "circle", showValues: "percentage" })}</div>`,
		"PieChart + Circle Swatch Legend (%) + Tooltips (bottom)",
	]);
	tooltipDemos.push({
		chartId: "v-tip-pie",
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
		`<div class="demo-stack">${donutchart({ ...donutCfg, id: "v-tip-donut", centerLabel: "sum", centerLabelColor: "#ffffff" })}${legend({ ...donutCfg, class: "demo-custom-vars", showValues: true })}</div>`,
		"DonutChart + CSS-var Legend Overrides + Custom Styled Tooltip",
	]);
	tooltipDemos.push({
		chartId: "v-tip-donut",
		data: donutCfg.data,
		labels: donutCfg.labels,
		placement: "top",
		className: "demo-custom-tooltip",
		formatMode: "percentage",
	});

	const gradBarCfg = {
		data: [200, 80, 140, 170],
		labels: ["Mon", "Tue", "Wed", "Thu"],
		gradientColors: ["#ff00ff", "#ffff00", "#00ffff"],
		gradientMode: "continuous" as const,
	};
	galleryPairs.push([
		`<div class="demo-stack">${barchart({ ...gradBarCfg, id: "v-tip-grad" })}${legend({ labels: gradBarCfg.labels, data: gradBarCfg.data, fillColors: ["#ff00ff", "#ffff00", "#00ffff", "#a855f7"], showValues: true, styled: false, class: "demo-unstyled-legend" })}</div>`,
		"Continuous Gradient Bar (skips mask) + Unstyled Legend (styled: false)",
	]);
	tooltipDemos.push({
		chartId: "v-tip-grad",
		data: gradBarCfg.data,
		labels: gradBarCfg.labels,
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
		`<div class="demo-stack">${linechart(lineCfg)}${legend({ ...lineCfg, swatchShape: "line" })}</div>`,
		"LineChart + Line Swatch Legend (no tooltips yet)",
	]);

	assertEquals(galleryPairs.length, 6);
});

afterAll(() => {
	buildGalleryPage(
		"Vanilla Legend and Tooltips",
		galleryPairs,
		GALLERY_LEGEND_DEMO_STYLES,
		buildTooltipDemoScript(tooltipDemos),
	);
});
