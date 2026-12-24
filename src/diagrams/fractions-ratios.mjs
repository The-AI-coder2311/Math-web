import { box, cell, circle, line, num, range, row, slider, table, text } from '../lib/draw.mjs';

const money = (v) => `$${v.toFixed(2)}`;
export default {
  'equal-groups': {
    controls: { k: slider(['Groups to take', 'Grupos que tomas'], 0, 5, 2) },
    draw: ({ k }) => [118, range(0, 4).map((g) => [box(8 + g * 70, 10, 64, 64, g < k ? 'hot' : 'soft', 10), range(0, 8).map((i) => circle(24 + g * 70 + (i % 3) * 16, 26 + Math.floor(i / 3) * 16, 5, g < k ? 'sun' : 'none')), text(40 + g * 70, 90, 9, 's mut')]), text(180, 110, '45 ÷ 5 = 9', 's')],
    say: ({ k }, t) => t(`${k}/5 of 45 is ${k} × 9 = ${k * 9} marbles.`, `${k}/5 de 45 es ${k} × 9 = ${k * 9} canicas.`),
  },
  'price-of-one': {
    controls: { n: slider(['Notebooks', 'Cuadernos'], 1, 10, 7) },
    draw: ({ n }, t) => {
      const x = (v) => 24 + v * 31;
      return [120, line(24, 40, 345, 40), line(24, 80, 345, 80), range(0, 10).map((v) => [line(x(v), 35, x(v), 45), line(x(v), 75, x(v), 85), text(x(v), 22, v, v === n ? 'acc' : 's mut')]),
        [0, 2, 4, 6, 8, 10].filter((v) => Math.abs(v - n) > 1.4).map((v) => text(x(v), 99, money(v * 1.5), 's mut')), line(x(n), 40, x(n), 80, 'acc'), text(Math.min(x(n), 322), 99, money(n * 1.5), 'acc'), text(180, 60, n > 3 && n < 7 ? '' : t('× $1.50 each', '× $1.50 cada uno'), 's mut')];
    },
    say: ({ n }, t) => t(`3 notebooks cost $4.50, so 1 costs $1.50. Then ${n} ${n === 1 ? 'costs' : 'cost'} ${n} × $1.50 = ${money(n * 1.5)}.`, `3 cuadernos cuestan $4.50, así que 1 cuesta $1.50. Entonces ${n} ${n === 1 ? 'cuesta' : 'cuestan'} ${n} × $1.50 = ${money(n * 1.5)}.`),
  },
  'percent-grid': {
    controls: { p: slider(['Percent', 'Porcentaje'], 0, 100, 45, 5, (v) => `${v}%`) },
    draw: ({ p }) => [214, table(10, 10, (r, c) => ['', r * 10 + c < p ? 'hot' : 'soft'], { x: 80, y: 6, w: 20, h: 20 })],
    say: ({ p }, t) => t(`${p}% means ${p} out of every 100 squares. Of 60 games, that's ${num(p / 100)} × 60 = ${num(p * 0.6)}.`, `${p}% significa ${p} de cada 100 cuadros. De 60 partidos, son ${num(p / 100)} × 60 = ${num(p * 0.6)}.`),
  },
};
