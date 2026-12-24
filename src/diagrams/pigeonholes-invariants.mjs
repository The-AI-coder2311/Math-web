import { box, dot, line, range, row, slider, table, text } from '../lib/draw.mjs';

export default {
  'five-points-four-boxes': {
    draw: () => { const [x, y, k] = [90, 14, 90]; const p = [[0.35, 0.4], [1.5, 0.3], [1.6, 1.55], [0.3, 1.25], [0.75, 1.8]]; return [214, box(x, y, 2 * k, 2 * k, 'soft', 0), box(x, y + k, k, k, 'sun', 0), line(x + k, y, x + k, y + 2 * k, 'mut'), line(x, y + k, x + 2 * k, y + k, 'mut'), line(x + p[3][0] * k, y + p[3][1] * k, x + p[4][0] * k, y + p[4][1] * k, 'coral'), p.map(([a, b]) => dot(x + a * k, y + b * k, 'hot')), text(x + k / 2, 206, 1, 's mut'), text(x + 1.5 * k, 206, 1, 's mut')]; },
    say: () => 'Five points, four small squares: some square holds two points. Two points in a 1 by 1 square are at most √2 apart, the length of its diagonal.',
  },
  'cut-corners': {
    draw: () => [212, table(8, 8, (r, c) => ['', (r === 0 && c === 0) || (r === 7 && c === 7) ? 'off' : (r + c) % 2 ? 'soft' : 'hot'], { x: 80, y: 6, w: 25, h: 25, gap: 0 }), box(80 + 3 * 25 + 3, 6 + 3 * 25 + 3, 44, 19, 'warm', 6)],
    say: () => 'Both missing corners are dark, so 30 dark squares and 32 light ones are left. Every domino (in red) covers one of each, so 31 dominoes would need 31 and 31.',
  },
  'stones-game': {
    controls: { n: slider('Stones left', 1, 21, 21) },
    draw: ({ n }) => [116, range(0, 21).map((i) => { const [x, y] = [15 + (i % 11) * 30, 8 + Math.floor(i / 11) * 52]; const lose = i % 4 === 0; return [box(x, y, 26, 26, i === n ? 'hot' : lose ? 'warm' : 'off'), text(x + 13, y + 13, i, i === n ? 'on' : lose ? 'dark' : ''), text(x + 13, y + 37, lose ? 'L' : 'W', lose ? 's b' : 's mut')]; })],
    say: ({ n }) => (n % 4 ? `${n} is a winning position. Take ${n % 4} to leave ${n - (n % 4)}, a multiple of 4.` : `${n} is a losing position. Taking 1, 2 or 3 leaves ${n - 1}, ${n - 2} or ${n - 3}, and all of those are winning positions for your opponent.`),
  },
};
