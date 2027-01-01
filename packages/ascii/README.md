# Just Give Me Charts! (ASCII)

<p align="center">
 <img height="250" width="250" src="https://jgmc.dev/imgs/dalogo.avif" />
</p>

Flexible, straightforward terminal charts at the speed of data.

Render ANSI-styled bar charts, stacked bar charts, and high-resolution Unicode Braille or box-drawing line charts as plain strings in `<1ms` for CLIs, TUIs, logs, and dashboards.

This README is an overview—see the [Docs Website](https://jgmc.dev/docs) for full documentation!

More links:
- ["Why make or use this lib"](https://jgmc.dev/docs/why-jgmc)
- [Changelog](https://jgmc.dev/docs/changelog)
- [Roadmap](https://jgmc.dev/docs/roadmap)

![](https://jgmc.dev/imgs/hsep.avif)

## Features

- Chart Types
  - Bar chart (`asciiBarchart`)
  - Stacked bar chart (`asciiBarchartStacked`)
  - Line chart (`asciiLinechart` — `"braille"` and `"box"` styles, optional area fill)
- Styling options
  - Named ANSI colors, `#hex`, `{ r, g, b }`, and 24-bit RGB gradients (`"individual"` and `"continuous"`)
  - Preset (`"solid"`, `"dark"`, `"medium"`, `"light"`) or custom bar characters
  - Placement options (`"bottom"`, `"top"`, `"left"`, `"right"`) for bar charts
  - Whole-chart `intensity` (`"dim"`, `"normal"`, `"bold"`) and styled titles (`titleAlign`, `titleColor`, `titleIntensity`, `titleUnderline`)
- Labels
  - Data labels (`"literal"`, `"percentage"`, or custom formatter function)
  - Category / series labels and X-axis labels
- String output
  - Returns plain ANSI strings you can log, pipe, or embed in any TUI framework.

![](https://jgmc.dev/imgs/hsep.avif)

## Installation

```sh
npm i @jgmc/ascii
```

```sh
pnpm i @jgmc/ascii
```

```sh
bun i @jgmc/ascii
```

```sh
deno i npm:@jgmc/ascii
```

![](https://jgmc.dev/imgs/hsep.avif)

## Quick start

```ts
import { asciiBarchart, asciiLinechart } from "@jgmc/ascii";

console.log(
	asciiBarchart({
		data: [50, 100, 30],
		height: 10,
		width: 24,
		colors: ["cyan", "magenta", "yellow"],
		labels: ["Q1", "Q2", "Q3"],
		dataLabels: "literal",
		title: "Quarterly",
	}),
);

console.log(
	asciiLinechart({
		data: [15, 40, 32, 75, 60, 95],
		width: 36,
		height: 10,
		gradientColors: ["#ff00ff", "#00ffff"],
		area: true,
		title: "Trend",
	}),
);
```

![](https://jgmc.dev/imgs/hsep.avif)

## Documentation

[Docs Website](https://jgmc.dev/docs)