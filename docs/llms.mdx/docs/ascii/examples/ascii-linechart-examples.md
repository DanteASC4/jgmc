# AsciiLinechart Examples (/docs/ascii/examples/ascii-linechart-examples)

# `asciiLinechart` [#asciilinechart]

Loads of examples!

`asciiLinechart` renders single- or multi-series line charts as ANSI strings. It supports a high-resolution Unicode Braille style (`"braille"`, the default) and a crisp box-drawing style (`"box"`).

<SideBySide>
```ts
const myChart = asciiLinechart({
  data: [50, 100, 30],
  width: 40,
  height: 10,
});

console.log(myChart);
```

<img
  src="/imgs/examples/ascii/linechart/basic.png"
  alt="ASCII line chart example: `asciiLinechart`"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

## Basic Examples [#basic-examples]

### More Data [#more-data]

<SideBySide>
```ts
asciiLinechart({
  data: [10, 20, 10, 20, 10, 20, 50, 100],
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/linechart/more-data.png"
  alt="ASCII line chart example: More Data"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

### X-Axis Labels [#x-axis-labels]

`xLabels` are distributed evenly along the bottom axis:

<SideBySide>
```ts
asciiLinechart({
  data: [10, 40, 25, 80],
  xLabels: ['Q1', 'Q2', 'Q3', 'Q4'], // [!code ++]
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/linechart/x-labels.png"
  alt="ASCII line chart example: X-Axis Labels"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

### Multiple Series [#multiple-series]

Pass a 2D array to draw multiple lines:

<SideBySide>
```ts
asciiLinechart({
  data: [
    [50, 100, 30], // Line 1 [!code ++]
    [3, 15, 110], // Line 2 [!code ++]
  ],
  labels: ['Series A', 'Series B'],
  width: 38,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/linechart/multiple-series.png"
  alt="ASCII line chart example: Multiple Series"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

## Line Styles [#line-styles]

### Box Style [#box-style]

Swap the default Braille dots for box-drawing characters with `style: "box"`:

<SideBySide>
```ts
asciiLinechart({
  data: [10, 20, 10, 20, 10, 20, 50, 100],
  style: 'box', // [!code ++]
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/linechart/box-style.png"
  alt="ASCII line chart example: Box Style"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

### Area Fill [#area-fill]

Set `area: true` to fill the area under each line down to the baseline:

<SideBySide>
```ts
asciiLinechart({
  data: [10, 40, 25, 80, 55, 90],
  colors: 'cyan',
  area: true, // [!code ++]
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/linechart/area.png"
  alt="ASCII line chart example: Area Fill"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

You can also use a different fill or an area gradient:

<SideBySide>
```ts
asciiLinechart({
  data: [10, 40, 25, 80, 55, 90],
  colors: 'cyan',
  area: true,
  areaGradientColors: ['#ff00ff', '#00ffff'], // [!code ++]
  areaGradientDirection: 'top-to-bottom',
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/linechart/area-gradient.png"
  alt="ASCII line chart example: Area Fill"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

## Coloring [#coloring]

### Solid Colors [#solid-colors]

<SideBySide>
```ts
asciiLinechart({
  data: [50, 100, 30],
  colors: 'red', // [!code ++]
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/linechart/colors.png"
  alt="ASCII line chart example: Solid Colors"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

For multiple series, pass an array to color each line:

<SideBySide>
```ts
asciiLinechart({
  data: [
    [50, 100, 30],
    [3, 15, 110],
  ],
  colors: ['cyan', 'magenta'], // [!code ++]
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/linechart/colors-series.png"
  alt="ASCII line chart example: Solid Colors"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

### Gradients [#gradients]

Gradients work on lines too:

<SideBySide>
```ts
asciiLinechart({
  data: [50, 100, 30],
  gradientColors: ['#ff00ff', '#00ffff'], // [!code ++]
  gradientDirection: 'left-to-right',
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/linechart/gradient.png"
  alt="ASCII line chart example: Gradients"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

And a shared continuous gradient across the whole plot:

<SideBySide>
```ts
asciiLinechart({
  data: [
    [50, 100, 30],
    [3, 15, 110],
  ],
  gradientColors: ['#ff00ff', '#00ffff'],
  gradientDirection: 'left-to-right',
  gradientMode: 'continuous', // [!code ++]
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/linechart/gradient-continuous.png"
  alt="ASCII line chart example: Gradients"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

## Labels & Data Labels [#labels--data-labels]

Series labels are placed at the right endpoint of each line, and `dataLabels` can append values:

<SideBySide>
```ts
asciiLinechart({
  data: [
    [50, 100, 30],
    [3, 15, 110],
  ],
  labels: ['Line 1', 'Line 2'],
  dataLabels: 'literal', // [!code ++]
  width: 38,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/linechart/labels-data-labels.png"
  alt="ASCII line chart example: Labels & Data Labels"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

`dataLabels: "percentage"` and custom formatter functions `(value, index, sum) => string` are supported too.

## Titles & Axis Styling [#titles--axis-styling]

<SideBySide>
```ts
asciiLinechart({
  data: [50, 100, 30],
  title: 'Monthly Trend',
  titleAlign: 'left',
  titleColor: 'cyan',
  titleUnderline: 'single',
  axisColor: 'gray',
  intensity: 'bold',
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/linechart/title-axis.png"
  alt="ASCII line chart example: Titles & Axis Styling"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>

### Custom Min / Max [#custom-min--max]

The Y-axis bounds can be overridden with `min` and `max`:

<SideBySide>
```ts
asciiLinechart({
  data: [50, 100, 30],
  min: 0,
  max: 150,
  xLabels: ['A', 'B', 'C'],
  width: 40,
  height: 10,
});
```

<img
  src="/imgs/examples/ascii/linechart/min-max.png"
  alt="ASCII line chart example: Custom Min / Max"
  className="w-full h-auto rounded-md"
  loading="lazy"
/>
</SideBySide>