import { arrow, axes, bars, box, cell, line, num, poly, range, slider, text } from '../lib/draw.mjs';

export default {
  'waiting-time': {
    controls: { k: slider(['Sides on the die', 'Caras del dado'], 2, 12, 6) },
    draw: ({ k }, t) => {
      const values = range(1, 15).map((n) => (100 / k) * (1 - 1 / k) ** (n - 1));
      return [204, bars(values, range(1, 15), { y: 28, h: 140, fill: (i) => (i + 1 === k ? 'warm' : 'soft'), show: (v, i) => (i % 2 || values.length < 3 ? '' : num(v, 0)) }), text(340, 8, t('% chance the first success is on this roll', '% de que el primer éxito sea en esta tirada'), 's mut right'), text(180, 196, t('Roll number', 'Número de tirada'), 's mut')];
    },
    say: ({ k }, t) => t(`The chance on each roll is 1/${k}, so the average wait is ${k} rolls (the red bar). The first roll is still the single most likely one.`, `La probabilidad en cada tirada es 1/${k}, así que la espera promedio es de ${k} tiradas (la barra roja). Aun así, la primera tirada es la más probable de todas.`),
  },
  'two-heads-states': {
    draw: (s, t) => [150, box(14, 56, 84, 44), text(56, 70, t('Start', 'Inicio')), box(140, 56, 84, 44), text(182, 70, t('One H', 'Una C')), cell(266, 56, 84, 44, t('HH', 'CC'), 'hot'), arrow(100, 78, 138, 78, 'acc'), arrow(226, 78, 264, 78, 'acc'), text(119, 66, t('H', 'C'), 'acc'), text(245, 66, t('H', 'C'), 'acc'),
      line(182, 102, 182, 126, 'coral'), line(182, 126, 66, 126, 'coral'), arrow(66, 126, 66, 102, 'coral'), text(124, 138, t('T', 'X')), line(76, 54, 76, 30, 'coral'), line(76, 30, 36, 30, 'coral'), arrow(36, 30, 36, 54, 'coral'), text(56, 18, t('T', 'X')),
      text(56, 88, 'a = 6', 's mut'), text(182, 88, 'b = 4', 's mut')],
    say: (s, t) => t('Each arrow has probability 1/2. A tail always sends you back to the start. That gives a = 1 + a/2 + b/2 and b = 1 + a/2, so a = 6 and b = 4.', 'Cada flecha tiene probabilidad 1/2. C es cara y X es cruz. Una cruz siempre te regresa al inicio. Eso da a = 1 + a/2 + b/2 y b = 1 + a/2, así que a = 6 y b = 4.'),
  },
  'meeting-square': {
    controls: { w: slider(['Longest wait, in hours', 'Espera máxima, en horas'], 0.1, 1, 0.5, 0.1) },
    draw: ({ w }, t) => {
      const g = axes(0, 1, 0, 1, { left: 80, right: 280, top: 14, bottom: 214, xs: 0.5, ys: 0.5 });
      const p = (a, b) => [g.x(a), g.y(b)];
      return [250, box(80, 14, 200, 200, 'off', 0), poly([p(0, 0), p(w, 0), p(1, 1 - w), p(1, 1), p(1 - w, 1), p(0, w)]), g.svg, text(180, 242, t("First person's arrival across, second person's up", 'Primera persona a lo ancho, segunda a lo alto'), 's mut'), text(180, 114, w >= 0.3 ? t('they meet', 'se encuentran') : '', 'b')];
    },
    say: ({ w }, t) => t(`The two corners outside the band have total area ${num((1 - w) ** 2)}, so the chance they meet is 1 − ${num(1 - w)}² = ${num(1 - (1 - w) ** 2)}.`, `Las dos esquinas fuera de la banda tienen un área total de ${num((1 - w) ** 2)}, así que la probabilidad de encontrarse es 1 − ${num(1 - w)}² = ${num(1 - (1 - w) ** 2)}.`),
  },
};
