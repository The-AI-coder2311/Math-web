import { arc, at, box, circle, dot, line, num, poly, slider, text } from '../lib/draw.mjs';

const rad = (d) => (d * Math.PI) / 180;
const deg = (v) => `${v}°`;
export default {
  'unit-circle': {
    controls: { a: slider(['Angle', 'Ángulo'], 0, 360, 150, 15, deg) },
    draw: ({ a }) => {
      const [x, y] = at(180, 112, 84, a);
      return [224, line(80, 112, 280, 112), line(180, 14, 180, 210), circle(180, 112, 84, 'none'), line(180, 112, x, 112, 'acc'), line(x, 112, x, y, 'coral'), line(180, 112, x, y, 'ink'), a ? arc(180, 112, 18, 0, a, 'mut') : '', dot(x, y, 'sun')];
    },
    say: ({ a }, t) => t(`At ${a}°, cos = ${num(Math.cos(rad(a)))} (the blue length, sideways) and sin = ${num(Math.sin(rad(a)))} (the red length, up or down).`, `En ${a}°, cos = ${num(Math.cos(rad(a)))} (la longitud azul, hacia los lados) y sin = ${num(Math.sin(rad(a)))} (la longitud roja, hacia arriba o abajo).`),
  },
  'squares-add-to-one': {
    controls: { a: slider(['Angle A', 'Ángulo A'], 5, 85, 30, 5, deg) },
    draw: ({ a }, t) => {
      const [c, s] = [Math.cos(rad(a)), Math.sin(rad(a))];
      const [x, y, k] = [40, 170, 150];
      return [250, poly([[x, y], [x + c * k, y], [x + c * k, y - s * k]]), text(x + (c * k) / 2, y + 13, 'cos A', 's'), text(x + c * k + 7, y - (s * k) / 2, 'sin A', 's left'), text(x + (c * k) / 2 - 12, y - (s * k) / 2 - 12, 1, 'b'),
        box(20, 212, 320 * c * c, 28, 'hot'), box(20 + 320 * c * c, 212, 320 * s * s, 28, 'warm'), c * c > 0.2 ? text(20 + 160 * c * c, 226, `cos² = ${num(c * c)}`, 's on') : '', s * s > 0.2 ? text(20 + 320 * c * c + 160 * s * s, 226, `${'sin²'} = ${num(s * s)}`, 's dark') : ''];
    },
    say: (s, t) => t('Change the angle. One square grows exactly as much as the other shrinks, so the bar always has length 1. That is the Pythagorean Theorem for a hypotenuse of 1.', 'Cambia el ángulo. Un cuadrado crece exactamente lo que el otro se encoge, así que la barra siempre mide 1. Ese es el teorema de Pitágoras con una hipotenusa de 1.'),
  },
  'law-of-cosines': {
    controls: { a: slider(['Angle between them', 'Ángulo entre los lados'], 10, 170, 60, 10, deg) },
    draw: ({ a }) => {
      const k = 17;
      const x0 = 180 - ((8 + Math.min(0, 5 * Math.cos(rad(a)))) * k) / 2;
      const C = [x0, 118];
      const B = [x0 + 8 * k, 118];
      const A = at(...C, 5 * k, a);
      const c = Math.sqrt(89 - 80 * Math.cos(rad(a)));
      return [146, poly([C, B, A]), line(...A, ...B, 'coral'), arc(...C, 22, 0, a, 'acc'), text((C[0] + B[0]) / 2, 133, 8, 'b'), text((C[0] + A[0]) / 2 - 11, (C[1] + A[1]) / 2 - 7, 5, 'b'), text((A[0] + B[0]) / 2 + 9, (A[1] + B[1]) / 2 - 10, num(c), 'b left')];
    },
    say: ({ a }, t) => { const c2 = 89 - 80 * Math.cos(rad(a)); return `c² = 5² + 8² − 2 × 5 × 8 × cos ${a}° = ${num(c2, 1)}, ` + t(`so c is ${Number.isInteger(+Math.sqrt(c2).toFixed(6)) ? '' : 'about '}${num(Math.sqrt(c2))}. ${a === 90 ? 'At 90°, the last term is 0, and this is the Pythagorean Theorem.' : a < 90 ? 'Below 90°, the last term makes c shorter than √89.' : 'Above 90°, cos is negative, so c is longer than √89.'}`, `así que c es ${Number.isInteger(+Math.sqrt(c2).toFixed(6)) ? '' : 'aproximadamente '}${num(Math.sqrt(c2))}. ${a === 90 ? 'En 90°, el último término es 0, y este es el teorema de Pitágoras.' : a < 90 ? 'Por debajo de 90°, el último término hace que c sea más corto que √89.' : 'Por encima de 90°, el coseno es negativo, así que c es más largo que √89.'}`); },
  },
};
