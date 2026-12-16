# Piechart Examples (/docs/react-examples/react-piechart-examples)

# `<PieChart />` [#piechart-]

There are loads of ways to use the `<PieChart />` component.

## Basic Usage [#basic-usage]

<SideBySide>
```tsx
export const MyApp = () => {
  return (
    <>
      <h2>My Chart</h2>
      <PieChart data={[50, 100, 30]} />
    </>
  );
};
```

<PieChart data={[50,100,30]} />
</SideBySide>

Let's add some labels:

<SideBySide>
```tsx
<PieChart
  data={[50, 100, 30]}
  labels={['1st', '2nd', '3rd']} // [!code ++]
/>
```

<PieChart data={[50,100,30]} labels={["1st","2nd","3rd"]} />
</SideBySide>

And let's make the output SVG smaller - half the default size:

<SideBySide>
```tsx
<PieChart
  data={[50, 100, 30]}
  labels={['1st', '2nd', '3rd']}
  size={150} // [!code ++]
/>
```

<PieChart data={[50,100,30]} labels={["1st","2nd","3rd"]} size={150} />
</SideBySide>

## Built In Styling [#built-in-styling]

There's a bunch of built-in options for styling the charts!

### Color [#color]

The `fillColors` parameter allows filling of pie slices with corresponding indexes.

<SideBySide>
```tsx
<PieChart
  data={[50, 100, 30]}
  labels={['1st', '2nd', '3rd']}
  fillColors={["cyan", "magenta", "cyan"]} // [!code ++]
/>
```

<PieChart data={[50,100,30]} labels={["1st","2nd","3rd"]} fillColors={["cyan","magenta","cyan"]} />
</SideBySide>

Colors will wrap if there are more slices than colors, which makes alternating colors trivial!

<SideBySide>
```tsx
<PieChart
  data={[50, 100, 30, 10]}
  labels={['1st', '2nd', '3rd', '4th']}
  fillColors={["cyan", "magenta"]} // [!code highlight]
/>
```

<PieChart data={[50,100,30,10]} labels={["1st","2nd","3rd","4th"]} fillColors={["cyan","magenta"]} />
</SideBySide>

### Stroke [#stroke]

Of course the slice outlines can also be customized via `strokeColors` & `strokeWidths`, both also wrapping:

<SideBySide>
```tsx
<PieChart
  data={[50, 100, 30, 10]}
  labels={['1st', '2nd', '3rd', '4th']}
  fillColors={["cyan", "magenta"]}
  strokeColors={["magenta", "cyan"]} // [!code ++]
  strokeWidths={[3]} // [!code ++]
/>
```

<PieChart data={[50,100,30,10]} labels={["1st","2nd","3rd","4th"]} fillColors={["cyan","magenta"]} strokeColors={["magenta","cyan"]} strokeWidths={[3]} />
</SideBySide>

### Gradients [#gradients]

Not only that but **gradients are fully supported** by default.

<SideBySide>
```tsx
<PieChart
  data={[50, 100, 30, 10]}
  labels={['1st', '2nd', '3rd', '4th']}
  gradientColors={[ // [!code ++]
    'oklch(0.7017 0.3225 328.36)', // [!code ++]
    'oklch(0.9054 0.15455 194.769)', // [!code ++]
  ]} // [!code ++]
  gradientDirection={'left-to-right'} // [!code ++]
/>
```

<PieChart data={[50,100,30,10]} labels={["1st","2nd","3rd","4th"]} gradientColors={["oklch(0.7017 0.3225 328.36)","oklch(0.9054 0.15455 194.769)"]} gradientDirection="left-to-right" />
</SideBySide>

You can also change the stops for colors by supplying a percentage along with each color in the format `color:%` like so:

<SideBySide>
```tsx
<PieChart
  data={[50, 100, 30, 10]}
  labels={['1st', '2nd', '3rd', '4th']}
  gradientColors={[
    'gray:33%', // [!code ++]
    'yellow:33%', // [!code ++]
    'yellow:66%', // [!code ++]
    'gray:66%', // [!code ++]
    'gray:100%', // [!code ++]
  ]}
  gradientDirection={'left-to-right'}
/>
```

<PieChart data={[50,100,30,10]} labels={["1st","2nd","3rd","4th"]} gradientColors={["gray:33%","yellow:33%","yellow:66%","gray:66%","gray:100%"]} gradientDirection="left-to-right" />
</SideBySide>

I've also added support for instead having a continuous shared gradient!

<SideBySide>
```tsx
<PieChart
  data={[50, 100, 30, 10]}
  labels={['1st', '2nd', '3rd', '4th']}
  gradientColors={[
    'oklch(0.7017 0.3225 328.36)',
    'oklch(0.9054 0.15455 194.769)',
  ]}
  gradientDirection={'left-to-right'}
  gradientMode="continuous" // [!code ++]
/>
```

<PieChart data={[50,100,30,10]} labels={["1st","2nd","3rd","4th"]} gradientColors={["oklch(0.7017 0.3225 328.36)","oklch(0.9054 0.15455 194.769)"]} gradientDirection="left-to-right" gradientMode="continuous" />
</SideBySide>