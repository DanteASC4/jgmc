# Charts Classes (/docs/guides/chart-classes)

# Chart Classes [#chart-classes]

JGMC adds default `jgmc-*` class names to chart SVG elements, legends, and tooltips (all exported as `classNames` from `@jgmc/core`).

If you pass your own `class` (`className` in React) or `id`, it gets appended alongside the default root class rather than replacing it.

## Chart SVG Classes [#chart-svg-classes]

| Class | Element | What it's on |
| --- | --- | --- |
| `.jgmc-svg` | `<svg>` | Root `<svg>` of every chart. |
| `.jgmc-rect` | `<rect>` | Bars and stacked bar segments. |
| `.jgmc-path` | `<path>` | Line chart paths and pie/donut slices. |
| `.jgmc-area` | `<path>` | Filled area under line charts when `area`, `fillColors`, or `areaGradientColors` is used. |
| `.jgmc-group` | `<g>` | Grouping element (e.g. stacked bar groups). |
| `.jgmc-text` | `<text>` | Standard labels and data labels. |
| `.jgmc-image-label-group` | `<g>` | Group wrapping an image label and its `topText` / `bottomText`. |
| `.jgmc-image-label` | `<image>` | Image element inside an image label. |
| `.jgmc-center-label` | `<text>` | Center label on pie and donut charts. |


<Callout type="info">
Note that chart elements are SVG elements, so CSS properties like `color` or
`background` won't work here — use SVG properties like `fill` and `stroke`
instead.
</Callout>



## Legend Classes [#legend-classes]

| Class | Element | What it's on |
| --- | --- | --- |
| `.jgmc-legend` | `<ul>` | Root legend list. |
| `.jgmc-legend-item` | `<li>` | Each legend row/item. |
| `.jgmc-legend-swatch` | `<span>` | Color swatch (`aria-hidden="true"`). |
| `.jgmc-legend-label` | `<span>` | Label text. |
| `.jgmc-legend-value` | `<span>` | Formatted value text when `showValues` is set. |

### Legend CSS Variables [#legend-css-variables]

When `styled` is `true` (default), inline styles read these variables so you can tweak them from any parent element:

| Variable | Default | Used For |
| --- | --- | --- |
| `--jgmc-legend-gap` | `0.75rem` (`0.5rem` for `column`) | Gap between items |
| `--jgmc-legend-item-gap` | `0.375rem` | Gap between swatch, label, and value |
| `--jgmc-legend-value-opacity` | `0.75` | Opacity of `.jgmc-legend-value` |
| `--jgmc-swatch-size` | `0.75rem` | Size for `square` and `circle` swatches |
| `--jgmc-swatch-width` | `1rem` | Width for `line` swatches |
| `--jgmc-swatch-thickness` | `0.1875rem` | Height for `line` swatches |
| `--jgmc-swatch-radius` | `0.125rem` (`9999px` for `line`) | Swatch corner radius |

## Tooltip Classes & Attributes [#tooltip-classes--attributes]

| Class / Attribute | Element | What it's on |
| --- | --- | --- |
| `.jgmc-tooltip` | `<div>` | The tooltip element (`popover="manual"`, `role="tooltip"`). |
| `data-placement` | `<div>` | Final placement (`"top"`, `"bottom"`, `"left"`, or `"right"`) after viewport flip detection. |

### Tooltip CSS Variables [#tooltip-css-variables]

When `styled` is `true` (default), JGMC injects a single `:where(.jgmc-tooltip)` stylesheet backed by these variables:

| Variable | Default |
| --- | --- |
| `--jgmc-tooltip-bg` | `#111827` |
| `--jgmc-tooltip-color` | `#f9fafb` |
| `--jgmc-tooltip-padding` | `0.25rem 0.5rem` |
| `--jgmc-tooltip-border` | `none` |
| `--jgmc-tooltip-radius` | `0.25rem` |
| `--jgmc-tooltip-font-size` | `0.8125rem` |
| `--jgmc-tooltip-shadow` | `0 2px 8px rgba(0,0,0,0.2)` |

Because it's wrapped in `:where(...)`, any rule you write on `.jgmc-tooltip` or a custom class wins without `!important`. If you'd rather skip the default styles altogether, pass `styled: false`.