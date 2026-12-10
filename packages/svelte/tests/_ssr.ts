import { dirname, fromFileUrl, resolve, toFileUrl } from "jsr:@std/path";
import { compile } from "../node_modules/svelte/src/compiler/index.js";
import { render } from "../node_modules/svelte/src/server/index.js";

const pkgRoot = resolve(dirname(fromFileUrl(import.meta.url)), "..");
const svelteInternalServerUrl = toFileUrl(
	resolve(pkgRoot, "node_modules/svelte/src/internal/server/index.js"),
).href;
const coreModUrl = toFileUrl(resolve(pkgRoot, "../core/mod.ts")).href;

const compiledCache = new Map<string, string>();
const componentCache = new Map<string, Parameters<typeof render>[0]>();
let renderCounter = 0;

const compileSvelteToDataUrl = (absPath: string): string => {
	const cached = compiledCache.get(absPath);
	if (cached) return cached;

	const source = Deno.readTextFileSync(absPath);
	let { code } = compile(source, {
		filename: absPath,
		generate: "server",
	}).js;

	code = code.replace(
		/["']svelte\/internal\/server["']/g,
		JSON.stringify(svelteInternalServerUrl),
	);
	code = code.replace(/["']@jgmc\/core["']/g, JSON.stringify(coreModUrl));

	const dir = dirname(absPath);
	code = code.replace(
		/from\s+["'](\.[^"']+\.svelte)["']/g,
		(_match: string, relPath: string) => {
			const depUrl = compileSvelteToDataUrl(resolve(dir, relPath));
			return `from ${JSON.stringify(depUrl)}`;
		},
	);

	const bytes = new TextEncoder().encode(code);
	let binary = "";
	for (const byte of bytes) {
		binary += String.fromCharCode(byte);
	}
	const dataUrl = `data:text/javascript;base64,${btoa(binary)}`;
	compiledCache.set(absPath, dataUrl);
	return dataUrl;
};

export const renderSvelteChart = async <P extends Record<string, unknown>>(
	componentName: string,
	props: P,
): Promise<string> => {
	const absPath = resolve(pkgRoot, "src/lib", `${componentName}.svelte`);
	let Component = componentCache.get(absPath);
	if (!Component) {
		const mod = await import(compileSvelteToDataUrl(absPath));
		Component = mod.default;
		if (!Component) {
			throw new Error(`Failed to load default export for ${componentName}`);
		}
		componentCache.set(absPath, Component);
	}

	const { body } = render(Component, {
		props,
		idPrefix: `c${++renderCounter}`,
	});
	return body.replace(/<!--[\s\S]*?-->/g, "").trim();
};
