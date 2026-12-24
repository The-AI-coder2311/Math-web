import { arrow, box, circle, range, ring, row, slider, table, text, arc, line } from '../lib/draw.mjs';

const pow = (a, n, m) => range(1, n).reduce((v) => (v * a) % m, 1);
export default {
  'clock-of-twelve': {
    controls: { n: slider('Hours counted', 0, 40, 20) },
    draw: ({ n }) => [216, circle(180, 108, 94, 'none'), ring(12, 180, 108, 76).map(([x, y], i) => [i === n % 12 ? circle(x, y, 14, 'hot') : '', text(x, y, i, i === n % 12 ? 'on' : '')]), arrow(180, 108, ...ring(12, 180, 108, 56)[n % 12], 'acc')],
    say: ({ n }) => `${n} = 12 × ${Math.floor(n / 12)} + ${n % 12}, so ${n} ≡ ${n % 12} (mod 12). Full turns don't change where the hand points.`,
  },
  'powers-of-two-mod-seven': {
    controls: { n: slider('Exponent', 0, 20, 5) },
    draw: ({ n }) => { const p = ring(3, 180, 104, 66); return [196, p.map(([x, y], i) => [circle(x, y, 24, i === n % 3 ? 'hot' : 'soft'), text(x, y, 2 ** i, i === n % 3 ? 'l on' : 'l')]), p.map((a, i) => { const b = p[(i + 1) % 3]; const d = Math.hypot(b[0] - a[0], b[1] - a[1]); const u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; return arrow(a[0] + u[0] * 28, a[1] + u[1] * 28, b[0] - u[0] * 28, b[1] - u[1] * 28, 'acc'); }), text(180, 108, '× 2', 'acc')]; },
    say: ({ n }) => `${n} ÷ 3 leaves a remainder of ${n % 3}, so 2 to the power ${n} leaves the same remainder as 2 to the power ${n % 3}: ${2 ** (n % 3)} when divided by 7.`,
  },
  'columns-of-twelve': {
    draw: () => [128, table(3, 12, (r, c) => { const v = r * 12 + c + 1; const [a, b] = [v % 3 === 2, v % 4 === 3]; return [v, a && b ? 'hot' : a ? 'warm' : b ? 'sun' : 'off']; }, { x: 12, y: 8, w: 28, h: 28 }), box(12, 104, 13, 13, 'warm'), text(30, 111, 'remainder 2 (÷ 3)', 's left'), box(146, 104, 13, 13, 'sun'), text(164, 111, 'remainder 3 (÷ 4)', 's left'), box(284, 104, 13, 13, 'hot'), text(302, 111, 'both', 's left')],
    say: () => 'Each row has 12 numbers, since lcm(3, 4) = 12. The numbers that meet both conditions line up in one column: 11, 23, 35, and so on.',
  },
  'base-places': {
    controls: { b: slider('Base', 2, 9, 3), n: slider('Number', 1, 80, 23) },
    draw: ({ b, n }) => { const d = n.toString(b).split(''); const w = 44; const x0 = 180 - (d.length * w) / 2; return [112, d.map((v, i) => { const place = b ** (d.length - 1 - i); return [text(x0 + (i + 0.5) * w, 14, place, 's mut'), box(x0 + i * w + 2, 28, w - 4, 44, v === '0' ? 'off' : 'hot'), text(x0 + (i + 0.5) * w, 50, v, v === '0' ? 'l' : 'l on'), text(x0 + (i + 0.5) * w, 90, v * place, 's')]; })]; },
    say: ({ b, n }) => { const d = n.toString(b).split(''); return `${d.map((v, i) => `${v} × ${b ** (d.length - 1 - i)}`).filter((v) => !v.startsWith('0')).join(' + ')} = ${n}, so ${n} is written ${d.join('')} in base ${b}.`; },
  },
  'shuffle-mod-seven': {
    controls: { a: slider('Multiply by', 1, 6, 3) },
    draw: ({ a }) => [150, row(range(1, 6), { y: 10, w: 36, h: 34, gap: 18 }), row(range(1, 6), { y: 104, w: 36, h: 34, gap: 18, fill: () => 'hot' }), range(1, 6).map((k) => arrow(180 + (k - 3.5) * 54, 46, 180 + (((a * k) % 7) - 3.5) * 54, 102, k % 2 ? 'acc' : 'coral'))],
    say: ({ a }) => `Multiplying by ${a} (mod 7) sends 1 through 6 to ${range(1, 6).map((k) => (a * k) % 7).join(', ')}. The same six numbers come back, only reordered. That's why ${a} to the power 6 leaves remainder ${pow(a, 6, 7)}.`,
  },
};
