# AsciiBarchart Examples (/docs/ascii/examples/ascii-barchart-examples)

# `asciiBarchart` [#asciibarchart]

Loads of examples!

Unlike the SVG charts, `asciiBarchart` returns an ANSI-styled string meant for terminals, logs, CLIs, and TUIs. Just `console.log` the result and you're done.

Most examples below use smaller `width` / `height` values so they fit nicely on this page.

<SideBySide>
```ts
const myChart = asciiBarchart({
  data: [50, 100, 30],
  width: 40,
  height: 10,
});

console.log(myChart);
```

<img
  src="/imgs/examples/ascii/barchart/basic.png"
  alt="ASCII bar chart example: `asciiBarchart`"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

## Basic Examples [#basic-examples]

### Quick Start [#quick-start]

The most basic possible usage:

<SideBySide>
```ts
asciiBarchart({
  data: [50, 100, 30],
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchart/quick-start.png"
  alt="ASCII bar chart example: Quick Start"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

### Adding Labels [#adding-labels]

Labels go along the axis below (or beside) the bars:

<SideBySide>
```ts
asciiBarchart({
  data: [50, 100, 30],
  labels: ['1st', '2nd', '3rd'], // [!code ++]
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchart/labels.png"
  alt="ASCII bar chart example: Adding Labels"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

## Placements [#placements]

Bars can grow from any edge: `"bottom"` (the default), `"top"`, `"left"`, or `"right"`.

### Top [#top]

<SideBySide>
```ts
asciiBarchart({
  data: [50, 100, 30],
  labels: ['1st', '2nd', '3rd'],
  placement: 'top', // [!code ++]
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchart/placement-top.png"
  alt="ASCII bar chart example: Top"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

### Right [#right]

<SideBySide>
```ts
asciiBarchart({
  data: [50, 100, 30],
  placement: 'right',
  width: 34,
  height: 8,
});
```

<img
  src="/imgs/examples/ascii/barchart/placement-right.png"
  alt="ASCII bar chart example: Right"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

### Left [#left]

Labels are placed beside each bar when the chart is horizontal:

<SideBySide>
```ts
asciiBarchart({
  data: [50, 100, 30],
  labels: ['A', 'B', 'C'],
  placement: 'left',
  dataLabels: 'literal',
  width: 30,
  height: 9,
});
```

<img
  src="/imgs/examples/ascii/barchart/placement-left.png"
  alt="ASCII bar chart example: Left"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

## Data Labels [#data-labels]

Data labels print the value (or percentage) next to each bar.

### Literal [#literal]

<SideBySide>
```ts
asciiBarchart({
  data: [50, 100, 30],
  dataLabels: 'literal', // [!code ++]
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchart/data-labels-literal.png"
  alt="ASCII bar chart example: Literal"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

### Percentage [#percentage]

`"percentage"` calculates each bar's share of the total:

<SideBySide>
```ts
asciiBarchart({
  data: [50, 100, 30],
  dataLabels: 'percentage', // [!code ++]
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchart/data-labels-percentage.png"
  alt="ASCII bar chart example: Percentage"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

You can combine data labels with normal labels too:

<SideBySide>
```ts
asciiBarchart({
  data: [50, 100, 30],
  labels: ['A', 'B', 'C'],
  dataLabels: 'percentage',
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchart/data-labels-both.png"
  alt="ASCII bar chart example: Percentage"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

You can also pass a custom formatter function `(value, index, sum) => string` to `dataLabels` for full control over the text.

## Bar Characters [#bar-characters]

The `barCharacter` option accepts one of the built-in presets or any custom character/string.

<SideBySide>
```ts
asciiBarchart({
  data: [50, 100, 30],
  barCharacter: 'light', // [!code ++]
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchart/bar-character-light.png"
  alt="ASCII bar chart example: Bar Characters"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

<SideBySide>
```ts
asciiBarchart({
  data: [50, 100, 30],
  barCharacter: '#', // [!code ++]
  barWidth: 4,
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchart/bar-character-custom.png"
  alt="ASCII bar chart example: Bar Characters"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

## Coloring [#coloring]

`colors` accepts a single color or an array that alternates across bars. Named colors, hex values, and `{ r, g, b }` objects are all supported.

<SideBySide>
```ts
asciiBarchart({
  data: [100, 50, 100],
  colors: ['#ff00ff', '#00ffff'], // [!code ++]
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchart/colors-alternating.png"
  alt="ASCII bar chart example: Coloring"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

Labels, data labels, and axes can be colored individually too:

<SideBySide>
```ts
asciiBarchart({
  data: [50, 100, 30],
  colors: 'cyan',
  labels: ['A', 'B', 'C'],
  labelColors: 'magenta',
  dataLabels: 'literal',
  dataLabelColors: 'yellow',
  axisColor: 'gray',
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchart/colors-individual.png"
  alt="ASCII bar chart example: Coloring"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

## Gradients [#gradients]

Gradient colors work on bars, labels, and data labels.

### Individual Gradients [#individual-gradients]

By default each bar gets its own gradient:

<SideBySide>
```ts
asciiBarchart({
  data: [100, 50, 100],
  gradientColors: ['#ff00ff', '#00ffff'], // [!code ++]
  gradientDirection: 'top-to-bottom',
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchart/gradient-individual.png"
  alt="ASCII bar chart example: Individual Gradients"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

### Continuous Gradient [#continuous-gradient]

`gradientMode: 'continuous'` applies one shared gradient across the entire chart:

<SideBySide>
```ts
asciiBarchart({
  data: [100, 150, 50, 130],
  gradientColors: ['#ff00ff', '#00ffff'],
  gradientDirection: 'left-to-right',
  gradientMode: 'continuous', // [!code ++]
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchart/gradient-continuous.png"
  alt="ASCII bar chart example: Continuous Gradient"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

Stop positions work the same way as the SVG charts:

<SideBySide>
```ts
asciiBarchart({
  data: [50, 100, 30],
  gradientColors: [
    'gray:33%',
    'yellow:33%',
    'yellow:66%',
    'gray:66%',
    'gray:100%',
  ],
  gradientDirection: 'top-to-bottom',
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchart/gradient-stops.png"
  alt="ASCII bar chart example: Continuous Gradient"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

## Titles & Intensity [#titles--intensity]

Charts can have an optional title with alignment, color, and underline styling:

<SideBySide>
```ts
asciiBarchart({
  data: [50, 100, 30],
  title: 'Quarterly Sales',
  titleAlign: 'left',
  titleColor: 'cyan',
  titleUnderline: 'single',
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchart/title.png"
  alt="ASCII bar chart example: Titles & Intensity"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

The whole chart's ANSI intensity can be set with `intensity` (`"dim"`, `"normal"`, or `"bold"`):

<SideBySide>
```ts
asciiBarchart({
  data: [50, 100, 30],
  title: 'Bold Chart',
  titleUnderline: 'double',
  intensity: 'bold', // [!code ++]
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/barchart/title-intensity.png"
  alt="ASCII bar chart example: Titles & Intensity"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

`titleIntensity` can override the intensity for just the title if needed.