import { box, circle, hop, range, row, slider, text } from '../lib/draw.mjs';

export default {
  'place-value-blocks': {
    controls: { h: slider(['Hundreds', 'Centenas'], 0, 4, 3), d: slider(['Tens', 'Decenas'], 0, 9, 4), u: slider(['Ones', 'Unidades'], 0, 9, 7) },
    draw: ({ h, d, u }, t) => [180,
      range(0, h - 1).map((i) => box(16 + (i % 2) * 66, 20 + Math.floor(i / 2) * 66, 60, 60, 'hot', 2)), range(0, d - 1).map((i) => box(172 + i * 10, 20, 7, 60, 'warm', 2)), range(0, u - 1).map((i) => box(290 + (i % 3) * 16, 20 + Math.floor(i / 3) * 16, 12, 12, 'sun', 2)),
      text(79, 166, `${h} × 100`, 's'), text(216, 166, `${d} × 10`, 's'), text(312, 166, `${u} × 1`, 's')],
    say: ({ h, d, u }) => `${h * 100} + ${d * 10} + ${u} = ${100 * h + 10 * d + u}`,
  },
  'pairs-to-eleven': {
    draw: () => [150, range(1, 5).map((i) => hop(18 + (i - 0.5) * 32.4, 18 + (10.5 - i) * 32.4, 104, 50 - i * 8, i % 2 ? 'acc' : 'coral')), row(range(1, 10), { y: 106, w: 28, h: 28, gap: 4.4 })],
    say: (s, t) => t('Each arc joins two numbers that add to 11. There are 5 arcs, so the sum is 5 × 11 = 55.', 'Cada arco une dos números que suman 11. Hay 5 arcos, así que la suma es 5 × 11 = 55.'),
  },
  'digit-sum-test': {
    controls: { d: slider(['Digit in the box', 'Dígito en la casilla'], 0, 9, 2) },
    draw: ({ d }, t) => {
      const total = 13 + d;
      return [150, row([4, 7, d, 2], { y: 10, w: 44, h: 48, gap: 8, t: 'l', fill: (i) => (i === 2 ? 'warm' : 'soft') }),
        range(0, total - 1).map((i) => circle(100 + (i % 9) * 20, 80 + Math.floor(i / 9) * 20, 7, i < Math.floor(total / 9) * 9 ? 'hot' : 'none')),
        text(180, 142, t('Rows of 9', 'Filas de 9'), 's mut')];
    },
    say: ({ d }, t) => `4 + 7 + ${d} + 2 = ${13 + d}. ` + (d === 5 ? t('Every row is full, so 4752 is divisible by 9.', 'Todas las filas están completas, así que 4752 es divisible entre 9.') : t(`${(13 + d) % 9} left over, so 47${d}2 isn't divisible by 9.`, `${(13 + d) % 9 === 1 ? 'Sobra' : 'Sobran'} ${(13 + d) % 9}, así que 47${d}2 no es divisible entre 9.`)),
  },
};
