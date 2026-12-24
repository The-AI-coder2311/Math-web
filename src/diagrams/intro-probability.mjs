import { box, num, range, row, slider, table, text } from '../lib/draw.mjs';

const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const frac = (a, b) => { const g = gcd(a, b); return a === 0 ? '0' : a === b ? '1' : `${a / g}/${b / g}`; };
const same = (a, b) => (frac(a, b) === `${a}/${b}` ? `${a}/${b}` : `${a}/${b} = ${frac(a, b)}`);
export default {
  'one-die': {
    controls: { k: slider(['Greater than', 'Mayor que'], 0, 5, 2) },
    draw: ({ k }) => [70, row(range(1, 6), { y: 12, w: 46, h: 46, gap: 8, t: 'l', fill: (i) => (i + 1 > k ? 'hot' : 'soft') })],
    say: ({ k }, t) => t(`${6 - k} of the 6 faces ${k === 5 ? 'is' : 'are'} greater than ${k}, so the probability is ${same(6 - k, 6)}.`, `${6 - k} de las 6 caras ${k === 5 ? 'es mayor' : 'son mayores'} que ${k}, así que la probabilidad es ${same(6 - k, 6)}.`),
  },
  'two-dice': {
    controls: { k: slider(['Total', 'Total'], 2, 12, 7) },
    draw: ({ k }, t) => [196, table(6, 6, (r, c) => [r + c + 2, r + c + 2 === k ? 'hot' : 'soft'], { x: 96, y: 42, w: 32, h: 25, top: (c) => c + 1, side: (r) => r + 1, t: '' }), text(191, 12, t('Blue die', 'Dado azul'), 's'), text(40, 116, t('Red die', 'Dado rojo'), 's')],
    say: ({ k }, t) => { const ways = 6 - Math.abs(k - 7); return t(`${ways} of the 36 squares ${ways === 1 ? 'shows' : 'show'} a total of ${k}, so the probability is ${same(ways, 36)}.`, `${ways} de los 36 cuadros ${ways === 1 ? 'muestra' : 'muestran'} un total de ${k}, así que la probabilidad es ${same(ways, 36)}.`); },
  },
  'at-least-one-six': {
    controls: { n: slider(['Rolls', 'Tiradas'], 1, 12, 2) },
    draw: ({ n }, t) => {
      const w = 320 * (5 / 6) ** n;
      return [104, box(20, 24, w, 44), box(20 + w, 24, 320 - w, 44, 'hot'), text(20, 12, t('no 6s', 'ningún 6'), 's left'), text(340, 12, t('at least one 6', 'al menos un 6'), 's right acc'),
        text(20, 84, `${num(100 * (5 / 6) ** n, 0)}%`, 'left'), text(340, 84, `${num(100 - 100 * (5 / 6) ** n, 0)}%`, 'right acc')];
    },
    say: ({ n }, t) => `1 − (5/6)${n > 1 ? [...String(n)].map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('') : ''} = ${n === 1 ? '1/6' : n === 2 ? '11/36' : `${t('about', 'aproximadamente')} ${num(1 - (5 / 6) ** n)}`}. ` + t('More rolls shrink the "no 6s" part, but it never reaches 0.', 'Con más tiradas, la parte sin ningún 6 se encoge, pero nunca llega a 0.'),
  },
};
