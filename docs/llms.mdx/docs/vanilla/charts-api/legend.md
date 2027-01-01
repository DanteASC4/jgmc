# Legend (/docs/vanilla/charts-api/legend)

# `legend` [#legend]

Returns an HTML `<ul class="jgmc-legend">` string using the same `labels`, `fillColors`/`colors`, and `data` options you pass to your charts.

```ts
import { legend } from '@jgmc/vanilla';

const html = legend(options);
```

Works on both server and client since it just returns a string. For styling classes and CSS variables, check out [Chart Classes](/docs/guides/chart-classes#legend-classes).

<Callout title="Important" type="warn">
For explanations of each parameter click the row to expand it!
</Callout>

## Options [#options]

<AutoTypeTable path="./types/vanilla.ts" name="LegendOptions" />

Check out [Legend & Tooltips Examples](/docs/vanilla/examples/legend-tooltip-examples) to see it in action.