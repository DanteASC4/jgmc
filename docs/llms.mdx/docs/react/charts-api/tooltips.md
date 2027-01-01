# Tooltips (/docs/react/charts-api/tooltips)

# `useTooltips` [#usetooltips]

Returns a ref callback that hooks up Popover tooltips (with automatic viewport flipping and clamping) to a chart wrapper or directly to a chart `<svg>`.

```tsx
import { BarChart, useTooltips } from '@jgmc/react';

export function MyChart() {
  const config = {
    data: [50, 100, 30],
    labels: ['Q1', 'Q2', 'Q3'],
    fillColors: ['#38bdf8', '#f472b6', '#a78bfa'],
  };
  const tooltipRef = useTooltips(config);

  return (
    <div ref={tooltipRef}>
      <BarChart {...config} />
    </div>
  );
}
```

- Pass the returned ref to a wrapper `<div>` around `<BarChart />`, `<BarChartStacked />`, `<PieChart />`, or `<DonutChart />` (or directly to `ref` on `<BarChart />` / `<BarChartStacked />`).
- Safe with SSR, updates when options change, and cleans up automatically on unmount.
- Inline `format` callbacks are kept in a ref internally, so you don't need to memoize them.
- Uses `className` instead of `class`. See [Chart Classes](/docs/guides/chart-classes#tooltip-classes--attributes) for CSS variables and overrides.

<Callout title="Important" type="warn">
For explanations of each parameter click the row to expand it!
</Callout>

## Options [#options]

<AutoTypeTable path="./types/react.ts" name="ReactTooltipOptions" />

## Formatter Context (`TooltipContext`) [#formatter-context-tooltipcontext]

Passed into your `format(ctx)` callback:

<AutoTypeTable path="./types/core.ts" name="TooltipContext" />

Check out [Legend & Tooltips Examples](/docs/react/examples/react-legend-tooltip-examples) to see it in action.