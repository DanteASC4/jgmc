# Changelog (/docs/changelog)

# 0.5.8 [#058]

<span className="text-green-400 font-bold">New</span>

- **Legend & Tooltip Helpers** across `@jgmc/vanilla`, `@jgmc/react`, and `@jgmc/svelte`!
  - See the <Link to="/docs/guides/legends-and-tooltips">Legends & Tooltips Guide</Link> for how they work and how to style them.
- `@jgmc/core`
  - Added `resolveLegendItems`, `LegendDefaults`, `LegendOptions`, `LegendOrientation`, `LegendSwatchShape`, and `ResolvedLegendItem`
  - Added `resolveTooltipEntries`, `formatTooltipText`, `calcTooltipCoords`, `TooltipDefaults`, `TOOLTIP_BASE_CSS`, `TooltipOptions`, `TooltipContext`, `TooltipFormatter`, `TooltipPlacement`, and `RectLike`
  - Added `classNames.legendEle`, `legendItemEle`, `legendSwatchEle`, `legendLabelEle`, `legendValueEle`, and `tooltipEle`
- `@jgmc/vanilla`
  - Added `legend(options)` to generate an HTML `<ul>` legend string
  - Added `attachTooltips(target, options)` for Popover tooltips (returns a cleanup function)
  - Added `toSvgElement(svg)` to turn a chart SVG string into a real `<svg>` DOM element
- `@jgmc/react`
  - Added `<Legend />` component and `LegendProps`
  - Added `useTooltips(options)` hook and `ReactTooltipOptions`
- `@jgmc/svelte`
  - Added `<Legend />` Svelte 5 component
  - Added `tooltips(options)` Svelte 5 attachment (`{@attach tooltips(options)}`) and `SvelteTooltipOptions`

# 0.5.7 [#057]

<span className="text-green-400 font-bold">New</span>

- `@jgmc/ascii`
  - New package for ASCII-based chart output!
  - Has the following charts available:
    - `asciiBarchart`
    - `asciiBarchartStacked`
    - `asciiLinechart`
  - Loads of options for each as usual.

# 0.5.6 [#056]

<span className="text-green-400 font-bold">New</span>

- `@jgmc/*`
  - Added optional `id` and `class` (`className` in React) on the root `<svg>` across all charts, with a consistent default `jgmc-svg` class
  - Added custom `dataLabels` formatter function support `(value, index, sum) => string` across all charts
  - Added line chart area fill support (`fillColors`, `area` shorthand, and individual/continuous `areaGradientColors` linear gradients) with the `.jgmc-area` class
- `@jgmc/core`
  - Added `mergeClassNames`, `buildAreaPath`, `DataLabelFormatter`, `DataLabelOption`, and `classNames.areaEle`
- `@jgmc/react`
  - Added `DonutChartProps`, `LineChartProps`, `PieChartProps`, and `UseReactClassName<T>` helper type

<span className="text-blue-400 font-bold">Fixes</span>

- `@jgmc/*`
  - Removed unused Deno runtime shims from npm builds and upgraded `@deno/dnt` to `0.44.0`
- `@jgmc/core`
  - Fixed npm build emitting nested `package` metadata instead of top-level `license`, `repository`, `bugs`, `keywords`, and `sideEffects`
- `@jgmc/react`
  - Fixed relative `@jgmc/core` type import in `types.ts` that caused duplicated `core/` type output and nested `./esm/react/mod.js` entrypoints in the npm build

# 0.5.5 [#055]

<span className="text-blue-400 font-bold">Fixes</span>

- `@jgmc/core`
  - Removed invalid `deg` unit from `formatGradientDirection` (`gradientTransform` now outputs valid unitless SVG `rotate(angle,0.5,0.5)` values)
- `@jgmc/vanilla`
  - Added `fill="none"` to `linechart` paths so lines no longer inherit fills
  - Wired up individual gradient strokes and continuous gradient masking paths on `linechart`
  - Fixed multi-line `linechart` labels, image labels, and data labels only rendering on the last line
  - Fixed `linechart` endpoint image label vertical centering and bounds clamping
