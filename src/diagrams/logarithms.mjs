import { axes, box, dot, line, num, range, slider, text } from '../lib/draw.mjs';

const lg = Math.log2;
export default {
  'doubling-ruler': {
    controls: { n: slider(['Number', 'Número'], 1, 128, 100) },
    draw: ({ n }, t) => {
      const x = (v) => 22 + v * 45;
      return [128, line(14, 62, 346, 62), range(0, 7).map((k) => [line(x(k), 56, x(k), 68), text(x(k), 82, 2 ** k, 'mut'), text(x(k), 108, k, 's mut')]), dot(x(lg(n)), 62, 'warm'), line(x(lg(n)), 34, x(lg(n)), 56, 'coral'), text(x(lg(n)), 22, n, 'b'), text(180, 124, t('exponent', 'exponente'), 's mut')];
    },
    say: ({ n }, t) => { const v = lg(n); return Number.isInteger(v) ? t(`2 to the power ${v} is ${n}, so log₂ ${n} = ${v}.`, `2 a la potencia ${v} es ${n}, así que log₂ ${n} = ${v}.`) : t(`${n} is between ${2 ** Math.floor(v)} and ${2 ** Math.ceil(v)}, so log₂ ${n} is between ${Math.floor(v)} and ${Math.ceil(v)}. It's about ${num(v)}.`, `${n} está entre ${2 ** Math.floor(v)} y ${2 ** Math.ceil(v)}, así que log₂ ${n} está entre ${Math.floor(v)} y ${Math.ceil(v)}. Es aproximadamente ${num(v)}.`); },
  },
  'slide-rule': {
    controls: { a: slider(['First number', 'Primer número'], 2, 9, 4), b: slider(['Second number', 'Segundo número'], 2, 9, 9) },
    draw: ({ a, b }) => {
      const k = 320 / lg(81);
      return [122, box(20, 26, lg(a) * k, 28, 'hot'), box(20 + lg(a) * k, 26, lg(b) * k, 28, 'warm'), box(20, 80, lg(a * b) * k, 28, 'soft'),
        text(20 + (lg(a) * k) / 2, 12, `log ${a}`), text(20 + (lg(a) + lg(b) / 2) * k, 12, `log ${b}`), text(20 + (lg(a * b) * k) / 2, 94, `log ${a * b}`, 'b')];
    },
    say: ({ a, b }, t) => t(`Put the lengths end to end: log ${a} + log ${b} = log (${a} × ${b}) = log ${a * b}. Adding logs multiplies the numbers.`, `Pon las longitudes una tras otra: log ${a} + log ${b} = log (${a} × ${b}) = log ${a * b}. Sumar logaritmos multiplica los números.`),
  },
  'when-does-it-reach': {
    controls: { b: slider('Base', 2, 6, 3) },
    draw: ({ b }) => {
      const g = axes(0, 5, 0, 30, { ys: 10 });
      const x = Math.log(20) / Math.log(b);
      return [228, g.svg, g.fn((v) => b ** v), line(g.x(0), g.y(20), g.x(5), g.y(20), 'dash'), line(g.x(x), g.y(20), g.x(x), g.y(0), 'coral'), g.dot(x, 20), text(g.x(x) + 8, g.y(8), `x ≈ ${num(x)}`, 'b left'), text(g.x(0) + 8, g.y(22), 'y = 20', 's mut left')];
    },
    say: ({ b }, t) => t(`The curve y = ${b}ˣ reaches 20 at x = log 20 ÷ log ${b}, which is about ${num(Math.log(20) / Math.log(b))}.`, `La curva y = ${b}ˣ llega a 20 en x = log 20 ÷ log ${b}, que es aproximadamente ${num(Math.log(20) / Math.log(b))}.`),
  },
};
