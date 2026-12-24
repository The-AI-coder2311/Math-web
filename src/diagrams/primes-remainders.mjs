import { box, circle, hop, line, num, numberLine, range, ring, slider, table, text } from '../lib/draw.mjs';

const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const up = (k) => (k === 1 ? '' : [...String(k)].map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join(''));
export default {
  'factor-tree': {
    draw: () => {
      const nodes = { a: [180, 20, 360], b: [90, 74, 36], c: [270, 74, 10], d: [50, 130, 6], e: [130, 130, 6], f: [240, 130, 2], g: [300, 130, 5], h: [30, 186, 2], i: [70, 186, 3], j: [110, 186, 2], k: [150, 186, 3] };
      return [206, ['ab', 'ac', 'bd', 'be', 'cf', 'cg', 'dh', 'di', 'ej', 'ek'].map(([p, q]) => line(nodes[p][0], nodes[p][1], nodes[q][0], nodes[q][1], 'mut')), Object.entries(nodes).map(([k, [x, y, v]]) => [circle(x, y, 17, 'fghijk'.includes(k) ? 'hot' : 'soft'), text(x, y, v, 'fghijk'.includes(k) ? 'on' : '')])];
    },
    say: () => 'Keep splitting until every branch ends in a prime. The dark circles give 360 = 2³ × 3² × 5. A different first split leads to the same primes.',
  },
  'divisor-grid': {
    controls: { a: slider('Power of 2', 0, 5, 3), b: slider('Power of 3', 0, 3, 2) },
    draw: ({ a, b }) => [30 + (b + 1) * 34, table(b + 1, a + 1, (r, c) => [2 ** c * 3 ** r, 'soft'], { x: 190 - ((a + 1) * 48) / 2, y: 26, w: 48, h: 34, gap: 4, t: '', top: (c) => `2${c === 1 ? '¹' : up(c) || '⁰'}`, side: (r) => `3${r === 1 ? '¹' : up(r) || '⁰'}` })],
    say: ({ a, b }) => `${2 ** a * 3 ** b} = 2${a === 1 ? '¹' : up(a)} × 3${b === 1 ? '¹' : up(b)}. A factor picks one of ${a + 1} powers of 2 and one of ${b + 1} powers of 3, so there are ${a + 1} × ${b + 1} = ${(a + 1) * (b + 1)} factors.`,
  },
  'two-hoppers': {
    controls: { a: slider('First hop', 2, 8, 4), b: slider('Second hop', 2, 8, 6) },
    draw: ({ a, b }) => { const m = (a * b) / gcd(a, b); const x = (v) => 18 + (v / m) * 324; return [136, line(12, 68, 348, 68), range(0, m / a - 1).map((i) => hop(x(i * a), x((i + 1) * a), 68, Math.min(26, (a / m) * 200), 'acc')), range(0, m / b - 1).map((i) => { const [p, q, h] = [x(i * b), x((i + 1) * b), Math.min(26, (b / m) * 200)]; return hop(p, q, 68, -h, 'coral'); }), circle(x(0), 68, 5, 'dot'), circle(x(m), 68, 7, 'sun'), text(18, 126, 0, 'mut'), text(338, 126, m, 'b')]; },
    say: ({ a, b }) => `Hops of ${a} and hops of ${b} first land together at ${(a * b) / gcd(a, b)}, the LCM. The GCF is ${gcd(a, b)}, and ${gcd(a, b)} × ${(a * b) / gcd(a, b)} = ${a} × ${b} = ${a * b}.`,
  },
  'last-digit-loop': {
    controls: { d: slider('Base', 2, 9, 3), n: slider('Exponent', 1, 50, 50) },
    draw: ({ d, n }) => { const loop = [d]; while ((loop.at(-1) * d) % 10 !== d) loop.push((loop.at(-1) * d) % 10); const p = loop.length === 1 ? [[180, 90]] : ring(loop.length, 180, 98, 66); const on = (n - 1) % loop.length; return [196, loop.length > 1 ? circle(180, 98, 66, 'none') : '', p.map(([x, y], i) => [circle(x, y, 22, i === on ? 'hot' : 'soft'), text(x, y, loop[i], i === on ? 'l on' : 'l')]), loop.length > 1 ? text(180, 98, `× ${d}`, 'acc') : '']; },
    say: ({ d, n }) => { const loop = [d]; while ((loop.at(-1) * d) % 10 !== d) loop.push((loop.at(-1) * d) % 10); return loop.length === 1 ? `Every power of ${d} ends in ${d}.` : `The last digits of the powers of ${d} repeat ${loop.join(', ')}, starting from the top and going clockwise. ${n} ÷ ${loop.length} leaves a remainder of ${n % loop.length}, so ${d} to the power ${n} ends in ${loop[(n - 1) % loop.length]}.`; },
  },
  'counting-fives': {
    controls: { n: slider('n', 1, 130, 30) },
    draw: ({ n }) => [140, [5, 25, 125].map((p, i) => { const c = Math.floor(n / p); return [text(92, 24 + i * 44, `multiples of ${p}`, 's right'), range(0, c - 1).map((j) => circle(104 + (j % 13) * 18, 18 + i * 44 + Math.floor(j / 13) * 15, 6, ['soft', 'hot', 'warm'][i])), c ? '' : text(104, 24 + i * 44, 'none', 's mut left')]; })],
    say: ({ n }) => { const c = [5, 25, 125].map((p) => Math.floor(n / p)); return `Each dot is one factor of 5 in ${n}!. There are ${c.join(' + ')} = ${c[0] + c[1] + c[2]}, so ${n}! ends with ${c[0] + c[1] + c[2]} ${c[0] + c[1] + c[2] === 1 ? 'zero' : 'zeros'}.`; },
  },
};
