import { arc, at, circle, dot, line, num, slider, text } from '../lib/draw.mjs';

export default {
  'crossing-wires': {
    controls: { a: slider('Left pole', 2, 12, 4), b: slider('Right pole', 2, 12, 12), d: slider('Distance apart', 8, 20, 16) },
    draw: ({ a, b, d }) => { const k = 13; const [l, r, y] = [180 - d * 7.5, 180 + d * 7.5, 176]; const h = (a * b) / (a + b); const x = l + ((r - l) * a) / (a + b); return [200, line(20, y, 340, y, 'mut'), line(l, y, l, y - a * k), line(r, y, r, y - b * k), line(l, y - a * k, r, y, 'acc'), line(l, y, r, y - b * k, 'acc'), line(x, y, x, y - h * k, 'coral'), dot(x, y - h * k, 'warm'), text(l - 14, y - (a * k) / 2, a, 'b'), text(r + 14, y - (b * k) / 2, b, 'b'), text(x, y + 14, num(h), 'b')]; },
    say: ({ a, b }) => `The wires cross at height ${a} × ${b} ÷ (${a} + ${b}) = ${num((a * b) / (a + b))}. Now change the distance between the poles. The height doesn't change.`,
  },
  'move-the-corner': {
    controls: { p: slider('Corner position', 1, 13, 5) },
    draw: ({ p }) => { const [A, B] = [at(180, 108, 86, -140), at(180, 108, 86, -40)]; const a = -40 + p * 18.5 + 1; const P = at(180, 108, 86, a); return [214, circle(180, 108, 86, 'none'), arc(180, 108, 86, -140, -40, 'coral'), line(180, 108, ...A, 'mut'), line(180, 108, ...B, 'mut'), line(...P, ...A, 'acc'), line(...P, ...B, 'acc'), dot(180, 108), text(180, 130, '100°', 'b'), circle(...P, 6, 'sun'), dot(...A), dot(...B), text(...at(180, 108, 104, a), '50°', 'acc')]; },
    say: () => 'Both angles open toward the same red arc. The angle at the center is 100°. The angle at the edge is half of that, 50°, wherever you put its corner on the rest of the circle.',
  },
};
