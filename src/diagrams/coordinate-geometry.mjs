import { axes, circle, line, num, poly, slider, text } from '../lib/draw.mjs';

export default {
  'slope-and-start': {
    controls: { m: slider('Slope m', -3, 3, 2, 0.5, (v) => num(v)), b: slider('Start b', -4, 4, 1) },
    draw: ({ m, b }) => { const g = axes(-6, 6, -6, 6, { left: 70, right: 290, bottom: 226, xs: 2, ys: 2 }); return [234, g.svg, g.fn((x) => m * x + b), g.dot(0, b), Math.abs(m + b) <= 6 && m ? [line(g.x(0), g.y(b), g.x(1), g.y(b), 'coral'), line(g.x(1), g.y(b), g.x(1), g.y(b + m), 'coral')] : '']; },
    say: ({ m, b }) => `y = ${m === 0 ? num(b) : `${m === 1 ? '' : m === -1 ? '−' : num(m)}x${b ? ` ${b > 0 ? '+' : '−'} ${Math.abs(b)}` : ''}`}. The line crosses the y-axis at ${num(b)}. Each step of 1 to the right ${m === 0 ? 'leaves the height the same' : `moves it ${m > 0 ? 'up' : 'down'} ${Math.abs(m)}`}.`,
  },
  'distance-from-the-center': {
    controls: { x: slider('x', -6, 6, 3), y: slider('y', -6, 6, 4) },
    draw: ({ x, y }) => { const g = axes(-7, 7, -7, 7, { left: 75, right: 285, top: 10, bottom: 220 }); return [230, g.svg.replace(/<text.*?<\/text>/g, ''), circle(g.x(0), g.y(0), 75, 'none'), poly([[g.x(0), g.y(0)], [g.x(x), g.y(0)], [g.x(x), g.y(y)]]), line(g.x(0), g.y(0), g.x(x), g.y(y), 'coral'), g.dot(x, y)]; },
    say: ({ x, y }) => { const d = x * x + y * y; return `x² + y² = ${x * x} + ${y * y} = ${d}, so the distance from the center is √${d}. The point is ${d === 25 ? 'on' : d < 25 ? 'inside' : 'outside'} the circle x² + y² = 25.`; },
  },
  'square-on-a-grid': {
    draw: () => { const g = axes(0, 4, 0, 4, { left: 80, right: 280, top: 20, bottom: 220 }); const p = (a, b) => [g.x(a), g.y(b)]; return [246, g.svg, poly([p(0, 0), p(4, 0), p(8 / 3, 4 / 3)], 'warm'), line(...p(0, 0), ...p(4, 2), 'acc'), line(...p(0, 4), ...p(4, 0), 'acc'), line(...p(0, 4), ...p(4, 4)), line(...p(4, 0), ...p(4, 4)), g.dot(8 / 3, 4 / 3, 'sun'), text(...p(-0.22, -0.2), 'A', 'b'), text(...p(4.25, 0), 'B', 'b'), text(...p(4.25, 4), 'C', 'b'), text(...p(0.2, 4.2), 'D', 'b'), text(...p(4.3, 2), 'M', 'b'), text(...p(8 / 3, 1.72), 'P', 'b')]; },
    say: () => 'The lines y = x/2 and x + y = 4 cross at P = (8/3, 4/3). The red triangle has base 4 and height 4/3, so its area is 8/3.',
  },
};
