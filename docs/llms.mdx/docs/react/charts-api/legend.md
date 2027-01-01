# Legend (/docs/react/charts-api/legend)

# `<Legend />` [#legend-]

Renders a `<ul className="jgmc-legend">` using the same `labels`, `fillColors`/`colors`, and `data` props you pass to your charts.

```tsx
import { Legend } from '@jgmc/react';

<Legend
  labels={['Alpha', 'Beta', 'Gamma']}
  fillColors={['#38bdf8', '#f472b6', '#a78bfa']}
  data={[50, 100, 30]}
  showValues="percentage"
/>;
```

Uses `className` instead of `class` like the rest of `@jgmc/react`, and works fine with SSR. For styling classes and CSS variables, check out [Chart Classes](/docs/guides/chart-classes#legend-classes).

<Callout title="Important" type="warn">
For explanations of each parameter click the row to expand it!
</Callout>

## Props [#props]

<AutoTypeTable path="./types/react.ts" name="LegendProps" />

Check out [Legend & Tooltips Examples](/docs/react/examples/react-legend-tooltip-examples) to see it in action.