# Linechart Examples (/docs/vanilla/examples/linechart-examples)

# `linechart` [#linechart]

Loads of examples!

## Basic Examples [#basic-examples]

Simple usage for some simple line charts.

### Basic As It Gets [#basic-as-it-gets]


<SideBySide>
```ts
const myLineChart = linechart({
  data: [50, 100, 30],
});

document.body.appendChild(myLineChart);
```


<StaticChart options={{"data":[50,100,30]}} type="linechart" />
</SideBySide>



### More Data [#more-data]


<SideBySide>
```ts
linechart({
  data: [10, 20, 10, 20, 10, 20, 50, 100],
});
```


<StaticChart options={{"data":[10,20,10,20,10,20,50,100]}} type="linechart" />
</SideBySide>



### Full-Width Line [#full-width-line]

While not obvious here, lines by default will not reach the bounds of their container, this behavior can be changed with the `fullWidthLine` option.


<SideBySide>
```ts
linechart({
  data: [10, 20, 10, 20, 10, 20, 50, 100],
  fullWidthLine: true, // [!code ++]
});
```


<StaticChart options={{"data":[10,20,10,20,10,20,50,100],"fullWidthLine":true}} type="linechart" />
</SideBySide>



## Styling [#styling]

Line charts have a few different styling parameters available.

### Basic Coloring [#basic-coloring]

The `colors` parameter allows for coloring lines, a single string or array of color strings are accepted.


<SideBySide>
```ts
linechart({
  data: [50, 100, 30],
  colors: 'red', // [!code ++]
});
```


<StaticChart options={{"data":[50,100,30],"colors":"red"}} type="linechart" />
</SideBySide>



### Thicker Line [#thicker-line]

The line's thickness is also adjustable!


<SideBySide>
```ts
linechart({
  data: [50, 100, 30],
  colors: 'red',
  thickness: 10, // [!code ++]
});
```


<StaticChart options={{"data":[50,100,30],"colors":"red","thickness":10}} type="linechart" />
</SideBySide>



### Smooth Line [#smooth-line]

Making the line smooth is also simple, just set `lineType` to `"smooth"`! For now though the smoothness amount isn't tweakable, but it will be.


<SideBySide>
```ts
linechart({
  data: [50, 100, 30],
  colors: 'red',
  thickness: 10,
  lineType: 'smooth', // [!code ++]
});
```


<StaticChart options={{"data":[50,100,30],"colors":"red","thickness":10,"lineType":"smooth"}} type="linechart" />
</SideBySide>



### Gradients [#gradients]

Gradients, get your gradients!


<SideBySide>
```ts
linechart({
  data: [50, 100, 30],
  thickness: 10,
  lineType: 'smooth',
  gradientColors: ['#ff00ff', '#00ffff'], // [!code ++]
});
```


<StaticChart options={{"data":[50,100,30],"thickness":10,"lineType":"smooth","gradientColors":["#ff00ff","#00ffff"]}} type="linechart" />
</SideBySide>



Let's have the gradient go from top to bottom instead.


<SideBySide>
```ts
linechart({
  data: [50, 100, 30],
  thickness: 10,
  lineType: 'smooth',
  gradientColors: ['#ff00ff', '#00ffff'],
  gradientDirection: 'top-to-bottom', // [!code ++]
});
```


<StaticChart options={{"data":[50,100,30],"thickness":10,"lineType":"smooth","gradientColors":["#ff00ff","#00ffff"],"gradientDirection":"top-to-bottom"}} type="linechart" />
</SideBySide>



## Extras [#extras]

There's a few more things you can do with `linechart`!

### Multiple Lines [#multiple-lines]

You can also have <span className="text-purple-500 italic">multiple</span> lines! Instead of passing a single array of numbers, you can pass an array of numerical arrays, and each will become it's own line!


