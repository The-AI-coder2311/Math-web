import { box, circle, dot, line, num, poly, slider, text } from '../lib/draw.mjs';

const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const ratio = (a, b) => { const g = gcd(a, b); return `${a / g} : ${b / g}`; };
const mix = (p, q, t) => [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])];
export default {
  seesaw: {
    controls: { m: slider('Mass at B', 1, 9, 5), n: slider('Mass at C', 1, 9, 3) },
    draw: ({ m, n }) => { const x = 40 + (280 * n) / (m + n); return [118, line(40, 62, 320, 62), circle(40, 40, 7 + m * 1.7, 'hot'), text(40, 40, m, 'on'), circle(320, 40, 7 + n * 1.7, 'warm'), text(320, 40, n, 'dark'), poly([[x, 64], [x - 13, 90], [x + 13, 90]], 'sun'), text(40, 78, 'B', 'b'), text(320, 78, 'C', 'b'), text(x, 104, 'D', 'b')]; },
    say: ({ m, n }) => `BD : DC = ${ratio(n, m)}, the opposite of the masses. The heavier end sits closer to the balance point, and D carries ${m} + ${n} = ${m + n}.`,
  },
  'ceva-in-motion': {
    controls: { f: slider('Position of F on AB', 1, 9, 4), d: slider('Position of D on BC', 1, 9, 6) },
    draw: ({ f, d }) => { const [A, B, C] = [[150, 24], [30, 200], [330, 200]]; const [F, D] = [mix(A, B, f / 10), mix(B, C, d / 10)]; const e = 1 / (1 + (f * d) / ((10 - f) * (10 - d))); const E = mix(C, A, e); const [ma, mb, mc] = [((10 - f) * (10 - d)) / f, 10 - d, d]; const s = ma + mb + mc; const P = [0, 1].map((i) => (ma * A[i] + mb * B[i] + mc * C[i]) / s); return [224, poly([A, B, C]), line(...A, ...D, 'acc'), line(...C, ...F, 'acc'), line(...B, ...E, 'coral'), [F, D, E].map((p) => dot(...p)), circle(...P, 5, 'sun'), text(150, 10, 'A', 'b'), text(20, 208, 'B', 'b'), text(341, 208, 'C', 'b'), text(F[0] - 14, F[1] - 4, 'F', 'b'), text(D[0], 215, 'D', 'b'), text(E[0] + 14, E[1] - 6, 'E', 'b')]; },
    say: ({ f, d }) => { const [p, q] = [f * d, (10 - f) * (10 - d)]; const g = gcd(p, q); const fr = (a, b) => { const k = gcd(a, b); return b / k === 1 ? `${a / k}` : `${a / k}/${b / k}`; }; return `Choose F and D, and Ceva's Theorem tells you where E has to be: AF/FB = ${fr(f, 10 - f)}, BD/DC = ${fr(d, 10 - d)}, and CE/EA = ${fr(q / g, p / g)}. The product is 1.`; },
  },
  'slide-along-the-base': {
    controls: { m: slider('BD', 0, 7, 5) },
    draw: ({ m }) => { const k = 38; const [x, y] = [47, 206]; const ax = 5 / 7; const h = Math.sqrt(25 - ax * ax); const A = [x + ax * k, y - h * k]; const D = [x + m * k, y]; const d = Math.sqrt((m - ax) ** 2 + h * h); return [234, poly([[x, y], [x + 7 * k, y], A]), line(...A, ...D, 'coral'), dot(...D, 'warm'), text(A[0], A[1] - 12, 'A', 'b'), text(x - 12, y, 'B', 'b'), text(x + 7 * k + 12, y, 'C', 'b'), text(D[0], y + 15, 'D', 'b'), text(x - 6, y - (h * k) / 2, 5, 's'), text(x + 4 * k, y - (h * k) / 2 - 8, 8, 's'), m > 0 && m < 7 ? [text((A[0] + D[0]) / 2 + (m > 3 ? -9 : 9), (A[1] + D[1]) / 2 + (m > 3 ? 12 : 0), num(d), m > 3 ? 'b right' : 'b left')] : '']; },
    say: ({ m }) => { const n = 7 - m; const right = 64 * m + 25 * n; return `Stewart's Theorem: 8² × ${m} + 5² × ${n} = 7(AD² + ${m} × ${n}), so AD² = ${right}/7 − ${m * n}, and AD is ${m === 0 || m === 7 ? '' : 'about '}${num(Math.sqrt(right / 7 - m * n))}.`; },
  },
};
