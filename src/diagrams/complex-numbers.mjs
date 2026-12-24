import { arc, arrow, at, axes, circle, dot, line, num, poly, range, slider, text } from '../lib/draw.mjs';

const plane = (m) => axes(-m, m, -m, m, { left: 80, right: 280, top: 12, bottom: 212 });
const z = (a, b) => (b === 0 ? num(a) : a === 0 ? `${b === 1 ? '' : b === -1 ? '−' : num(b)}i` : `${num(a)} ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}i`);
export default {
  'powers-of-i': {
    controls: { n: slider(['Exponent', 'Exponente'], 0, 20, 3) },
    draw: ({ n }) => {
      const r = n % 4;
      return [214, circle(180, 106, 70, 'none'), ['1', 'i', '−1', '−i'].map((label, k) => { const [x, y] = at(180, 106, 70, 90 * k); return [circle(x, y, 19, k === r ? 'hot' : 'soft'), text(x, y, label, k === r ? 'on' : 'b')]; }), range(0, 3).map((k) => { const [a, b] = [at(180, 106, 70, 90 * k + 48), at(180, 106, 70, 90 * k + 56)]; return arrow(...a, ...b, 'acc'); }), text(180, 106, '× i', 'acc')];
    },
    say: ({ n }, t) => t(`${n} ÷ 4 leaves a remainder of ${n % 4}, so i to the power ${n} is ${['1', 'i', '−1', '−i'][n % 4]}.`, `${n} ÷ 4 deja un residuo de ${n % 4}, así que i a la potencia ${n} es ${['1', 'i', '−1', '−i'][n % 4]}.`),
  },
  'turn-by-i': {
    controls: { k: slider(['Times you multiply by i', 'Veces que multiplicas por i'], 0, 4, 1) },
    draw: ({ k }) => {
      const g = plane(4);
      let [a, b] = [3, 1];
      const seen = [[a, b]];
      range(1, k).forEach(() => { [a, b] = [-b, a]; seen.push([a, b]); });
      return [218, g.svg, k ? arc(g.x(0), g.y(0), 40, 18.43, 18.43 + 90 * k) : '', seen.slice(0, -1).map(([u, v]) => [line(g.x(0), g.y(0), g.x(u), g.y(v), 'dash'), g.dot(u, v, 'none')]), arrow(g.x(0), g.y(0), g.x(a), g.y(b), 'acc'), text(g.x(a) + (a > 0 ? 8 : -8), g.y(b) + (b < 0 ? 12 : -12), z(a, b), `b ${a > 0 ? 'left' : 'right'}`)];
    },
    say: ({ k }, t) => { let [a, b] = [3, 1]; range(1, k).forEach(() => { [a, b] = [-b, a]; }); return t(`Each multiplication by i is a quarter turn counterclockwise. After ${k}, the point 3 + i is at ${z(a, b)}, still √10 from 0.`, `Cada multiplicación por i es un cuarto de vuelta en sentido contrario a las agujas del reloj. Después de ${k}, el punto 3 + i está en ${z(a, b)}, todavía a √10 de 0.`); },
  },
  'roots-on-the-circle': {
    controls: { n: slider(['n', 'n'], 2, 12, 3) },
    draw: ({ n }) => {
      const p = range(0, n - 1).map((k) => at(180, 110, 80, (360 * k) / n));
      return [220, line(80, 110, 280, 110, 'grid'), line(180, 14, 180, 206, 'grid'), circle(180, 110, 80, 'none'), n > 2 ? poly(p) : line(...p[0], ...p[1], 'acc'), p.map((q, k) => dot(...q, k ? 'hot' : 'warm')), text(272, 100, '1', 'b')];
    },
    say: ({ n }, t) => t(`The ${n} solutions of zⁿ = 1 for n = ${n} sit every ${num(360 / n, 1)}° around the circle, starting at 1. They balance around the center, so they add to 0.`, `Las ${n} soluciones de zⁿ = 1 para n = ${n} están cada ${num(360 / n, 1)}° alrededor del círculo, empezando en 1. Se equilibran alrededor del centro, así que suman 0.`),
  },
};