- `@jgmc/react`
  - Fixed multi-line `LineChart` labels, image labels, and data labels only rendering on the last line
  - Fixed `LineChart` endpoint image label vertical centering and bounds clamping

# 0.5.4 [#054]

<span className="text-green-400 font-bold">New</span>

- `@jgmc/svelte`
  - Svelte 5 native distribution released (`BarChart`, `BarChartStacked`, `PieChart`, `DonutChart`, `LineChart`, and exported option types)

# 0.5.3 [#053]

<span className="text-blue-400 font-bold">Fixes</span>

- `@jgmc/core`
  - README updated
- `@jgmc/vanilla`
  - README updated
- `@jgmc/react`
  - Add key to gradient elements for react warning
  - Remove `react` as dependency, should be just peer dep
  - Export all types too

# 0.5.2 [#052]

<span className="text-green-400 font-bold">New</span>

- **NEW PACKAGE!** `@jgmc/react`! Contains memoized react components for each chart type.
  - `<BarChart />`
  - `<BarChartStacked />`
  - `<DonutChart />`
  - `<PieChart />`
  - `<LineChart />`

<span className="text-blue-400 font-bold">Fixes</span>

- `@jgmc/vanilla`
  - `barchart` & `barchartstacked`
    - Fix: add image label width/height to created image labels
    - Fix: improper sizing when given datapoints that exceeded given width/height

# 0.5.1 [#051]

<span className="text-blue-400 font-bold">Fixes</span>

- This release is mainly just a version bump to update `README` links to the updated docs site!

# v0.5.0 [#v050]

<h1 className="text-center text-3xl font-extrabold lg:text-3xl 2xl:text-5xl">
  <div className="*:my-8 bg-linear-to-r from-red-500 via-cyan-500 to-red-500 bg-size-[200%_100%] bg-clip-text text-transparent animate-[mov-grad_6s_linear_infinite] [animation-delay:-300ms] inline-block">
    Major&nbsp;
  </div>
  <div className="*:my-8 bg-linear-to-r from-cyan-500 via-red-500 to-cyan-500 bg-size-[200%_100%] bg-clip-text text-transparent animate-[mov-grad_6s_linear_infinite] [animation-delay:-600ms] inline-block">
    Update!
  </div>
</h1>

<span className="text-rose-500 font-bold">Dev Note</span>

This is the biggest update yet by far. The entire library has been migrated to a monorepo structure with scoped packages, allowing for framework specific exports, additional optimizations, and more! Framework specific exports is also the next big feature I'm working on.

As such, the name of the package has changed, gone is `toomanycharts` and in is `@jgmc/...`!

Previously all functionality lived under `toomanycharts`, but now the math & framework agnostic code lives in `@jgmc/core`. Additionally I had one single dependency in-use for creating charts `linkedom` which is a fantastic library, but as part of this move I've removed it & am now just using strings!

This has allowed for a `3x` speed increase, a smaller bundle size, and means aside from the `@jgmc/core` package there are now zero dependencies! Additionally strings are incredibly flexible, so right out of the box `@jgmc/vanilla` is completely SSR compatible, and can technically be used anywhere you can use a string!

That being said framework specific exports are still on the way, so that framework strengths can be properly utilized, but in the meantime you can use `@jgmc/vanilla` in any framework, and it's already SSR compatible!

Not only that but aside from a few exceptions, everything should work pretty much the same in terms of usage, aside from the output.

<span className="text-red-400 font-bold">Breaking Changes</span>

- installation moved!
  - `toomanycharts` is now `@jgmc/vanilla`
  - `@jgmc/core` for math & framework agnostic code
- removed `linkedom` dependency, now just using strings for charts
- all charts under `@jgmc/vanilla` return strings

# 0.2.3 [#023]

<span className="text-red-400 font-bold">Breaking Changes</span>

- Removed `classes` option from all charts
  - replacing with sensible default classes applied to chart elements
  - See <Link to="/docs/guides/chart-classes">Charts Classes</Link> for more info

