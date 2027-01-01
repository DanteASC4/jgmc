# Tooltips (/docs/vanilla/charts-api/tooltips)

# `attachTooltips` [#attachtooltips]

Hooks up Popover tooltips (with automatic viewport flipping and clamping) to a rendered `barchart`, `barchartStacked`, `piechart`, or `donutchart` `<svg>` — or a wrapper element around it.

```ts
import { attachTooltips } from '@jgmc/vanilla';

const cleanup = attachTooltips(target, options);

// Call cleanup() when removing the chart
cleanup();
```

- `target` can be the `<svg>` element itself (e.g. from [`toSvgElement`](/docs/vanilla/charts-api/dom)) or a container holding it.
- Returns a `cleanup()` function that removes all listeners, restores `tabindex` / `pointer-events`, and removes the tooltip element.
- Supports hover on desktop, tap-to-toggle on touch, and keyboard focus (`tabindex="0"` when `focusable: true`).
- For styling classes and CSS variables, see [Chart Classes](/docs/guides/chart-classes#tooltip-classes--attributes).

<Callout title="Important" type="warn">
For explanations of each parameter click the row to expand it!
</Callout>

## Options [#options]

<AutoTypeTable path="./types/vanilla.ts" name="VanillaTooltipOptions" />

## Formatter Context (`TooltipContext`) [#formatter-context-tooltipcontext]

Passed into your `format(ctx)` callback:

<AutoTypeTable path="./types/core.ts" name="TooltipContext" />

Check out [Legend & Tooltips Examples](/docs/vanilla/examples/legend-tooltip-examples) to see it in action.