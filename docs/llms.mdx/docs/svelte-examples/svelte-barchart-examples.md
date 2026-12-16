# Barchart Examples (/docs/svelte-examples/svelte-barchart-examples)

# `<BarChart />` [#barchart-]

There are loads of ways to use the `<BarChart />` component in Svelte.

Import it from `@jgmc/svelte` and pass the same options as props.

## Basic Usage [#basic-usage]

<SideBySide>
```svelte
<script lang="ts">
  import { BarChart } from '@jgmc/svelte';
</script>

<h2>My Chart</h2>
<BarChart data={[50, 100, 30]} />
```

<BarChart data={[50,100,30]} />
</SideBySide>

Let's add some labels:

<SideBySide>
```svelte
<BarChart
  data={[50, 100, 30]}
  labels={['1st', '2nd', '3rd']}
/>
```

<BarChart data={[50,100,30]} labels={["1st","2nd","3rd"]} />
</SideBySide>

And place the chart on the right:

<SideBySide>
```svelte
<BarChart
  data={[50, 100, 30]}
  labels={['1st', '2nd', '3rd']}
  placement="right"
/>
```

<BarChart data={[50,100,30]} labels={["1st","2nd","3rd"]} placement="right" />
</SideBySide>

And let's make the output SVG smaller - half the default height & width:

<SideBySide>
```svelte
<BarChart
  data={[50, 100, 30]}
  labels={['1st', '2nd', '3rd']}
  placement="right"
  height={150}
  width={150}
/>
```

<BarChart data={[50,100,30]} labels={["1st","2nd","3rd"]} placement="right" height={150} width={150} />
</SideBySide>

## Built In Styling [#built-in-styling]

There's a bunch of built-in options for styling the charts!

### Color [#color]

The `fillColors` parameter allows filling of bar elements with corresponding indexes.

<SideBySide>
```svelte
<BarChart
  data={[50, 100, 30]}
  labels={['1st', '2nd', '3rd']}
  fillColors={["cyan", "magenta", "cyan"]}
/>
```

<BarChart data={[50,100,30]} labels={["1st","2nd","3rd"]} fillColors={["cyan","magenta","cyan"]} />
</SideBySide>

Colors will wrap if there are more bars than colors, which makes alternating colors trivial!

<SideBySide>
```svelte
<BarChart
  data={[50, 100, 30, 10]}
  labels={['1st', '2nd', '3rd', '4th']}
  fillColors={["cyan", "magenta"]}
/>
```

<BarChart data={[50,100,30,10]} labels={["1st","2nd","3rd","4th"]} fillColors={["cyan","magenta"]} />
</SideBySide>

### Stroke [#stroke]

Of course the bar outlines can also be customized via `strokeColors` & `strokeWidths`, both also wrapping:

<SideBySide>
```svelte
<BarChart
  data={[50, 100, 30, 10]}
  labels={['1st', '2nd', '3rd', '4th']}
  fillColors={["cyan", "magenta"]}
  strokeColors={["magenta", "cyan"]}
  strokeWidths={[3]}
/>
```

<BarChart data={[50,100,30,10]} labels={["1st","2nd","3rd","4th"]} fillColors={["cyan","magenta"]} strokeColors={["magenta","cyan"]} strokeWidths={[3]} />
</SideBySide>

### Gradients [#gradients]

Not only that but **gradients are fully supported** by default.

<SideBySide>
```svelte
<BarChart
  data={[50, 100, 30, 10]}
  labels={['1st', '2nd', '3rd', '4th']}
  gradientColors={[
    'oklch(0.7017 0.3225 328.36)',
    'oklch(0.9054 0.15455 194.769)',
  ]}
  gradientDirection={'left-to-right'}
/>
```

<BarChart data={[50,100,30,10]} labels={["1st","2nd","3rd","4th"]} gradientColors={["oklch(0.7017 0.3225 328.36)","oklch(0.9054 0.15455 194.769)"]} gradientDirection="left-to-right" />
</SideBySide>

You can also change the stops for colors by supplying a percentage along with each color in the format `color:%` like so:

<SideBySide>
```svelte
<BarChart
  data={[50, 100, 30, 10]}
  labels={['1st', '2nd', '3rd', '4th']}
  gradientColors={[
    'gray:33%',
    'yellow:33%',
    'yellow:66%',
    'gray:66%',
    'gray:100%',
  ]}
  gradientDirection={'left-to-right'}
/>
```

<BarChart data={[50,100,30,10]} labels={["1st","2nd","3rd","4th"]} gradientColors={["gray:33%","yellow:33%","yellow:66%","gray:66%","gray:100%"]} gradientDirection="left-to-right" />
</SideBySide>

I've also added support for instead having a continuous shared gradient!

<SideBySide>
```svelte
<BarChart
  data={[50, 100, 30, 10]}
  labels={['1st', '2nd', '3rd', '4th']}
  gradientColors={[
    'oklch(0.7017 0.3225 328.36)',
    'oklch(0.9054 0.15455 194.769)',
  ]}
  gradientDirection={'left-to-right'}
  gradientMode="continuous"
/>
```

<BarChart data={[50,100,30,10]} labels={["1st","2nd","3rd","4th"]} gradientColors={["oklch(0.7017 0.3225 328.36)","oklch(0.9054 0.15455 194.769)"]} gradientDirection="left-to-right" gradientMode="continuous" />
</SideBySide>

You can also manually tweak the width of each bar via `barWidth` if you'd like:

<SideBySide>
```svelte
<BarChart
  data={[50, 100, 30, 10]}
  labels={['1st', '2nd', '3rd', '4th']}
  gradientColors={[
    'oklch(0.7017 0.3225 328.36)',
    'oklch(0.9054 0.15455 194.769)',
  ]}
  gradientDirection={'left-to-right'}
  gradientMode="continuous"
  barWidth={3}
/>
```

<BarChart data={[50,100,30,10]} labels={["1st","2nd","3rd","4th"]} gradientColors={["oklch(0.7017 0.3225 328.36)","oklch(0.9054 0.15455 194.769)"]} gradientDirection="left-to-right" gradientMode="continuous" barWidth={3} />
</SideBySide>