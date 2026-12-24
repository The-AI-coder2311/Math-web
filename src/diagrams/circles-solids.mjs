import { circle, line, slider, text } from '../lib/draw.mjs';

export default {
  'scale-a-circle': {
    controls: { k: slider('Radius of the large circle', 1, 6, 2) },
    draw: ({ k }) => { const u = 15; return [210, circle(70, 100, u, 'warm'), line(70, 100, 70 + u, 100), text(70, 100 + u + 14, 'r = 1', 's'), circle(230, 100, u * k), circle(230, 100, u, 'warm'), line(230, 100, 230 + u * k, 100), text(230, 100 + u * k + 14 > 198 ? 200 : 114 + u * k, `r = ${k}`, 's')]; },
    say: ({ k }) => `The radius and the circumference are ${k} times as large, but the area is ${k} × ${k} = ${k * k} times as large: ${k === 1 ? 'π' : `${k * k}π`} instead of π.`,
  },
};
