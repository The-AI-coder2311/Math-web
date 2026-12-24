import { bars, box, circle, range, ring, slider, text } from '../lib/draw.mjs';

const loop = [3, 5, 2, -3, -5, -2];
export default {
  'equal-steps': {
    controls: { a: slider('First term', 1, 10, 7), d: slider('Step', 1, 6, 4), n: slider('Term number', 2, 10, 6) },
    draw: ({ a, d, n }) => { const k = 130 / (a + (n - 1) * d); const w = 320 / n; return [184, range(1, n).map((i) => [box(20 + (i - 1) * w + 2, 160 - a * k, w - 4, a * k, 'hot', 0), range(1, i - 1).map((j) => box(20 + (i - 1) * w + 2, 160 - (a + j * d) * k, w - 4, d * k, i === n ? 'warm' : 'soft', 0)), text(20 + (i - 0.5) * w, 150 - (a + (i - 1) * d) * k, a + (i - 1) * d, i === n ? 'b' : 's'), text(20 + (i - 0.5) * w, 173, i, 's mut')])]; },
    say: ({ a, d, n }) => `Term ${n} has ${n - 1} ${n === 2 ? 'step' : 'steps'} on top of the first term, not ${n}: ${a} + ${n - 1} × ${d} = ${a + (n - 1) * d}.`,
  },
  'two-staircases': {
    controls: { n: slider('n', 1, 10, 6) },
    draw: ({ n }) => { const k = 17; const x = 180 - ((n + 1) * k) / 2; const y = 10; return [32 + n * k, range(1, n).map((i) => range(1, n + 1).map((j) => box(x + (j - 1) * k, y + (i - 1) * k, k - 2, k - 2, j <= i ? 'hot' : 'warm', 2))), text(180, 22 + n * k, `${n + 1} wide, ${n} tall`, 's mut')]; },
    say: ({ n }) => `Two copies of 1 + 2 + ⋯ + n fill a rectangle. For n = ${n}, the sum is ${n} × ${n + 1} ÷ 2 = ${(n * (n + 1)) / 2}.`,
  },
  'six-term-loop': {
    controls: { n: slider('Term number', 1, 50, 8) },
    draw: ({ n }) => { const p = ring(6, 180, 104, 76); const on = (n - 1) % 6; return [208, circle(180, 104, 76, 'none'), p.map(([x, y], i) => [circle(x, y, 21, i === on ? 'hot' : 'soft'), text(x, y, String(loop[i]).replace('-', '−'), i === on ? 'l on' : 'l')]), text(180, 104, `term ${n}`, 'b')]; },
    say: ({ n }) => `Starting from the top and going clockwise, the list repeats every 6 terms. ${n} ÷ 6 leaves a remainder of ${n % 6}, so term ${n} is ${String(loop[(n - 1) % 6]).replace('-', '−')}.`,
  },
};
