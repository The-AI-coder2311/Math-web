import { arrow, box, cell, circle, line, num, poly, range, slider, text } from '../lib/draw.mjs';

const steps = [['5x − 3', '2x + 12', 'Start with the equation.'], ['3x − 3', '12', 'Subtract 2x from both sides.'], ['3x', '15', 'Add 3 to both sides.'], ['x', '5', 'Divide both sides by 3.']];
export default {
  balance: {
    controls: { s: slider('Step', 0, 3, 0) },
    draw: ({ s }) => [130, line(60, 62, 300, 62), poly([[180, 62], [160, 116], [200, 116]]), cell(28, 14, 124, 38, steps[s][0], 'hot', 'l'), cell(208, 14, 124, 38, steps[s][1], 'warm', 'l'), line(28, 54, 152, 54, 'mut'), line(208, 54, 332, 54, 'mut')],
    say: ({ s }) => `${steps[s][2]} ${s === 3 ? 'Check: 5 × 5 − 3 = 22 and 2 × 5 + 12 = 22.' : 'Doing the same thing to both sides keeps the scale level.'}`,
  },
  'years-ago': {
    controls: { y: slider('Years ago', 0, 9, 0) },
    draw: ({ y }) => { const k = 15; return [116, text(52, 32, 'Ana', 'b right'), text(52, 82, 'Ben', 'b right'), box(62, 16, (15 - y) * k, 32, 'hot'), y < 9 ? box(62, 66, (9 - y) * k, 32, 'warm') : '', text(72 + (15 - y) * k, 32, 15 - y, 'left'), text(72 + (9 - y) * k, 82, 9 - y, 'left')]; },
    say: ({ y }) => `The gap is always 6 years. ${y === 3 ? 'Three years ago, Ana was 12 and Ben was 6, so Ana was twice as old.' : `${y === 0 ? 'Now' : `${y} ${y === 1 ? 'year' : 'years'} ago`}, Ana ${y ? 'was' : 'is'} ${15 - y} and Ben ${y ? 'was' : 'is'} ${9 - y}. ${y === 0 ? 'Go back in time until Ana is twice as old.' : ''}`}`,
  },
  'closing-the-gap': {
    controls: { h: slider('Hours', 0, 3, 1, 0.5) },
    draw: ({ h }) => { const x = (v) => 24 + (v * 312) / 210; return [116, line(24, 60, 336, 60), line(x(0), 60, x(40 * h), 60, 'acc'), line(x(210 - 30 * h), 60, x(210), 60, 'coral'), circle(x(40 * h), 60, 9, 'hot'), circle(x(210 - 30 * h), 60, 9, 'warm'), text(26, 36, `car: ${40 * h}`, 's left'), text(334, 36, `truck: ${30 * h}`, 's right'), h < 3 ? text((x(40 * h) + x(210 - 30 * h)) / 2, 88, `${210 - 70 * h} miles apart`, 'b') : text(x(120), 88, 'They meet', 'b')]; },
    say: ({ h }) => `The gap shrinks by 40 + 30 = 70 miles every hour. After ${h} ${h === 1 ? 'hour' : 'hours'}, it's 210 − 70 × ${h} = ${210 - 70 * h} miles.`,
  },
  'heads-and-legs': {
    controls: { c: slider('Cows', 0, 20, 3) },
    draw: ({ c }) => [92, range(0, 19).map((i) => { const [x, y] = [27 + (i % 10) * 34, 22 + Math.floor(i / 10) * 46]; const cow = i < c; return [circle(x, y, 11, cow ? 'hot' : 'sun'), (cow ? [-9, -3, 3, 9] : [-4, 4]).map((d) => line(x + d, y + 11, x + d, y + 19))]; })],
    say: ({ c }) => `${c} ${c === 1 ? 'cow' : 'cows'} (dark) and ${20 - c} ${c === 19 ? 'chicken' : 'chickens'} (yellow) have ${40 + 2 * c} legs. ${c === 8 ? "That's the 56 we need." : `Swapping a chicken for a cow adds 2 legs. We need 56, so the number of legs is too ${c < 8 ? 'low' : 'high'}.`}`,
  },
  'six-boards': {
    controls: { h: slider('Hours', 0, 2, 1, 0.5) },
    draw: ({ h }) => [108, range(0, 5).map((i) => box(30 + i * 51, 10, 45, 64, 'off')), range(1, 2 * h).map((i) => box(30 + (i - 1) * 51, 10, 45, 64, 'hot')), range(0, Math.ceil(h) - 1).map((i) => { const part = Math.min(1, h - i); return box(30 + (5 - i) * 51, 10 + 64 * (1 - part), 45, 64 * part, 'warm'); }), text(30, 94, `Mia: ${2 * h}`, 'left acc'), text(330, 94, `Jo: ${h}`, 'right b')],
    say: ({ h }) => `Mia paints 2 boards an hour, and Jo paints 1. After ${h} ${h === 1 ? 'hour' : 'hours'}, they've painted 3 × ${h} = ${3 * h} of the 6 boards.${h === 2 ? ' The fence is done.' : ''}`,
  },
};
