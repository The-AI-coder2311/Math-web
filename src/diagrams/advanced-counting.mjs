import { circle, hop, range, row, slider, table, text } from '../lib/draw.mjs';

const ways = [1, 1, 2, 4, 7, 13, 24, 44, 81];
export default {
  'last-move': {
    controls: { n: slider('Step to reach', 3, 8, 6) },
    draw: ({ n }) => [112, range(1, 3).map((k) => hop(180 + (n - k - 4) * 39, 180 + (n - 4) * 39, 58, 12 + 9 * k, k === 2 ? 'coral' : 'acc')), row(ways, { y: 60, w: 34, h: 30, gap: 5, fill: (i) => (i === n ? 'hot' : i < n && i >= n - 3 ? 'warm' : 'soft') }), range(0, 8).map((i) => text(180 + (i - 4) * 39, 102, i, 's mut'))],
    say: ({ n }) => `The last move came from one of the 3 steps below. Ways to reach step ${n}: ${ways[n - 1]} + ${ways[n - 2]} + ${ways[n - 3]} = ${ways[n]}.`,
  },
  'larger-of-two-dice': {
    controls: { k: slider('Larger number', 1, 6, 4) },
    draw: ({ k }) => [186, table(6, 6, (r, c) => [Math.max(r, c) + 1, Math.max(r, c) + 1 === k ? 'hot' : 'soft'], { x: 90, y: 30, w: 32, h: 25, top: (c) => c + 1, side: (r) => r + 1, t: '' })],
    say: ({ k }) => `Each square shows the larger of the two dice. The value ${k} makes an L shape with ${k} + ${k} − 1 = ${2 * k - 1} ${k === 1 ? 'square' : 'squares'}, so the probability is ${2 * k - 1}/36.`,
  },
  'neighbor-pairs': {
    controls: { n: slider('Coins', 2, 12, 10) },
    draw: ({ n }) => [92, range(1, n - 1).map((i) => { const x = 180 + (i - (n + 1) / 2) * 28; return hop(x, x + 28, 44, 13, i % 2 ? 'acc' : 'coral'); }), range(1, n).map((i) => { const x = 180 + (i - (n + 1) / 2) * 28; return [circle(x, 60, 12), text(x, 60, '?', 'b')]; })],
    say: ({ n }) => `${n} coins make ${n - 1} neighboring ${n === 2 ? 'pair' : 'pairs'}. Each pair is HH with probability 1/4, so the expected number of HH pairs is ${n - 1} × 1/4 = ${(n - 1) / 4}. Neighboring pairs share a coin, but that doesn't change the answer.`,
  },
};
