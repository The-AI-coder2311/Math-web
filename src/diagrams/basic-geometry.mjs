import { box, line, num, poly, slider, text } from '../lib/draw.mjs';

export default {
  'slide-the-top': {
    controls: { top: slider(['Top corner', 'Vértice superior'], 0, 12, 3) },
    draw: ({ top }, t) => {
      const x = (v) => 60 + v * 20;
      return [180, box(60, 30, 240, 120, 'off', 0), poly([[60, 150], [300, 150], [x(top), 30]]), line(x(top), 30, x(top), 150, 'dash'),
        text(180, 166, t('base 12', 'base 12'), 's'), text(x(top) + (top > 10 ? -8 : 8), 105, t('height 6', 'altura 6'), top > 10 ? 's right' : 's left')];
    },
    say: (s, t) => t('Slide the top corner. The base is still 12 and the height is still 6, so the area stays 12 × 6 ÷ 2 = 36.', 'Mueve el vértice superior. La base sigue siendo 12 y la altura sigue siendo 6, así que el área sigue siendo 12 × 6 ÷ 2 = 36.'),
  },
  'right-triangle': {
    controls: { a: slider(['Upright leg', 'Cateto vertical'], 1, 12, 6), b: slider(['Flat leg', 'Cateto horizontal'], 1, 12, 8) },
    draw: ({ a, b }) => {
      const k = 15;
      const [x, y] = [180 - (b * k) / 2, 110 + (a * k) / 2];
      const c = Math.hypot(a, b);
      return [225, poly([[x, y], [x + b * k, y], [x, y - a * k]]), box(x, y - 9, 9, 9, 'none', 0),
        text(x - 8, y - (a * k) / 2, a, 'b right'), text(x + (b * k) / 2, y + 14, b, 'b'),
        text(x + (b * k) / 2 + (12 * a) / c, y - (a * k) / 2 - (12 * b) / c, Number.isInteger(c) ? c : `√${a * a + b * b}`, 'acc left')];
    },
    say: ({ a, b }, t) => {
      const c = a * a + b * b;
      const root = Math.sqrt(c);
      return `${a}² + ${b}² = ${a * a} + ${b * b} = ${c}. ` + t('The hypotenuse is ', 'La hipotenusa es ') + `√${c}` + (Number.isInteger(root) ? ` = ${root}.` : t(', about ', ', aproximadamente ') + `${num(root, 1)}.`);
    },
  },
};
