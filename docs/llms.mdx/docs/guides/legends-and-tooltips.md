# Legends & Tooltips (/docs/guides/legends-and-tooltips)

# Legends & Tooltips [#legends--tooltips]

JGMC includes small, optional helpers for **legends** and **tooltips** across `@jgmc/vanilla`, `@jgmc/react`, and `@jgmc/svelte`.

Both take the same `data`, `labels`, and `fillColors` / `colors` options you're already passing to your charts, so you can define your chart config once and pass it straight in.

<HelperDemo type="piechart" options={{"data":[45,30,25],"labels":["Desktop","Mobile","Tablet"],"fillColors":["#38bdf8","#f472b6","#a78bfa"],"size":200}} legend={{"showValues":"percentage","swatchShape":"circle"}} tooltip={{"formatPreset":"percentage"}} caption="Hover, tap, or Tab-focus any slice to try the tooltip." />

## Across Packages [#across-packages]

| Package | Legend | Tooltips | Docs |
| --- | --- | --- | --- |
| `@jgmc/vanilla` | `legend(options)` → HTML string | `attachTooltips(target, options)` → cleanup fn | [API](/docs/vanilla/charts-api/legend) · [Examples](/docs/vanilla/examples/legend-tooltip-examples) |
| `@jgmc/react` | `<Legend {...props} />` | `useTooltips(options)` → ref callback | [API](/docs/react/charts-api/legend) · [Examples](/docs/react/examples/react-legend-tooltip-examples) |
| `@jgmc/svelte` | `<Legend {...props} />` | `{@attach tooltips(options)}` | [API](/docs/svelte/charts-api/legend) · [Examples](/docs/svelte/examples/svelte-legend-tooltip-examples) |

## Legends [#legends]

Legends output a plain `<ul class="jgmc-legend">` where each `<li class="jgmc-legend-item">` has:

- a color swatch (`.jgmc-legend-swatch`, with `aria-hidden="true"`)
- the label text (`.jgmc-legend-label`)
- an optional formatted value (`.jgmc-legend-value`) if you turn on `showValues`

A few handy details:

- **Shared config**: pass the same `labels`, `fillColors` (or `colors` for line charts), and `data` you pass to your chart.
- **Color wrapping**: just like charts, fewer colors than items will wrap around. If you pass stacked bar data (`number[][]`), `showValues` sums each bar automatically.
- **Swatch shapes**: `"square"` (default), `"circle"`, or `"line"` (nice for line charts).
- **Layout**: `"row"` (default, wraps automatically) or `"column"`.
- **Values**: `showValues` accepts `true` / `"literal"`, `"percentage"`, or a custom `(value, index, sum) => string` function.

## Tooltips [#tooltips]

The tooltip helper hooks up delegated events on a chart `<svg>` (or a wrapper around it) and renders a single `<div popover="manual" role="tooltip" class="jgmc-tooltip">`:

- **Uses the Popover API**: renders in the top layer so it won't get clipped by `overflow: hidden` containers (and falls back to `hidden` if `showPopover` isn't supported).
- **Auto-flips & clamps**: defaults to `placement: "top"` (also supports `"bottom"`, `"left"`, `"right"`), flips to the opposite side near viewport edges, and exposes the final side on `data-placement`.
- **Mouse, touch, & keyboard**:
  - Hover on desktop
  - Tap to toggle on touch (tap outside to close)
  - Keyboard focus (`tabindex="0"` is added to chart shapes by default unless `focusable: false`)
- **Labels don't get in the way**: chart text/image labels get `pointer-events: none` while tooltips are attached (and restored on cleanup) so hovering over a label still triggers the bar or slice underneath.
- **Works on**: `barchart`, `barchartStacked`, `piechart`, and `donutchart`. For `barchartStacked`, `format(ctx)` also gives you `barIndex`, `segmentIndex`, and `barTotal`.

<Callout title="Line Charts" type="info">
Tooltips currently target discrete chart shapes (`.jgmc-rect` and `.jgmc-path`
excluding `.jgmc-area` and mask shapes), so they cover bar, stacked bar, pie,
and donut charts.
</Callout>

## Styling & CSS Variables [#styling--css-variables]

Both helpers look decent out of the box (`styled: true` by default) without needing to import a stylesheet, and you can tweak or replace the styles however you like:

- **Legends** use minimal inline styles backed by CSS variables:
  - `--jgmc-legend-gap` (`0.75rem` row / `0.5rem` column)
  - `--jgmc-legend-item-gap` (`0.375rem`)
  - `--jgmc-legend-value-opacity` (`0.75`)
  - `--jgmc-swatch-size` (`0.75rem`, for `square` and `circle`)
  - `--jgmc-swatch-width` (`1rem`, for `line`)
  - `--jgmc-swatch-thickness` (`0.1875rem`, for `line`)
  - `--jgmc-swatch-radius` (`0.125rem` for `square`, `9999px` for `line`)
- **Tooltips** inject one shared `<style data-jgmc-tooltip="true">` wrapped in `:where(.jgmc-tooltip)` — zero specificity, so your own CSS overrides it without needing `!important`. You can also tweak these CSS variables:
  - `--jgmc-tooltip-bg` (`#111827`)
  - `--jgmc-tooltip-color` (`#f9fafb`)
  - `--jgmc-tooltip-padding` (`0.25rem 0.5rem`)
  - `--jgmc-tooltip-border` (`none`)
  - `--jgmc-tooltip-radius` (`0.25rem`)
  - `--jgmc-tooltip-font-size` (`0.8125rem`)
  - `--jgmc-tooltip-shadow` (`0 2px 8px rgba(0,0,0,0.2)`)
- **Want to style everything yourself?** Pass `styled: false` and target the [built-in class names](/docs/guides/chart-classes) directly.

## Examples by Package [#examples-by-package]

<Cards>
<Card title="Vanilla Legend & Tooltips" href="/docs/vanilla/examples/legend-tooltip-examples" />

<Card title="React Legend & Tooltips" href="/docs/react/examples/react-legend-tooltip-examples" />

<Card title="Svelte Legend & Tooltips" href="/docs/svelte/examples/svelte-legend-tooltip-examples" />

<Card title="Chart Classes" href="/docs/guides/chart-classes" />
</Cards>