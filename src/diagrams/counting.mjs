import { box, dot, line, range, ring, row, slider, table, text } from '../lib/draw.mjs';

const letters = 'ABCDEFGHIJ';
export default {
  'shrinking-options': {
    controls: { n: slider(['People in line', 'Personas en la fila'], 2, 8, 5) },
    draw: ({ n }, t) => [100, text(180, 16, t('Choices left for each spot', 'Opciones que quedan para cada lugar'), 's mut'), row(range(1, n).map((i) => n + 1 - i), { y: 32, w: 36, h: 36, gap: 7, fill: () => 'hot' }),
      range(1, n).map((i) => text(180 - (n * 43 - 7) / 2 + (i - 1) * 43 + 18, 84, i, 's mut'))],
    say: ({ n }, t) => { const all = range(1, n).reduce((a, b) => a * b, 1); return `${range(1, n).reverse().join(' × ')} = ${all.toLocaleString('en-US')} ` + t('lineups.', 'filas posibles.'); },
  },
  handshakes: {
    controls: { n: slider(['Toppings to choose from', 'Ingredientes para elegir'], 2, 10, 8) },
    draw: ({ n }) => {
      const p = ring(n, 180, 118, 86);
      const names = ring(n, 180, 118, 104);
      return [236, p.map((a, i) => p.slice(i + 1).map((b) => line(...a, ...b, 'acc'))), p.map((a) => dot(...a)), names.map((a, i) => text(...a, letters[i], 'b'))];
    },
    say: ({ n }, t) => t(`Each line is one pair. Every one of the ${n} toppings has ${n - 1} partners, but that counts each line from both ends: ${n} × ${n - 1} ÷ 2 = ${(n * (n - 1)) / 2} pairs.`,
      `Cada línea es una pareja. Cada uno de los ${n} ingredientes tiene ${n - 1} ${n === 2 ? 'compañero' : 'compañeros'}, pero así cada línea se cuenta desde los dos extremos: ${n} × ${n - 1} ÷ 2 = ${(n * (n - 1)) / 2} ${n === 2 ? 'pareja' : 'parejas'}.`),
  },
  'total-minus-opposite': {
    draw: (s, t) => {
      const w = (320 * 27) / 64;
      return [110, text(180, 14, t('All 64 codes', 'Los 64 códigos'), 'b'), box(20, 32, w, 44), box(20 + w, 32, 320 - w, 44, 'hot'), text(20 + w / 2, 54, 27, 'l'), text(20 + w + (320 - w) / 2, 54, 37, 'l on'),
        text(20 + w / 2, 92, t('no A', 'sin A'), 's'), text(20 + w + (320 - w) / 2, 92, t('at least one A', 'al menos una A'), 's')];
    },
    say: (s, t) => t('Counting the codes with no A is easy: 3 × 3 × 3 = 27. Everything else has at least one A, so 64 − 27 = 37.', 'Contar los códigos sin A es fácil: 3 × 3 × 3 = 27. Todos los demás tienen al menos una A, así que 64 − 27 = 37.'),
  },
  'tens-beat-ones': {
    draw: () => [236, table(9, 10, (r, c) => [`${r + 1}${c}`, r + 1 > c ? 'hot' : 'soft'], { x: 20, y: 6, w: 32, h: 25 })],
    say: (s, t) => t('Each row is one case. The row for tens digit 1 has 1 number, the next has 2, and so on up to 9: 1 + 2 + 3 + ⋯ + 9 = 45.', 'Cada fila es un caso. La fila con 1 en las decenas tiene 1 número, la siguiente tiene 2, y así hasta 9: 1 + 2 + 3 + ⋯ + 9 = 45.'),
  },
};
