import { arrow, axes, cell, circle, line, num, numberLine, range, slider, text } from '../lib/draw.mjs';

export default {
  'meeting-spot': {
    controls: { x: slider('Meeting spot', 0, 14, 9) },
    draw: ({ x }) => { const g = numberLine(0, 14, { y: 104, step: 1, small: true }); return [130, g.svg, [2, 5, 12].map((h, i) => [line(g.x(h), 24 + i * 24, g.x(x), 24 + i * 24, i % 2 ? 'coral' : 'acc'), circle(g.x(h), 24 + i * 24, 6, 'sun'), line(g.x(h), 32 + i * 24, g.x(h), 100, 'dash'), text(h === x ? g.x(x) + 14 : (g.x(h) + g.x(x)) / 2, 14 + i * 24, Math.abs(h - x), 's b')]), line(g.x(x), 14, g.x(x), 104)]; },
    say: ({ x }) => { const d = [2, 5, 12].map((h) => Math.abs(h - x)); return `Total distance from mile ${x}: ${d.join(' + ')} = ${d[0] + d[1] + d[2]}. ${x === 5 ? "That's the smallest possible, at the middle friend's house." : ''}`; },
  },
  staircase: {
    controls: { x: slider('x', -3, 3.9, 2.6, 0.1, (v) => num(v)) },
    draw: ({ x }) => { const g = axes(-3, 4, -3, 4, { left: 75, right: 285 }); const f = Math.floor(x + 1e-9); return [228, g.svg, range(-3, 3).map((k) => [line(g.x(k), g.y(k), g.x(k + 1) - 4, g.y(k), 'acc'), g.dot(k, k, 'hot'), g.dot(k + 1, k, 'blank')]), line(g.x(x), g.y(0), g.x(x), g.y(f), 'dash'), circle(g.x(x), g.y(f), 6, 'warm')]; },
    say: ({ x }) => { const f = Math.floor(x + 1e-9); return `The floor of ${num(x)} is ${num(f)}, because ${num(f)} ≤ ${num(x)} < ${num(f + 1)}. Each step includes its left end and leaves out its right end.`; },
  },
  'two-machines': {
    controls: { x: slider('Input', -5, 5, 2) },
    draw: ({ x }) => {
      const one = (y, a, b, fa, fb) => { const m = a(x); return [cell(8, y, 48, 40, num(x)), arrow(58, y + 20, 82, y + 20), cell(84, y - 6, 62, 52, fa, 'hot'), arrow(148, y + 20, 172, y + 20), cell(174, y, 42, 40, num(m)), arrow(218, y + 20, 238, y + 20), cell(240, y - 6, 62, 52, fb, 'warm'), arrow(304, y + 20, 318, y + 20), cell(320, y, 36, 40, num(b(m)), 'sun')]; };
      const [f, g] = [(v) => v * v - 1, (v) => v + 4];
      return [170, text(8, 10, 'f(g(x))', 'b left'), one(28, g, f, '+ 4', 'x² − 1'), text(8, 100, 'g(f(x))', 'b left'), one(118, f, g, 'x² − 1', '+ 4')];
    },
    say: ({ x }) => { const [p, q] = [(x + 4) ** 2 - 1, x * x + 3]; return `The inside machine runs first. For the input ${num(x)}, f(g(x)) = ${num(p)} and g(f(x)) = ${num(q)}. ${p === q ? 'This is the only input where the order makes no difference.' : 'The order changes the result.'}`; },
  },
};
