// deno-coverage-ignore-file

import { ensureDirSync } from "jsr:@std/fs";
import { dirname, fromFileUrl, join, resolve } from "jsr:@std/path";
import {
	resolveTooltipEntries,
	TOOLTIP_BASE_CSS,
	type TooltipPlacement,
} from "../../packages/core/mod.ts";

export type SaveablePairs = (
	| [SVGElement | string]
	| [SVGElement | string, string]
)[];

export type GalleryTooltipDemo = {
	chartId: string;
	data: number[] | number[][];
	labels?: string[];
	placement?: TooltipPlacement;
	styled?: boolean;
	className?: string;
	formatMode?: "default" | "percentage" | "stacked";
};

export const GALLERY_LEGEND_DEMO_STYLES = `
.demo-stack {
	display: flex;
	flex-direction: column;
	gap: 0.75rem;
	align-items: flex-start;
}
.demo-custom-vars {
	--jgmc-legend-gap: 1.25rem;
	--jgmc-swatch-size: 1rem;
	--jgmc-swatch-radius: 0.35rem;
	--jgmc-legend-value-opacity: 0.9;
	font-family: monospace;
}
.demo-unstyled-legend {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, max-content));
	gap: 0.5rem 1.25rem;
	list-style: none;
	padding: 0.5rem 0.75rem;
	margin: 0;
	border: 1px solid rgba(255, 255, 255, 0.25);
	border-radius: 0.5rem;
}
.demo-unstyled-legend .jgmc-legend-item {
	display: flex;
	align-items: center;
	gap: 0.5rem;
}
.demo-unstyled-legend .jgmc-legend-swatch {
	width: 0.85rem;
	height: 0.85rem;
	border-radius: 2px;
	display: inline-block;
}
.demo-unstyled-legend .jgmc-legend-value {
	color: #93c5fd;
	font-family: monospace;
}
.demo-custom-tooltip {
	background: #312e81;
	border: 1px solid #818cf8;
	font-family: monospace;
}
`;