# 0.2.2 [#022]

<span className="text-rose-500 font-bold">Dev Note</span>

After a long break I came back and finished up the initial implementation of the `asciiBarchart` I'd been working on. While I plan to continue with ASCII chart types I felt there was still plenty more worthwhile things to add in to SVG charts. The big one being two very common chart types - pie & donut charts! Those have both been added.

Next up I will be doing some cleanup / refinement of the codebase. Standardizing some things across chart types, doing some type naming adjustments, etc... You can check the `TODO.md` in the repo for specifics.

After cleanup & refinement I'll be doing work on getting framework specific exports working.

<span className="text-green-400 font-bold">New</span>

- `piechart`
  - 
<Link to="/docs/vanilla/charts-api/piechart">
API
</Link>


  - 
<Link to="/docs/vanilla/examples/piechart-examples">
Examples
</Link>


- `donutchart`
  - 
<Link to="/docs/vanilla/charts-api/donutchart">
API
</Link>


  - 
<Link to="/docs/vanilla/examples/donutchart-examples">
Examples
</Link>



<span className="text-magenta-400 font-bold">Experimental</span>

Experimental features are features that are in the early stages of development, and may be subject to change or removal without a major version bump.

- `asciiBarchart`
  - 
<Link to="/docs/ascii/charts-api/ascii-barchart">
API
</Link>


  - 
<Link to="/docs/ascii/examples/ascii-barchart-examples">
Examples
</Link>



# 0.2.1 [#021]

<span className="text-red-400 font-bold">Breaking Changes</span>

- `colors` is now `fillColors`

<span className="text-green-400 font-bold">New</span>

- Added `strokeColors` to `barchart` and `barchartStacked`
- Added `strokeWidths` to `barchart` and `barchartStacked`

# 0.2.0 [#020]

<span className="text-green-400 font-bold">New</span>

- Revamped labeling system:
  - dataLabels: 'literal' or 'percentage' for automatic value / percentage labels on bars
  - imageLabels: supply images (with optional topText / bottomText) for bar and line charts
  - Support for combining normal labels, dataLabels, and imageLabels simultaneously
  - Improved docs with styling guidance (labelClass, image label grouping classes)
- Website updated

# 0.1.9 [#019]

<span className="text-blue-400 font-bold">Fixes</span>

- Fixed issue with linear gradients being incorrectly set for `barchart`
- Fixed an issue where `max` for barcharts was not being properly allowed

<span className="text-green-400 font-bold">New</span>

- Few new parameters that are on the more advanced in usage
  - `all chart types`
    - `vWidth` tied to resulting `viewBox` width
    - `vHeight` tied to resulting `viewBox` height
  - `linechart`
    - `min` allows for the `min-y` of `viewBox`
- `linechart` can now properly handle negative values

# 0.1.8 [#018]

<span className="text-blue-400 font-bold">Fixes</span>

- Removed some console logs from `linechart`

# 0.1.7 [#017]

<span className="text-blue-400 font-bold">Fixes</span>

- Fixed `lineType: "smooth"`
  - All lines now perfectly smooth, regardless of the amount of datapoints!
- Fixed issue with incorrect automatic y-values for linecharts

# 0.1.6 [#016]

We've got linecharts! That's right this update introduces the `linechart` function.

<span className="text-green-400 font-bold">New</span>

- `linechart`
  - 
<Link to="/docs/vanilla/charts-api/linechart">
API
</Link>


  - 
<Link to="/docs/vanilla/examples/linechart-examples">
Examples
</Link>



# 0.1.1 [#011]

This update notably includes the new `barchartStacked` function, along with some new options.

<span className="text-green-400 font-bold">New</span>

- New chart: `barchartStacked`
- New option for `barchart` and `barchartStacked`
  - `labelColors` allows for coloring the labels separately
  - not required

<span className="text-red-400 font-bold">Breaking Changes</span>

- `textClass` is now `labelClass`
- `textGroupClass` is now`labelGroupClass`