<SideBySide>
```ts
linechart({
  data: [
    [50, 100, 30], // Line 1 [!code ++]
    [3, 15, 110], // Line 2 [!code ++]
  ],
  thickness: 3,
  gradientColors: ['#ff00ff', '#00ffff'],
  gradientDirection: 'top-to-bottom',
});
```


<StaticChart options={{"data":[[50,100,30],[3,15,110]],"thickness":3,"gradientColors":["#ff00ff","#00ffff"],"gradientDirection":"top-to-bottom"}} type="linechart" />
</SideBySide>



You can also pass various options as an array as well, which will target the corresponding line!
Check out the `linechart` <Link to="/docs/vanilla/charts-api/linechart">API page</Link> for supported options, anything that has a type of `T | T[]` (as in, the type, or an array of that type) can be used in this way.


<SideBySide>
```ts
linechart({
  data: [
    [50, 100, 30], // Line 1
    [3, 15, 110], // Line 2
  ],
  thickness: [3, 10], // [!code highlight]
  gradientColors: ['#ff00ff', '#00ffff'],
  gradientDirection: 'top-to-bottom',
});
```


<StaticChart options={{"data":[[50,100,30],[3,15,110]],"thickness":[3,10],"gradientColors":["#ff00ff","#00ffff"],"gradientDirection":"top-to-bottom"}} type="linechart" />
</SideBySide>



## Animation [#animation]

Paths are capable of some really cool animations!

### Animejs [#animejs]

Once again using my animation tool of choice, <Link to="https://animejs.com/documentation/svg/createdrawable">animejs</Link>! Here's a full example.

```ts tab="script.ts" lineNumbers
import { animate, svg } from 'animejs';
import { linechart } from '@jgmc/vanilla';

const drawLine = () => {
  animate(svg.createDrawable('.da-line'), {
    draw: ['0 0', '0 1', '1 1'],
    ease: 'inOutCubic',
    duration: 2000,
    loop: true,
  });
};

export default function myLineChart() {
  const basic = linechart({
    data: [10, 20, 10, 20, 10, 20, 50, 100],
    thickness: 10,
    gradientColors: ['#ff00ff', '#00ffff'],
    gradientDirection: 'top-to-bottom',
    lineClass: 'da-line',
  });

  setTimeout(() => {
    drawLine();
  }, 100);

  return basic;
}
```

```ts tab="main.ts" lineNumbers
import myLineChart from './script';
import './style.css';

const app = document.querySelector<HTMLDivElement>('#app')!;

app.appendChild(myLineChart());
```

Results in:

<iframe
  height="400"
  width="400"
  src="/example-pages/linechart-animejs-ex1/index.html"></iframe>

While making the above example I got an idea! I bet with a couple tweaks this could be used to make a cool little visual, data aside!

<iframe
  height="400"
  width="500"
  src="/example-pages/linechart-animejs-ex2/index.html"></iframe>

And the code:

```ts lineNumbers
import { animate, stagger, svg } from 'animejs';
import { linechart } from '@jgmc/vanilla';

const drawLine = () => {
  animate(svg.createDrawable('.da-line'), {
    draw: ['0 0', '0 1', '1 1'],
    ease: 'linear', // [!code highlight]
    duration: 1000, // faster! [!code highlight]
    delay: stagger(1000), // A staggered delay, so the targets are affected one after another instead of all at once [!code highlight]
    loop: true,
  });
};

export default function myLineChart() {
  const basic = linechart({
    data: [
      [10, 20, 10, 20, 10, 20, 50, 90], // Two lines, that are basically opposites [!code highlight]
      [90, 80, 90, 80, 90, 80, 50, 10], //  [!code highlight]
    ],
    fullWidthLine: true, // reach the end of the parent SVG [!code highlight]
    thickness: 10,
    gradientColors: ['#ff00ff', '#00ffff'],
    lineClass: 'da-line',
    width: 500,
  });

  setTimeout(() => {
    drawLine();
  }, 100);

  return basic;
}
```