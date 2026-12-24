import { axes, box, num, poly, slider, text } from '../lib/draw.mjs';

const area = (s, x, y) => [box(s[0], s[1], s[2], s[3], s[4], 0), s[2] > 26 && s[3] > 15 ? text(s[0] + s[2] / 2, s[1] + s[3] / 2, s[5], `b${s[4] === 'warm' || s[4] === 'sun' ? ' dark' : ''}`) : ''];
export default {
  'cut-and-slide': {
    controls: { a: slider('a', 4, 10, 8), b: slider('b', 1, 3, 3) },
    draw: ({ a, b }) => {
      const k = 12;
      const [x, y] = [18, 140];
      const X = 190;
      return [166, poly([[x, y], [x + a * k, y], [x + a * k, y - (a - b) * k], [x + (a - b) * k, y - (a - b) * k], [x + (a - b) * k, y - a * k], [x, y - a * k]]), box(x, y - a * k, (a - b) * k, b * k, 'warm', 0), box(x + (a - b) * k, y - a * k, b * k, b * k, 'off', 0),
        box(X, y - (a - b) * k, a * k, (a - b) * k, 'soft', 0), box(X + a * k, y - (a - b) * k, b * k, (a - b) * k, 'warm', 0),
        text(x + (a * k) / 2, 154, 'a² − b²', 'b'), text(X + ((a + b) * k) / 2, 154, 'a + b', 's'), text(X + (a * k) / 2, y - ((a - b) * k) / 2, a - b, 's')].concat(text(160, 96, '=', 'l'));
    },
    say: ({ a, b }) => `Cut a ${b} by ${b} corner from a ${a} by ${a} square, then turn the red strip and slide it over: ${a * a} − ${b * b} = (${a} + ${b})(${a} − ${b}) = ${a + b} × ${a - b} = ${a * a - b * b}.`,
  },
  'square-of-a-sum': {
    controls: { x: slider('x', 1, 9, 5), y: slider('y', 1, 9, 3) },
    draw: ({ x, y }) => {
      const k = 180 / (x + y);
      const [l, t, X, Y] = [90, 24, x * k, y * k];
      return [212, area([l, t, X, X, 'soft', 'x²']), area([l + X, t, Y, X, 'warm', 'xy']), area([l, t + X, X, Y, 'warm', 'xy']), area([l + X, t + X, Y, Y, 'sun', 'y²']), text(l + X / 2, 12, x, 's mut'), text(l + X + Y / 2, 12, y, 's mut'), text(l - 10, t + X / 2, x, 's mut'), text(l - 10, t + X + Y / 2, y, 's mut')];
    },
    say: ({ x, y }) => `(${x} + ${y})² = ${x * x} + 2 × ${x * y} + ${y * y} = ${(x + y) ** 2}. The two red rectangles are the missing piece, 2xy.`,
  },
  'roots-and-coefficients': {
    controls: { r: slider('First root', -4, 5, 1), s: slider('Second root', -4, 5, 3) },
    draw: ({ r, s }) => { const g = axes(-5, 6, -10, 10, { ys: 5 }); return [228, g.svg, g.fn((x) => (x - r) * (x - s)), g.dot(r, 0), g.dot(s, 0)]; },
    say: ({ r, s }) => {
      const [b, c] = [r + s, r * s];
      const mid = b === 0 ? '' : ` ${b > 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}x`;
      return `x²${mid}${c === 0 ? '' : ` ${c > 0 ? '+' : '−'} ${Math.abs(c)}`} = 0. The roots add up to ${num(b)} and multiply to ${num(c)}.`;
    },
  },
  'add-one-rectangle': {
    controls: { x: slider('x', 1, 8, 3), y: slider('y', 1, 6, 2) },
    draw: ({ x, y }) => {
      const k = 22;
      const l = 180 - ((x + 1) * k) / 2;
      return [196, area([l, 24, x * k, y * k, 'soft', 'xy']), box(l + x * k, 24, k, y * k, 'warm', 0), box(l, 24 + y * k, x * k, k, 'warm', 0), box(l + x * k, 24 + y * k, k, k, 'sun', 0), text(l + (x * k) / 2, 35 + y * k, 'x', 'dark'), text(l + x * k + 11, 24 + (y * k) / 2, 'y', 'dark'), text(l + x * k + 11, 35 + y * k, 1, 'dark'), text(l + ((x + 1) * k) / 2, 12, 'x + 1', 's mut'), text(l - 8, 24 + ((y + 1) * k) / 2, 'y + 1', 's mut right')];
    },
    say: ({ x, y }) => `Without the yellow corner, the area is xy + x + y = ${x * y + x + y}. Adding 1 completes a rectangle: ${x * y + x + y} + 1 = ${x + 1} × ${y + 1} = ${(x + 1) * (y + 1)}.`,
  },
  'fence-of-forty': {
    controls: { l: slider('Length', 1, 19, 14) },
    draw: ({ l }) => { const k = 9; const w = 20 - l; return [204, box(180 - (l * k) / 2, 100 - (w * k) / 2, l * k, w * k, l === 10 ? 'sun' : 'soft', 0), box(135, 55, 90, 90, 'none', 0), text(180, 100, l * w, `l${l === 10 ? ' dark' : ''}`), text(180, 106 + Math.max(45, (w * k) / 2), `${l} by ${w}`, 's mut')]; },
    say: ({ l }) => `The perimeter is always 40, and the area is ${l} × ${20 - l} = ${l * (20 - l)}. ${l === 10 ? "It's a square, and nothing beats it." : `The 10 by 10 square (outlined) has area 100, which is ${100 - l * (20 - l)} more.`}`,
  },
};
