import { circle, flow, line, poly, range, slider, text, box } from '../lib/draw.mjs';

export default {
  toothpicks: {
    controls: { n: slider(['Triangles', 'Triángulos'], 1, 9, 3) },
    draw: ({ n }) => {
      const [w, x0] = [32, 180 - ((n + 1) * 32) / 2];
      const p = (i) => [x0 + i * w, i % 2 ? 22 : 78];
      return [98, range(0, n - 1).map((i) => poly([p(i), p(i + 1), p(i + 2)])), line(...p(0), ...p(1), 'coral'), range(0, n - 1).map((i) => [line(...p(i), ...p(i + 2), 'acc'), line(...p(i + 1), ...p(i + 2), 'acc')])];
    },
    say: ({ n }, t) => t(`1 toothpick to start (in red), then 2 more for each triangle: 1 + 2 × ${n} = ${1 + 2 * n}.`, `1 palillo para empezar (en rojo) y luego 2 más por cada triángulo: 1 + 2 × ${n} = ${1 + 2 * n}.`),
  },
  'undo-the-steps': {
    draw: (s, t) => [178, text(180, 10, t('What Ty did', 'Lo que hizo Ty'), 's mut'), flow(['?', '?', 20], ['× 3', '− 4'], { y: 38, w: 70 }), text(180, 100, t('Undo it, last step first', 'Deshazlo, empezando por el último paso'), 's mut'), flow([20, 24, 8], ['+ 4', '÷ 3'], { y: 134, w: 70, fill: (i) => (i === 2 ? 'hot' : 'soft') })],
    say: (s, t) => t('Start from the result and undo each step in reverse order. The number was 8.', 'Empieza por el resultado y deshaz cada paso en orden inverso. El número era 8.'),
  },
  pigeonholes: {
    controls: { p: slider(['Pigeons', 'Palomas'], 1, 16, 5) },
    draw: ({ p }) => [120, range(0, 3).map((h) => {
      const count = Math.floor(p / 4) + (h < p % 4 ? 1 : 0);
      return [box(14 + h * 85, 14, 76, 90, count > 1 ? 'soft' : 'off', 8), range(0, count - 1).map((i) => circle(35 + h * 85 + (i % 2) * 34, 84 - Math.floor(i / 2) * 32, 11, i ? 'warm' : 'hot'))];
    })],
    say: ({ p }, t) => t(`Even when ${p} ${p === 1 ? 'pigeon spreads' : 'pigeons spread'} out as evenly as possible over 4 holes, some hole holds at least ${Math.ceil(p / 4)}.`, `Aunque ${p === 1 ? '1 paloma se reparta' : `${p} palomas se repartan`} lo más parejo posible en 4 agujeros, algún agujero tiene al menos ${Math.ceil(p / 4)}.`),
  },
};