export const buildTooltipDemoScript = (demos: GalleryTooltipDemo[]): string => {
	const serialized = demos.map((d) => ({
		chartId: d.chartId,
		placement: d.placement ?? "top",
		styled: d.styled ?? true,
		className: d.className ?? "",
		formatMode: d.formatMode ?? "default",
		entries: resolveTooltipEntries(d.data, d.labels),
	}));

	return `<script>
(() => {
	const baseCss = ${JSON.stringify(TOOLTIP_BASE_CSS)};
	const demos = ${JSON.stringify(serialized)};

	const ensureStyles = () => {
		if (document.querySelector('style[data-jgmc-tooltip="true"]')) return;
		const style = document.createElement("style");
		style.setAttribute("data-jgmc-tooltip", "true");
		style.textContent = baseCss;
		document.head.appendChild(style);
	};

	const formatCtx = (ctx, mode) => {
		if (mode === "percentage") {
			const pct = ctx.sum > 0 ? ((ctx.value / ctx.sum) * 100).toFixed(1) : "0.0";
			return (ctx.label ? ctx.label + ": " : "") + ctx.value + " (" + pct + "%)";
		}
		if (mode === "stacked") {
			return (ctx.label || "Bar " + (ctx.barIndex + 1)) + " · Seg " + (ctx.segmentIndex + 1) + ": " + ctx.value + " / " + ctx.barTotal;
		}
		return ctx.label ? ctx.label + ": " + ctx.value : String(ctx.value);
	};

	const rawCoords = (tr, tip, placement, off) => {
		if (placement === "bottom") {
			return { top: tr.bottom + off, left: tr.left + (tr.width - tip.width) / 2 };
		}
		if (placement === "left") {
			return { top: tr.top + (tr.height - tip.height) / 2, left: tr.left - tip.width - off };
		}
		if (placement === "right") {
			return { top: tr.top + (tr.height - tip.height) / 2, left: tr.right + off };
		}
		return { top: tr.top - tip.height - off, left: tr.left + (tr.width - tip.width) / 2 };
	};

	const calcCoords = (tr, tip, placement) => {
		const off = 8;
		const vw = window.innerWidth;
		const vh = window.innerHeight;
		let p = placement;
		let c = rawCoords(tr, tip, p, off);
		if (p === "top" && c.top < off && tr.bottom + off + tip.height <= vh - off) {
			p = "bottom"; c = rawCoords(tr, tip, p, off);
		} else if (p === "bottom" && c.top + tip.height > vh - off && tr.top - off - tip.height >= off) {
			p = "top"; c = rawCoords(tr, tip, p, off);
		} else if (p === "left" && c.left < off && tr.right + off + tip.width <= vw - off) {
			p = "right"; c = rawCoords(tr, tip, p, off);
		} else if (p === "right" && c.left + tip.width > vw - off && tr.left - off - tip.width >= off) {
			p = "left"; c = rawCoords(tr, tip, p, off);
		}
		const maxL = Math.max(off, vw - tip.width - off);
		const maxT = Math.max(off, vh - tip.height - off);
		return {
			top: Math.min(Math.max(c.top, off), maxT),
			left: Math.min(Math.max(c.left, off), maxL),
			placement: p,
		};
	};

	demos.forEach((demo) => {
		const svg = document.getElementById(demo.chartId);
		if (!svg) return;
		if (demo.styled) ensureStyles();

		const shapes = Array.from(svg.querySelectorAll(".jgmc-rect, .jgmc-path")).filter(
			(el) => !el.closest("mask") && !el.classList.contains("jgmc-area"),
		);
		svg.querySelectorAll(".jgmc-text, .jgmc-image-label-group, .jgmc-image-label, .jgmc-center-label").forEach((el) => {
			el.style.pointerEvents = "none";
		});
		const shapeMap = new WeakMap();
		for (let i = 0; i < Math.min(shapes.length, demo.entries.length); i++) {
			shapeMap.set(shapes[i], demo.entries[i]);
			if (!shapes[i].hasAttribute("tabindex")) shapes[i].setAttribute("tabindex", "0");
		}

		const tip = document.createElement("div");
		tip.setAttribute("popover", "manual");
		tip.setAttribute("role", "tooltip");
		tip.setAttribute("data-placement", demo.placement);
		tip.className = demo.className ? "jgmc-tooltip " + demo.className : "jgmc-tooltip";
		document.body.appendChild(tip);

		let active = null;
		const hide = () => {
			active = null;
			try { tip.hidePopover(); } catch {}
		};
		const show = (el) => {
			const ctx = shapeMap.get(el);
			if (!ctx) return;
			active = el;
			tip.textContent = formatCtx(ctx, demo.formatMode);
			tip.showPopover();
			const c = calcCoords(el.getBoundingClientRect(), tip.getBoundingClientRect(), demo.placement);
			tip.setAttribute("data-placement", c.placement);
			tip.style.top = c.top + "px";
			tip.style.left = c.left + "px";
		};

		svg.addEventListener("pointerover", (e) => {
			if (e.pointerType === "touch") return;
			if (shapeMap.has(e.target)) show(e.target);
		});
		svg.addEventListener("pointerout", (e) => {
			if (e.pointerType === "touch" || !active) return;
			if (e.target === active && e.relatedTarget !== active) hide();
		});
		svg.addEventListener("pointerdown", (e) => {
			if (e.pointerType !== "touch") return;
			if (shapeMap.has(e.target)) active === e.target ? hide() : show(e.target);
		});
		document.addEventListener("pointerdown", (e) => {
			if (active && !shapeMap.has(e.target)) hide();
		});
		svg.addEventListener("focusin", (e) => {
			if (shapeMap.has(e.target)) show(e.target);
		});
		svg.addEventListener("focusout", (e) => {
			if (active && e.target === active && e.relatedTarget !== active) hide();
		});
	});
})();
</script>`;
};

const helpersDir = dirname(fromFileUrl(import.meta.url));
const galleryDir = () => resolve(helpersDir, "out");
const galleryP = (name: string) => join(galleryDir(), `${name}.html`);

export const buildGalleryPage = (
	gname: string,
	data: SaveablePairs,
	extraStyles?: string,
	extraScripts?: string,
) => {
	if (Deno.env.get("BUILD")) return;
	const viewable = data.map((maybepair) => {
		return `<div class="svg-view">
<span>${maybepair[1] ?? ""}</span>
${typeof maybepair[0] === "string" ? maybepair[0] : maybepair[0].outerHTML}
</div>`;
	});

	const dblClickCopyScript = `<script>
document.querySelectorAll('.svg-view').forEach(view => {
	view.addEventListener('dblclick', () => {
		const svg = view.querySelector('svg');
		if (!svg) return;
		const svgString = svg.outerHTML;
		// const svgString = new XMLSerializer().serializeToString(svg);
		navigator.clipboard.writeText(svgString).then(() => {
			console.log('SVG copied to clipboard!');
		}).catch(err => {
			console.error('Failed to copy SVG: ', err);
		});
	});
});
</script>`;

	const page = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${gname}</title>
    <link rel="stylesheet" href="./app.css" />
		${extraStyles ? `<style>${extraStyles}</style>` : ""}
  </head>
  <body>
    ${viewable.join("\n")}
		${dblClickCopyScript}
		${extraScripts ?? ""}
  </body>
</html>`;

	const out = galleryP(gname.replaceAll(" ", "").toLowerCase());
	ensureDirSync(galleryDir());
	Deno.writeTextFileSync(out, page);
};
