import { axes, line, num, numberLine, dot, poly, slider, text } from '../lib/draw.mjs';

const p = (x) => x * x - 3 * x + 4;
const term = (k) => (k < 0 ? `− ${-k}` : `+ ${k}`);
export default {
  'remainder-on-the-graph': {
    controls: { a: slider('a', 0, 4, 3) },
    draw: ({ a }) => {
      const g = axes(-2, 5, 0, 10, { ys: 2 });
      return [228, g.svg, g.fn(p), line(g.x(a), g.y(0), g.x(a), g.y(p(a)), 'coral'), g.dot(a, p(a)), text(g.x(a) + 9, (g.y(p(a)) + g.y(0)) / 2 + (a === 0 ? 14 : 0), `P(${num(a)}) = ${p(a)}`, 'b left')];
    },
    say: ({ a }, t) => { const by = a === 0 ? 'x' : `x ${term(-a)}`; return t(`Divide P(x) = x² − 3x + 4 by ${by}, and the remainder is the height of the graph at x = ${num(a)}, which is ${p(a)}.`, `Divide P(x) = x² − 3x + 4 entre ${by}, y el residuo es la altura de la gráfica en x = ${num(a)}, que es ${p(a)}.`); },
  },
  'root-box': {
    draw: () => {
      const [k, x, y] = [36, 88, 196];
      const q = (a, b, c) => [x + a * k + c * 24, y - b * k - c * 16];
      const [a, b, c] = [4, 3, 2];
      return [214, poly([q(0, 0, 0), q(a, 0, 0), q(a, b, 0), q(0, b, 0)]), poly([q(0, b, 0), q(a, b, 0), q(a, b, c), q(0, b, c)], 'sun'), poly([q(a, 0, 0), q(a, 0, c), q(a, b, c), q(a, b, 0)], 'warm'),
        text(x + (a * k) / 2, y + 12, 4, 'b'), text(x - 12, y - (b * k) / 2, 3, 'b'), text(x + a * k + 34, y - 8, 2, 'b')];
    },
    say: (s, t) => t('The roots are 2, 3 and 4. The volume is rst = 24, and the surface area is 2(rs + rt + st) = 2 × 26 = 52. Both can be read from the coefficients.', 'Las raíces son 2, 3 y 4. El volumen es rst = 24, y el área de la superficie es 2(rs + rt + st) = 2 × 26 = 52. Las dos se leen en los coeficientes.'),
  },
  'stretch-the-roots': {
    controls: { k: slider(['Multiply the roots by', 'Multiplica las raíces por'], 1, 4, 2) },
    draw: ({ k }) => {
      const roots = [(5 - Math.sqrt(13)) / 2, (5 + Math.sqrt(13)) / 2];
      const [a, b] = [numberLine(0, 18, { y: 40, step: 2 }), numberLine(0, 18, { y: 110, step: 2 })];
      return [140, a.svg, b.svg, roots.map((r, i) => [line(a.x(r), 40, b.x(k * r), 110, 'dash'), dot(a.x(r), 40, 'hot'), dot(b.x(k * r), 110, 'warm'), text(a.x(r), 22, 'rs'[i], 'acc'), text(b.x(k * r) + 14, 96, `${k === 1 ? '' : k}${'rs'[i]}`, 'b')])];
    },
    say: ({ k }, t) => t(`The sum of the roots is multiplied by ${k} and the product by ${k * k}, so x² − 5x + 3 becomes x² − ${5 * k}x + ${3 * k * k}.`, `La suma de las raíces se multiplica por ${k} y el producto por ${k * k}, así que x² − 5x + 3 se convierte en x² − ${5 * k}x + ${3 * k * k}.`),
  },
};
