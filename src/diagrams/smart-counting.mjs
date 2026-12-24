import { box, cell, circle, line, range, row, slider, text } from '../lib/draw.mjs';

const choose = (n, k) => range(1, k).reduce((v, i) => (v * (n - k + i)) / i, 1);
export default {
  'glue-two-together': {
    draw: () => [118, box(20, 14, 116, 56, 'sun', 12), cell(28, 22, 46, 40, 'Ari', 'hot'), cell(82, 22, 46, 40, 'Bo', 'hot'), ['Cy', 'Dee', 'Eli'].map((v, i) => cell(152 + i * 66, 22, 56, 40, v)), ['block 1', 'block 2', 'block 3', 'block 4'].map((v, i) => text(i ? 114 + i * 66 : 78, 92, v, 's mut'))],
    say: () => 'Glue Ari and Bo into one block. Four blocks line up in 4! = 24 ways, and the pair can be in 2 orders inside its block: 24 × 2 = 48.',
  },
  'repeated-letters': {
    draw: () => [118, row(['L', 'E', 'V', 'E', 'L'], { y: 10, w: 50, h: 46, gap: 8, t: 'l', fill: (i) => ['hot', 'warm', 'soft', 'warm', 'hot'][i] }), line(64, 60, 64, 78, 'acc'), line(64, 78, 296, 78, 'acc'), line(296, 60, 296, 78, 'acc'), line(122, 60, 122, 70, 'coral'), line(122, 70, 238, 70, 'coral'), line(238, 60, 238, 70, 'coral'), text(180, 96, 'Swapping two matching letters changes nothing', 's mut')],
    say: () => 'Five different letters would have 5! = 120 orders. Swapping the two Ls or the two Es gives the same word, so divide by 2! × 2!: 120 ÷ 4 = 30.',
  },
  'routes-to-each-corner': {
    controls: { w: slider('Blocks east', 1, 6, 4), h: slider('Blocks north', 1, 4, 3) },
    draw: ({ w, h }) => { const k = 48; const [x, y] = [180 - (w * k) / 2, 22 + h * k]; return [44 + h * k, range(0, w).map((i) => line(x + i * k, y, x + i * k, y - h * k, 'mut')), range(0, h).map((j) => line(x, y - j * k, x + w * k, y - j * k, 'mut')), range(0, w).map((i) => range(0, h).map((j) => { const last = i === w && j === h; return [circle(x + i * k, y - j * k, 15, last ? 'hot' : i + j ? 'soft' : 'sun'), text(x + i * k, y - j * k, choose(i + j, i), last ? 's on' : i + j ? 's' : 's dark')]; }))]; },
    say: ({ w, h }) => `Each corner is the sum of the corner to its left and the corner below it. ${w} east and ${h} north gives ${choose(w + h, w)} routes, the same as choosing which ${w} of the ${w + h} blocks go east.`,
  },
};
